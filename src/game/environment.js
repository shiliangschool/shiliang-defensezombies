import * as THREE from 'three';
import { BATTLEFIELD_BOUNDS } from './config.js';

function createGantrySignTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#15442f';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 496, 112);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SECTOR 07 · QUARANTINE', 256, 56);
  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('▲ 隔离区封锁线 · 禁止通行 ▲', 256, 98);

  for (let i = 0; i < 850; i++) {
    ctx.fillStyle = 'rgba(14,16,14,0.34)';
    ctx.fillRect(Math.random() * 512, Math.random() * 128, 4, 4);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function addDeadTree(scene, x, z, scale = 1.0, trunkMat) {
  const tree = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11 * scale, 0.24 * scale, 4.4 * scale, 7), trunkMat);
  trunk.position.y = 2.1 * scale;
  trunk.rotation.z = (Math.random() - 0.5) * 0.14;
  trunk.castShadow = true;
  tree.add(trunk);

  for (let b = 0; b < 4; b++) {
    const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.03 * scale, 0.09 * scale, 2.0 * scale, 5), trunkMat);
    const ang = (b * Math.PI) / 2 + Math.random() * 0.6;
    branch.position.set(Math.cos(ang) * 0.55 * scale, (2.6 + b * 0.35) * scale, Math.sin(ang) * 0.55 * scale);
    branch.rotation.z = Math.cos(ang) * 0.85;
    branch.rotation.x = Math.sin(ang) * 0.85;
    tree.add(branch);
  }
  tree.position.set(x, 0, z);
  scene.add(tree);
}

function addRubblePile(scene, x, z, concreteMat, darkMat) {
  const g = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const w = 0.7 + Math.random() * 1.4;
    const h = 0.35 + Math.random() * 0.75;
    const d = 0.6 + Math.random() * 1.2;
    const slab = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), i % 2 === 0 ? concreteMat : darkMat);
    slab.position.set((Math.random() - 0.5) * 2.2, h * 0.45, (Math.random() - 0.5) * 2.0);
    slab.rotation.set((Math.random() - 0.5) * 0.5, Math.random() * Math.PI, (Math.random() - 0.5) * 0.4);
    slab.castShadow = true;
    slab.receiveShadow = true;
    g.add(slab);
  }
  g.position.set(x, 0, z);
  scene.add(g);
}

