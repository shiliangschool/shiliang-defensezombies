import * as THREE from 'three';

function makeMaterials(textures) {
  return {
    natoOlive: new THREE.MeshStandardMaterial({
      map: textures.camoMap,
      color: '#7f916c',
      roughness: 0.68,
      metalness: 0.14,
    }),
    // High-contrast painted modern composite armor (matte military CARC paint, never dark black!)
    heavyArmor: new THREE.MeshStandardMaterial({
      map: textures.camoMap,
      color: '#9ca88c',
      roughness: 0.56,
      metalness: 0.24,
    }),
    // Elite Lv.3 tactical desert-tan & titanium composite trim so upgraded turrets pop clearly!
    eliteArmor: new THREE.MeshStandardMaterial({
      color: '#c2b28f',
      roughness: 0.52,
      metalness: 0.22,
    }),
    desertTan: new THREE.MeshStandardMaterial({
      color: '#c4b391',
      roughness: 0.7,
      metalness: 0.12,
    }),
    parkerizedSteel: new THREE.MeshStandardMaterial({
      color: '#5c6673',
      roughness: 0.36,
      metalness: 0.72,
    }),
    gunMetal: new THREE.MeshStandardMaterial({
      color: '#7a8696',
      roughness: 0.3,
      metalness: 0.78,
    }),
    mattePolymer: new THREE.MeshStandardMaterial({
      color: '#3a414a',
      roughness: 0.72,
      metalness: 0.15,
    }),
    rubberTire: new THREE.MeshStandardMaterial({
      color: '#2c3036',
      roughness: 0.9,
      metalness: 0.05,
    }),
    brass: new THREE.MeshStandardMaterial({
      color: '#f2c14e',
      roughness: 0.25,
      metalness: 0.82,
    }),
    sandbag: new THREE.MeshStandardMaterial({
      map: textures.sandbagMap,
      color: '#c8b694',
      roughness: 0.92,
      metalness: 0.02,
    }),
    concrete: new THREE.MeshStandardMaterial({
      map: textures.concreteMap,
      color: '#9aa3ad',
      roughness: 0.82,
      metalness: 0.08,
    }),
    glassCab: new THREE.MeshStandardMaterial({
      color: '#38bdf8',
      emissive: '#0c4a6e',
      emissiveIntensity: 0.45,
      roughness: 0.18,
      metalness: 0.75,
    }),
    uniform: new THREE.MeshStandardMaterial({
      map: textures.camoMap,
      color: '#637052',
      roughness: 0.86,
      metalness: 0.04,
    }),
    specOpsUniform: new THREE.MeshStandardMaterial({
      color: '#465260',
      roughness: 0.72,
      metalness: 0.14,
    }),
    plateCarrier: new THREE.MeshStandardMaterial({
      color: '#ae966e',
      roughness: 0.8,
      metalness: 0.06,
    }),
    helmet: new THREE.MeshStandardMaterial({
      color: '#4b5540',
      roughness: 0.54,
      metalness: 0.2,
    }),
    skin: new THREE.MeshStandardMaterial({
      color: '#d8ad8e',
      roughness: 0.8,
      metalness: 0.02,
    }),
    opticGlass: new THREE.MeshStandardMaterial({
      color: '#38bdf8',
      emissive: '#0ea5e9',
      emissiveIntensity: 1.1,
      roughness: 0.12,
      metalness: 0.85,
    }),
    laserRed: new THREE.MeshBasicMaterial({
      color: '#ff2442',
      transparent: true,
      opacity: 0.65,
    }),
    ciwsDome: new THREE.MeshStandardMaterial({
      color: '#e6edf5',
      roughness: 0.36,
      metalness: 0.25,
    }),
    goldAccent: new THREE.MeshStandardMaterial({
      color: '#fbbf24',
      emissive: '#d97706',
      emissiveIntensity: 0.45,
      roughness: 0.28,
      metalness: 0.75,
    }),
    flameTank: new THREE.MeshStandardMaterial({
      color: '#b83227',
      roughness: 0.44,
      metalness: 0.42,
    }),
  };
}

function addSandbagArc(group, mat, radius = 0.95, count = 7, layers = 2) {
  const bagGeo = new THREE.CapsuleGeometry(0.145, 0.34, 4, 8);
  for (let layer = 0; layer < layers; layer++) {
    for (let i = 0; i < count; i++) {
      const ang = -Math.PI * 0.85 + (i / (count - 1)) * Math.PI * 0.7;
      const bag = new THREE.Mesh(bagGeo, mat);
      bag.rotation.z = Math.PI / 2;
      bag.rotation.y = -ang + Math.PI / 2;
      bag.position.set(
        Math.cos(ang) * radius,
        0.14 + layer * 0.23,
        Math.sin(ang) * radius - 0.1
      );
      bag.castShadow = true;
      bag.receiveShadow = true;
      group.add(bag);
    }
  }
}

function buildModernSoldier(mats, pose = 'standing', elite = false) {
  const g = new THREE.Group();
  const yBase = pose === 'kneeling' ? 0.44 : 0.68;
  const uMat = elite ? mats.specOpsUniform : mats.uniform;
  const vMat = elite ? mats.parkerizedSteel : mats.plateCarrier;

  if (pose === 'kneeling') {
    const lLeg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.16), uMat);
    lLeg.position.set(-0.12, 0.18, -0.06);
    g.add(lLeg);
    const rLeg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.38), uMat);
    rLeg.position.set(0.12, 0.1, 0.1);
    g.add(rLeg);
  } else {
    for (const sx of [-0.11, 0.11]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.52, 0.16), uMat);
      leg.position.set(sx, 0.26, sx < 0 ? -0.05 : 0.05);
      leg.castShadow = true;
      g.add(leg);
      const boot = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.12, 0.22), mats.mattePolymer);
      boot.position.set(sx, 0.06, sx < 0 ? -0.08 : 0.02);
      g.add(boot);
    }
  }

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.48, 0.23), uMat);
  torso.position.y = yBase;
  torso.castShadow = true;
  g.add(torso);

  const vest = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.35, 0.28), vMat);
  vest.position.y = yBase + 0.02;
  g.add(vest);

  for (const px of [-0.1, 0, 0.1]) {
    const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.12, 0.05), elite ? mats.mattePolymer : mats.desertTan);
    pouch.position.set(px, yBase - 0.04, -0.155);
    g.add(pouch);
  }

  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.32, 0.14), vMat);
  pack.position.set(0, yBase + 0.02, 0.18);
  g.add(pack);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 10), mats.skin);
  head.position.y = yBase + 0.36;
  g.add(head);

  const helmet = new THREE.Mesh(
    new THREE.SphereGeometry(0.165, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.64),
    elite ? mats.parkerizedSteel : mats.helmet
  );
  helmet.position.y = yBase + 0.385;
  helmet.castShadow = true;
  g.add(helmet);

  // Tactical headset earcups + NVG mount on FAST helmet
  for (const hx of [-0.155, 0.155]) {
    const cup = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.085, 0.07), mats.mattePolymer);
    cup.position.set(hx, yBase + 0.37, 0);
    g.add(cup);
  }
  const nvg = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.06, 0.07), mats.gunMetal);
  nvg.position.set(0, yBase + 0.445, -0.155);
  g.add(nvg);

  const goggles = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.075, 0.06),
    elite ? mats.opticGlass : mats.mattePolymer
  );
  goggles.position.set(0, yBase + 0.38, -0.13);
  g.add(goggles);

  // Shoulder tactical patches + elbow pads
  for (const sx of [-0.23, 0.23]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.115, 0.39), uMat);
    arm.position.set(sx * 0.85, yBase + 0.14, -0.16);
    arm.rotation.y = sx < 0 ? -0.24 : 0.24;
    arm.castShadow = true;
    g.add(arm);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.09, 0.09), elite ? mats.goldAccent : mats.plateCarrier);
    pad.position.set(sx * 1.02, yBase + 0.16, -0.02);
    g.add(pad);
  }
  return g;
}

function buildRifleMesh(mats, isSaw = false, suppressed = false) {
  const g = new THREE.Group();
  const stock = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 0.24), mats.mattePolymer);
  stock.position.set(0, -0.01, 0.28);
  g.add(stock);

  const receiver = new THREE.Mesh(
    new THREE.BoxGeometry(isSaw ? 0.095 : 0.06, isSaw ? 0.12 : 0.1, isSaw ? 0.38 : 0.28),
    mats.parkerizedSteel
  );
  receiver.castShadow = true;
  g.add(receiver);

  const mag = new THREE.Mesh(
    isSaw ? new THREE.BoxGeometry(0.13, 0.16, 0.14) : new THREE.BoxGeometry(0.045, 0.18, 0.08),
    isSaw ? mats.natoOlive : mats.gunMetal
  );
  mag.position.set(0, -0.12, -0.03);
  if (!isSaw) mag.rotation.x = 0.18;
  g.add(mag);

  const optic = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.065, 0.12), mats.mattePolymer);
  optic.position.set(0, 0.085, 0.02);
  g.add(optic);

  const handguard = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.075, 0.28), mats.desertTan);
  handguard.position.set(0, 0.01, -0.26);
  g.add(handguard);

  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.02, isSaw ? 0.48 : 0.34, 8), mats.gunMetal);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.015, isSaw ? -0.58 : -0.52);
  g.add(barrel);

  if (suppressed) {
    const supp = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.24, 8), mats.mattePolymer);
    supp.rotation.x = Math.PI / 2;
    supp.position.set(0, 0.015, -0.78);
    g.add(supp);
  }
  return g;
}

function buildMilitaryWheel(mats, radius = 0.38, width = 0.22) {
  const wheel = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 16), mats.rubberTire);
  tire.rotation.z = Math.PI / 2;
  tire.castShadow = true;
  wheel.add(tire);

  const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.56, radius * 0.56, width + 0.02, 12), mats.natoOlive);
  rim.rotation.z = Math.PI / 2;
  wheel.add(rim);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.22, radius * 0.22, width + 0.04, 8), mats.parkerizedSteel);
  hub.rotation.z = Math.PI / 2;
  wheel.add(hub);
  return wheel;
}

