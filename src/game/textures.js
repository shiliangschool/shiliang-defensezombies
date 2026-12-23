import * as THREE from 'three';

function createCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function makeTexture(canvas, repeatX = 1, repeatY = 1, isColor = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

export function createBattlefieldTextures() {
  // 1. Weathered Asphalt Highway with road markings, cracks, oil stains & scorch marks
  const roadCanvas = createCanvas(512, 1024);
  const rctx = roadCanvas.getContext('2d');
  rctx.fillStyle = '#2a2d31';
  rctx.fillRect(0, 0, 512, 1024);

  // Asphalt grain noise
  for (let i = 0; i < 48000; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 1024;
    const v = 32 + Math.floor(Math.random() * 28);
    rctx.fillStyle = `rgb(${v},${v + 1},${v + 3})`;
    rctx.fillRect(x, y, 2, 2);
  }

  // Subtle tire wear lanes
  const lanes = [95, 195, 315, 415];
  lanes.forEach((lx) => {
    const grad = rctx.createLinearGradient(lx - 26, 0, lx + 26, 0);
    grad.addColorStop(0, 'rgba(15,17,20,0)');
    grad.addColorStop(0.5, 'rgba(14,15,18,0.42)');
    grad.addColorStop(1, 'rgba(15,17,20,0)');
    rctx.fillStyle = grad;
    rctx.fillRect(lx - 26, 0, 52, 1024);
  });

  // Side white shoulder lines
  rctx.fillStyle = 'rgba(205, 200, 185, 0.55)';
  rctx.fillRect(18, 0, 8, 1024);
  rctx.fillRect(486, 0, 8, 1024);

  // Center double yellow worn highway divider
  rctx.fillStyle = 'rgba(198, 152, 58, 0.62)';
  rctx.fillRect(247, 0, 6, 1024);
  rctx.fillRect(259, 0, 6, 1024);

  // Dashed white lane separators
  rctx.fillStyle = 'rgba(195, 192, 180, 0.48)';
  for (let y = 0; y < 1024; y += 128) {
    rctx.fillRect(136, y + 14, 6, 68);
    rctx.fillRect(370, y + 14, 6, 68);
  }

  // Cracks & blast scorches
  rctx.strokeStyle = 'rgba(12, 13, 15, 0.72)';
  rctx.lineWidth = 2;
  for (let c = 0; c < 14; c++) {
    let cx = Math.random() * 512;
    let cy = Math.random() * 1024;
    rctx.beginPath();
    rctx.moveTo(cx, cy);
    for (let s = 0; s < 6; s++) {
      cx += (Math.random() - 0.5) * 44;
      cy += (Math.random() - 0.5) * 44;
      rctx.lineTo(cx, cy);
    }
    rctx.stroke();
  }
  for (let b = 0; b < 6; b++) {
    const bx = 40 + Math.random() * 432;
    const by = 40 + Math.random() * 944;
    const br = 20 + Math.random() * 34;
    const sg = rctx.createRadialGradient(bx, by, 2, bx, by, br);
    sg.addColorStop(0, 'rgba(10, 10, 12, 0.72)');
    sg.addColorStop(0.55, 'rgba(22, 18, 16, 0.35)');
    sg.addColorStop(1, 'rgba(22, 18, 16, 0)');
    rctx.fillStyle = sg;
    rctx.beginPath();
    rctx.arc(bx, by, br, 0, Math.PI * 2);
    rctx.fill();
  }

  // Road bump map
  const roadBumpCanvas = createCanvas(512, 1024);
  const rbctx = roadBumpCanvas.getContext('2d');
  rbctx.fillStyle = '#808080';
  rbctx.fillRect(0, 0, 512, 1024);
  for (let i = 0; i < 36000; i++) {
    const v = 90 + Math.floor(Math.random() * 75);
    rbctx.fillStyle = `rgb(${v},${v},${v})`;
    rbctx.fillRect(Math.random() * 512, Math.random() * 1024, 2, 2);
  }

  // 2. Military Concrete / Fortification texture
  const concCanvas = createCanvas(256, 256);
  const cctx = concCanvas.getContext('2d');
  cctx.fillStyle = '#6c7072';
  cctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 12000; i++) {
    const v = 86 + Math.floor(Math.random() * 44);
    cctx.fillStyle = `rgb(${v},${v + 2},${v + 3})`;
    cctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  // Panel seam lines & warning stripes at bottom
  cctx.strokeStyle = 'rgba(30, 32, 35, 0.55)';
  cctx.lineWidth = 3;
  cctx.strokeRect(2, 2, 252, 252);
  cctx.beginPath();
  cctx.moveTo(0, 128);
  cctx.lineTo(256, 128);
  cctx.stroke();

  // Hazard yellow-black stripe texture for barricades
  const hazardCanvas = createCanvas(256, 64);
  const hctx = hazardCanvas.getContext('2d');
  hctx.fillStyle = '#c89b2b';
  hctx.fillRect(0, 0, 256, 64);
  hctx.fillStyle = '#1b1d20';
  for (let x = -64; x < 320; x += 48) {
    hctx.beginPath();
    hctx.moveTo(x, 0);
    hctx.lineTo(x + 24, 0);
    hctx.lineTo(x + 56, 64);
    hctx.lineTo(x + 32, 64);
    hctx.closePath();
    hctx.fill();
  }
  // Weathering dust over stripes
  for (let i = 0; i < 2000; i++) {
    hctx.fillStyle = 'rgba(70,68,62,0.22)';
    hctx.fillRect(Math.random() * 256, Math.random() * 64, 3, 3);
  }

  // 3. Woven Sandbag fabric texture
  const sandCanvas = createCanvas(128, 128);
  const sctx = sandCanvas.getContext('2d');
  sctx.fillStyle = '#8b7b5e';
  sctx.fillRect(0, 0, 128, 128);
  sctx.strokeStyle = 'rgba(55, 45, 32, 0.25)';
  sctx.lineWidth = 1;
  for (let y = 0; y < 128; y += 4) {
    sctx.beginPath();
    sctx.moveTo(0, y);
    sctx.lineTo(128, y);
    sctx.stroke();
  }
  for (let x = 0; x < 128; x += 4) {
    sctx.beginPath();
    sctx.moveTo(x, 0);
    sctx.lineTo(x, 128);
    sctx.stroke();
  }

  // 4. Wasteland rubble / dirt shoulder texture
  const dirtCanvas = createCanvas(256, 256);
  const dctx = dirtCanvas.getContext('2d');
  dctx.fillStyle = '#38332c';
  dctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 16000; i++) {
    const r = 42 + Math.floor(Math.random() * 34);
    const g = 37 + Math.floor(Math.random() * 28);
    const b = 30 + Math.floor(Math.random() * 22);
    dctx.fillStyle = `rgb(${r},${g},${b})`;
    dctx.fillRect(Math.random() * 256, Math.random() * 256, 3, 3);
  }

  // 5. Brushed Military Camo Steel texture
  const camoCanvas = createCanvas(256, 256);
  const mctx = camoCanvas.getContext('2d');
  mctx.fillStyle = '#475241';
  mctx.fillRect(0, 0, 256, 256);
  const camoPalette = ['#374033', '#59634e', '#2d332a', '#686b56'];
  for (let i = 0; i < 36; i++) {
    mctx.fillStyle = camoPalette[i % camoPalette.length];
    mctx.fillRect(Math.random() * 220, Math.random() * 220, 20 + Math.random() * 45, 16 + Math.random() * 35);
  }
  // Fine brushed steel scratches
  mctx.strokeStyle = 'rgba(255,255,255,0.06)';
  for (let i = 0; i < 120; i++) {
    const y = Math.random() * 256;
    mctx.beginPath();
    mctx.moveTo(0, y);
    mctx.lineTo(256, y);
    mctx.stroke();
  }

  // 6. Soft radial glow sprite for muzzle flashes, fire, smoke, explosions
  const glowCanvas = createCanvas(128, 128);
  const gctx = glowCanvas.getContext('2d');
  const ggrad = gctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  ggrad.addColorStop(0, 'rgba(255,255,255,1)');
  ggrad.addColorStop(0.28, 'rgba(255,235,180,0.82)');
  ggrad.addColorStop(0.65, 'rgba(255,120,40,0.28)');
  ggrad.addColorStop(1, 'rgba(255,80,10,0)');
  gctx.fillStyle = ggrad;
  gctx.fillRect(0, 0, 128, 128);

  const smokeCanvas = createCanvas(128, 128);
  const smctx = smokeCanvas.getContext('2d');
  const smgrad = smctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  smgrad.addColorStop(0, 'rgba(90,92,96,0.72)');
  smgrad.addColorStop(0.5, 'rgba(48,50,54,0.38)');
  smgrad.addColorStop(1, 'rgba(25,26,28,0)');
  smctx.fillStyle = smgrad;
  smctx.fillRect(0, 0, 128, 128);

  // 7. Procedural Terrifying Necrotic Zombie Skin & Bloodstained Tattered Cloth Textures
  const zSkinCanvas = createCanvas(128, 128);
  const zctx = zSkinCanvas.getContext('2d');
  zctx.fillStyle = '#5e665a';
  zctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 3200; i++) {
    const v = 65 + Math.floor(Math.random() * 48);
    zctx.fillStyle = `rgb(${v},${v + 6},${v - 4})`;
    zctx.fillRect(Math.random() * 128, Math.random() * 128, 3, 3);
  }
  // Dark bruised necrotic blotches & dried blood veins
  for (let b = 0; b < 14; b++) {
    const bx = Math.random() * 128;
    const by = Math.random() * 128;
    const br = 8 + Math.random() * 18;
    const bg = zctx.createRadialGradient(bx, by, 1, bx, by, br);
    bg.addColorStop(0, b % 2 === 0 ? 'rgba(92, 14, 16, 0.72)' : 'rgba(34, 24, 38, 0.65)');
    bg.addColorStop(1, 'rgba(34, 24, 38, 0)');
    zctx.fillStyle = bg;
    zctx.beginPath();
    zctx.arc(bx, by, br, 0, Math.PI * 2);
    zctx.fill();
  }
  // Crimson lacerations & dark veins
  zctx.strokeStyle = 'rgba(128, 12, 16, 0.78)';
  zctx.lineWidth = 2;
  for (let s = 0; s < 10; s++) {
    let sx = Math.random() * 128;
    let sy = Math.random() * 128;
    zctx.beginPath();
    zctx.moveTo(sx, sy);
    for (let k = 0; k < 4; k++) {
      sx += (Math.random() - 0.5) * 26;
      sy += (Math.random() - 0.5) * 26;
      zctx.lineTo(sx, sy);
    }
    zctx.stroke();
  }

  // 8. Detailed Ruined Building Concrete & Broken Windows Texture
  const bldgCanvas = createCanvas(256, 512);
  const bctx = bldgCanvas.getContext('2d');
  bctx.fillStyle = '#252932';
  bctx.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 8000; i++) {
    const v = 26 + Math.floor(Math.random() * 24);
    bctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
    bctx.fillRect(Math.random() * 256, Math.random() * 512, 2, 2);
  }
  // Floor ledges and grid of shattered/dimly lit skyscraper windows
  for (let row = 0; row < 12; row++) {
    const y = 16 + row * 41;
    bctx.fillStyle = '#1a1d24';
    bctx.fillRect(0, y - 6, 256, 5);
    for (let col = 0; col < 5; col++) {
      const x = 14 + col * 48;
      const lit = Math.random();
      if (lit < 0.09) {
        bctx.fillStyle = '#b45318';
      } else if (lit < 0.16) {
        bctx.fillStyle = '#3b4a5e';
      } else {
        bctx.fillStyle = '#0e1117';
      }
      bctx.fillRect(x, y, 32, 24);
      bctx.strokeStyle = '#333945';
      bctx.lineWidth = 2;
      bctx.strokeRect(x, y, 32, 24);
    }
  }

  return {
    roadMap: makeTexture(roadCanvas, 1, 5.2, true),
    roadBump: makeTexture(roadBumpCanvas, 1, 5.2, false),
    concreteMap: makeTexture(concCanvas, 2, 2, true),
    hazardMap: makeTexture(hazardCanvas, 4, 1, true),
    sandbagMap: makeTexture(sandCanvas, 2, 2, true),
    dirtMap: makeTexture(dirtCanvas, 14, 18, true),
    camoMap: makeTexture(camoCanvas, 1, 1, true),
    zombieSkinMap: makeTexture(zSkinCanvas, 1, 1, true),
    buildingMap: makeTexture(bldgCanvas, 1, 1, true),
    glowSprite: makeTexture(glowCanvas, 1, 1, true),
    smokeSprite: makeTexture(smokeCanvas, 1, 1, true),
  };
}