export function buildBattlefield(scene, textures) {
  const envData = {
    deployPlane: null,
    zoneBorderMat: null,
    zoneFillMat: null,
    burningLights: [],
    ambientSmoke: [],
    searchlights: [],
    radarDishes: [],
    beacons: [],
    embers: [],
    barricadeGroup: null,
  };

  // --- 1. Gritty Moody Post-Apocalyptic Dusk Sky Dome ---
  const skyGeo = new THREE.SphereGeometry(165, 32, 20);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color('#080d17') },
      midColor: { value: new THREE.Color('#1d222e') },
      horizonColor: { value: new THREE.Color('#7c381a') },
      glowColor: { value: new THREE.Color('#c85a22') },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 horizonColor;
      uniform vec3 glowColor;
      varying vec3 vWorldPos;
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y, 0.0, 1.0);
        vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.28, h));
        col = mix(col, topColor, smoothstep(0.22, 0.72, h));
        float sunGlow = pow(max(0.0, dot(normalize(vec3(dir.x, max(dir.y, 0.0), dir.z)), normalize(vec3(-0.22, 0.08, -1.0)))), 6.5);
        col += glowColor * sunGlow * 0.55;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  scene.add(new THREE.Mesh(skyGeo, skyMat));

  scene.fog = new THREE.FogExp2('#141720', 0.0098);

  // --- 2. Balanced Moody Dusk Lighting (Dark Atmospheric World + Focused Apron Floodlights) ---
  const hemiLight = new THREE.HemisphereLight('#6f8bb3', '#2a221c', 0.78);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight('#ffc48e', 1.6);
  sunLight.position.set(-22, 42, 26);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  sunLight.shadow.camera.near = 5;
  sunLight.shadow.camera.far = 160;
  sunLight.shadow.camera.left = -38;
  sunLight.shadow.camera.right = 38;
  sunLight.shadow.camera.top = 62;
  sunLight.shadow.camera.bottom = -62;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight);

  const keyFill = new THREE.DirectionalLight('#8eb4e8', 0.65);
  keyFill.position.set(22, 24, 34);
  scene.add(keyFill);

  // Three tightly-scoped overhead outpost worklights illuminating the expanded 24.4m-wide defense apron cleanly
  for (const fx of [-8.5, 0, 8.5]) {
    const apronLight = new THREE.PointLight('#ddeaff', 10.5, 19, 1.65);
    apronLight.position.set(fx, 7.6, 13.8);
    scene.add(apronLight);
  }

  // Shared materials
  const wallMat = new THREE.MeshStandardMaterial({
    map: textures.concreteMap,
    color: '#6e747a',
    roughness: 0.88,
    metalness: 0.06,
  });
  const darkConcreteMat = new THREE.MeshStandardMaterial({
    map: textures.concreteMap,
    color: '#464b52',
    roughness: 0.9,
    metalness: 0.08,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: '#4a535e',
    roughness: 0.44,
    metalness: 0.62,
  });
  const rustSteelMat = new THREE.MeshStandardMaterial({
    color: '#524036',
    roughness: 0.78,
    metalness: 0.45,
  });
  const oliveMat = new THREE.MeshStandardMaterial({
    map: textures.camoMap,
    color: '#4f5c44',
    roughness: 0.74,
    metalness: 0.16,
  });
  const tentMat = new THREE.MeshStandardMaterial({
    color: '#4e5942',
    roughness: 0.92,
    metalness: 0.02,
  });
  const sandMat = new THREE.MeshStandardMaterial({
    map: textures.sandbagMap,
    color: '#9e8d70',
    roughness: 0.94,
    metalness: 0.02,
  });
  const hazardMat = new THREE.MeshStandardMaterial({
    map: textures.hazardMap,
    roughness: 0.72,
    metalness: 0.12,
  });
  const woodTrunkMat = new THREE.MeshStandardMaterial({
    color: '#2d2621',
    roughness: 0.96,
    metalness: 0.02,
  });

  // --- 3. Wider Ground Plane & Deep 6-Lane Cracked Highway ---
  const wasteland = new THREE.Mesh(
    new THREE.PlaneGeometry(240, 250),
    new THREE.MeshStandardMaterial({
      map: textures.dirtMap,
      color: '#6e655c',
      roughness: 0.96,
      metalness: 0.03,
    })
  );
  wasteland.rotation.x = -Math.PI / 2;
  wasteland.position.set(0, -0.08, -32);
  wasteland.receiveShadow = true;
  scene.add(wasteland);

  const highway = new THREE.Mesh(
    new THREE.PlaneGeometry(25.8, 128),
    new THREE.MeshStandardMaterial({
      map: textures.roadMap,
      bumpMap: textures.roadBump,
      bumpScale: 0.09,
      roughness: 0.82,
      metalness: 0.08,
    })
  );
  highway.rotation.x = -Math.PI / 2;
  highway.position.set(0, 0.0, -34);
  highway.receiveShadow = true;
  scene.add(highway);

  // Jersey concrete side barriers along wider highway (±13.25)
  for (const side of [-1, 1]) {
    for (let z = -84; z <= 22; z += 6.2) {
      if (z < -12 && (z === -28 || z === -52)) continue;
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.82, 1.1, 5.85), wallMat);
      seg.position.set(side * 13.25, 0.54, z);
      if (z < -14 && Math.abs(z % 18) < 4) seg.rotation.y = side * 0.08;
      seg.castShadow = true;
      seg.receiveShadow = true;
      scene.add(seg);
    }
  }

  // --- 4. Expanded >2x Larger Fortified Free-Placement Defense Apron & Outpost Wings ---
  const zoneW = BATTLEFIELD_BOUNDS.deployMaxX - BATTLEFIELD_BOUNDS.deployMinX;
  const zoneD = BATTLEFIELD_BOUNDS.deployMaxZ - BATTLEFIELD_BOUNDS.deployMinZ;
  const zoneCenterZ = (BATTLEFIELD_BOUNDS.deployMinZ + BATTLEFIELD_BOUNDS.deployMaxZ) / 2;

  const defenseDeck = new THREE.Mesh(
    new THREE.BoxGeometry(zoneW + 2.4, 0.22, zoneD + 2.4),
    new THREE.MeshStandardMaterial({
      map: textures.concreteMap,
      color: '#4e555e',
      roughness: 0.84,
      metalness: 0.12,
    })
  );
  defenseDeck.position.set(0, 0.05, zoneCenterZ);
  defenseDeck.receiveShadow = true;
  scene.add(defenseDeck);

  const frontLine = new THREE.Mesh(new THREE.PlaneGeometry(zoneW, 0.26), hazardMat);
  frontLine.rotation.x = -Math.PI / 2;
  frontLine.position.set(0, 0.168, BATTLEFIELD_BOUNDS.deployMinZ - 0.16);
  scene.add(frontLine);

  const zoneFillMat = new THREE.MeshBasicMaterial({
    color: '#38bdf8',
    transparent: true,
    opacity: 0.025,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const deployPlane = new THREE.Mesh(new THREE.PlaneGeometry(zoneW, zoneD), zoneFillMat);
  deployPlane.rotation.x = -Math.PI / 2;
  deployPlane.position.set(0, 0.175, zoneCenterZ);
  deployPlane.userData = { isDeployZone: true };
  scene.add(deployPlane);
  envData.deployPlane = deployPlane;
  envData.zoneFillMat = zoneFillMat;

  const borderGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(zoneW, 0.04, zoneD));
  const zoneBorderMat = new THREE.LineBasicMaterial({
    color: '#38bdf8',
    transparent: true,
    opacity: 0.34,
  });
  const zoneBorder = new THREE.LineSegments(borderGeo, zoneBorderMat);
  zoneBorder.position.set(0, 0.19, zoneCenterZ);
  scene.add(zoneBorder);
  envData.zoneBorderMat = zoneBorderMat;

  // Flanking Military Command Bunkers + Hesco Bastion Walls + Field Tent + Generators + Supply Depots
  for (const side of [-1, 1]) {
    const outpost = new THREE.Group();

    const bunker = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.7, 6.4), wallMat);
    bunker.position.set(0, 1.35, 0);
    bunker.castShadow = true;
    bunker.receiveShadow = true;
    outpost.add(bunker);

    const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.34, 6.7), steelMat);
    roofTrim.position.set(0, 2.78, 0);
    roofTrim.castShadow = true;
    outpost.add(roofTrim);

    // Rooftop AC unit & sandbag parapet corners
    const acBox = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 1.2), steelMat);
    acBox.position.set(side * 1.4, 3.15, 1.6);
    outpost.add(acBox);

    // Armored observation slit with warm amber tactical glow
    const slitFrame = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.56, 0.14), steelMat);
    slitFrame.position.set(0, 2.05, -3.22);
    outpost.add(slitFrame);
    const slit = new THREE.Mesh(
      new THREE.PlaneGeometry(3.1, 0.34),
      new THREE.MeshBasicMaterial({ color: '#d97706' })
    );
    slit.position.set(0, 2.05, -3.3);
    slit.rotation.y = Math.PI;
    outpost.add(slit);

    // Hesco bastion earth-filled barriers extending outward from each bunker
    for (let h = 0; h < 4; h++) {
      const hesco = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.45, 1.45), sandMat);
      hesco.position.set(side * (3.5 + h * 1.52), 0.72, -2.2);
      hesco.castShadow = true;
      hesco.receiveShadow = true;
      outpost.add(hesco);
    }

    // Military field command tent behind Hesco wall
    const tentBase = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.8, 3.8), tentMat);
    tentBase.position.set(side * 5.6, 0.9, 1.8);
    tentBase.castShadow = true;
    outpost.add(tentBase);
    const tentRoof = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 3.2, 1.35, 4), tentMat);
    tentRoof.rotation.y = Math.PI / 4;
    tentRoof.position.set(side * 5.6, 2.45, 1.8);
    outpost.add(tentRoof);

    // Stacked supply crates, ammo pallets & fuel drums
    const crate1 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.05, 1.7), oliveMat);
    crate1.position.set(side * -1.0, 0.52, 4.3);
    crate1.castShadow = true;
    outpost.add(crate1);

    const crate2 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.75, 1.2), oliveMat);
    crate2.position.set(side * -1.0, 1.4, 4.2);
    crate2.rotation.y = 0.25;
    outpost.add(crate2);

    const drumMat = new THREE.MeshStandardMaterial({ color: '#7f1d1d', roughness: 0.52, metalness: 0.45 });
    for (let d = 0; d < 2; d++) {
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 1.02, 12), drumMat);
      drum.position.set(side * (0.65 + d * 0.78), 0.51, 4.35 + d * 0.2);
      drum.castShadow = true;
      outpost.add(drum);
    }

    if (side === -1) {
      const radarBase = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.75, 1.2, 10), steelMat);
      radarBase.position.set(0, 3.5, 0);
      outpost.add(radarBase);

      const radarPivot = new THREE.Group();
      radarPivot.position.set(0, 4.35, 0);
      const dish = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.85, 0.22), oliveMat);
      dish.castShadow = true;
      radarPivot.add(dish);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.16, 0.3), steelMat);
      bar.position.y = 0.42;
      radarPivot.add(bar);
      outpost.add(radarPivot);
      envData.radarDishes.push(radarPivot);
    } else {
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.28, 6.2, 8), steelMat);
      mast.position.set(0, 5.8, 0.4);
      mast.castShadow = true;
      outpost.add(mast);

      const crossBar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 0.1), steelMat);
      crossBar.position.set(0, 7.6, 0.4);
      outpost.add(crossBar);

      const beaconMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), beaconMat);
      beacon.position.set(0, 9.0, 0.4);
      outpost.add(beacon);
      envData.beacons.push(beaconMat);
    }

    outpost.position.set(side * 16.9, 0, 12.6);
    scene.add(outpost);
  }

  // --- 5. Wider Front Reinforced Barricade, Concertina Razor Wire & Dragon's Teeth ---
  const barricadeGroup = new THREE.Group();
  for (let x = -11.2; x <= 11.2; x += 2.8) {
    const block = new THREE.Mesh(new THREE.BoxGeometry(2.68, 1.38, 0.92), wallMat);
    block.position.set(x, 0.69, BATTLEFIELD_BOUNDS.barricadeZ);
    block.castShadow = true;
    block.receiveShadow = true;
    barricadeGroup.add(block);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.26, 0.96), hazardMat);
    stripe.position.set(x, 1.14, BATTLEFIELD_BOUNDS.barricadeZ);
    barricadeGroup.add(stripe);

    const plate = new THREE.Mesh(new THREE.BoxGeometry(2.44, 0.92, 0.15), steelMat);
    plate.position.set(x, 0.54, BATTLEFIELD_BOUNDS.barricadeZ - 0.52);
    plate.rotation.x = 0.26;
    plate.castShadow = true;
    barricadeGroup.add(plate);
  }

  const wireMat = new THREE.MeshStandardMaterial({ color: '#78808a', roughness: 0.38, metalness: 0.85 });
  const coilGeo = new THREE.TorusGeometry(0.36, 0.024, 6, 14);
  for (let x = -12.2; x <= 12.2; x += 0.54) {
    const coil = new THREE.Mesh(coilGeo, wireMat);
    coil.position.set(x, 0.38, BATTLEFIELD_BOUNDS.barricadeZ - 1.15);
    coil.rotation.y = Math.PI * 0.42 + (x % 0.7) * 0.2;
    barricadeGroup.add(coil);
  }

  const toothGeo = new THREE.ConeGeometry(0.45, 0.95, 4);
  for (let x = -11.2; x <= 11.2; x += 2.8) {
    const tooth = new THREE.Mesh(toothGeo, wallMat);
    tooth.position.set(x, 0.47, BATTLEFIELD_BOUNDS.barricadeZ - 2.25);
    tooth.rotation.y = Math.PI / 4;
    tooth.castShadow = true;
    barricadeGroup.add(tooth);
  }

  // Flanking Floodlight Watchtowers
  for (const side of [-1, 1]) {
    const tower = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 9.2, 8), steelMat);
    pole.position.y = 4.6;
    pole.castShadow = true;
    tower.add(pole);

    const head = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.65, 0.7), steelMat);
    head.position.set(0, 9.3, -0.2);
    head.rotation.x = 0.35;
    tower.add(head);

    const lens = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.45), new THREE.MeshBasicMaterial({ color: '#e2f1ff' }));
    lens.position.set(0, 9.24, -0.56);
    lens.rotation.x = 0.35;
    lens.rotation.y = Math.PI;
    tower.add(lens);

    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(4.4, 24, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#b8dcff',
        transparent: true,
        opacity: 0.055,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    cone.position.set(side * -1.4, 4.4, -10.5);
    cone.rotation.x = -Math.PI * 0.36;
    cone.rotation.z = side * 0.14;
    tower.add(cone);
    envData.searchlights.push(cone);

    tower.position.set(side * 14.3, 0, 8.2);
    barricadeGroup.add(tower);
  }

  scene.add(barricadeGroup);
  envData.barricadeGroup = barricadeGroup;

  // --- 6. Overhead Highway Quarantine Gantry Sign (spanning wider 26m highway at z = -32) ---
  const gantry = new THREE.Group();
  for (const side of [-1, 1]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.4, 10.2, 8), steelMat);
    col.position.set(side * 14.0, 5.1, 0);
    col.castShadow = true;
    gantry.add(col);
  }
  const truss = new THREE.Mesh(new THREE.BoxGeometry(28.8, 0.7, 0.7), steelMat);
  truss.position.set(0, 9.8, 0);
  truss.castShadow = true;
  gantry.add(truss);

  const signBoard = new THREE.Mesh(
    new THREE.BoxGeometry(10.6, 2.5, 0.18),
    new THREE.MeshStandardMaterial({ map: createGantrySignTexture(), roughness: 0.72, metalness: 0.2 })
  );
  signBoard.position.set(0, 9.6, 0.44);
  signBoard.rotation.z = -0.032;
  signBoard.castShadow = true;
  gantry.add(signBoard);
  gantry.position.set(0, 0, -32);
  scene.add(gantry);

  // --- 7. Rich Surrounding Wasteland Props Flanking Wider Deep Highway ---
  const buildingMat = new THREE.MeshStandardMaterial({
    map: textures.buildingMap,
    roughness: 0.88,
    metalness: 0.1,
  });

  for (const side of [-1, 1]) {
    for (let z = -62; z <= 4; z += 6.0) {
      const fPost = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.4, 6), rustSteelMat);
      fPost.position.set(side * 19.6, 1.2, z);
      scene.add(fPost);
    }
    const topWire = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 68), rustSteelMat);
    topWire.position.set(side * 19.6, 2.2, -29);
    scene.add(topWire);
  }

  const rubbleSpots = [
    [-17.2, 2.5], [17.5, 1.5], [-20.5, -8.5], [21.2, -10.0],
    [-18.2, -20.0], [19.2, -31.5], [-21.0, -42.0], [20.5, -52.0],
  ];
  rubbleSpots.forEach(([rx, rz]) => addRubblePile(scene, rx, rz, darkConcreteMat, rustSteelMat));

  const treeSpots = [
    [-22.5, 4.2, 1.2], [-25.5, -3.5, 1.35], [-18.8, -14.5, 1.0], [-24.0, -32.0, 1.3],
    [22.2, 3.8, 1.15], [25.8, -5.5, 1.4], [19.5, -24.5, 1.05], [24.5, -39.0, 1.25],
  ];
  treeSpots.forEach(([tx, tz, sc]) => addDeadTree(scene, tx, tz, sc, woodTrunkMat));

  // Distant Ruined Overpass Bridge (pushed further back to z = -66 for epic depth!)
  const overpassDeck = new THREE.Mesh(new THREE.BoxGeometry(72, 2.1, 5.8), darkConcreteMat);
  overpassDeck.position.set(0, 11.4, -66);
  overpassDeck.rotation.z = -0.025;
  overpassDeck.castShadow = true;
  scene.add(overpassDeck);

  for (const px of [-17, 17, -29, 29]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(2.3, 12.0, 2.5), darkConcreteMat);
    pillar.position.set(px, 5.8, -66);
    pillar.castShadow = true;
    scene.add(pillar);
  }

  // Multi-Tier Ruined City Skyscrapers framing the deeper horizon
  const buildings = [
    { x: -42, z: -84, w: 14, h: 38, d: 14 },
    { x: -24, z: -94, w: 15, h: 52, d: 15 },
    { x: -4, z: -102, w: 18, h: 44, d: 15 },
    { x: 18, z: -96, w: 14, h: 54, d: 14 },
    { x: 38, z: -86, w: 16, h: 40, d: 13 },
    { x: -31, z: -48, w: 12, h: 24, d: 12 },
    { x: 32, z: -42, w: 12, h: 27, d: 12 },
    { x: -28, z: -18, w: 10, h: 17, d: 11 },
    { x: 29, z: -16, w: 11, h: 19, d: 11 },
  ];
  buildings.forEach((b, idx) => {
    const bGroup = new THREE.Group();
    const bMesh = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), buildingMat);
    bMesh.position.y = b.h / 2 - 0.5;
    bMesh.castShadow = true;
    bGroup.add(bMesh);

    // Rooftop parapet rim + HVAC penthouse / water tower silhouette
    const rim = new THREE.Mesh(new THREE.BoxGeometry(b.w + 0.5, 0.8, b.d + 0.5), darkConcreteMat);
    rim.position.y = b.h - 0.3;
    bGroup.add(rim);

    const penthouse = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.42, 2.8, b.d * 0.42), darkConcreteMat);
    penthouse.position.set((idx % 2 === 0 ? -1 : 1) * b.w * 0.16, b.h + 1.1, 0);
    bGroup.add(penthouse);

    if (b.h > 22) {
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 7.5, 6), steelMat);
      ant.position.set(0, b.h + 4.0, 0);
      bGroup.add(ant);
    }

    bGroup.position.set(b.x, 0, b.z);
    bGroup.rotation.y = ((idx % 3) - 1) * 0.06;
    scene.add(bGroup);
  });

  // Highway Streetlights along wider road (±13.7)
  for (const side of [-1, 1]) {
    for (let z = -60; z <= -4; z += 14) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 7.4, 6), steelMat);
      pole.position.set(side * 13.7, 3.7, z);
      if (z === -32 && side === -1) pole.rotation.z = -0.35;
      pole.castShadow = true;
      scene.add(pole);

      const arm = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.12, 0.14), steelMat);
      arm.position.set(side * 12.6, 7.3, z);
      scene.add(arm);
    }
  }

  const bus = new THREE.Group();
  const busBody = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.5, 8.8), new THREE.MeshStandardMaterial({ color: '#4c4637', roughness: 0.86, metalness: 0.2 }));
  busBody.position.y = 1.65;
  busBody.castShadow = true;
  bus.add(busBody);
  const busStripe = new THREE.Mesh(new THREE.BoxGeometry(2.86, 0.32, 8.84), new THREE.MeshStandardMaterial({ color: '#8f3024', roughness: 0.8 }));
  busStripe.position.y = 1.25;
  bus.add(busStripe);
  const busWin = new THREE.Mesh(new THREE.BoxGeometry(2.84, 0.88, 7.6), new THREE.MeshStandardMaterial({ color: '#11151c', roughness: 0.3, metalness: 0.7 }));
  busWin.position.y = 2.18;
  bus.add(busWin);
  bus.position.set(15.6, 0, -15);
  bus.rotation.y = -0.28;
  bus.rotation.z = 0.08;
  scene.add(bus);

  const container = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 2.5, 6.4),
    new THREE.MeshStandardMaterial({ color: '#2b4052', roughness: 0.78, metalness: 0.35 })
  );
  container.position.set(-17.4, 1.2, -6.5);
  container.rotation.y = 0.36;
  container.castShadow = true;
  scene.add(container);

  const burntMat = new THREE.MeshStandardMaterial({ color: '#1b1d20', roughness: 0.85, metalness: 0.45 });
  const wreckLocations = [
    { x: -15.5, z: -24, rot: 0.42 },
    { x: 15.8, z: -42, rot: -0.58 },
    { x: -15.2, z: -56, rot: 0.25 },
  ];
  wreckLocations.forEach((wl) => {
    const wreck = new THREE.Group();
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.0, 4.8), burntMat);
    chassis.position.y = 0.65;
    chassis.castShadow = true;
    wreck.add(chassis);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.85, 2.3), burntMat);
    cabin.position.set(0, 1.45, -0.3);
    cabin.castShadow = true;
    wreck.add(cabin);

    wreck.position.set(wl.x, 0, wl.z);
    wreck.rotation.y = wl.rot;
    scene.add(wreck);

    const fireLight = new THREE.PointLight('#ff641a', 9.5, 22, 1.5);
    fireLight.position.set(wl.x, 2.2, wl.z);
    scene.add(fireLight);
    envData.burningLights.push({
      light: fireLight,
      baseIntensity: 9.5,
      phase: Math.random() * Math.PI * 2,
    });

    const fireSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: textures.glowSprite,
        color: '#ff7b29',
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    fireSprite.position.set(wl.x, 1.9, wl.z);
    fireSprite.scale.set(3.5, 3.5, 1);
    scene.add(fireSprite);

    for (let s = 0; s < 5; s++) {
      const smoke = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: textures.smokeSprite,
          color: '#222428',
          transparent: true,
          opacity: 0.48,
          depthWrite: false,
        })
      );
      smoke.position.set(wl.x, 2.0 + s * 1.9, wl.z);
      const sc = 2.6 + s * 1.15;
      smoke.scale.set(sc, sc, 1);
      scene.add(smoke);
      envData.ambientSmoke.push({
        sprite: smoke,
        originX: wl.x,
        originZ: wl.z,
        age: s * 0.9,
        maxAge: 4.5,
      });
    }
  });

  // --- 8. Atmospheric Drifting Embers ---
  const emberMat = new THREE.SpriteMaterial({
    map: textures.glowSprite,
    color: '#ff9636',
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  for (let i = 0; i < 32; i++) {
    const sp = new THREE.Sprite(emberMat);
    sp.position.set((Math.random() - 0.5) * 34, 0.8 + Math.random() * 11, -44 + Math.random() * 58);
    const sc = 0.22 + Math.random() * 0.28;
    sp.scale.set(sc, sc, 1);
    scene.add(sp);
    envData.embers.push({
      sprite: sp,
      vx: 0.4 + Math.random() * 0.9,
      vy: 0.35 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
    });
  }

  return envData;
}

export function updateBattlefieldAmbience(envData, dt, elapsed) {
  for (const bl of envData.burningLights) {
    bl.light.intensity =
      bl.baseIntensity +
      Math.sin(elapsed * 9.5 + bl.phase) * 2.0 +
      Math.cos(elapsed * 17.3 + bl.phase * 2) * 1.2;
  }

  envData.searchlights.forEach((cone, idx) => {
    const dir = idx === 0 ? 1 : -1;
    cone.rotation.z = dir * (0.14 + Math.sin(elapsed * 0.45 + idx * 1.8) * 0.16);
  });

  for (const dish of envData.radarDishes) {
    dish.rotation.y += dt * 1.15;
  }

  for (const bMat of envData.beacons) {
    const blink = Math.sin(elapsed * 4.2) > 0.2;
    bMat.color.set(blink ? '#ff2a2a' : '#4a0d0d');
  }

  for (const sm of envData.ambientSmoke) {
    sm.age += dt;
    if (sm.age >= sm.maxAge) sm.age = 0;
    const p = sm.age / sm.maxAge;
    sm.sprite.position.set(
      sm.originX + p * 2.2 + Math.sin(elapsed * 0.8 + sm.originZ) * 0.35,
      1.8 + p * 9.5,
      sm.originZ + p * 1.0
    );
    const sc = 2.4 + p * 5.8;
    sm.sprite.scale.set(sc, sc, 1);
    sm.sprite.material.opacity = Math.sin(p * Math.PI) * 0.44;
  }

  for (const em of envData.embers) {
    em.sprite.position.x += em.vx * dt + Math.sin(elapsed * 1.5 + em.phase) * 0.35 * dt;
    em.sprite.position.y += em.vy * dt;
    if (em.sprite.position.y > 14 || em.sprite.position.x > 19) {
      em.sprite.position.set(-17 + Math.random() * 30, 0.6 + Math.random() * 2.0, -44 + Math.random() * 58);
    }
  }
}