export function createUnitModel(unitTypeId, level, textures, options = {}) {
  const mats = makeMaterials(textures);
  const root = new THREE.Group();
  const turretYaw = new THREE.Group();
  const recoilGroup = new THREE.Group();
  const muzzlePoints = [];
  const spinGroups = []; // Supports 1 or 2 rotating 6-barrel clusters!

  // Dramatic military tier plinth & glowing rank badge ring for upgraded units (Lv.2 Cyan Steel, Lv.3 Golden Elite)
  if (level >= 2 && !options.isGhost) {
    const rOuter =
      unitTypeId === 'rifleman' || unitTypeId === 'shotgunner'
        ? 0.72
        : unitTypeId === 'himars_mlrs' || unitTypeId === 'm1a2_tank'
          ? 1.66
          : 1.18;
    const basePlate = new THREE.Mesh(
      new THREE.CylinderGeometry(rOuter * 0.96, rOuter * 1.04, 0.09, 8),
      level === 3 ? mats.heavyArmor : mats.concrete
    );
    basePlate.position.y = 0.045;
    basePlate.receiveShadow = true;
    root.add(basePlate);

    const ringMat = new THREE.MeshBasicMaterial({
      color: level === 3 ? '#fbbf24' : '#38bdf8',
      transparent: true,
      opacity: level === 3 ? 0.9 : 0.75,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(rOuter - 0.1, rOuter + 0.04, 32), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.095;
    root.add(ring);
  }

  if (unitTypeId === 'rifleman') {
    turretYaw.position.set(0, level >= 2 ? 0.08 : 0, 0);
    root.add(turretYaw);

    if (level === 1) {
      const soldier = buildModernSoldier(mats, 'standing', false);
      turretYaw.add(soldier);
      const gun = buildRifleMesh(mats, false, false);
      gun.position.set(0.08, 0.86, -0.26);
      recoilGroup.add(gun);
      const mp = new THREE.Object3D();
      mp.position.set(0.08, 0.88, -0.98);
      recoilGroup.add(mp);
      muzzlePoints.push(mp);
    } else if (level === 2) {
      // Lv.2: Sandbag cover + 2-man fireteam (Rifleman + M249 SAW Gunner!)
      addSandbagArc(root, mats.sandbag, 0.66, 5, 1);
      const s1 = buildModernSoldier(mats, 'kneeling', false);
      s1.position.set(-0.24, 0, 0.08);
      turretYaw.add(s1);
      const s2 = buildModernSoldier(mats, 'standing', false);
      s2.position.set(0.28, 0, 0.18);
      turretYaw.add(s2);

      const g1 = buildRifleMesh(mats, false, true);
      g1.position.set(-0.16, 0.64, -0.22);
      recoilGroup.add(g1);
      const g2 = buildRifleMesh(mats, true, false);
      g2.position.set(0.36, 0.86, -0.14);
      recoilGroup.add(g2);

      const mp1 = new THREE.Object3D();
      mp1.position.set(-0.16, 0.65, -1.12);
      const mp2 = new THREE.Object3D();
      mp2.position.set(0.36, 0.88, -1.0);
      recoilGroup.add(mp1, mp2);
      muzzlePoints.push(mp1, mp2);
    } else {
      // Lv.3: Special Forces 3-man Armored Squad behind reinforced double sandbags + tactical laser!
      addSandbagArc(root, mats.sandbag, 0.74, 6, 2);
      const positions = [
        { x: 0, z: -0.05, pose: 'kneeling', saw: true },
        { x: -0.38, z: 0.24, pose: 'standing', saw: false },
        { x: 0.38, z: 0.24, pose: 'standing', saw: false },
      ];
      positions.forEach((p) => {
        const sol = buildModernSoldier(mats, p.pose, true);
        sol.position.set(p.x, 0, p.z);
        turretYaw.add(sol);
        const gun = buildRifleMesh(mats, p.saw, !p.saw);
        const gy = p.pose === 'kneeling' ? 0.64 : 0.88;
        gun.position.set(p.x + 0.08, gy, p.z - 0.26);
        recoilGroup.add(gun);

        const mp = new THREE.Object3D();
        mp.position.set(p.x + 0.08, gy + 0.02, p.z - 1.12);
        recoilGroup.add(mp);
        muzzlePoints.push(mp);
      });
      const laser = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 4.5, 5), mats.laserRed);
      laser.rotation.x = Math.PI / 2;
      laser.position.set(0.08, 0.66, -3.2);
      recoilGroup.add(laser);
    }
    turretYaw.add(recoilGroup);
  } else if (unitTypeId === 'm2hb') {
    // Lv.1 Sandbag MG -> Lv.2 Armored Wing Shield + Assistant Gunner -> Lv.3 Twin-M2HB Steel Pillbox Turret!
    addSandbagArc(root, mats.sandbag, 0.98, 7, level >= 2 ? 3 : 2);

    const can1 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.2), mats.natoOlive);
    can1.position.set(0.62, 0.14, 0.25);
    can1.rotation.y = 0.35;
    root.add(can1);

    if (level >= 3) {
      // Heavy steel bunker turret housing for Lv.3
      const bunkerBase = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.88, 0.65, 8), mats.heavyArmor);
      bunkerBase.position.set(0, 0.36, -0.02);
      bunkerBase.castShadow = true;
      root.add(bunkerBase);
    } else {
      for (let i = 0; i < 3; i++) {
        const ang = i * ((Math.PI * 2) / 3) - Math.PI / 2;
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.9, 6), mats.parkerizedSteel);
        leg.position.set(Math.cos(ang) * 0.28, 0.38, Math.sin(ang) * 0.28 - 0.08);
        leg.rotation.z = Math.cos(ang) * 0.52;
        leg.rotation.x = -Math.sin(ang) * 0.52;
        root.add(leg);
      }
    }

    turretYaw.position.set(0, level >= 3 ? 0.92 : 0.82, -0.06);
    root.add(turretYaw);

    if (level < 3) {
      const gunner = buildModernSoldier(mats, 'kneeling', level >= 2);
      gunner.position.set(0, -0.74, 0.54);
      turretYaw.add(gunner);

      if (level === 2) {
        const loader = buildModernSoldier(mats, 'kneeling', false);
        loader.position.set(-0.5, -0.74, 0.36);
        loader.rotation.y = -0.35;
        turretYaw.add(loader);
      }
    } else {
      // Lv.3 Armored Unmanned Twin-M2HB Armored Turret Hood + Thermal Optics + Gold Trim
      const hood = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.56, 1.15), mats.eliteArmor);
      hood.castShadow = true;
      turretYaw.add(hood);

      const roofCap = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.14, 0.86), mats.gunMetal);
      roofCap.position.y = 0.34;
      turretYaw.add(roofCap);

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 0.2), mats.goldAccent);
      stripe.position.set(0, 0.22, 0.42);
      turretYaw.add(stripe);

      const opticBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.32), mats.parkerizedSteel);
      opticBox.position.set(0.32, 0.45, -0.2);
      turretYaw.add(opticBox);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.08, 12), mats.opticGlass);
      lens.position.set(0.32, 0.45, -0.37);
      lens.rotation.y = Math.PI;
      turretYaw.add(lens);
    }

    const barrelOffsets = level >= 3 ? [-0.22, 0.22] : [0];
    barrelOffsets.forEach((bx) => {
      const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.22, 0.78), mats.parkerizedSteel);
      receiver.position.set(bx, 0, 0);
      receiver.castShadow = true;
      recoilGroup.add(receiver);

      const jacket = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.06, 0.4, 10), mats.gunMetal);
      jacket.rotation.x = Math.PI / 2;
      jacket.position.set(bx, 0.02, -0.58);
      recoilGroup.add(jacket);

      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.04, level >= 3 ? 1.2 : 0.98, 10), mats.parkerizedSteel);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(bx, 0.02, level >= 3 ? -1.18 : -1.08);
      barrel.castShadow = true;
      recoilGroup.add(barrel);

      const hider = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.032, 0.16, 8), mats.gunMetal);
      hider.rotation.x = Math.PI / 2;
      hider.position.set(bx, 0.02, level >= 3 ? -1.8 : -1.58);
      recoilGroup.add(hider);

      const mp = new THREE.Object3D();
      mp.position.set(bx, 0.02, level >= 3 ? -1.92 : -1.68);
      recoilGroup.add(mp);
      muzzlePoints.push(mp);
    });

    // Side ammo boxes + brass feed belts
    const ammoSides = level >= 3 ? [-0.66, 0.66] : [-0.24];
    ammoSides.forEach((ax) => {
      const sideBox = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, 0.34), mats.natoOlive);
      sideBox.position.set(ax, -0.04, -0.04);
      recoilGroup.add(sideBox);
      const belt = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 0.14), mats.brass);
      belt.position.set(ax * 0.65, 0.04, -0.04);
      recoilGroup.add(belt);
    });

    // Armored gun shield (expands with wing plates at Lv.2)
    if (level < 3) {
      const shieldW = level >= 2 ? 0.98 : 0.56;
      const shield = new THREE.Mesh(new THREE.BoxGeometry(shieldW, 0.5, 0.06), level >= 2 ? mats.heavyArmor : mats.natoOlive);
      shield.position.set(0, 0.1, -0.34);
      shield.castShadow = true;
      recoilGroup.add(shield);
    }
    turretYaw.add(recoilGroup);
  } else if (unitTypeId === 'm82_sniper') {
    // Lv.1 Barrett Nest -> Lv.2 Camo Sandbags + Spotter -> Lv.3 Detailed Elevated 20mm Anti-Materiel Sniper Watchtower & Camo Canopy!
    if (level >= 3) {
      // Sandbag skirt around tower base + stepped concrete foundation with 4 angled steel corner buttresses
      addSandbagArc(root, mats.sandbag, 1.12, 7, 1);

      const foundation = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.24, 1.68), mats.parkerizedSteel);
      foundation.position.y = 0.12;
      foundation.castShadow = true;
      root.add(foundation);

      const towerCore = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.72, 1.48), mats.concrete);
      towerCore.position.y = 0.56;
      towerCore.castShadow = true;
      towerCore.receiveShadow = true;
      root.add(towerCore);

      // 4 angled steel I-beam corner struts + recessed armor panels
      for (const sx of [-0.74, 0.74]) {
        for (const sz of [-0.74, 0.74]) {
          const strut = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.88, 0.14), mats.parkerizedSteel);
          strut.position.set(sx, 0.52, sz);
          root.add(strut);
        }
      }

      // Rear steel climbing ladder with rungs
      for (const lx of [-0.18, 0.18]) {
        const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.92, 6), mats.gunMetal);
        rail.position.set(lx, 0.48, 0.78);
        root.add(rail);
      }
      for (let r = 0; r < 4; r++) {
        const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.36, 6), mats.gunMetal);
        rung.rotation.z = Math.PI / 2;
        rung.position.set(0, 0.2 + r * 0.22, 0.78);
        root.add(rung);
      }

      // Upper steel platform deck + angled ballistic steel gun-shield parapet with firing embrasure!
      const deck = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.1, 1.72), mats.parkerizedSteel);
      deck.position.y = 0.94;
      root.add(deck);

      // Left & right armored parapet wings framing central sniper embrasure
      for (const px of [-0.56, 0.56]) {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.46, 0.12), mats.eliteArmor);
        wing.position.set(px, 1.2, -0.78);
        wing.castShadow = true;
        root.add(wing);
      }
      const lowSill = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.24, 0.14), mats.heavyArmor);
      lowSill.position.set(0, 1.09, -0.78);
      root.add(lowSill);

      // Side ballistic shield plates + ammo box on platform
      for (const sx of [-0.82, 0.82]) {
        const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.4, 1.48), mats.heavyArmor);
        sideWall.position.set(sx, 1.18, -0.02);
        root.add(sideWall);
      }

      // Tactical camo canopy frame (4 corner steel posts + angled sloped camo sunshade awning + anemometer wind mast!)
      for (const cx of [-0.78, 0.78]) {
        for (const cz of [-0.74, 0.74]) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 1.28, 6), mats.parkerizedSteel);
          post.position.set(cx, 1.62, cz);
          root.add(post);
        }
      }
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.06, 1.78), mats.natoOlive);
      canopy.position.set(0, 2.26, 0.02);
      canopy.rotation.x = 0.06;
      canopy.castShadow = true;
      root.add(canopy);
      const canopyTrim = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.07, 0.14), mats.goldAccent);
      canopyTrim.position.set(0, 2.21, -0.84);
      root.add(canopyTrim);

      // Tactical wind/ballistic weather mast & comms whip on canopy corner
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.022, 0.75, 6), mats.gunMetal);
      mast.position.set(-0.76, 2.6, 0.68);
      root.add(mast);
      const sensorHead = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), mats.opticGlass);
      sensorHead.position.set(-0.76, 2.98, 0.68);
      root.add(sensorHead);
    } else {
      const matBase = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 1.55), mats.desertTan);
      matBase.position.y = 0.04;
      root.add(matBase);
      addSandbagArc(root, mats.sandbag, 0.74, 5, level >= 2 ? 2 : 1);
    }

    // Spotter with tripod-mounted laser rangefinder & ballistic computer at Lv.2+
    if (level >= 2) {
      const spotterY = level >= 3 ? 0.99 : 0.08;
      const spotter = buildModernSoldier(mats, 'kneeling', level >= 3);
      spotter.position.set(-0.46, spotterY, 0.18);
      root.add(spotter);

      const rfStand = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.56, 6), mats.parkerizedSteel);
      rfStand.position.set(-0.46, spotterY + 0.28, -0.34);
      root.add(rfStand);
      const rangeFinder = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.3), mats.parkerizedSteel);
      rangeFinder.position.set(-0.46, spotterY + 0.6, -0.36);
      root.add(rangeFinder);
      const rfLens = new THREE.Mesh(new THREE.CircleGeometry(0.055, 10), mats.opticGlass);
      rfLens.position.set(-0.46, spotterY + 0.6, -0.52);
      rfLens.rotation.y = Math.PI;
      root.add(rfLens);
    }

    turretYaw.position.set(level >= 2 ? 0.18 : 0, level >= 3 ? 1.52 : 0.68, -0.05);
    root.add(turretYaw);

    const sniper = buildModernSoldier(mats, 'kneeling', level >= 3);
    sniper.position.set(0.06, -0.54, 0.42);
    turretYaw.add(sniper);

    const is20mm = level >= 3;
    const rec = new THREE.Mesh(
      new THREE.BoxGeometry(is20mm ? 0.19 : 0.11, is20mm ? 0.24 : 0.16, is20mm ? 1.15 : 0.88),
      mats.parkerizedSteel
    );
    rec.castShadow = true;
    recoilGroup.add(rec);

    // Recoil hydraulic buffer sleeve & heavy bipod on Lv.3 20mm Anti-Materiel Cannon
    if (is20mm) {
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.72, 10), mats.eliteArmor);
      sleeve.rotation.x = Math.PI / 2;
      sleeve.position.set(0, -0.02, -0.78);
      recoilGroup.add(sleeve);
      for (const bx of [-0.18, 0.18]) {
        const bp = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.42, 6), mats.gunMetal);
        bp.position.set(bx, -0.22, -0.68);
        bp.rotation.z = bx < 0 ? 0.32 : -0.32;
        recoilGroup.add(bp);
      }
    }

    const mag = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.28, 0.26), mats.gunMetal);
    mag.position.set(is20mm ? 0.14 : 0, is20mm ? -0.04 : -0.18, -0.12);
    if (is20mm) mag.rotation.z = -0.7; // iconic side-feed 20mm magazine!
    recoilGroup.add(mag);

    const scopeTube = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.036, 0.62, 10), mats.mattePolymer);
    scopeTube.rotation.x = Math.PI / 2;
    scopeTube.position.set(0, is20mm ? 0.21 : 0.14, -0.04);
    recoilGroup.add(scopeTube);

    const scopeObj = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.044, 0.16, 10), mats.opticGlass);
    scopeObj.rotation.x = Math.PI / 2;
    scopeObj.position.set(0, is20mm ? 0.21 : 0.14, -0.35);
    recoilGroup.add(scopeObj);

    const barrelLen = is20mm ? 1.88 : level === 2 ? 1.4 : 1.18;
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(is20mm ? 0.044 : 0.026, is20mm ? 0.056 : 0.034, barrelLen, 10),
      mats.gunMetal
    );
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.02, -0.46 - barrelLen / 2);
    barrel.castShadow = true;
    recoilGroup.add(barrel);

    // Massive dual-chamber arrowhead muzzle brake
    const brake = new THREE.Mesh(new THREE.BoxGeometry(is20mm ? 0.28 : 0.16, is20mm ? 0.14 : 0.08, 0.3), mats.parkerizedSteel);
    brake.position.set(0, 0.02, -0.52 - barrelLen);
    recoilGroup.add(brake);

    if (level >= 2) {
      const laser = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 7.5, 5), mats.laserRed);
      laser.rotation.x = Math.PI / 2;
      laser.position.set(0, 0.08, -4.6);
      recoilGroup.add(laser);
    }

    const mp = new THREE.Object3D();
    mp.position.set(0, 0.02, -0.74 - barrelLen);
    recoilGroup.add(mp);
    muzzlePoints.push(mp);
    turretYaw.add(recoilGroup);
  } else if (unitTypeId === 'm134_minigun') {
    // Lv.1 Single 6-Barrel Pedestal -> Lv.2 Heavy Shield Twin-Drum -> Lv.3 Detailed Land-Based C-RAM Phalanx CIWS Twin-12-Barrel Defense Turret!
    const pedBase = new THREE.Mesh(
      new THREE.CylinderGeometry(level >= 3 ? 0.88 : 0.68, level >= 3 ? 1.08 : 0.9, level >= 3 ? 0.44 : 0.34, 8),
      level >= 3 ? mats.heavyArmor : mats.parkerizedSteel
    );
    pedBase.position.y = level >= 3 ? 0.24 : 0.18;
    pedBase.castShadow = true;
    root.add(pedBase);

    // 4 splayed hydraulic leveling outrigger legs + steel foot pads for Lv.3 C-RAM CIWS!
    if (level >= 3) {
      for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.85), mats.parkerizedSteel);
        strut.position.set(Math.cos(ang) * 0.98, 0.2, Math.sin(ang) * 0.98);
        strut.rotation.y = -ang + Math.PI / 2;
        root.add(strut);
        const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.1, 8), mats.gunMetal);
        pad.position.set(Math.cos(ang) * 1.32, 0.06, Math.sin(ang) * 1.32);
        root.add(pad);
      }
      // Bolted front power control cabinet + cooling grille on pedestal
      const pwrBox = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.42, 0.34), mats.parkerizedSteel);
      pwrBox.position.set(0, 0.42, 0.88);
      root.add(pwrBox);
    }

    const column = new THREE.Mesh(new THREE.CylinderGeometry(level >= 3 ? 0.44 : 0.24, level >= 3 ? 0.56 : 0.32, 0.66, 12), mats.parkerizedSteel);
    column.position.y = 0.62;
    root.add(column);

    // Slewing bearing gear ring at turret base
    if (level >= 3) {
      const slewRing = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.68, 0.12, 16), mats.gunMetal);
      slewRing.position.y = 0.86;
      root.add(slewRing);
    }

    const drumSides = level >= 2 ? [-0.66, 0.66] : [-0.56];
    drumSides.forEach((dx) => {
      const ammoDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.52, 14), mats.natoOlive);
      ammoDrum.position.set(dx, 0.46, 0.14);
      ammoDrum.castShadow = true;
      root.add(ammoDrum);
      if (level >= 3) {
        // Armored brass ammo feed chute rising from drum to turret breech
        const chute = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.55, 0.22), mats.brass);
        chute.position.set(dx * 0.84, 0.82, 0.05);
        chute.rotation.z = dx > 0 ? 0.28 : -0.28;
        root.add(chute);
      }
    });

    turretYaw.position.set(0, level >= 3 ? 1.18 : 1.04, 0);
    root.add(turretYaw);

    if (level >= 3) {
      // Sculpted Angular C-RAM Phalanx CIWS Armored Trunnion & Sensor Suite (NO plain square box!)
      const coreChassis = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.62, 1.24), mats.eliteArmor);
      coreChassis.castShadow = true;
      turretYaw.add(coreChassis);

      // Sloped side armored trunnion sponsons + heat-sink cooling louvers at rear
      for (const sx of [-1, 1]) {
        const sponson = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.52, 0.96), mats.heavyArmor);
        sponson.position.set(sx * 0.58, -0.02, -0.05);
        sponson.castShadow = true;
        turretYaw.add(sponson);

        const bevel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.55), mats.parkerizedSteel);
        bevel.position.set(sx * 0.58, 0.28, -0.1);
        bevel.rotation.z = sx * -0.45;
        turretYaw.add(bevel);
      }

      // Rear ribbed cooling radiator + gold elite identification band
      const rearCooler = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.46, 0.22), mats.mattePolymer);
      rearCooler.position.set(0, 0, 0.68);
      turretYaw.add(rearCooler);
      const cTrim = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.09, 0.22), mats.goldAccent);
      cTrim.position.set(0, 0.22, 0.46);
      turretYaw.add(cTrim);

      // Side-mounted FLIR Electro-Optical Tracking Gimbal with glowing cyan lens!
      const flirArm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.24), mats.parkerizedSteel);
      flirArm.position.set(0.84, 0.2, -0.25);
      turretYaw.add(flirArm);
      const flirBall = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), mats.gunMetal);
      flirBall.position.set(0.92, 0.22, -0.35);
      turretYaw.add(flirBall);
      const flirLens = new THREE.Mesh(new THREE.CircleGeometry(0.095, 12), mats.opticGlass);
      flirLens.position.set(0.92, 0.22, -0.53);
      flirLens.rotation.y = Math.PI;
      turretYaw.add(flirLens);

      // Multi-part Iconic Phalanx White Tracking Radome (Stepped steel collar + sensor band + white dome + antenna!)
      const domeCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.18, 16), mats.parkerizedSteel);
      domeCollar.position.set(0, 0.38, 0.05);
      turretYaw.add(domeCollar);
      const domeCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.38, 0.68, 16), mats.ciwsDome);
      domeCyl.position.set(0, 0.78, 0.05);
      domeCyl.castShadow = true;
      turretYaw.add(domeCyl);
      const domeBand = new THREE.Mesh(new THREE.CylinderGeometry(0.385, 0.385, 0.08, 16), mats.goldAccent);
      domeBand.position.set(0, 0.62, 0.05);
      turretYaw.add(domeBand);
      const domeTop = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mats.ciwsDome);
      domeTop.position.set(0, 1.12, 0.05);
      turretYaw.add(domeTop);

      // Whip IFF antenna beside radome
      const iffAnt = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.85, 5), mats.parkerizedSteel);
      iffAnt.position.set(-0.56, 0.78, 0.42);
      turretYaw.add(iffAnt);
    } else {
      const shield = new THREE.Mesh(
        new THREE.BoxGeometry(level >= 2 ? 1.12 : 0.86, level >= 2 ? 0.7 : 0.56, 0.07),
        level >= 2 ? mats.heavyArmor : mats.natoOlive
      );
      shield.position.set(0, 0.1, -0.22);
      shield.castShadow = true;
      recoilGroup.add(shield);
    }

    const clusterOffsets = level >= 3 ? [-0.42, 0.42] : [0];
    const barrelLen = level >= 3 ? 1.72 : level === 2 ? 1.46 : 1.28;
    const bGeo = new THREE.CylinderGeometry(0.024, 0.024, barrelLen, 6);

    clusterOffsets.forEach((cx) => {
      const motorHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.76, 12), mats.parkerizedSteel);
      motorHousing.rotation.x = Math.PI / 2;
      motorHousing.position.set(cx, 0, 0);
      motorHousing.castShadow = true;
      recoilGroup.add(motorHousing);

      const sg = new THREE.Group();
      sg.position.set(cx, 0, -0.38);
      for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI * 2) / 6;
        const b = new THREE.Mesh(bGeo, mats.gunMetal);
        b.rotation.x = Math.PI / 2;
        b.position.set(Math.cos(ang) * 0.098, Math.sin(ang) * 0.098, -barrelLen / 2);
        b.castShadow = true;
        sg.add(b);
      }
      for (const cz of [-barrelLen * 0.35, -barrelLen * 0.68, -barrelLen * 0.94]) {
        const clamp = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.075, 12), mats.parkerizedSteel);
        clamp.rotation.x = Math.PI / 2;
        clamp.position.set(0, 0, cz);
        sg.add(clamp);
      }
      recoilGroup.add(sg);
      spinGroups.push(sg);

      const mp = new THREE.Object3D();
      mp.position.set(cx, 0, -0.46 - barrelLen);
      recoilGroup.add(mp);
      muzzlePoints.push(mp);
    });
    turretYaw.add(recoilGroup);
  } else if (unitTypeId === 'm777_howitzer') {
    // Lv.1 Towed M777 -> Lv.2 Shielded M777 -> Lv.3 Ultra-Detailed Open-Carriage M777ER 52-Caliber Heavy Field Howitzer Battery (NO enclosed shell!)
    const isLv3 = level >= 3;
    const carMat = isLv3 ? mats.eliteArmor : level === 2 ? mats.heavyArmor : mats.natoOlive;

    // Lv.3 Fortified Sandbag Gun-Pit Arc around outer perimeter
    if (isLv3) {
      addSandbagArc(root, mats.sandbag, 1.62, 9, 1);
    }

    turretYaw.position.set(0, level >= 2 ? 0.08 : 0, 0);
    root.add(turretYaw);

    // Central titanium carriage hub + steel ground-firing baseplate
    const basePlate = new THREE.Mesh(
      new THREE.CylinderGeometry(isLv3 ? 0.78 : 0.56, isLv3 ? 0.92 : 0.65, 0.14, 8),
      mats.parkerizedSteel
    );
    basePlate.position.set(0, 0.08, 0.12);
    turretYaw.add(basePlate);

    const carriageHub = new THREE.Mesh(
      new THREE.BoxGeometry(isLv3 ? 1.18 : 0.98, isLv3 ? 0.44 : 0.38, isLv3 ? 1.08 : 0.94),
      carMat
    );
    carriageHub.position.set(0, 0.52, 0.14);
    carriageHub.castShadow = true;
    turretYaw.add(carriageHub);

    // Open 4-Leg Split-Trail Artillery Carriage (Rear heavy trails + serrated earth spades + front hydraulic stabilizers!)
    for (const sx of [-1, 1]) {
      const trailLen = isLv3 ? 2.25 : 1.85;
      const trail = new THREE.Mesh(new THREE.BoxGeometry(isLv3 ? 0.22 : 0.18, isLv3 ? 0.22 : 0.18, trailLen), carMat);
      trail.position.set(sx * (isLv3 ? 0.84 : 0.72), 0.26, isLv3 ? 1.2 : 1.02);
      trail.rotation.y = sx * -0.44;
      trail.rotation.x = -0.14;
      trail.castShadow = true;
      turretYaw.add(trail);

      // Heavy steel earth-anchor spade dug into ground at end of each trail
      const spade = new THREE.Mesh(new THREE.BoxGeometry(isLv3 ? 0.48 : 0.36, isLv3 ? 0.42 : 0.32, 0.15), mats.parkerizedSteel);
      spade.position.set(sx * (isLv3 ? 1.32 : 1.1), 0.16, isLv3 ? 2.15 : 1.82);
      spade.rotation.x = 0.25;
      turretYaw.add(spade);

      // Front hydro-pneumatic stabilizer legs
      const fLeg = new THREE.Mesh(new THREE.BoxGeometry(isLv3 ? 0.19 : 0.16, isLv3 ? 0.19 : 0.16, isLv3 ? 1.24 : 1.05), carMat);
      fLeg.position.set(sx * (isLv3 ? 0.72 : 0.62), 0.22, isLv3 ? -0.68 : -0.58);
      fLeg.rotation.y = sx * 0.44;
      fLeg.castShadow = true;
      turretYaw.add(fLeg);

      if (isLv3) {
        const fFoot = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.1, 0.36), mats.parkerizedSteel);
        fFoot.position.set(sx * 1.04, 0.06, -1.16);
        turretYaw.add(fFoot);
      }

      // Large pneumatic artillery wheels (dual-hub heavy off-road tires on Lv.3!)
      const wheel = buildMilitaryWheel(mats, isLv3 ? 0.5 : 0.44, isLv3 ? 0.28 : 0.24);
      wheel.position.set(sx * (isLv3 ? 1.04 : 0.88), isLv3 ? 0.5 : 0.44, 0.08);
      turretYaw.add(wheel);

      if (isLv3) {
        // Suspension hydraulic strut + steel wheel mudguard
        const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.42, 8), mats.gunMetal);
        strut.position.set(sx * 0.82, 0.62, 0.08);
        strut.rotation.z = sx * 0.5;
        turretYaw.add(strut);
      }
    }

    // Open Artillery Shield Wings (split angled ballistic plates with central ordnance cutout — NOT an enclosed box!)
    if (level >= 2) {
      const wingW = isLv3 ? 0.66 : 0.56;
      const wingH = isLv3 ? 1.0 : 0.86;
      for (const sx of [-1, 1]) {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(wingW, wingH, 0.08), carMat);
        wing.position.set(sx * (isLv3 ? 0.62 : 0.52), isLv3 ? 0.98 : 0.9, -0.44);
        wing.rotation.y = sx * -0.22;
        wing.rotation.x = -0.14;
        wing.castShadow = true;
        turretYaw.add(wing);

        if (isLv3) {
          const trim = new THREE.Mesh(new THREE.BoxGeometry(wingW + 0.03, 0.08, 0.1), mats.goldAccent);
          trim.position.set(sx * 0.62, 1.4, -0.49);
          trim.rotation.y = sx * -0.22;
          turretYaw.add(trim);
        }
      }
    }

    // Exposed Open Gunner Controls: Toothed Elevation Sector Arcs + Handwheel + Panoramic Dial Sight (Lv.3)
    if (isLv3) {
      for (const sx of [-0.46, 0.46]) {
        const arc = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.045, 6, 12, Math.PI * 0.65), mats.brass);
        arc.rotation.y = Math.PI / 2;
        arc.position.set(sx, 0.82, 0.05);
        turretYaw.add(arc);
      }
      // Gunner's panoramic optical dial sight on left + crank handwheel
      const sightPost = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.52, 8), mats.parkerizedSteel);
      sightPost.position.set(-0.58, 1.14, 0.02);
      turretYaw.add(sightPost);
      const sightHead = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.22), mats.gunMetal);
      sightHead.position.set(-0.58, 1.44, -0.02);
      turretYaw.add(sightHead);
      const sightLens = new THREE.Mesh(new THREE.CircleGeometry(0.055, 10), mats.opticGlass);
      sightLens.position.set(-0.58, 1.44, -0.14);
      sightLens.rotation.y = Math.PI;
      turretYaw.add(sightLens);

      const handwheel = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.022, 6, 12), mats.parkerizedSteel);
      handwheel.rotation.y = Math.PI / 2;
      handwheel.position.set(-0.58, 0.84, 0.28);
      turretYaw.add(handwheel);

      // Digital fire-control radar/telemetry tablet box on right trunnion
      const fcsBox = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.26, 0.16), mats.parkerizedSteel);
      fcsBox.position.set(0.58, 1.06, 0.08);
      turretYaw.add(fcsBox);
      const fcsScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.16), mats.opticGlass);
      fcsScreen.position.set(0.58, 1.06, 0.17);
      turretYaw.add(fcsScreen);
    }

    // Artillery Crew & Stacked Gleaming Brass 155mm Shells + Propellant Canisters
    const crew1 = buildModernSoldier(mats, 'standing', level >= 2);
    crew1.position.set(isLv3 ? 1.06 : 0.96, 0, 0.72);
    crew1.rotation.y = -0.32;
    turretYaw.add(crew1);

    if (level >= 2) {
      const crew2 = buildModernSoldier(mats, 'kneeling', isLv3);
      crew2.position.set(isLv3 ? -1.04 : -0.96, 0, 0.64);
      crew2.rotation.y = 0.38;
      turretYaw.add(crew2);

      // Ammo pallet & gleaming 155mm brass artillery rounds (2x3 rack at Lv.3!)
      const pallet = new THREE.Mesh(new THREE.BoxGeometry(isLv3 ? 0.72 : 0.56, 0.08, isLv3 ? 0.54 : 0.34), mats.parkerizedSteel);
      pallet.position.set(-1.18, 0.04, 1.12);
      turretYaw.add(pallet);

      const shellCols = isLv3 ? 4 : 3;
      const shellRows = isLv3 ? 2 : 1;
      for (let sr = 0; sr < shellRows; sr++) {
        for (let sc = 0; sc < shellCols; sc++) {
          const sx = -1.42 + sc * 0.16;
          const sz = 1.02 + sr * 0.18;
          const shellBody = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 0.44, 8), mats.brass);
          shellBody.position.set(sx, 0.3, sz);
          turretYaw.add(shellBody);
          const shellTip = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.16, 8), mats.parkerizedSteel);
          shellTip.position.set(sx, 0.58, sz);
          turretYaw.add(shellTip);
        }
      }
    }
    if (isLv3) {
      // Third crew member (artillery battery commander standing behind trails with comms pack)
      const crew3 = buildModernSoldier(mats, 'standing', true);
      crew3.position.set(0.28, 0, 1.48);
      crew3.rotation.y = -0.12;
      turretYaw.add(crew3);
    }

    // Elevated Open 155mm Ordnance Assembly (Exposed Breech, Hydraulic Rammer, Quad Recuperators, Long 52-Caliber Barrel & Slotted Muzzle Brake!)
    const pitchMount = new THREE.Group();
    pitchMount.position.set(0, isLv3 ? 0.94 : 0.84, 0.05);
    pitchMount.rotation.x = isLv3 ? 0.29 : 0.26;
    turretYaw.add(pitchMount);

    // Exposed heavy steel breechblock + rear loading tray
    const breech = new THREE.Mesh(new THREE.BoxGeometry(isLv3 ? 0.56 : 0.46, isLv3 ? 0.5 : 0.42, isLv3 ? 1.12 : 0.95), carMat);
    breech.castShadow = true;
    recoilGroup.add(breech);

    if (isLv3) {
      const breechRing = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.24, 10), mats.parkerizedSteel);
      breechRing.rotation.x = Math.PI / 2;
      breechRing.position.set(0, 0.04, 0.62);
      recoilGroup.add(breechRing);

      const loadTray = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.62), mats.gunMetal);
      loadTray.position.set(0, -0.14, 0.85);
      recoilGroup.add(loadTray);
    }

    // Dual (or Quad on Lv.3!) hydro-pneumatic recoil & recuperator cylinders flanking barrel
    const hydOffsets = isLv3
      ? [
          [-0.3, 0.14],
          [0.3, 0.14],
          [-0.26, -0.1],
          [0.26, -0.1],
        ]
      : [
          [-0.26, 0.02],
          [0.26, 0.02],
        ];
    hydOffsets.forEach(([hx, hy]) => {
      const hyd = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.085, isLv3 ? 1.72 : 1.38, 10), mats.gunMetal);
      hyd.rotation.x = Math.PI / 2;
      hyd.position.set(hx, hy, isLv3 ? -0.82 : -0.68);
      hyd.castShadow = true;
      recoilGroup.add(hyd);
    });

    // Long 155mm stepped rifled steel ordnance barrel (52-caliber extra-long tube at Lv.3!)
    const barrelLen = isLv3 ? 3.85 : level === 2 ? 3.05 : 2.75;
    const mainTube = new THREE.Mesh(
      new THREE.CylinderGeometry(isLv3 ? 0.105 : 0.095, isLv3 ? 0.165 : 0.14, barrelLen, 14),
      mats.parkerizedSteel
    );
    mainTube.rotation.x = Math.PI / 2;
    mainTube.position.set(0, 0.04, -0.4 - barrelLen / 2);
    mainTube.castShadow = true;
    recoilGroup.add(mainTube);

    if (isLv3) {
      // Mid-barrel thermal jacket collar + fume evacuator + muzzle reference sensor
      const evac = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.62, 14), carMat);
      evac.rotation.x = Math.PI / 2;
      evac.position.set(0, 0.04, -2.05);
      recoilGroup.add(evac);
    }

    // Heavy slotted multi-baffle artillery muzzle brake (twin-stage triple-baffle brake at Lv.3!)
    const mBrake = new THREE.Mesh(
      new THREE.BoxGeometry(isLv3 ? 0.44 : 0.32, isLv3 ? 0.28 : 0.22, isLv3 ? 0.62 : 0.44),
      mats.gunMetal
    );
    mBrake.position.set(0, 0.04, -0.48 - barrelLen);
    mBrake.castShadow = true;
    recoilGroup.add(mBrake);

    if (isLv3) {
      // Visible dark side blast vents cut across muzzle brake
      for (const vz of [-0.34, -0.58]) {
        const vent = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.15, 0.09), mats.mattePolymer);
        vent.position.set(0, 0.04, vz - barrelLen);
        recoilGroup.add(vent);
      }
    }

    const mp = new THREE.Object3D();
    mp.position.set(0, 0.04, -0.84 - barrelLen);
    recoilGroup.add(mp);
    muzzlePoints.push(mp);
    pitchMount.add(recoilGroup);
  } else if (unitTypeId === 'himars_mlrs') {
    // Lv.1 6x6 HIMARS -> Lv.2 Armored 8-Tube -> Lv.3 8x8 12-Tube Heavy Missile Carrier (Ultra-Detailed Military Truck!)
    const truckColor = level >= 3 ? mats.eliteArmor : level === 2 ? mats.heavyArmor : mats.desertTan;
    const is8x8 = level >= 3;
    const frameLen = is8x8 ? 3.85 : 3.35;
    const halfW = is8x8 ? 0.92 : 0.8;

    // Steel ladder chassis frame + rear hydraulic outrigger stabilizer legs
    const frame = new THREE.Mesh(new THREE.BoxGeometry(is8x8 ? 1.56 : 1.36, 0.28, frameLen), mats.parkerizedSteel);
    frame.position.set(0, 0.56, 0);
    frame.castShadow = true;
    root.add(frame);

    // Side fuel tank & battery box mounted between axles
    const fuelTank = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.82, 10), mats.gunMetal);
    fuelTank.rotation.x = Math.PI / 2;
    fuelTank.position.set(-halfW + 0.05, 0.5, -0.25);
    root.add(fuelTank);
    const battBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.3, 0.65), mats.parkerizedSteel);
    battBox.position.set(halfW - 0.05, 0.5, -0.25);
    root.add(battBox);

    // Deployed hydraulic leveling jacks at rear corners
    for (const sx of [-1, 1]) {
      const jack = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.6, 8), mats.gunMetal);
      jack.position.set(sx * (halfW + 0.14), 0.3, frameLen / 2 - 0.15);
      root.add(jack);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.28), mats.parkerizedSteel);
      foot.position.set(sx * (halfW + 0.14), 0.04, frameLen / 2 - 0.15);
      root.add(foot);
    }

    // Off-road military wheels + curved wheel mudguards
    const axles = is8x8 ? [-1.35, -0.48, 0.58, 1.44] : [-1.1, 0.48, 1.3];
    for (const tz of axles) {
      for (const sx of [-halfW, halfW]) {
        const w = buildMilitaryWheel(mats, 0.4, 0.26);
        w.position.set(sx, 0.4, tz);
        root.add(w);
        const fender = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.07, 0.86), truckColor);
        fender.position.set(sx, 0.86, tz);
        root.add(fender);
      }
    }

    // Detailed FMTV Armored Forward Cab (sloped hood, windshield mullions, side mirrors, bullbar, headlights, spare wheel!)
    const cabZ = is8x8 ? -1.24 : -1.04;
    const cabW = is8x8 ? 1.72 : 1.5;
    const cab = new THREE.Mesh(new THREE.BoxGeometry(cabW, 0.98, 1.16), truckColor);
    cab.position.set(0, 1.2, cabZ);
    cab.castShadow = true;
    root.add(cab);

    // Split armored windshield + center pillar
    for (const wx of [-cabW * 0.22, cabW * 0.22]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(cabW * 0.38, 0.34, 0.06), mats.glassCab);
      win.position.set(wx, 1.38, cabZ - 0.58);
      root.add(win);
    }

    // Front steel bullbar brush-guard + glowing amber/white headlights
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(cabW + 0.14, 0.26, 0.24), mats.parkerizedSteel);
    bumper.position.set(0, 0.72, cabZ - 0.64);
    root.add(bumper);
    const grille = new THREE.Mesh(new THREE.BoxGeometry(cabW * 0.66, 0.3, 0.08), mats.mattePolymer);
    grille.position.set(0, 0.98, cabZ - 0.59);
    root.add(grille);
    for (const hx of [-cabW * 0.38, cabW * 0.38]) {
      const hl = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.12, 0.08),
        new THREE.MeshBasicMaterial({ color: '#fef3c7' })
      );
      hl.position.set(hx, 0.95, cabZ - 0.6);
      root.add(hl);
      // Side mirrors
      const mir = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.06), mats.parkerizedSteel);
      mir.position.set(Math.sign(hx) * (cabW / 2 + 0.12), 1.36, cabZ - 0.36);
      root.add(mir);
    }

    // Spare tire mounted vertically behind cab + whip antenna
    const spare = buildMilitaryWheel(mats, 0.36, 0.22);
    spare.rotation.y = Math.PI / 2;
    spare.position.set(-cabW * 0.32, 1.15, cabZ + 0.72);
    root.add(spare);

    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.02, 1.5, 5), mats.parkerizedSteel);
    ant.position.set(cabW * 0.42, 2.4, cabZ + 0.35);
    root.add(ant);

    if (level >= 2) {
      const roofDish = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.16, 12), mats.parkerizedSteel);
      roofDish.position.set(0, 1.78, cabZ);
      root.add(roofDish);
      if (is8x8) {
        const scanner = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.26, 0.16), mats.goldAccent);
        scanner.position.set(0, 2.0, cabZ);
        root.add(scanner);
      }
    }

    // Rear Rotating Steel Turntable + Elevated Hydraulic Cradle + Detailed Recessed Missile Pod!
    turretYaw.position.set(0, 0.95, is8x8 ? 0.78 : 0.68);
    root.add(turretYaw);

    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.76, 0.34, 12), mats.parkerizedSteel);
    pedestal.position.y = 0.06;
    turretYaw.add(pedestal);

    // Side elevation support arms + hydraulic pistons
    for (const sx of [-0.62, 0.62]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.62, 0.85), mats.gunMetal);
      arm.position.set(sx, 0.36, 0.1);
      turretYaw.add(arm);
    }

    const podWrap = new THREE.Group();
    podWrap.position.set(0, 0.64, 0);
    podWrap.rotation.x = 0.46;
    turretYaw.add(podWrap);

    const podW = is8x8 ? 1.74 : level === 2 ? 1.4 : 1.12;
    const podH = is8x8 ? 1.08 : 0.78;
    const podLen = is8x8 ? 2.45 : 2.02;

    const launcherBox = new THREE.Mesh(new THREE.BoxGeometry(podW, podH, podLen), truckColor);
    launcherBox.castShadow = true;
    recoilGroup.add(launcherBox);

    // External reinforced armor ribs & lifting lugs along rocket pod
    for (let r = -1; r <= 1; r++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(podW + 0.09, podH + 0.07, 0.14), mats.parkerizedSteel);
      rib.position.set(0, 0, r * (podLen * 0.34));
      recoilGroup.add(rib);
    }
    if (is8x8) {
      const topStripe = new THREE.Mesh(new THREE.BoxGeometry(podW * 0.9, 0.07, 0.3), mats.goldAccent);
      topStripe.position.set(0, podH / 2 + 0.04, 0.45);
      recoilGroup.add(topStripe);
    }

    // Rear blast exhaust port plate
    const rearPort = new THREE.Mesh(new THREE.BoxGeometry(podW * 0.88, podH * 0.82, 0.08), mats.mattePolymer);
    rearPort.position.set(0, 0, podLen / 2 + 0.03);
    recoilGroup.add(rearPort);

    // Recessed deep dark 227mm launch tubes with visible conical GMLRS missile warheads peeking inside!
    const rows = is8x8 ? 3 : 2;
    const cols = is8x8 ? 4 : level === 2 ? 4 : 3;
    const tubeGeo = new THREE.CylinderGeometry(0.115, 0.115, 0.18, 10);
    const warheadGeo = new THREE.ConeGeometry(0.085, 0.24, 10);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const tx = (c / (cols - 1) - 0.5) * (podW - 0.34);
        const ty = (r / (rows - 1) - 0.5) * (podH - 0.32);
        const tube = new THREE.Mesh(tubeGeo, mats.mattePolymer);
        tube.rotation.x = Math.PI / 2;
        tube.position.set(tx, ty, -podLen / 2 - 0.04);
        recoilGroup.add(tube);

        const nose = new THREE.Mesh(warheadGeo, mats.brass);
        nose.rotation.x = -Math.PI / 2;
        nose.position.set(tx, ty, -podLen / 2 - 0.09);
        recoilGroup.add(nose);
      }
    }

    const mp = new THREE.Object3D();
    mp.position.set(0, 0.14, -podLen / 2 - 0.22);
    recoilGroup.add(mp);
    muzzlePoints.push(mp);
    podWrap.add(recoilGroup);
  } else if (unitTypeId === 'shotgunner') {
    // M1014 Tactical Breacher -> Lv.2 Riot Shield Duo -> Lv.3 3-Man AA-12 Auto-Shotgun Squad!
    turretYaw.position.set(0, level >= 2 ? 0.08 : 0, 0);
    root.add(turretYaw);

    const buildShotgun = (isAA12 = false) => {
      const sg = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.52), mats.parkerizedSteel);
      sg.add(body);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.48, 8), mats.gunMetal);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, 0.03, -0.45);
      sg.add(barrel);
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.42, 8), mats.mattePolymer);
      tube.rotation.x = Math.PI / 2;
      tube.position.set(0, -0.02, -0.42);
      sg.add(tube);
      if (isAA12) {
        const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 12), mats.desertTan);
        drum.rotation.z = Math.PI / 2;
        drum.position.set(0, -0.1, -0.06);
        sg.add(drum);
      }
      return sg;
    };

    if (level === 1) {
      turretYaw.add(buildModernSoldier(mats, 'standing', false));
      const sg = buildShotgun(false);
      sg.position.set(0.09, 0.85, -0.26);
      recoilGroup.add(sg);
      const mp = new THREE.Object3D();
      mp.position.set(0.09, 0.88, -0.96);
      recoilGroup.add(mp);
      muzzlePoints.push(mp);
    } else if (level === 2) {
      addSandbagArc(root, mats.sandbag, 0.68, 5, 1);
      const s1 = buildModernSoldier(mats, 'kneeling', true);
      s1.position.set(-0.24, 0, 0.06);
      turretYaw.add(s1);
      const s2 = buildModernSoldier(mats, 'standing', false);
      s2.position.set(0.28, 0, 0.16);
      turretYaw.add(s2);
      // Heavy ballistic breacher shield
      const shield = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.78, 0.06), mats.parkerizedSteel);
      shield.position.set(-0.34, 0.56, -0.34);
      turretYaw.add(shield);

      [
        { x: -0.14, y: 0.64, z: -0.22 },
        { x: 0.36, y: 0.86, z: -0.16 },
      ].forEach((p) => {
        const sg = buildShotgun(false);
        sg.position.set(p.x, p.y, p.z);
        recoilGroup.add(sg);
        const mp = new THREE.Object3D();
        mp.position.set(p.x, p.y + 0.03, p.z - 0.72);
        recoilGroup.add(mp);
        muzzlePoints.push(mp);
      });
    } else {
      addSandbagArc(root, mats.sandbag, 0.76, 6, 2);
      [
        { x: 0, z: -0.05, pose: 'kneeling' },
        { x: -0.38, z: 0.22, pose: 'standing' },
        { x: 0.38, z: 0.22, pose: 'standing' },
      ].forEach((p) => {
        const sol = buildModernSoldier(mats, p.pose, true);
        sol.position.set(p.x, 0, p.z);
        turretYaw.add(sol);
        const sg = buildShotgun(true);
        const gy = p.pose === 'kneeling' ? 0.64 : 0.88;
        sg.position.set(p.x + 0.08, gy, p.z - 0.24);
        recoilGroup.add(sg);
        const mp = new THREE.Object3D();
        mp.position.set(p.x + 0.08, gy + 0.03, p.z - 0.96);
        recoilGroup.add(mp);
        muzzlePoints.push(mp);
      });
    }
    turretYaw.add(recoilGroup);
  } else if (unitTypeId === 'flamer') {
    // Rebuilt Detailed Fortified Napalm Flamer Bunker (NO flat color block — octagonal concrete pillbox + sandbags + caged fuel cylinders + hoses + heat-shroud nozzles!)
    addSandbagArc(root, mats.sandbag, 1.12, 7, 1);

    const bunkerBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.86, 1.02, 0.72, 8),
      level >= 3 ? mats.eliteArmor : mats.concrete
    );
    bunkerBody.position.y = 0.38;
    bunkerBody.castShadow = true;
    bunkerBody.receiveShadow = true;
    root.add(bunkerBody);

    // Steel armored roof collar + hazard warning band
    const roofRim = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.12, 8), mats.parkerizedSteel);
    roofRim.position.y = 0.78;
    root.add(roofRim);

    const warnBand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.99, 0.12, 8),
      new THREE.MeshStandardMaterial({ map: textures.hazardMap, roughness: 0.7 })
    );
    warnBand.position.y = 0.52;
    root.add(warnBand);

    // Armored rear blast door + front recessed observation slit
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.56, 0.12), mats.parkerizedSteel);
    door.position.set(0, 0.32, 0.9);
    root.add(door);

    const slit = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.12, 0.08),
      new THREE.MeshBasicMaterial({ color: '#ff8c24' })
    );
    slit.position.set(0, 0.62, -0.88);
    root.add(slit);

    // Pressurized crimson fuel cylinders in protective steel cages + brass valves + feed pipes!
    const tankConfigs =
      level >= 3
        ? [
            [-0.94, 0.1],
            [0.94, 0.1],
            [-0.78, 0.62],
            [0.78, 0.62],
          ]
        : level === 2
          ? [
              [-0.92, 0.2],
              [0.92, 0.2],
            ]
          : [[0.9, 0.2]];

    tankConfigs.forEach(([tx, tz]) => {
      const tank = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.54, 6, 10), mats.flameTank);
      tank.position.set(tx, 0.56, tz);
      tank.castShadow = true;
      root.add(tank);

      // Steel clamp straps & top brass valve gauge
      for (const sy of [0.38, 0.72]) {
        const strap = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.05, 10), mats.parkerizedSteel);
        strap.position.set(tx, sy, tz);
        root.add(strap);
      }
      const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 8), mats.brass);
      valve.position.set(tx, 0.98, tz);
      root.add(valve);

      // Black armored fuel hose connecting cylinder top to bunker turret
      const hose = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.56, 6), mats.mattePolymer);
      hose.position.set(tx * 0.65, 1.0, tz * 0.5);
      hose.rotation.z = tx > 0 ? 1.25 : -1.25;
      root.add(hose);
    });

    // Swiveling Heavy Armored Turret Cupola
    turretYaw.position.set(0, 1.04, 0);
    root.add(turretYaw);

    const cupola = new THREE.Mesh(
      new THREE.CylinderGeometry(0.54, 0.68, 0.44, 10),
      level >= 3 ? mats.heavyArmor : mats.gunMetal
    );
    cupola.castShadow = true;
    turretYaw.add(cupola);

    const hatch = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.1, 10), mats.parkerizedSteel);
    hatch.position.set(0, 0.25, 0.08);
    turretYaw.add(hatch);

    // Side armored blast cheeks on cupola
    for (const sx of [-0.48, 0.48]) {
      const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.36, 0.62), mats.natoOlive);
      cheek.position.set(sx, 0, -0.15);
      turretYaw.add(cheek);
    }

    const nozzles = level >= 2 ? [-0.24, 0.24] : [0];
    nozzles.forEach((nx) => {
      const len = level >= 3 ? 1.32 : 1.06;
      // Perforated outer heat-shield jacket + inner nozzle pipe + underbarrel igniter bottle
      const shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, len * 0.65, 10), mats.parkerizedSteel);
      shroud.rotation.x = Math.PI / 2;
      shroud.position.set(nx, 0.06, -0.68);
      recoilGroup.add(shroud);

      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.08, len, 10), mats.gunMetal);
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set(nx, 0.06, -0.45 - len / 2);
      pipe.castShadow = true;
      recoilGroup.add(pipe);

      const gasBot = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.42, 8), mats.brass);
      gasBot.rotation.x = Math.PI / 2;
      gasBot.position.set(nx, -0.09, -0.85);
      recoilGroup.add(gasBot);

      // Glowing blue-orange pilot flame tip
      const igniter = new THREE.Mesh(
        new THREE.ConeGeometry(0.11, 0.24, 8),
        new THREE.MeshStandardMaterial({ color: '#ff922b', emissive: '#ff4500', emissiveIntensity: 1.9 })
      );
      igniter.rotation.x = -Math.PI / 2;
      igniter.position.set(nx, 0.06, -0.52 - len);
      recoilGroup.add(igniter);

      const mp = new THREE.Object3D();
      mp.position.set(nx, 0.06, -0.68 - len);
      recoilGroup.add(mp);
      muzzlePoints.push(mp);
    });
    turretYaw.add(recoilGroup);
  } else if (unitTypeId === 'javelin') {
    // FGM-148 Javelin Top-Attack ATGM -> Lv.2 Twin-Tube Tripod -> Lv.3 Detailed M-SHORAD / Avenger Quad-Pod Armored Anti-Armor Missile Turret!
    addSandbagArc(root, mats.sandbag, level >= 3 ? 1.15 : 0.92, 6, level >= 2 ? 2 : 1);

    if (level >= 3) {
      // Heavy armored octagonal pedestal with 4 splayed steel stabilizer legs, power generator & spare reload canister!
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.96, 0.62, 8), mats.heavyArmor);
      ped.position.y = 0.32;
      ped.castShadow = true;
      root.add(ped);

      const slewGear = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.72, 0.14, 14), mats.parkerizedSteel);
      slewGear.position.y = 0.68;
      root.add(slewGear);

      for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.76), mats.parkerizedSteel);
        leg.position.set(Math.cos(ang) * 0.92, 0.18, Math.sin(ang) * 0.92);
        leg.rotation.y = -ang + Math.PI / 2;
        root.add(leg);
      }

      // Rear auxiliary power unit & olive reload ammo chest
      const genBox = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.44, 0.36), mats.parkerizedSteel);
      genBox.position.set(0, 0.32, 0.86);
      root.add(genBox);
    } else {
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.28, 0.75, 8), mats.parkerizedSteel);
      stand.position.y = 0.38;
      root.add(stand);
    }

    turretYaw.position.set(0, level >= 3 ? 1.06 : 0.84, 0);
    root.add(turretYaw);

    if (level < 3) {
      const op = buildModernSoldier(mats, 'kneeling', level >= 2);
      op.position.set(0.32, -0.78, 0.38);
      turretYaw.add(op);
    } else {
      // Sculpted Angular Unmanned Avenger / M-SHORAD Central Turret Body (beveled glacis + bustle + dual FLIR/Laser CLU gimbal + whip antennas!)
      const core = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.56, 1.08), mats.eliteArmor);
      core.castShadow = true;
      turretYaw.add(core);

      const noseBevel = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.38, 0.42), mats.heavyArmor);
      noseBevel.position.set(0, -0.04, -0.62);
      noseBevel.rotation.x = 0.45;
      turretYaw.add(noseBevel);

      const bustle = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.38, 0.36), mats.parkerizedSteel);
      bustle.position.set(0, 0.08, 0.68);
      turretYaw.add(bustle);

      const gTrim = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.08, 0.24), mats.goldAccent);
      gTrim.position.set(0, 0.29, 0.35);
      turretYaw.add(gTrim);

      // Elevated Multi-Spectral FLIR + Laser Target Designator Gimbal Mast
      const cluMast = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.32, 8), mats.parkerizedSteel);
      cluMast.position.set(0, 0.4, -0.18);
      turretYaw.add(cluMast);

      const cluHead = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.3, 0.42), mats.parkerizedSteel);
      cluHead.position.set(0, 0.62, -0.2);
      cluHead.castShadow = true;
      turretYaw.add(cluHead);

      // Dual optical sensors (cyan FLIR + amber laser rangefinder)
      const lens1 = new THREE.Mesh(new THREE.CircleGeometry(0.09, 12), mats.opticGlass);
      lens1.position.set(-0.1, 0.62, -0.42);
      lens1.rotation.y = Math.PI;
      turretYaw.add(lens1);
      const lens2 = new THREE.Mesh(new THREE.CircleGeometry(0.065, 10), mats.goldAccent);
      lens2.position.set(0.12, 0.62, -0.42);
      lens2.rotation.y = Math.PI;
      turretYaw.add(lens2);

      // Dual whip comms antennas on turret rear
      for (const ax of [-0.32, 0.32]) {
        const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 1.15, 5), mats.parkerizedSteel);
        ant.position.set(ax, 0.78, 0.62);
        turretYaw.add(ant);
      }

      // Articulated steel side mounting arms holding left & right twin-missile armored pods!
      for (const sx of [-0.58, 0.58]) {
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.44, 8), mats.gunMetal);
        arm.rotation.z = Math.PI / 2;
        arm.position.set(sx, 0.08, -0.05);
        turretYaw.add(arm);
      }
    }

    const podWrap = new THREE.Group();
    podWrap.rotation.x = 0.48;
    turretYaw.add(podWrap);

    if (level >= 3) {
      // Twin Flanking Armored 2x1 Missile Pod Housings (4 total recessed Javelin missiles with crimson/gold seeker tips & blast vents!)
      for (const side of [-1, 1]) {
        const px = side * 0.74;
        const podBox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.66, 1.56), mats.eliteArmor);
        podBox.position.set(px, 0.14, -0.1);
        podBox.castShadow = true;
        recoilGroup.add(podBox);

        // Reinforced steel frame bands around each missile pod
        for (const bz of [-0.72, 0.0, 0.56]) {
          const band = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.7, 0.09), mats.parkerizedSteel);
          band.position.set(px, 0.14, bz);
          recoilGroup.add(band);
        }

        // Rear exhaust blast port
        const vent = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.54, 0.08), mats.mattePolymer);
        vent.position.set(px, 0.14, 0.7);
        recoilGroup.add(vent);

        // 2 stacked recessed Javelin launch tubes + visible seeker warheads inside each armored pod
        for (const py of [0.3, -0.02]) {
          const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.22, 10), mats.mattePolymer);
          tube.rotation.x = Math.PI / 2;
          tube.position.set(px, py, -0.88);
          recoilGroup.add(tube);

          const seeker = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.24, 10), mats.brass);
          seeker.rotation.x = -Math.PI / 2;
          seeker.position.set(px, py, -0.94);
          recoilGroup.add(seeker);

          const mp = new THREE.Object3D();
          mp.position.set(px, py, -1.06);
          recoilGroup.add(mp);
          muzzlePoints.push(mp);
        }
      }
    } else {
      const tubeOffsets =
        level === 2
          ? [
              [-0.22, 0.08],
              [0.22, 0.08],
            ]
          : [[0, 0.08]];

      tubeOffsets.forEach(([tx, ty]) => {
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.48, 12), mats.natoOlive);
        tube.rotation.x = Math.PI / 2;
        tube.position.set(tx, ty, -0.15);
        tube.castShadow = true;
        recoilGroup.add(tube);

        for (const ez of [-0.9, 0.6]) {
          const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.14, 12), mats.mattePolymer);
          cap.rotation.x = Math.PI / 2;
          cap.position.set(tx, ty, ez);
          recoilGroup.add(cap);
        }

        const mp = new THREE.Object3D();
        mp.position.set(tx, ty, -1.0);
        recoilGroup.add(mp);
        muzzlePoints.push(mp);
      });
    }
    podWrap.add(recoilGroup);
  } else if (unitTypeId === 'm1a2_tank') {
    // Rebuilt Ultra-Detailed M1A2 Abrams MBT (7-pair road wheels + sprockets + sloped composite hull + headlights + cheek smoke launchers + CROWS RWS + whip antennas + 120mm M256 smoothbore!)
    const armorMat = level >= 3 ? mats.eliteArmor : level === 2 ? mats.heavyArmor : mats.desertTan;

    // Lower hull tub & sloped upper armored hull
    const lowerHull = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.48, 3.25), mats.parkerizedSteel);
    lowerHull.position.set(0, 0.44, 0.08);
    root.add(lowerHull);

    const upperHull = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.34, 3.12), armorMat);
    upperHull.position.set(0, 0.72, 0.08);
    upperHull.castShadow = true;
    upperHull.receiveShadow = true;
    root.add(upperHull);

    // Sloped front glacis armor plate + driver periscope hatch + twin armored headlights + tow hooks
    const glacis = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.28, 0.88), armorMat);
    glacis.position.set(0, 0.64, -1.72);
    glacis.rotation.x = 0.32;
    glacis.castShadow = true;
    root.add(glacis);

    const driverHatch = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.1, 0.42), mats.parkerizedSteel);
    driverHatch.position.set(0, 0.88, -1.34);
    root.add(driverHatch);

    for (const hx of [-0.88, 0.88]) {
      const hlGuard = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.18), mats.parkerizedSteel);
      hlGuard.position.set(hx, 0.82, -1.76);
      root.add(hlGuard);
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.06), new THREE.MeshBasicMaterial({ color: '#fef3c7' }));
      hl.position.set(hx, 0.82, -1.86);
      root.add(hl);
    }

    // Rear turbine engine deck louvers & exhaust grille
    const engineDeck = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.12, 0.92), mats.mattePolymer);
    engineDeck.position.set(0, 0.9, 1.18);
    root.add(engineDeck);

    // Detailed Tank Suspension: 7 pairs of road wheels + drive sprockets + track bands + ballistic side skirts (+ TUSK ERA bricks at Lv.2+)
    const wheelGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.36, 12);
    const hubGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.39, 8);
    for (const sx of [-1.14, 1.14]) {
      const trackBand = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 3.55), mats.rubberTire);
      trackBand.position.set(sx, 0.09, 0.05);
      root.add(trackBand);
      const topTrack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.1, 3.5), mats.rubberTire);
      topTrack.position.set(sx, 0.56, 0.05);
      root.add(topTrack);

      for (let w = 0; w < 7; w++) {
        const wz = -1.42 + w * 0.49;
        const rw = new THREE.Mesh(wheelGeo, mats.rubberTire);
        rw.rotation.z = Math.PI / 2;
        rw.position.set(sx, 0.28, wz);
        root.add(rw);
        const hub = new THREE.Mesh(hubGeo, armorMat);
        hub.rotation.z = Math.PI / 2;
        hub.position.set(sx, 0.28, wz);
        root.add(hub);
      }

      // Segmented ballistic side skirts
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.34, 3.45), mats.heavyArmor);
      skirt.position.set(sx * 1.18, 0.58, 0.05);
      skirt.castShadow = true;
      root.add(skirt);

      if (level >= 2) {
        for (let b = 0; b < 6; b++) {
          const era = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.3, 0.46), mats.eliteArmor);
          era.position.set(sx * 1.25, 0.58, -1.25 + b * 0.52);
          root.add(era);
        }
      }
    }

    // Sculpted Angular M1A2 Wedge Turret + Cheek Armor + Smoke Dischargers + CROWS .50 RWS + Rear Stowage Basket!
    turretYaw.position.set(0, 1.16, 0.04);
    root.add(turretYaw);

    const turretCore = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.58, 2.28), armorMat);
    turretCore.castShadow = true;
    turretYaw.add(turretCore);

    // Angled front turret cheek composite blocks
    for (const sx of [-1, 1]) {
      const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.54, 0.72), armorMat);
      cheek.position.set(sx * 0.64, -0.01, -1.04);
      cheek.rotation.y = sx * -0.34;
      cheek.castShadow = true;
      turretYaw.add(cheek);

      // 4-tube smoke grenade launcher cluster mounted on each turret cheek
      const smokePod = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.28), mats.parkerizedSteel);
      smokePod.position.set(sx * 0.98, 0.14, -0.78);
      smokePod.rotation.x = 0.35;
      smokePod.rotation.y = sx * -0.25;
      turretYaw.add(smokePod);
    }

    // Rear bustle blow-off panels + wire stowage basket + dual whip radio antennas
    const bustleRack = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.38, 0.58), mats.parkerizedSteel);
    bustleRack.position.set(0, 0.08, 1.42);
    turretYaw.add(bustleRack);

    for (const ax of [-0.74, 0.74]) {
      const whip = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 1.85, 5), mats.parkerizedSteel);
      whip.position.set(ax, 1.15, 1.05);
      whip.rotation.x = -0.1;
      turretYaw.add(whip);
    }

    if (level >= 3) {
      const gStripe = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.09, 0.26), mats.goldAccent);
      gStripe.position.set(0, 0.31, 0.78);
      turretYaw.add(gStripe);
    }

    // Commander's Cupola + CITV Thermal Optic + CROWS .50 Cal RWS + Loader's Hatch
    const cupola = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.18, 12), mats.gunMetal);
    cupola.position.set(0.46, 0.36, -0.05);
    turretYaw.add(cupola);
    const crowsMount = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.55), mats.parkerizedSteel);
    crowsMount.position.set(0.46, 0.56, -0.12);
    turretYaw.add(crowsMount);
    const crowsBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.72, 6), mats.gunMetal);
    crowsBarrel.rotation.x = Math.PI / 2;
    crowsBarrel.position.set(0.46, 0.58, -0.68);
    turretYaw.add(crowsBarrel);

    const citv = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.34, 10), mats.gunMetal);
    citv.position.set(-0.56, 0.44, -0.42);
    turretYaw.add(citv);
    const citvLens = new THREE.Mesh(new THREE.CircleGeometry(0.11, 10), mats.opticGlass);
    citvLens.position.set(-0.56, 0.46, -0.64);
    citvLens.rotation.y = Math.PI;
    turretYaw.add(citvLens);

    // 120mm M256 Smoothbore Cannon (Thermal Shroud + Bore Evacuator + MRS Tip — Twin-120mm at Lv.3!)
    const cannonOffsets = level >= 3 ? [-0.28, 0.28] : [0];
    cannonOffsets.forEach((cx) => {
      const mantlet = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 0.48), mats.parkerizedSteel);
      mantlet.position.set(cx, 0, -1.24);
      recoilGroup.add(mantlet);

      const bLen = level >= 3 ? 3.55 : 3.2;
      const thermalSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.128, 1.35, 12), armorMat);
      thermalSleeve.rotation.x = Math.PI / 2;
      thermalSleeve.position.set(cx, 0, -1.9);
      recoilGroup.add(thermalSleeve);

      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.105, bLen, 12), mats.gunMetal);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(cx, 0, -1.25 - bLen / 2);
      barrel.castShadow = true;
      recoilGroup.add(barrel);

      // Bore evacuator mid-barrel + Muzzle Reference Sensor (MRS) post at muzzle tip
      const evac = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.62, 12), armorMat);
      evac.rotation.x = Math.PI / 2;
      evac.position.set(cx, 0, -2.62);
      recoilGroup.add(evac);

      const mrs = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.06), mats.parkerizedSteel);
      mrs.position.set(cx, 0.12, -1.2 - bLen);
      recoilGroup.add(mrs);

      const mp = new THREE.Object3D();
      mp.position.set(cx, 0, -1.35 - bLen);
      recoilGroup.add(mp);
      muzzlePoints.push(mp);
    });
    turretYaw.add(recoilGroup);
  }

  // Built-in 3D Weapon Durability Bar (floating cleanly above unit when damaged / below 100%)
  let durGroup = null;
  let durFill = null;
  let durFillMat = null;
  const durBarWidth = 1.24;
  if (!options.isGhost) {
    const durBg = new THREE.Mesh(
      new THREE.PlaneGeometry(durBarWidth + 0.06, 0.15),
      new THREE.MeshBasicMaterial({ color: '#0b111a', transparent: true, opacity: 0.85, depthTest: false })
    );
    durFillMat = new THREE.MeshBasicMaterial({ color: '#38bdf8', depthTest: false });
    durFill = new THREE.Mesh(new THREE.PlaneGeometry(durBarWidth, 0.095), durFillMat);
    durFill.position.z = 0.01;

    durGroup = new THREE.Group();
    durGroup.add(durBg);
    durGroup.add(durFill);
    durGroup.position.set(0, unitTypeId === 'm1a2_tank' || unitTypeId === 'himars_mlrs' ? 2.55 : 2.0, 0);
    durGroup.renderOrder = 12;
    durGroup.visible = false; // Shown once durability drops below 96%
    root.add(durGroup);
  }

  if (options.isGhost) {
    root.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = false;
        obj.receiveShadow = false;
        obj.material = new THREE.MeshStandardMaterial({
          color: '#38bdf8',
          emissive: '#0284c7',
          emissiveIntensity: 0.45,
          transparent: true,
          opacity: 0.58,
          roughness: 0.4,
          depthWrite: false,
        });
      }
    });
  }

  return {
    root,
    turretYaw,
    recoilGroup,
    muzzlePoints,
    spinGroups,
    durGroup,
    durFill,
    durFillMat,
    durBarWidth,
  };
}

