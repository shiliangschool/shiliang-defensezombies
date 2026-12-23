import * as THREE from 'three';

export class VFXManager {
  constructor(scene, textures) {
    this.scene = scene;
    this.textures = textures;
    this.effects = [];
    this.dynamicLights = [];

    this.sphereGeo = new THREE.SphereGeometry(1, 12, 10);
    this.ringGeo = new THREE.RingGeometry(0.68, 1.0, 32);
    this.boxGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
    this.casingGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.085, 6);
    this.craterGeo = new THREE.CircleGeometry(1, 20);
    this.flashConeGeo = new THREE.ConeGeometry(0.18, 0.85, 6);
    this.flashConeGeo.rotateX(-Math.PI / 2);
    this.flashConeGeo.translate(0, 0, -0.42);
  }

  // Enhanced realistic 3D starburst muzzle flash + hot light flash
  spawnMuzzleFlash(pos, dirVec = null, color = '#ffbe55', scale = 1.0, withLight = true) {
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.textures.glowSprite,
        color,
        transparent: true,
        opacity: 0.96,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    sprite.position.copy(pos);
    sprite.scale.set(scale * 1.35, scale * 1.35, 1);
    this.scene.add(sprite);
    this.effects.push({
      mesh: sprite,
      age: 0,
      maxAge: 0.075,
      update: (e, p) => {
        sprite.material.opacity = 1 - p;
        const s = scale * (1.2 + p * 0.85);
        sprite.scale.set(s, s, 1);
      },
    });

    // Directional cone flame jet out of barrel
    if (dirVec && this.effects.length < 180) {
      const coneMat = new THREE.MeshBasicMaterial({
        color: '#ffe8a3',
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const cone = new THREE.Mesh(this.flashConeGeo, coneMat);
      cone.position.copy(pos);
      cone.lookAt(pos.clone().add(dirVec));
      cone.scale.setScalar(scale * 0.9);
      this.scene.add(cone);
      this.effects.push({
        mesh: cone,
        age: 0,
        maxAge: 0.06,
        update: (e, p) => {
          coneMat.opacity = (1 - p) * 0.9;
          cone.scale.setScalar(scale * (0.9 + p * 0.55));
        },
      });
    }

    if (withLight && this.dynamicLights.length < 7) {
      const light = new THREE.PointLight(color, 5.5 * scale, 12, 1.7);
      light.position.copy(pos);
      this.scene.add(light);
      this.dynamicLights.push({ light, age: 0, maxAge: 0.09, baseIntensity: 5.5 * scale });
    }
  }

  // Real flying high-velocity luminous bullet tracer bolt (much more visceral & realistic than static line!)
  spawnBulletBolt(start, end, options = {}) {
    const {
      color = '#ffe27a',
      coreColor = '#ffffff',
      speed = 115,
      length = 2.6,
      radius = 0.036,
      smokeTrail = false,
    } = options;

    const dir = new THREE.Vector3().subVectors(end, start);
    const totalDist = dir.length();
    if (totalDist < 0.2) return;
    dir.normalize();

    const group = new THREE.Group();
    const outerGeo = new THREE.CylinderGeometry(radius * 0.45, radius, length, 6, 1, true);
    outerGeo.rotateX(Math.PI / 2);
    const outerMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    group.add(new THREE.Mesh(outerGeo, outerMat));

    const coreGeo = new THREE.CylinderGeometry(radius * 0.2, radius * 0.45, length * 0.85, 5, 1, true);
    coreGeo.rotateX(Math.PI / 2);
    const coreMat = new THREE.MeshBasicMaterial({
      color: coreColor,
      transparent: true,
      opacity: 1.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    group.add(new THREE.Mesh(coreGeo, coreMat));

    group.position.copy(start);
    group.lookAt(end);
    this.scene.add(group);

    const flightTime = Math.max(0.055, Math.min(0.28, totalDist / speed));

    this.effects.push({
      mesh: group,
      age: 0,
      maxAge: flightTime,
      disposeChildren: true,
      update: (e, p) => {
        group.position.lerpVectors(start, end, p);
        outerMat.opacity = p > 0.85 ? (1 - p) * 6 : 0.95;
        coreMat.opacity = p > 0.85 ? (1 - p) * 6 : 1.0;
      },
    });

    // Subtle thin ballistic wake for heavy sniper rounds
    if (smokeTrail) {
      const wakeGeo = new THREE.CylinderGeometry(0.028, 0.015, totalDist, 6, 1, true);
      wakeGeo.rotateX(Math.PI / 2);
      const wakeMat = new THREE.MeshBasicMaterial({
        color: '#e2e8f0',
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
      });
      const wake = new THREE.Mesh(wakeGeo, wakeMat);
      wake.position.copy(start).addScaledVector(dir, totalDist * 0.5);
      wake.lookAt(end);
      this.scene.add(wake);
      this.effects.push({
        mesh: wake,
        age: 0,
        maxAge: 0.42,
        disposeGeo: true,
        update: (e, p) => {
          wakeMat.opacity = (1 - p) * 0.36;
        },
      });
    }
  }

  // Sniper dual-baffle muzzle brake V-shaped gas blast
  spawnMuzzleBlastV(pos, forwardDir) {
    const right = new THREE.Vector3().crossVectors(forwardDir, new THREE.Vector3(0, 1, 0)).normalize();
    for (const side of [-1, 1]) {
      const puff = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.textures.smokeSprite,
          color: '#e2e8f0',
          transparent: true,
          opacity: 0.65,
          depthWrite: false,
        })
      );
      puff.position.copy(pos);
      puff.scale.set(0.55, 0.55, 1);
      this.scene.add(puff);
      const vel = right.clone().multiplyScalar(side * 5.2).addScaledVector(forwardDir, -1.6);
      vel.y = 0.6;
      this.effects.push({
        mesh: puff,
        age: 0,
        maxAge: 0.38,
        update: (e, p, dt) => {
          puff.position.addScaledVector(vel, dt * (1 - p * 0.7));
          const sc = 0.55 + p * 1.85;
          puff.scale.set(sc, sc, 1);
          puff.material.opacity = (1 - p) * 0.6;
        },
      });
    }
  }

  spawnShellCasing(pos, rightDir = null) {
    if (this.effects.length > 160) return;
    const mat = new THREE.MeshStandardMaterial({
      color: '#eab949',
      metalness: 0.92,
      roughness: 0.22,
    });
    const mesh = new THREE.Mesh(this.casingGeo, mat);
    mesh.position.copy(pos);
    this.scene.add(mesh);

    const ejectDir = rightDir ? rightDir.clone() : new THREE.Vector3(1, 0, 0);
    const vel = ejectDir
      .multiplyScalar(1.8 + Math.random() * 1.4)
      .add(new THREE.Vector3(0, 2.3 + Math.random() * 1.1, (Math.random() - 0.5) * 1.0));
    this.effects.push({
      mesh,
      age: 0,
      maxAge: 0.52,
      update: (e, p, dt) => {
        vel.y -= 13.5 * dt;
        mesh.position.addScaledVector(vel, dt);
        if (mesh.position.y < 0.22) {
          mesh.position.y = 0.22;
          vel.y = Math.abs(vel.y) * 0.32;
          vel.x *= 0.65;
          vel.z *= 0.65;
        }
        mesh.rotation.x += dt * 18;
        mesh.rotation.z += dt * 14;
      },
    });
  }

  spawnFlameJet(start, targetPos) {
    if (this.effects.length > 220) return;
    const dir = new THREE.Vector3().subVectors(targetPos, start).normalize();
    for (let i = 0; i < 4; i++) {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.textures.glowSprite,
          color: i % 2 === 0 ? '#ff6a00' : '#ffb703',
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      sprite.position.copy(start);
      sprite.scale.set(0.65, 0.65, 1);
      this.scene.add(sprite);

      const speed = 17 + Math.random() * 8;
      const spread = new THREE.Vector3(
        (Math.random() - 0.5) * 0.28,
        (Math.random() - 0.3) * 0.14,
        (Math.random() - 0.5) * 0.28
      );
      const vel = dir.clone().add(spread).normalize().multiplyScalar(speed);

      this.effects.push({
        mesh: sprite,
        age: 0,
        maxAge: 0.36 + Math.random() * 0.14,
        update: (e, p, dt) => {
          sprite.position.addScaledVector(vel, dt);
          sprite.position.y = Math.max(0.28, sprite.position.y + dt * 0.85);
          const sc = 0.7 + p * 2.5;
          sprite.scale.set(sc, sc, 1);
          sprite.material.opacity = (1 - p) * 0.88;
        },
      });
    }
  }

  // Heavy cannon muzzle shockwave ring (tank & howitzer blast wave!)
  spawnMuzzleShockRing(pos, dirVec, scale = 1.6) {
    const mat = new THREE.MeshBasicMaterial({
      color: '#ffdf9e',
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(this.ringGeo, mat);
    ring.position.copy(pos);
    ring.lookAt(pos.clone().add(dirVec));
    ring.scale.setScalar(0.35 * scale);
    this.scene.add(ring);
    this.effects.push({
      mesh: ring,
      age: 0,
      maxAge: 0.24,
      update: (e, p) => {
        ring.scale.setScalar((0.35 + p * 1.9) * scale);
        mat.opacity = (1 - p) * 0.85;
      },
    });
  }

  // Fiery rocket exhaust spark particle trail
  spawnRocketExhaust(pos, color = '#ff8c24', scale = 0.72) {
    if (this.effects.length > 235) return;
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.textures.glowSprite,
        color,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    sp.position.copy(pos);
    sp.scale.set(scale, scale, 1);
    this.scene.add(sp);
    this.effects.push({
      mesh: sp,
      age: 0,
      maxAge: 0.22,
      update: (e, p) => {
        const sc = scale * (1 + p * 0.9);
        sp.scale.set(sc, sc, 1);
        sp.material.opacity = (1 - p) * 0.92;
      },
    });
  }

  spawnSmokePuff(pos, scale = 1.0, color = '#60646b', maxAge = 0.7) {
    if (this.effects.length > 220) return;
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.textures.smokeSprite,
        color,
        transparent: true,
        opacity: 0.58,
        depthWrite: false,
      })
    );
    sprite.position.copy(pos);
    sprite.scale.set(scale, scale, 1);
    this.scene.add(sprite);
    this.effects.push({
      mesh: sprite,
      age: 0,
      maxAge,
      update: (e, p, dt) => {
        sprite.position.y += dt * 1.55;
        const sc = scale * (1 + p * 2.15);
        sprite.scale.set(sc, sc, 1);
        sprite.material.opacity = (1 - p) * 0.56;
      },
    });
  }

  spawnImpact(pos, color = '#ff9f43', isBlood = false) {
    const count = isBlood ? 6 : 5;
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: isBlood ? (i % 2 === 0 ? '#991b1b' : '#450a0a') : color,
        transparent: true,
        opacity: 0.92,
      });
      const mesh = new THREE.Mesh(this.boxGeo, mat);
      mesh.position.copy(pos);
      mesh.scale.setScalar(isBlood ? 0.58 : 0.44);
      this.scene.add(mesh);

      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 7.2,
        2.4 + Math.random() * 4.8,
        (Math.random() - 0.5) * 7.2
      );
      this.effects.push({
        mesh,
        age: 0,
        maxAge: 0.36,
        update: (e, p, dt) => {
          vel.y -= 15 * dt;
          mesh.position.addScaledVector(vel, dt);
          mesh.rotation.x += dt * 9;
          mat.opacity = 1 - p;
        },
      });
    }
  }

  // Multi-stage cinematic military explosion: blinding core flash + rising mushroom fireball + shockwave + flying burning shrapnel + scorch crater!
  spawnExplosion(pos, radius = 3.8, color = '#ff6a1a', leaveCrater = true) {
    // 1. Blinding white-yellow detonation core
    const coreMat = new THREE.MeshBasicMaterial({
      color: '#fff6d6',
      transparent: true,
      opacity: 0.98,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const core = new THREE.Mesh(this.sphereGeo, coreMat);
    core.position.set(pos.x, Math.max(0.45, pos.y), pos.z);
    core.scale.setScalar(0.35);
    this.scene.add(core);
    this.effects.push({
      mesh: core,
      age: 0,
      maxAge: 0.38,
      update: (e, p) => {
        core.scale.setScalar(0.35 + Math.pow(p, 0.55) * radius * 0.8);
        coreMat.opacity = (1 - p) * 0.98;
      },
    });

    // 2. Dual shockwave rings (inner fiery + outer dust blast wave)
    for (let r = 0; r < 2; r++) {
      const ringMat = new THREE.MeshBasicMaterial({
        color: r === 0 ? color : '#d6c7b2',
        transparent: true,
        opacity: r === 0 ? 0.92 : 0.55,
        side: THREE.DoubleSide,
        blending: r === 0 ? THREE.AdditiveBlending : THREE.NormalBlending,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(this.ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(pos.x, 0.14 + r * 0.03, pos.z);
      ring.scale.setScalar(0.4);
      this.scene.add(ring);
      this.effects.push({
        mesh: ring,
        age: 0,
        maxAge: r === 0 ? 0.45 : 0.72,
        update: (e, p) => {
          ring.scale.setScalar(0.4 + Math.pow(p, 0.7) * radius * (r === 0 ? 1.15 : 1.65));
          ringMat.opacity = (1 - p) * (r === 0 ? 0.92 : 0.55);
        },
      });
    }

    // 3. Rising mushroom fireball & billowing black/gray smoke plume + secondary spark bursts!
    const plumeCount = radius >= 4.2 ? 14 : 9;
    for (let i = 0; i < plumeCount; i++) {
      const isSmoke = i >= Math.floor(plumeCount * 0.48);
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: isSmoke ? this.textures.smokeSprite : this.textures.glowSprite,
          color: isSmoke ? '#222428' : i % 3 === 0 ? '#fff0b3' : i % 2 === 0 ? color : '#ff9f1c',
          transparent: true,
          opacity: isSmoke ? 0.78 : 0.96,
          blending: isSmoke ? THREE.NormalBlending : THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      const spread = radius * (isSmoke ? 0.56 : 0.42);
      sp.position.set(
        pos.x + (Math.random() - 0.5) * spread,
        0.4 + Math.random() * 1.1,
        pos.z + (Math.random() - 0.5) * spread
      );
      const baseSc = radius * (isSmoke ? 0.95 : 0.82);
      sp.scale.set(baseSc, baseSc, 1);
      this.scene.add(sp);
      const vy = (isSmoke ? 4.8 : 3.2) + Math.random() * 5.2;
      const vx = (Math.random() - 0.5) * 2.8;
      const vz = (Math.random() - 0.5) * 2.8;
      this.effects.push({
        mesh: sp,
        age: 0,
        maxAge: isSmoke ? 1.5 : 0.72,
        update: (e, p, dt) => {
          sp.position.x += vx * dt * (1 - p);
          sp.position.z += vz * dt * (1 - p);
          sp.position.y += vy * dt * (1 - p * 0.6);
          const sc = baseSc * (0.85 + p * (isSmoke ? 2.1 : 1.45));
          sp.scale.set(sc, sc, 1);
          sp.material.opacity = (1 - p) * (isSmoke ? 0.72 : 0.94);
        },
      });
    }

    // 4. Flying incandescent shrapnel & sparks chunks
    const debrisCount = radius >= 4.0 ? 15 : 8;
    for (let d = 0; d < debrisCount; d++) {
      const mat = new THREE.MeshBasicMaterial({
        color: d % 2 === 0 ? '#ff9838' : '#2d2a26',
        transparent: true,
        opacity: 0.95,
      });
      const chunk = new THREE.Mesh(this.boxGeo, mat);
      chunk.position.set(pos.x, 0.6, pos.z);
      chunk.scale.setScalar(0.55 + Math.random() * 0.65);
      this.scene.add(chunk);
      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * radius * 3.8,
        5.5 + Math.random() * 7.5,
        (Math.random() - 0.5) * radius * 3.8
      );
      this.effects.push({
        mesh: chunk,
        age: 0,
        maxAge: 0.85,
        update: (e, p, dt) => {
          vel.y -= 18 * dt;
          chunk.position.addScaledVector(vel, dt);
          chunk.position.y = Math.max(0.1, chunk.position.y);
          chunk.rotation.x += dt * 11;
          chunk.rotation.y += dt * 9;
          mat.opacity = 1 - p;
        },
      });
    }

    // 5. Temporary blast scorch crater decal on highway
    if (leaveCrater) {
      const craterMat = new THREE.MeshBasicMaterial({
        color: '#0e0f11',
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
      });
      const crater = new THREE.Mesh(this.craterGeo, craterMat);
      crater.rotation.x = -Math.PI / 2;
      crater.position.set(pos.x, 0.045, pos.z);
      crater.scale.setScalar(radius * 0.45);
      this.scene.add(crater);
      this.effects.push({
        mesh: crater,
        age: 0,
        maxAge: 9.0,
        update: (e, p) => {
          if (p > 0.7) craterMat.opacity = (1 - (p - 0.7) / 0.3) * 0.62;
        },
      });
    }

    if (this.dynamicLights.length < 8) {
      const light = new THREE.PointLight(color, 18, radius * 6, 1.45);
      light.position.set(pos.x, 2.4, pos.z);
      this.scene.add(light);
      this.dynamicLights.push({ light, age: 0, maxAge: 0.42, baseIntensity: 18 });
    }
  }

  spawnEmpWave(origin) {
    const mat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(this.ringGeo, mat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(origin.x, 0.35, origin.z);
    ring.scale.setScalar(1);
    this.scene.add(ring);

    this.effects.push({
      mesh: ring,
      age: 0,
      maxAge: 1.15,
      update: (e, p) => {
        ring.scale.setScalar(1 + p * 78);
        mat.opacity = (1 - p) * 0.78;
      },
    });
  }

  update(dt) {
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i];
      e.age += dt;
      const p = Math.min(1, e.age / e.maxAge);
      e.update(e, p, dt);
      if (e.age >= e.maxAge) {
        this.scene.remove(e.mesh);
        if (e.disposeChildren) {
          e.mesh.traverse((ch) => {
            if (ch.isMesh) {
              if (ch.geometry) ch.geometry.dispose();
              if (ch.material) ch.material.dispose();
            }
          });
        } else {
          if (e.disposeGeo && e.mesh.geometry) e.mesh.geometry.dispose();
          if (e.mesh.material) e.mesh.material.dispose();
        }
        this.effects.splice(i, 1);
      }
    }

    for (let i = this.dynamicLights.length - 1; i >= 0; i--) {
      const dl = this.dynamicLights[i];
      dl.age += dt;
      const p = Math.min(1, dl.age / dl.maxAge);
      dl.light.intensity = dl.baseIntensity * (1 - p);
      if (dl.age >= dl.maxAge) {
        this.scene.remove(dl.light);
        this.dynamicLights.splice(i, 1);
      }
    }
  }
}