export function createEnemyModel(enemyType, textures = null) {
  const root = new THREE.Group();
  const s = enemyType.scale;

  // Terrifying horror palettes per zombie class with procedural necrotic bloodstained skin texture
  const skinTint =
    enemyType.id === 'crawler'
      ? '#7c3333'
      : enemyType.id === 'runner'
        ? '#8c6969'
        : enemyType.id === 'bloater'
          ? '#655970'
          : enemyType.id === 'tyrant'
            ? '#3b1e22'
            : enemyType.id === 'juggernaut'
              ? '#4c4648'
              : '#788572';

  const skinMat = new THREE.MeshStandardMaterial({
    map: textures ? textures.zombieSkinMap : null,
    color: skinTint,
    roughness: 0.78,
    metalness: 0.06,
  });

  const goreMat = new THREE.MeshStandardMaterial({
    color: '#6e0d12',
    emissive: '#2b0406',
    emissiveIntensity: 0.35,
    roughness: 0.32,
    metalness: 0.15,
  });

  const boneMat = new THREE.MeshStandardMaterial({
    color: '#c4b89b',
    roughness: 0.75,
    metalness: 0.05,
  });

  const clothColor =
    enemyType.id === 'hazmat'
      ? '#b88c14'
      : enemyType.id === 'juggernaut'
        ? '#262b33'
        : enemyType.id === 'brute'
          ? '#242b34'
          : enemyType.id === 'runner'
            ? '#381e20'
            : '#2c2926';
  const clothMat = new THREE.MeshStandardMaterial({
    map: textures && enemyType.id !== 'hazmat' ? textures.zombieSkinMap : null,
    color: clothColor,
    roughness: enemyType.id === 'hazmat' ? 0.48 : 0.9,
    metalness: enemyType.id === 'juggernaut' || enemyType.id === 'brute' ? 0.48 : 0.05,
  });

  const eyeColor =
    enemyType.id === 'bloater' || enemyType.id === 'hazmat'
      ? '#a3ff12'
      : enemyType.id === 'tyrant' || enemyType.id === 'juggernaut' || enemyType.id === 'brute'
        ? '#ff1e1e'
        : enemyType.id === 'runner' || enemyType.id === 'crawler'
          ? '#ff451a'
          : '#e6ff8a';
  const eyeMat = new THREE.MeshBasicMaterial({ color: eyeColor });

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.72, 0.23), clothMat);
  leftLeg.position.set(-0.17, 0.36, 0);
  bodyGroup.add(leftLeg);

  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.72, 0.23), clothMat);
  rightLeg.position.set(0.17, 0.36, 0);
  bodyGroup.add(rightLeg);

  const torsoWidth =
    enemyType.id === 'juggernaut'
      ? 0.96
      : enemyType.id === 'bloater'
        ? 0.86
        : enemyType.id === 'brute'
          ? 0.76
          : 0.54;
  const torsoDepth = enemyType.id === 'bloater' || enemyType.id === 'juggernaut' ? 0.66 : 0.34;
  const torso = new THREE.Mesh(new THREE.BoxGeometry(torsoWidth, 0.74, torsoDepth), clothMat);
  torso.position.set(0, 1.07, 0);
  torso.rotation.x = enemyType.id === 'runner' ? 0.42 : 0.18;
  torso.castShadow = true;
  bodyGroup.add(torso);

  // Torn chest bloodstain & exposed ribcage detail on standard/fast/crawler zombies
  if (enemyType.id === 'shambler' || enemyType.id === 'runner' || enemyType.id === 'crawler') {
    const wound = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.08), goreMat);
    wound.position.set(0.03, 1.08, torsoDepth / 2 + 0.02);
    bodyGroup.add(wound);
    for (let r = 0; r < 3; r++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.035, 0.09), boneMat);
      rib.position.set(0.03, 1.16 - r * 0.08, torsoDepth / 2 + 0.03);
      bodyGroup.add(rib);
    }
  }

  // Asymmetric creepy tilted zombie head + gaping bloody jaw
  const head = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 0.38, 0.35),
    enemyType.id === 'hazmat' ? clothMat : skinMat
  );
  head.position.set(0, 1.62, enemyType.id === 'runner' ? 0.2 : 0.08);
  head.rotation.z = enemyType.id === 'shambler' ? 0.18 : enemyType.id === 'runner' ? -0.14 : 0;
  head.castShadow = true;
  bodyGroup.add(head);

  if (enemyType.id !== 'hazmat' && enemyType.id !== 'brute' && enemyType.id !== 'juggernaut') {
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.08), goreMat);
    jaw.position.set(0, 1.5, head.position.z + 0.16);
    bodyGroup.add(jaw);
  }

  // Sunken dark eye sockets + glowing predatory pupils
  for (const ex of [-0.075, 0.075]) {
    const socket = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.065, 0.04), new THREE.MeshBasicMaterial({ color: '#0c0506' }));
    socket.position.set(ex, 1.66, head.position.z + 0.165);
    bodyGroup.add(socket);

    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.038, 0.05), eyeMat);
    eye.position.set(ex, 1.66, head.position.z + 0.18);
    bodyGroup.add(eye);
  }

  const armMat = enemyType.id === 'hazmat' || enemyType.id === 'juggernaut' ? clothMat : skinMat;
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.72, 0.17), armMat);
  leftArm.position.set(-torsoWidth / 2 - 0.09, 1.23, 0.26);
  leftArm.rotation.x = -Math.PI * 0.42;
  bodyGroup.add(leftArm);

  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.72, 0.17), armMat);
  rightArm.position.set(torsoWidth / 2 + 0.09, 1.23, 0.26);
  rightArm.rotation.x = -Math.PI * 0.42;
  bodyGroup.add(rightArm);

  // Bloodied clawed hands on feral types
  if (enemyType.id === 'runner' || enemyType.id === 'crawler' || enemyType.id === 'tyrant') {
    for (const arm of [leftArm, rightArm]) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.24, 5), goreMat);
      claw.position.set(0, -0.44, 0);
      claw.rotation.x = Math.PI;
      arm.add(claw);
    }
  }

  if (enemyType.id === 'crawler') {
    bodyGroup.rotation.x = 1.05;
    bodyGroup.position.y = 0.26;
    // Exposed pale spine vertebrae along back
    for (let v = 0; v < 4; v++) {
      const sp = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 5), boneMat);
      sp.position.set(0, 0.86 + v * 0.16, -0.2);
      sp.rotation.x = -Math.PI / 2;
      bodyGroup.add(sp);
    }
  } else if (enemyType.id === 'hazmat') {
    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.16, 0.06),
      new THREE.MeshStandardMaterial({ color: '#111827', emissive: '#3f6212', emissiveIntensity: 0.45, roughness: 0.2, metalness: 0.8 })
    );
    visor.position.set(0, 1.64, 0.25);
    bodyGroup.add(visor);
    const filter = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.12, 8), new THREE.MeshStandardMaterial({ color: '#1f2937' }));
    filter.rotation.x = Math.PI / 2;
    filter.position.set(0, 1.53, 0.28);
    bodyGroup.add(filter);
    const tank = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.62, 8),
      new THREE.MeshStandardMaterial({ color: '#84cc16', emissive: '#65a30d', emissiveIntensity: 1.0 })
    );
    tank.position.set(0, 1.15, -0.28);
    bodyGroup.add(tank);
  } else if (enemyType.id === 'brute') {
    const shieldMat = new THREE.MeshStandardMaterial({ color: '#2b3440', roughness: 0.42, metalness: 0.72 });
    const shield = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.18, 0.12), shieldMat);
    shield.position.set(-0.22, 1.05, 0.48);
    shield.castShadow = true;
    bodyGroup.add(shield);

    // Blood splatter smear across riot shield
    const smear = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.45, 0.14), goreMat);
    smear.position.set(-0.18, 1.18, 0.49);
    bodyGroup.add(smear);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.42), shieldMat);
    visor.position.set(0, 1.72, 0.08);
    bodyGroup.add(visor);
  } else if (enemyType.id === 'juggernaut') {
    const armorMat = new THREE.MeshStandardMaterial({ color: '#39424d', roughness: 0.42, metalness: 0.7 });
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.54, 0.28, 10), armorMat);
    collar.position.set(0, 1.5, 0.02);
    bodyGroup.add(collar);
    for (const sx of [-0.56, 0.56]) {
      const pauldron = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.38, 0.46), armorMat);
      pauldron.position.set(sx, 1.38, 0.04);
      pauldron.castShadow = true;
      bodyGroup.add(pauldron);
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.34, 5), boneMat);
      spike.position.set(sx * 1.12, 1.66, 0.04);
      spike.rotation.z = sx < 0 ? 0.4 : -0.4;
      bodyGroup.add(spike);
    }
    const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.74, 0.18), armorMat);
    chestPlate.position.set(0, 1.06, 0.38);
    bodyGroup.add(chestPlate);
    const chestCore = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.34, 0.21), goreMat);
    chestCore.position.set(0, 1.08, 0.39);
    bodyGroup.add(chestCore);
  } else if (enemyType.id === 'bloater') {
    const sacMat = new THREE.MeshStandardMaterial({
      color: '#a3e635',
      emissive: '#65a30d',
      emissiveIntensity: 1.25,
      roughness: 0.28,
    });
    const sac1 = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 10), sacMat);
    sac1.position.set(0.2, 1.24, -0.22);
    bodyGroup.add(sac1);
    const sac2 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), sacMat);
    sac2.position.set(-0.24, 1.12, 0.26);
    bodyGroup.add(sac2);
    const sac3 = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), sacMat);
    sac3.position.set(0.18, 0.92, 0.28);
    bodyGroup.add(sac3);
  } else if (enemyType.id === 'tyrant') {
    const moltenMat = new THREE.MeshStandardMaterial({
      color: '#dc2626',
      emissive: '#ef4444',
      emissiveIntensity: 1.9,
      roughness: 0.25,
    });
    const heart = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), moltenMat);
    heart.position.set(0, 1.14, 0.24);
    bodyGroup.add(heart);

    // Armored bone shoulder plates + glowing magma spine + horned skull crest for unmistakable Raid Boss presence!
    for (const sx of [-0.52, 0.52]) {
      const pauldron = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.4, 0.44), boneMat);
      pauldron.position.set(sx, 1.4, 0.02);
      pauldron.rotation.z = sx < 0 ? 0.28 : -0.28;
      bodyGroup.add(pauldron);
    }
    for (const hx of [-0.14, 0.14]) {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.42, 6), boneMat);
      horn.position.set(hx, 1.92, 0.06);
      horn.rotation.z = hx < 0 ? 0.35 : -0.35;
      horn.rotation.x = 0.25;
      bodyGroup.add(horn);
    }

    for (let i = 0; i < 6; i++) {
      const isLeft = i % 2 === 0;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.64, 6), i < 4 ? boneMat : moltenMat);
      spike.position.set((isLeft ? -1 : 1) * (0.3 + (i < 2 ? 0.18 : 0)), 1.56 - Math.floor(i / 2) * 0.2, -0.1);
      spike.rotation.x = -0.4;
      spike.rotation.z = isLeft ? 0.38 : -0.38;
      bodyGroup.add(spike);
    }
  }

  bodyGroup.scale.setScalar(s);

  const barWidth = enemyType.isBoss ? 2.7 : 1.05 * Math.max(0.85, s * 0.85);
  const barHeight = enemyType.isBoss ? 0.22 : 0.11;
  const hpBg = new THREE.Mesh(
    new THREE.PlaneGeometry(barWidth, barHeight),
    new THREE.MeshBasicMaterial({ color: '#11161c', transparent: true, opacity: 0.78, depthTest: false })
  );
  const hpFillMat = new THREE.MeshBasicMaterial({
    color: enemyType.isBoss ? '#ef4444' : enemyType.armor >= 0.55 ? '#f59e0b' : '#22c55e',
    depthTest: false,
  });
  const hpFill = new THREE.Mesh(new THREE.PlaneGeometry(barWidth - 0.04, barHeight - 0.03), hpFillMat);
  hpFill.position.z = 0.01;

  const hpGroup = new THREE.Group();
  hpGroup.add(hpBg);
  hpGroup.add(hpFill);
  hpGroup.position.set(0, (enemyType.isCrawler ? 1.1 : 2.15 * s) + 0.35, 0);
  hpGroup.renderOrder = 10;
  root.add(hpGroup);

  return {
    root,
    bodyGroup,
    limbs: { leftLeg, rightLeg, leftArm, rightArm },
    materials: [skinMat, clothMat],
    hpGroup,
    hpFill,
    hpFillMat,
    barWidth: barWidth - 0.04,
  };
}

export function createA10JetModel() {
  const jet = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({ color: '#4f5862', roughness: 0.44, metalness: 0.7 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#1e242b', roughness: 0.38, metalness: 0.84 });
  const burnerMat = new THREE.MeshBasicMaterial({ color: '#ff9636' });

  const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.46, 6.8, 10), hullMat);
  fuselage.rotation.x = Math.PI / 2;
  jet.add(fuselage);

  const canopy = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 10, 8),
    new THREE.MeshStandardMaterial({ color: '#1e3a5f', roughness: 0.15, metalness: 0.9 })
  );
  canopy.scale.set(0.85, 0.65, 2.2);
  canopy.position.set(0, 0.34, -1.3);
  jet.add(canopy);

  const wings = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.15, 1.48), hullMat);
  wings.position.set(0, -0.05, -0.2);
  jet.add(wings);

  const tailPlane = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.12, 0.78), hullMat);
  tailPlane.position.set(0, 0.24, 2.85);
  jet.add(tailPlane);

  for (const sx of [-1.45, 1.45]) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.08, 0.78), hullMat);
    fin.position.set(sx, 0.66, 2.85);
    jet.add(fin);
  }

  for (const sx of [-0.74, 0.74]) {
    const engine = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.75, 10), darkMat);
    engine.rotation.x = Math.PI / 2;
    engine.position.set(sx, 0.38, 1.45);
    jet.add(engine);

    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.45, 8), burnerMat);
    flame.rotation.x = Math.PI / 2;
    flame.position.set(sx, 0.38, 2.9);
    jet.add(flame);
  }
  return jet;
}

export function createBombModel() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.2, 1.35, 8),
    new THREE.MeshStandardMaterial({ color: '#394235', roughness: 0.55, metalness: 0.45 })
  );
  g.add(body);
  const nose = new THREE.Mesh(
    new THREE.ConeGeometry(0.2, 0.42, 8),
    new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.4, metalness: 0.5 })
  );
  nose.rotation.x = Math.PI;
  nose.position.y = -0.88;
  g.add(nose);
  const fins = new THREE.Mesh(
    new THREE.BoxGeometry(0.54, 0.36, 0.06),
    new THREE.MeshStandardMaterial({ color: '#272c33', roughness: 0.5, metalness: 0.7 })
  );
  fins.position.y = 0.62;
  g.add(fins);
  return g;
}
