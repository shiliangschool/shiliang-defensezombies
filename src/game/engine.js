import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  ARMORY_UPGRADES,
  BATTLEFIELD_BOUNDS,
  COMMANDER_RANKS,
  DEPLOY_MODES,
  ENEMY_TYPES,
  INITIAL_STATE,
  TACTICAL_SKILLS,
  UNIT_TYPES,
  generateWaveConfig,
  getDeployCost,
  getUnitStatsAtLevel,
} from './config.js';
import { createBattlefieldTextures } from './textures.js';
import { buildBattlefield, updateBattlefieldAmbience } from './environment.js';
import { createA10JetModel, createBombModel, createEnemyModel, createUnitModel } from './models.js';
import { VFXManager } from './vfx.js';
import { sound } from './audio.js';

export class GameEngine {
  constructor(canvasContainer, callbacks = {}) {
    this.container = canvasContainer;
    this.callbacks = callbacks;

    this.state = null;
    this.units = [];
    this.enemies = [];
    this.projectiles = [];
    this.fallingBombs = [];
    this.spawnQueue = [];
    this.activeJets = [];

    this.deployMode = 'single';
    this.selectedCardId = null;
    this.selectedUnit = null;
    this.movingUnit = null;
    this.hoverPoint = null;

    this.paused = true;
    this.started = false;
    this.gameOver = false;
    this.victory = false;
    this.endlessMode = false;
    this.speedMultiplier = 1;
    this.elapsed = 0;
    this.shakeTime = 0;
    this.shakeIntensity = 0;

    this.waveActive = false;
    this.waveCountdown = 6;
    this.currentWaveConfig = null;
    this.nextWaveConfig = generateWaveConfig(1);

    this.skillCooldowns = { airstrike: 0, emp: 0, overdrive: 0 };
    this.overdriveTimer = 0;
    this.empActiveTimer = 0;

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2(-99, -99);

    this._initThree();
    this._initIndicators();
    this.resetGame();
    this._bindEvents();
    this._lastTime = performance.now();
    this._rafId = requestAnimationFrame((t) => this._loop(t));
  }

  _initThree() {
    this.scene = new THREE.Scene();

    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(46, w / h, 0.5, 290);
    this.baseCamPos = new THREE.Vector3(0, 26.5, 44.5);
    this.baseCamLook = new THREE.Vector3(0, 0.0, -3.5);
    this.camera.position.copy(this.baseCamPos);
    this.camera.lookAt(this.baseCamLook);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    // Generate PBR IBL environment map so metallic gun barrels & armor reflect dusk light cleanly without turning black
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = envTex;
    this.scene.environmentIntensity = 0.6;
    pmrem.dispose();

    this.container.appendChild(this.renderer.domElement);

    this.textures = createBattlefieldTextures();
    this.envData = buildBattlefield(this.scene, this.textures);
    this.vfx = new VFXManager(this.scene, this.textures);
  }

  _initIndicators() {
    this.rangeRing = new THREE.Mesh(
      new THREE.RingGeometry(0.97, 1.0, 64),
      new THREE.MeshBasicMaterial({
        color: '#38bdf8',
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.rangeRing.rotation.x = -Math.PI / 2;
    this.rangeRing.position.y = 0.22;
    this.rangeRing.visible = false;
    this.scene.add(this.rangeRing);

    this.rangeFill = new THREE.Mesh(
      new THREE.CircleGeometry(0.97, 64),
      new THREE.MeshBasicMaterial({
        color: '#38bdf8',
        transparent: true,
        opacity: 0.075,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.rangeFill.rotation.x = -Math.PI / 2;
    this.rangeFill.position.y = 0.21;
    this.rangeFill.visible = false;
    this.scene.add(this.rangeFill);

    this.selectionRing = new THREE.Mesh(
      new THREE.RingGeometry(0.9, 1.06, 32),
      new THREE.MeshBasicMaterial({
        color: '#fbbf24',
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.selectionRing.rotation.x = -Math.PI / 2;
    this.selectionRing.position.y = 0.24;
    this.selectionRing.visible = false;
    this.scene.add(this.selectionRing);

    this.ghostContainer = new THREE.Group();
    this.ghostContainer.visible = false;
    this.scene.add(this.ghostContainer);
    this.ghostItems = [];
    this.ghostSignature = '';
  }

  resetGame() {
    for (const u of this.units) this.scene.remove(u.model.root);
    for (const e of this.enemies) this.scene.remove(e.model.root);
    for (const p of this.projectiles) this.scene.remove(p.mesh);
    for (const b of this.fallingBombs) this.scene.remove(b.mesh);
    for (const j of this.activeJets) this.scene.remove(j.mesh);

    this.units = [];
    this.enemies = [];
    this.projectiles = [];
    this.fallingBombs = [];
    this.spawnQueue = [];
    this.activeJets = [];

    this.state = {
      ...INITIAL_STATE,
      kills: 0,
      armory: { ammo: 0, reload: 0, fortify: 0, reactor: 0 },
    };

    this.selectedCardId = null;
    this.selectedUnit = null;
    this.movingUnit = null;
    this.hoverPoint = null;
    this.gameOver = false;
    this.victory = false;
    this.endlessMode = false;
    this.waveActive = false;
    this.waveCountdown = 6.0;
    this.currentWaveConfig = null;
    this.nextWaveConfig = generateWaveConfig(1);
    this.skillCooldowns = { airstrike: 0, emp: 0, overdrive: 0 };
    this.overdriveTimer = 0;
    this.empActiveTimer = 0;
    this.speedMultiplier = 1;

    this._rebuildGhostModels();
    this._updatePlacementVisuals();
    this._emitHud(true);
  }

  startGame() {
    sound.init();
    sound.playUI('deploy');
    this.started = true;
    this.paused = false;
    this._emitHud(true);
  }

  continueEndless() {
    this.victory = false;
    this.endlessMode = true;
    this.paused = false;
    this.waveCountdown = 4;
    this.nextWaveConfig = generateWaveConfig(this.state.wave + 1);
    this._emitHud(true);
  }

  togglePause() {
    if (!this.started || this.gameOver || this.victory) return;
    this.paused = !this.paused;
    sound.playUI('click');
    this._emitHud(true);
  }

  toggleSpeed() {
    this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
    sound.playUI('click');
    this._emitHud(true);
  }

  setDeployMode(modeId) {
    if (!DEPLOY_MODES[modeId] || this.deployMode === modeId) return;
    this.deployMode = modeId;
    sound.playUI('click');
    this._rebuildGhostModels();
    this._updatePlacementVisuals();
    this._emitHud(true);
  }

  toggleDeployMode() {
    this.setDeployMode(this.deployMode === 'single' ? 'squad' : 'single');
  }

  selectCard(unitTypeId) {
    this.movingUnit = null;
    if (this.selectedCardId === unitTypeId) {
      this.selectedCardId = null;
    } else {
      this.selectedCardId = unitTypeId;
      this.selectedUnit = null;
      sound.playUI('click');
    }
    this._rebuildGhostModels();
    this._updatePlacementVisuals();
    this._emitHud(true);
  }

  startRepositionSelectedUnit() {
    if (!this.selectedUnit) return;
    this.movingUnit = this.selectedUnit;
    this.selectedCardId = null;
    sound.playUI('click');
    this._rebuildGhostModels();
    this._updatePlacementVisuals();
    this._emitHud(true);
  }

  cancelSelection() {
    this.selectedCardId = null;
    this.selectedUnit = null;
    this.movingUnit = null;
    this._rebuildGhostModels();
    this._updatePlacementVisuals();
    this._emitHud(true);
  }

  callNextWaveEarly() {
    if (!this.started || this.paused || this.gameOver || this.waveActive) return;
    const bonus = Math.round(this.waveCountdown * 6);
    if (bonus > 0) {
      this.state.gold += bonus;
      this._spawnFloatingText(0, 2.2, 6.8, `+${bonus} 提前备战奖励`, '#fbbf24');
    }
    this._startNextWave();
  }

  getCommanderRank() {
    let rank = COMMANDER_RANKS[0];
    for (const r of COMMANDER_RANKS) {
      if (this.state.xp >= r.xpRequired) rank = r;
    }
    return rank;
  }

  getNextRank() {
    const cur = this.getCommanderRank();
    return COMMANDER_RANKS.find((r) => r.level === cur.level + 1) || null;
  }

  getUnitEffectiveStats(unit, levelOverride = null) {
    const rank = this.getCommanderRank();
    const lv = levelOverride !== null ? levelOverride : unit.level;
    const stats = getUnitStatsAtLevel(unit.typeId, lv, this.state.armory, rank.bonusDmg);
    if (this.overdriveTimer > 0) {
      stats.fireRate = +(stats.fireRate * 1.45).toFixed(2);
    }
    return stats;
  }

  _getFormationPositions(centerX, centerZ, unitTypeId, isSingleOverride = false) {
    const cfg = UNIT_TYPES[unitTypeId];
    const mode = isSingleOverride ? DEPLOY_MODES.single : DEPLOY_MODES[this.deployMode];
    if (mode.count === 1) return [{ x: centerX, z: centerZ }];
    const sp = cfg.squadSpacing || 2.2;
    return [
      { x: centerX, z: centerZ - sp * 0.42 },
      { x: centerX - sp * 0.56, z: centerZ + sp * 0.42 },
      { x: centerX + sp * 0.56, z: centerZ + sp * 0.42 },
    ];
  }

  _checkPositionValid(x, z, radius, ignoreUnit = null) {
    const b = BATTLEFIELD_BOUNDS;
    if (
      x - radius * 0.65 < b.deployMinX ||
      x + radius * 0.65 > b.deployMaxX ||
      z - radius * 0.65 < b.deployMinZ ||
      z + radius * 0.65 > b.deployMaxZ
    ) {
      return false;
    }
    for (const u of this.units) {
      if (u === ignoreUnit) continue;
      const otherR = UNIT_TYPES[u.typeId].footprintRadius;
      const minD = (radius + otherR) * 0.92;
      if (Math.hypot(x - u.position.x, z - u.position.z) < minD) return false;
    }
    return true;
  }

  _rebuildGhostModels() {
    const activeType = this.movingUnit ? this.movingUnit.typeId : this.selectedCardId;
    const activeCount = this.movingUnit ? 1 : DEPLOY_MODES[this.deployMode].count;
    const sig = activeType ? `${activeType}_${activeCount}_${this.movingUnit ? this.movingUnit.level : 1}` : '';

    if (sig === this.ghostSignature) return;
    this.ghostSignature = sig;

    while (this.ghostContainer.children.length > 0) {
      this.ghostContainer.remove(this.ghostContainer.children[0]);
    }
    this.ghostItems = [];

    if (!activeType) {
      this.ghostContainer.visible = false;
      return;
    }

    const cfg = UNIT_TYPES[activeType];
    for (let i = 0; i < activeCount; i++) {
      const wrap = new THREE.Group();
      const ghostModel = createUnitModel(activeType, this.movingUnit ? this.movingUnit.level : 1, this.textures, {
        isGhost: true,
      });
      wrap.add(ghostModel.root);

      const footMat = new THREE.MeshBasicMaterial({
        color: '#22c55e',
        transparent: true,
        opacity: 0.75,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const footRing = new THREE.Mesh(
        new THREE.RingGeometry(cfg.footprintRadius * 0.84, cfg.footprintRadius, 28),
        footMat
      );
      footRing.rotation.x = -Math.PI / 2;
      footRing.position.y = 0.04;
      wrap.add(footRing);

      this.ghostContainer.add(wrap);
      this.ghostItems.push({ wrap, ghostModel, footMat });
    }
  }

  _updatePlacementVisuals() {
    const isPlacing = !!(this.selectedCardId || this.movingUnit);
    this.envData.zoneFillMat.opacity = isPlacing ? 0.095 : 0.025;
    this.envData.zoneBorderMat.opacity = isPlacing ? 0.85 : 0.3;
    this.envData.zoneBorderMat.color.set(this.movingUnit ? '#fbbf24' : '#38bdf8');

    if (isPlacing && this.hoverPoint) {
      const typeId = this.movingUnit ? this.movingUnit.typeId : this.selectedCardId;
      const cfg = UNIT_TYPES[typeId];
      const positions = this._getFormationPositions(this.hoverPoint.x, this.hoverPoint.z, typeId, !!this.movingUnit);

      this.ghostContainer.visible = true;
      let allValid = true;
      if (!this.movingUnit && this.units.length + positions.length > BATTLEFIELD_BOUNDS.maxTotalUnits) {
        allValid = false;
      }

      positions.forEach((pt, idx) => {
        const item = this.ghostItems[idx];
        if (!item) return;
        const ok = this._checkPositionValid(pt.x, pt.z, cfg.footprintRadius, this.movingUnit);
        if (!ok) allValid = false;

        item.wrap.position.set(pt.x, 0.17, pt.z);
        const col = ok ? (this.movingUnit ? '#fbbf24' : '#38bdf8') : '#ef4444';
        item.footMat.color.set(ok ? '#22c55e' : '#ef4444');
        item.ghostModel.root.traverse((obj) => {
          if (obj.isMesh && obj.material && obj.material.color) {
            obj.material.color.set(col);
            if (obj.material.emissive) obj.material.emissive.set(ok ? '#0369a1' : '#991b1b');
          }
        });
      });

      this.rangeRing.position.set(this.hoverPoint.x, 0.22, this.hoverPoint.z);
      this.rangeFill.position.set(this.hoverPoint.x, 0.21, this.hoverPoint.z);
      const previewRange = this.movingUnit ? this.getUnitEffectiveStats(this.movingUnit).range : cfg.range;
      this.rangeRing.scale.setScalar(previewRange);
      this.rangeFill.scale.setScalar(previewRange);
      const rColor = allValid ? cfg.tagColor : '#ef4444';
      this.rangeRing.material.color.set(rColor);
      this.rangeFill.material.color.set(rColor);
      this.rangeRing.visible = true;
      this.rangeFill.visible = true;
      this.selectionRing.visible = false;
      return;
    }

    this.ghostContainer.visible = false;

    if (this.selectedUnit) {
      const stats = this.getUnitEffectiveStats(this.selectedUnit);
      const fp = UNIT_TYPES[this.selectedUnit.typeId].footprintRadius;
      this.rangeRing.position.set(this.selectedUnit.position.x, 0.22, this.selectedUnit.position.z);
      this.rangeFill.position.set(this.selectedUnit.position.x, 0.21, this.selectedUnit.position.z);
      this.rangeRing.scale.setScalar(stats.range);
      this.rangeFill.scale.setScalar(stats.range);
      this.rangeRing.material.color.set('#fbbf24');
      this.rangeFill.material.color.set('#fbbf24');
      this.rangeRing.visible = true;
      this.rangeFill.visible = true;

      this.selectionRing.position.set(this.selectedUnit.position.x, 0.24, this.selectedUnit.position.z);
      this.selectionRing.scale.setScalar(fp * (this.selectedUnit.level >= 3 ? 1.32 : 1.18));
      this.selectionRing.visible = true;
    } else {
      this.rangeRing.visible = false;
      this.rangeFill.visible = false;
      this.selectionRing.visible = false;
    }
  }

  _attachPickCollider(unit) {
    const cfg = UNIT_TYPES[unit.typeId];
    const r = Math.max(0.85, cfg.footprintRadius * 1.12);
    const pickMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(r, r, 2.3, 10),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    pickMesh.position.y = 1.1;
    pickMesh.userData = { unitRef: unit };
    unit.model.root.add(pickMesh);
    unit.pickMesh = pickMesh;
  }

  _createDeployedUnit(unitTypeId, x, z, perUnitCost) {
    const model = createUnitModel(unitTypeId, 1, this.textures);
    model.root.position.set(x, 0.17, z);
    this.scene.add(model.root);

    const initStats = getUnitStatsAtLevel(unitTypeId, 1, this.state.armory, this.getCommanderRank().bonusDmg);
    const unit = {
      id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      typeId: unitTypeId,
      position: new THREE.Vector3(x, 0.17, z),
      level: 1,
      totalInvested: perUnitCost,
      durability: initStats.maxDurability,
      maxDurability: initStats.maxDurability,
      kills: 0,
      totalDamage: 0,
      priority: 'nearest',
      cooldown: 0.12 + Math.random() * 0.12,
      recoil: 0,
      spinSpeed: 0,
      muzzleToggle: 0,
      model,
      pickMesh: null,
    };
    this._attachPickCollider(unit);
    this.units.push(unit);
    return unit;
  }

  deployAtPoint(centerX, centerZ) {
    if (!this.selectedCardId) return false;
    const cfg = UNIT_TYPES[this.selectedCardId];
    const mode = DEPLOY_MODES[this.deployMode];
    const totalCost = getDeployCost(this.selectedCardId, this.deployMode);
    const positions = this._getFormationPositions(centerX, centerZ, this.selectedCardId, false);

    if (this.units.length + positions.length > BATTLEFIELD_BOUNDS.maxTotalUnits) {
      sound.playUI('error');
      this._notify(`阵地兵力已达上限 (${BATTLEFIELD_BOUNDS.maxTotalUnits})，请点击已有武器进行强化升级！`, 'warn');
      return false;
    }

    if (this.state.gold < totalCost) {
      sound.playUI('error');
      this._notify(`军费不足！需要 ${totalCost} 金币`, 'warn');
      return false;
    }

    for (const pt of positions) {
      if (!this._checkPositionValid(pt.x, pt.z, cfg.footprintRadius, null)) {
        sound.playUI('error');
        this._notify('位置空间不足或与其他单位重叠，请微调摆放位置', 'warn');
        return false;
      }
    }

    this.state.gold -= totalCost;
    const perCost = Math.round(totalCost / positions.length);
    let lastCreated = null;

    positions.forEach((pt) => {
      lastCreated = this._createDeployedUnit(this.selectedCardId, pt.x, pt.z, perCost);
      this.vfx.spawnSmokePuff(new THREE.Vector3(pt.x, 0.35, pt.z), 1.2, '#94a3b8');
    });

    sound.playUI('deploy');
    const tag = mode.count > 1 ? `编组部署 ${cfg.shortName} ×${mode.count}` : `部署 ${cfg.shortName}`;
    this._spawnFloatingText(centerX, 1.9, centerZ, tag, '#38bdf8');

    if (this.state.gold < totalCost) {
      this.selectedCardId = null;
      this.selectedUnit = lastCreated;
      this._rebuildGhostModels();
    }
    this._updatePlacementVisuals();
    this._emitHud(true);
    return true;
  }

  completeReposition(x, z) {
    const u = this.movingUnit;
    if (!u) return false;
    const cfg = UNIT_TYPES[u.typeId];
    if (!this._checkPositionValid(x, z, cfg.footprintRadius, u)) {
      sound.playUI('error');
      this._notify('该目标位置已被占用或超出布防区', 'warn');
      return false;
    }

    u.position.set(x, 0.17, z);
    u.model.root.position.copy(u.position);
    this.vfx.spawnSmokePuff(new THREE.Vector3(x, 0.35, z), 1.3, '#cbd5e1');
    sound.playUI('deploy');
    this._spawnFloatingText(x, 1.9, z, '阵地转移完成', '#fbbf24');

    this.movingUnit = null;
    this.selectedUnit = u;
    this._rebuildGhostModels();
    this._updatePlacementVisuals();
    this._emitHud(true);
    return true;
  }

  upgradeSelectedUnit() {
    const unit = this.selectedUnit;
    if (!unit || unit.level >= 3) return false;
    const stats = this.getUnitEffectiveStats(unit);
    const cost = stats.upgradeCost;
    if (this.state.gold < cost) {
      sound.playUI('error');
      this._notify(`军费不足！升级需要 ${cost} 金币`, 'warn');
      return false;
    }

    this.state.gold -= cost;
    unit.level += 1;
    unit.totalInvested += cost;

    // Rebuild evolved 3D visual model preserving rotation!
    const prevYaw = unit.model.turretYaw.rotation.y;
    this.scene.remove(unit.model.root);
    unit.model = createUnitModel(unit.typeId, unit.level, this.textures);
    unit.model.root.position.copy(unit.position);
    unit.model.turretYaw.rotation.y = prevYaw;
    this._attachPickCollider(unit);
    this.scene.add(unit.model.root);

    const newStats = this.getUnitEffectiveStats(unit);
    unit.maxDurability = newStats.maxDurability;
    unit.durability = newStats.maxDurability; // Upgrading overhauls & restores 100% durability!
    sound.playUI('upgrade');
    this.vfx.spawnMuzzleFlash(unit.position.clone().add(new THREE.Vector3(0, 1.3, 0)), null, '#fbbf24', 2.4, true);
    this.vfx.spawnSmokePuff(unit.position.clone().add(new THREE.Vector3(0, 0.5, 0)), 1.7, '#fde68a', 0.55);
    this._spawnFloatingText(unit.position.x, 2.5, unit.position.z, `★ 晋升 Lv.${unit.level} ${newStats.levelTitle}!`, '#fbbf24');
    this._notify(`武器已强化至 Lv.${unit.level}：${newStats.levelTitle}（耐久已翻新满值）`, 'rank');
    this._updatePlacementVisuals();
    this._emitHud(true);
    return true;
  }

  getUnitRepairCost(unit) {
    if (!unit) return 0;
    const missingRatio = Math.max(0, 1 - unit.durability / unit.maxDurability);
    if (missingRatio <= 0.01) return 0;
    return Math.max(15, Math.round(unit.totalInvested * 0.35 * missingRatio));
  }

  repairSelectedUnit() {
    const unit = this.selectedUnit;
    if (!unit || unit.durability >= unit.maxDurability) return false;
    const cost = this.getUnitRepairCost(unit);
    if (this.state.gold < cost) {
      sound.playUI('error');
      this._notify(`军费不足！维护耐久需要 ${cost} 金币`, 'warn');
      return false;
    }
    this.state.gold -= cost;
    unit.durability = unit.maxDurability;
    sound.playUI('upgrade');
    this.vfx.spawnMuzzleFlash(unit.position.clone().add(new THREE.Vector3(0, 1.1, 0)), null, '#38bdf8', 1.6, false);
    this._spawnFloatingText(unit.position.x, 2.1, unit.position.z, '🔧 耐久已修复 100%', '#38bdf8');
    this._emitHud(true);
    return true;
  }

  _destroyUnitByDurability(unit) {
    const cfg = UNIT_TYPES[unit.typeId];
    this.vfx.spawnExplosion(unit.position.clone().add(new THREE.Vector3(0, 0.9, 0)), 3.2, '#ff6a1a', false);
    this.vfx.spawnSmokePuff(unit.position.clone().add(new THREE.Vector3(0, 1.0, 0)), 2.2, '#1f2328', 1.3);
    sound.playExplosion(false);
    this._addCameraShake(0.24, 0.24);
    this._spawnFloatingText(unit.position.x, 2.4, unit.position.z, `💥 ${cfg.shortName} 耐久耗尽报废!`, '#ef4444');
    this._notify(`【${cfg.name}】耐久耗尽炸毁报废！请重新购买部署`, 'alert');

    this.scene.remove(unit.model.root);
    this.units = this.units.filter((u) => u !== unit);
    if (this.selectedUnit === unit) this.selectedUnit = null;
    if (this.movingUnit === unit) this.movingUnit = null;
    this._rebuildGhostModels();
    this._updatePlacementVisuals();
    this._emitHud(true);
  }

  setSelectedUnitPriority(priority) {
    if (!this.selectedUnit) return;
    this.selectedUnit.priority = priority;
    sound.playUI('click');
    this._emitHud(true);
  }

  sellSelectedUnit() {
    const unit = this.selectedUnit;
    if (!unit) return;
    const refund = Math.round(unit.totalInvested * 0.72);
    this.state.gold += refund;
    this.scene.remove(unit.model.root);
    this.units = this.units.filter((u) => u !== unit);
    this.selectedUnit = null;
    this.movingUnit = null;

    sound.playUI('click');
    this.vfx.spawnSmokePuff(unit.position, 1.4, '#cbd5e1');
    this._spawnFloatingText(unit.position.x, 1.6, unit.position.z, `+${refund} 回收`, '#fbbf24');
    this._rebuildGhostModels();
    this._updatePlacementVisuals();
    this._emitHud(true);
  }

  buyArmoryUpgrade(upgradeId) {
    const cfg = ARMORY_UPGRADES.find((a) => a.id === upgradeId);
    if (!cfg) return;
    const curLv = this.state.armory[upgradeId] || 0;
    if (curLv >= cfg.maxLevel) return;
    const cost = cfg.baseCost + curLv * cfg.costStep;
    if (this.state.gold < cost) {
      sound.playUI('error');
      this._notify(`军费不足！研发需要 ${cost} 金币`, 'warn');
      return;
    }

    this.state.gold -= cost;
    this.state.armory[upgradeId] = curLv + 1;

    if (upgradeId === 'fortify') {
      this.state.maxBaseHp += 350;
      this.state.baseHp = Math.min(this.state.maxBaseHp, this.state.baseHp + 350);
    } else if (upgradeId === 'reactor') {
      this.state.maxEnergy += 25;
      this.state.energyRegen = +(INITIAL_STATE.energyRegen * (1 + this.state.armory.reactor * 0.25)).toFixed(2);
      this.state.energy = Math.min(this.state.maxEnergy, this.state.energy + 25);
    }

    sound.playUI('upgrade');
    this._notify(`军械升级完成：${cfg.name} Lv.${curLv + 1}`, 'info');
    this._emitHud(true);
  }

  triggerSkill(skillId) {
    if (!this.started || this.paused || this.gameOver) return;
    const skill = TACTICAL_SKILLS[skillId];
    if (!skill) return;
    if (this.skillCooldowns[skillId] > 0) {
      sound.playUI('error');
      return;
    }
    if (this.state.energy < skill.energyCost) {
      sound.playUI('error');
      this._notify('战术蓝条能量不足！', 'warn');
      return;
    }

    this.state.energy -= skill.energyCost;
    this.skillCooldowns[skillId] = skill.cooldown;

    if (skillId === 'airstrike') this._executeAirstrike();
    else if (skillId === 'emp') this._executeEmp();
    else if (skillId === 'overdrive') this._executeOverdrive();
    this._emitHud(true);
  }

  // Twin-ship A-10 Thunderbolt II cinematic bombing run: GAU-8 cannon strafing + visibly falling 3D MK-82 bombs!
  _executeAirstrike() {
    sound.playJetFlyby();
    this._notify('A-10 双机编队呼啸入场！GAU-8 扫射 + 10 枚航弹饱和轰炸！', 'alert');

    const formations = [
      { offsetX: -3.6, delayZ: 0, bank: 0.14 },
      { offsetX: 3.6, delayZ: 8.5, bank: -0.14 },
    ];

    formations.forEach((f, idx) => {
      const jetMesh = createA10JetModel();
      jetMesh.position.set(f.offsetX, 15.5, 28 + f.delayZ);
      jetMesh.rotation.z = f.bank;
      this.scene.add(jetMesh);

      const dropZs = idx === 0 ? [-2, -12, -22, -32, -42] : [-7, -17, -27, -37, -47];
      this.activeJets.push({
        mesh: jetMesh,
        x: f.offsetX,
        y: 15.5,
        z: 28 + f.delayZ,
        speed: 52,
        dropZs,
        droppedIndex: 0,
        strafeTimer: 0,
        smokeTimer: 0,
      });
    });
  }

  _executeEmp() {
    sound.playEmp();
    this.empActiveTimer = 7.0;
    this.vfx.spawnEmpWave(new THREE.Vector3(0, 0.3, 6.5));
    this._addCameraShake(0.32, 0.28);
    this._notify('全战区震撼干扰弹生效！敌军减速 65% 并破甲 55% 持续 7 秒', 'info');
    for (const e of this.enemies) e.empTimer = 7.0;
  }

  _executeOverdrive() {
    sound.playUI('upgrade');
    this.overdriveTimer = 9.0;
    const heal = Math.min(350, this.state.maxBaseHp - this.state.baseHp);
    this.state.baseHp = Math.min(this.state.maxBaseHp, this.state.baseHp + 350);
    this._notify(`防线抢修 +${Math.round(heal)} HP，全军射速 +45% 并回复 30% 武器耐久！`, 'info');
    this._spawnFloatingText(0, 2.5, 7.0, `+${Math.round(heal)} HP & 全军维护`, '#4ade80');
    for (const u of this.units) {
      u.durability = Math.min(u.maxDurability, u.durability + Math.round(u.maxDurability * 0.3));
      this.vfx.spawnMuzzleFlash(u.position.clone().add(new THREE.Vector3(0, 1.1, 0)), null, '#22c55e', 1.4, false);
    }
  }

  _startNextWave() {
    this.state.wave += 1;
    this.currentWaveConfig = this.nextWaveConfig || generateWaveConfig(this.state.wave);
    this.nextWaveConfig = generateWaveConfig(this.state.wave + 1);
    this.waveActive = true;
    this.spawnQueue = [];

    for (const g of this.currentWaveConfig.groups) {
      for (let i = 0; i < g.count; i++) {
        this.spawnQueue.push({ type: g.type, spawnAt: g.delay + i * g.interval });
      }
    }
    this.spawnQueue.sort((a, b) => a.spawnAt - b.spawnAt);
    this.waveElapsed = 0;

    if (this.currentWaveConfig.isBossWave) {
      sound.playUI('alert');
      this._notify(`高危警报！第 ${this.state.wave} 波 —— 末日暴君 BOSS 携重甲军团逼近！`, 'boss');
    } else if (this.state.wave === 4) {
      sound.playUI('alert');
      this._notify(`第 4 波警报：重装泰坦尸登场！请务必升级武器穿甲火力！`, 'warn');
    } else {
      sound.playUI('click');
      this._notify(`第 ${this.state.wave} 波尸潮来袭！全军开火拦截`, 'info');
    }
    this._emitHud(true);
  }

  _spawnEnemy(typeId) {
    const base = ENEMY_TYPES[typeId];
    const hpMult = this.currentWaveConfig ? this.currentWaveConfig.hpMult : 1;
    const speedMult = this.currentWaveConfig ? this.currentWaveConfig.speedMult : 1;
    const maxHp = Math.round(base.hp * hpMult);

    const model = createEnemyModel(base, this.textures);
    const laneX = (Math.random() - 0.5) * (BATTLEFIELD_BOUNDS.laneHalfWidth * 1.84);
    const spawnZ = BATTLEFIELD_BOUNDS.spawnZ - Math.random() * 5.5;
    model.root.position.set(laneX, 0, spawnZ);
    this.scene.add(model.root);

    this.enemies.push({
      id: `e_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      typeId,
      name: base.name,
      isBoss: !!base.isBoss,
      isCrawler: !!base.isCrawler,
      hp: maxHp,
      maxHp,
      speed: base.speed * speedMult,
      armor: base.armor,
      damage: base.damage,
      attackInterval: base.attackInterval,
      attackCooldown: 0.4,
      explodesOnBarricade: !!base.explodesOnBarricade,
      gold: base.gold,
      score: base.score,
      xp: base.xp,
      energyGain: base.energyGain,
      radius: base.radius,
      position: new THREE.Vector3(laneX, 0, spawnZ),
      walkPhase: Math.random() * Math.PI * 2,
      hitFlash: 0,
      burnTimer: 0,
      burnDps: 0,
      slowTimer: 0,
      slowFactor: 1,
      empTimer: 0,
      dead: false,
      model,
    });
  }

  _damageEnemy(enemy, rawDamage, armorPierce = 0, sourceUnit = null, isCrit = false) {
    if (enemy.dead) return;
    const effectiveArmor = Math.max(0, enemy.armor * (enemy.empTimer > 0 ? 0.45 : 1) * (1 - armorPierce));
    const finalDmg = Math.max(1, rawDamage * (1 - effectiveArmor));
    enemy.hp -= finalDmg;
    enemy.hitFlash = 0.11;
    if (sourceUnit) sourceUnit.totalDamage += finalDmg;

    if (isCrit) {
      this._spawnFloatingText(enemy.position.x, enemy.position.y + 2.1, enemy.position.z, `爆头 ${Math.round(finalDmg)}!`, '#f43f5e');
    }

    if (enemy.hp <= 0) this._killEnemy(enemy, sourceUnit);
  }

  _killEnemy(enemy, sourceUnit = null) {
    if (enemy.dead) return;
    enemy.dead = true;
    this.scene.remove(enemy.model.root);

    this.state.gold += enemy.gold;
    this.state.score += enemy.score;
    this.state.kills += 1;
    this.state.energy = Math.min(this.state.maxEnergy, this.state.energy + enemy.energyGain);

    const prevRank = this.getCommanderRank().level;
    this.state.xp += enemy.xp;
    const newRank = this.getCommanderRank();
    if (newRank.level > prevRank) {
      sound.playUI('upgrade');
      this._notify(`军衔晋升：${newRank.title}！全军伤害永久 +${Math.round(newRank.bonusDmg * 100)}%`, 'rank');
    }

    if (sourceUnit) sourceUnit.kills += 1;

    if (enemy.typeId === 'bloater' || enemy.typeId === 'hazmat') {
      this.vfx.spawnExplosion(enemy.position.clone().add(new THREE.Vector3(0, 0.9, 0)), enemy.typeId === 'bloater' ? 3.0 : 2.0, '#84cc16', false);
      sound.playExplosion(false);
    } else if (enemy.isBoss) {
      this.vfx.spawnExplosion(enemy.position.clone().add(new THREE.Vector3(0, 1.5, 0)), 6.5, '#ff4d2e', true);
      sound.playExplosion(true);
      this._addCameraShake(0.7, 0.6);
      this._spawnFloatingText(enemy.position.x, 3.6, enemy.position.z, `BOSS 击杀! +${enemy.gold}G`, '#fbbf24');
    } else if (enemy.typeId === 'juggernaut') {
      this.vfx.spawnExplosion(enemy.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 3.5, '#f59e0b', false);
      sound.playExplosion(false);
      this._spawnFloatingText(enemy.position.x, 2.5, enemy.position.z, `重装泰坦击破! +${enemy.gold}`, '#fbbf24');
    } else {
      this.vfx.spawnImpact(enemy.position.clone().add(new THREE.Vector3(0, 1.0, 0)), '#991b1b', true);
      if (Math.random() < 0.25 || enemy.gold >= 30) {
        this._spawnFloatingText(enemy.position.x, 1.8, enemy.position.z, `+${enemy.gold}`, '#fbbf24');
      }
    }
  }

  _updateUnits(dt) {
    // Iterate backward because a unit can explode & be removed when durability hits 0
    for (let i = this.units.length - 1; i >= 0; i--) {
      const unit = this.units[i];
      const stats = this.getUnitEffectiveStats(unit);
      if (unit.cooldown > 0) unit.cooldown -= dt;

      // Update floating 3D weapon durability bar
      if (unit.model.durGroup) {
        const durRatio = Math.max(0.001, unit.durability / unit.maxDurability);
        unit.model.durGroup.visible = durRatio < 0.96 || this.selectedUnit === unit;
        if (unit.model.durGroup.visible) {
          unit.model.durGroup.lookAt(this.camera.position);
          unit.model.durFill.scale.x = durRatio;
          unit.model.durFill.position.x = -(1 - durRatio) * unit.model.durBarWidth * 0.5;
          if (durRatio < 0.25) {
            const flash = Math.sin(this.elapsed * 14) > 0;
            unit.model.durFillMat.color.setHex(flash ? 0xff2a2a : 0x991b1b);
          } else if (durRatio < 0.6) {
            unit.model.durFillMat.color.setHex(0xf59e0b);
          } else {
            unit.model.durFillMat.color.setHex(0x38bdf8);
          }
        }
      }

      if (unit.recoil > 0) {
        unit.recoil = Math.max(0, unit.recoil - dt * (unit.typeId === 'm777_howitzer' || unit.typeId === 'm1a2_tank' ? 2.6 : 6.0));
        const recoilScale =
          unit.typeId === 'm777_howitzer' || unit.typeId === 'm1a2_tank'
            ? 0.54
            : unit.typeId === 'rifleman' || unit.typeId === 'shotgunner'
              ? 0.12
              : 0.22;
        unit.model.recoilGroup.position.z = unit.recoil * recoilScale;
        if (unit.typeId === 'rifleman' || unit.typeId === 'shotgunner') {
          unit.model.recoilGroup.rotation.x = unit.recoil * 0.08;
        }
      }

      if (unit.model.spinGroups && unit.model.spinGroups.length > 0) {
        if (unit.spinSpeed > 0.1) {
          unit.model.spinGroups.forEach((sg) => {
            sg.rotation.z += unit.spinSpeed * dt;
          });
          unit.spinSpeed = Math.max(0, unit.spinSpeed - dt * 26);
        }
      }

      const target = this._acquireTarget(unit, stats.range);
      if (!target) continue;

      const dx = target.position.x - unit.position.x;
      const dz = target.position.z - unit.position.z;
      const desiredYaw = Math.atan2(-dx, -dz);
      let diff = desiredYaw - unit.model.turretYaw.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      unit.model.turretYaw.rotation.y += diff * Math.min(1, dt * (unit.typeId === 'm777_howitzer' || unit.typeId === 'm1a2_tank' ? 6.0 : 12));

      if (unit.cooldown <= 0 && Math.abs(diff) < 0.42) {
        this._fireUnit(unit, target, stats);
        unit.cooldown = 1 / stats.fireRate;
        unit.durability -= 1;
        if (unit.durability <= 0) {
          this._destroyUnitByDurability(unit);
        }
      }
    }
  }

  _acquireTarget(unit, range) {
    let best = null;
    let bestScore = -Infinity;
    const rangeSq = range * range;
    const minVisibleZ = BATTLEFIELD_BOUNDS.engageMinZ ?? -58;

    for (const e of this.enemies) {
      if (e.dead) continue;
      // Never lock onto & kill enemies off-screen before they visibly surge onto the highway!
      if (e.position.z < minVisibleZ) continue;
      const dx = e.position.x - unit.position.x;
      const dz = e.position.z - unit.position.z;
      const distSq = dx * dx + dz * dz;
      if (distSq > rangeSq) continue;

      let s = 0;
      if (unit.priority === 'nearest') s = e.position.z * 10 - Math.sqrt(distSq);
      else if (unit.priority === 'strongest') s = e.hp + (e.isBoss ? 80000 : e.typeId === 'juggernaut' ? 15000 : 0);
      else s = -e.hp;

      if (s > bestScore) {
        bestScore = s;
        best = e;
      }
    }
    return best;
  }

  _fireUnit(unit, target, stats) {
    const muzzles = unit.model.muzzlePoints;
    const muzzleObj = muzzles[unit.muzzleToggle % muzzles.length];
    unit.muzzleToggle += 1;

    const muzzlePos = new THREE.Vector3();
    muzzleObj.getWorldPosition(muzzlePos);

    const enemyY = target.isCrawler ? 0.45 : 1.05 * ENEMY_TYPES[target.typeId].scale * 0.72;
    const targetHitPos = target.position.clone().add(new THREE.Vector3(0, enemyY, 0));
    const aimDir = new THREE.Vector3().subVectors(targetHitPos, muzzlePos).normalize();
    const rightDir = new THREE.Vector3().crossVectors(aimDir, new THREE.Vector3(0, 1, 0)).normalize();

    unit.recoil = 1.0;
    sound.playShot(stats.projectileType);

    if (stats.projectileType === 'bullet' || stats.projectileType === 'heavy_bullet' || stats.projectileType === 'minigun') {
      const isMini = stats.projectileType === 'minigun';
      const isHeavy = stats.projectileType === 'heavy_bullet';
      if (isMini) unit.spinSpeed = 42;

      this.vfx.spawnMuzzleFlash(
        muzzlePos,
        aimDir,
        isMini ? '#ffaa33' : '#ffcf5c',
        isHeavy ? 1.15 : isMini ? 1.05 : 0.72,
        !isMini || Math.random() < 0.5
      );
      if (Math.random() < (isMini ? 0.35 : 0.72)) {
        this.vfx.spawnShellCasing(muzzlePos.clone().addScaledVector(aimDir, -0.7), rightDir);
      }

      const spread = isMini ? 0.65 : isHeavy ? 0.34 : 0.24;
      const jitter = new THREE.Vector3((Math.random() - 0.5) * spread, (Math.random() - 0.5) * 0.24, 0);
      const hitPt = targetHitPos.clone().add(jitter);

      this.vfx.spawnBulletBolt(muzzlePos, hitPt, {
        color: isMini ? '#ff8c24' : isHeavy ? '#ffd15c' : '#ffe999',
        speed: isHeavy ? 130 : isMini ? 120 : 108,
        length: isHeavy ? 3.2 : isMini ? 2.6 : 2.1,
        radius: isHeavy ? 0.052 : isMini ? 0.042 : 0.032,
      });

      this._damageEnemy(target, stats.damage, stats.armorPierce, unit, false);
      if (!isMini || Math.random() < 0.5) {
        this.vfx.spawnImpact(hitPt, '#ffcf66', true);
      }
    } else if (stats.projectileType === 'shotgun') {
      // M1014 / AA-12 multi-pellet buckshot spread + stagger slow!
      this.vfx.spawnMuzzleFlash(muzzlePos, aimDir, '#ffaa44', 1.35, true);
      this.vfx.spawnShellCasing(muzzlePos.clone().addScaledVector(aimDir, -0.6), rightDir);
      const pellets = stats.pellets || 5;
      for (let i = 0; i < pellets; i++) {
        const spreadPos = targetHitPos.clone().add(
          new THREE.Vector3((Math.random() - 0.5) * 2.4, (Math.random() - 0.4) * 0.7, (Math.random() - 0.5) * 1.4)
        );
        this.vfx.spawnBulletBolt(muzzlePos, spreadPos, {
          color: '#ffcf66',
          speed: 105,
          length: 1.8,
          radius: 0.032,
        });
      }
      // Cone AoE pellet hit on target & nearby front-row swarm
      for (const e of this.enemies) {
        if (e.dead) continue;
        const distToTarget = e.position.distanceTo(target.position);
        if (e === target || distToTarget <= 2.6 + e.radius) {
          const mult = e === target ? pellets * 0.68 : pellets * 0.36;
          this._damageEnemy(e, stats.damage * mult, stats.armorPierce, unit, false);
          e.slowTimer = Math.max(e.slowTimer, 1.3);
          e.slowFactor = Math.min(e.slowFactor, stats.slowFactor || 0.72);
          if (!e.isBoss && e.typeId !== 'juggernaut') {
            e.position.z -= 0.42; // visceral buckshot knockback!
          }
        }
      }
      this.vfx.spawnImpact(targetHitPos, '#ff9f43', true);
    } else if (stats.projectileType === 'flame') {
      // M2A1 High-pressure Napalm Flamethrower cone + burn DoT + slow
      this.vfx.spawnFlameJet(muzzlePos, targetHitPos);
      const flatAim = new THREE.Vector3(target.position.x - unit.position.x, 0, target.position.z - unit.position.z).normalize();
      for (const e of this.enemies) {
        if (e.dead) continue;
        const toE = new THREE.Vector3(e.position.x - unit.position.x, 0, e.position.z - unit.position.z);
        const dist = toE.length();
        if (dist > stats.range + 1.8) continue;
        const dot = toE.normalize().dot(flatAim);
        if (dot > 0.84 || e.position.distanceTo(target.position) <= stats.splashRadius) {
          this._damageEnemy(e, stats.damage, stats.armorPierce, unit, false);
          e.burnTimer = stats.burnDuration || 4.0;
          e.burnDps = (stats.burnDps || 18) * (1 + (unit.level - 1) * 0.55);
          e.slowTimer = Math.max(e.slowTimer, 1.8);
          e.slowFactor = Math.min(e.slowFactor, stats.slowFactor || 0.76);
        }
      }
    } else if (stats.projectileType === 'javelin') {
      // FGM-148 Javelin Top-Attack Anti-Armor Guided Missile (high lofted arc plunging onto heavy armor!)
      this.vfx.spawnMuzzleFlash(muzzlePos, aimDir, '#ffd166', 1.8, true);
      this.vfx.spawnSmokePuff(muzzlePos, 1.5, '#cbd5e1', 0.85);
      const shots = unit.level >= 3 ? 2 : 1;
      for (let i = 0; i < shots; i++) {
        this._spawnProjectile({
          kind: 'javelin',
          pos: muzzlePos.clone().add(new THREE.Vector3((i - (shots - 1) / 2) * 0.3, 0.15, 0)),
          targetPos: target.position.clone().add(new THREE.Vector3(0, 0.5, 0)),
          speed: stats.projectileSpeed,
          damage: stats.damage,
          armorPierce: stats.armorPierce,
          splashRadius: stats.splashRadius,
          sourceUnit: unit,
          arcHeight: 11.5, // iconic steep Javelin top-attack dive!
          delay: i * 0.16,
        });
      }
    } else if (stats.projectileType === 'tank_shell') {
      // M1A2 120mm High-Velocity Smoothbore Shell: Massive muzzle shockwave ring + fiery blast + coaxial MG!
      this.vfx.spawnMuzzleFlash(muzzlePos, aimDir, '#ffb238', 3.4, true);
      this.vfx.spawnMuzzleShockRing(muzzlePos, aimDir, 1.85);
      this.vfx.spawnMuzzleBlastV(muzzlePos, aimDir);
      this.vfx.spawnSmokePuff(muzzlePos, 2.4, '#d1d5db', 0.95);
      this._addCameraShake(0.3, 0.24);

      this._spawnProjectile({
        kind: 'tank_shell',
        pos: muzzlePos,
        targetPos: target.position.clone().add(new THREE.Vector3(0, 0.65, 0)),
        speed: stats.projectileSpeed,
        damage: stats.damage,
        armorPierce: stats.armorPierce,
        splashRadius: stats.splashRadius,
        sourceUnit: unit,
        arcHeight: 0.45,
      });

      // Coaxial MG tracer burst
      this.vfx.spawnBulletBolt(
        unit.position.clone().add(new THREE.Vector3(0.45, 1.65, -0.35)),
        targetHitPos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.8, 0, 0)),
        { color: '#ffe074', speed: 135, length: 3.4, radius: 0.044 }
      );
      this._damageEnemy(target, Math.round(stats.damage * 0.14), 0.35, unit, false);
    } else if (stats.projectileType === 'sniper') {
      this.vfx.spawnMuzzleFlash(muzzlePos, aimDir, '#fff4cc', 2.0, true);
      this.vfx.spawnMuzzleBlastV(muzzlePos, aimDir);
      this.vfx.spawnShellCasing(muzzlePos.clone().addScaledVector(aimDir, -1.0), rightDir);
      this.vfx.spawnBulletBolt(muzzlePos, targetHitPos, {
        color: '#fef08a',
        coreColor: '#ffffff',
        speed: 195,
        length: 5.5,
        radius: 0.068,
        smokeTrail: true,
      });
      const isCrit = Math.random() < (stats.critChance || 0.28);
      const dmg = isCrit ? stats.damage * (stats.critMult || 1.85) : stats.damage;
      this._damageEnemy(target, dmg, stats.armorPierce, unit, isCrit);
      this.vfx.spawnImpact(targetHitPos, '#f87171', true);
    } else if (stats.projectileType === 'howitzer') {
      this.vfx.spawnMuzzleFlash(muzzlePos, aimDir, '#ff9838', 2.9, true);
      this.vfx.spawnMuzzleBlastV(muzzlePos, aimDir);
      this.vfx.spawnSmokePuff(muzzlePos, 2.3, '#d1d5db', 0.95);
      this._addCameraShake(0.26, 0.22);

      this._spawnProjectile({
        kind: 'howitzer',
        pos: muzzlePos,
        targetPos: target.position.clone().add(new THREE.Vector3(0, 0.3, 0)),
        speed: stats.projectileSpeed,
        damage: stats.damage,
        armorPierce: stats.armorPierce,
        splashRadius: stats.splashRadius,
        sourceUnit: unit,
        arcHeight: 7.2,
      });
    } else if (stats.projectileType === 'rocket') {
      const count = stats.burstCount || 3;
      this.vfx.spawnMuzzleFlash(muzzlePos, aimDir, '#ff7b29', 2.4, true);
      this.vfx.spawnSmokePuff(muzzlePos, 2.0, '#e2e8f0', 0.95);
      // Realistic rocket launcher backblast flame & dense smoke erupting behind truck pod!
      const backPos = unit.position.clone().add(new THREE.Vector3(0, 1.3, 2.2));
      this.vfx.spawnMuzzleFlash(backPos, null, '#ff6a00', 2.0, false);
      this.vfx.spawnSmokePuff(backPos, 2.6, '#d1d5db', 1.15);
      for (let i = 0; i < count; i++) {
        const spreadTarget = target.position.clone().add(
          new THREE.Vector3((Math.random() - 0.5) * 5.2, 0.35, (Math.random() - 0.5) * 5.2)
        );
        this._spawnProjectile({
          kind: 'rocket',
          pos: muzzlePos.clone().add(new THREE.Vector3((i - (count - 1) / 2) * 0.24, 0.16, 0)),
          targetPos: spreadTarget,
          speed: stats.projectileSpeed,
          damage: stats.damage,
          armorPierce: stats.armorPierce,
          splashRadius: stats.splashRadius,
          sourceUnit: unit,
          arcHeight: 6.4 + Math.random() * 2.8,
          delay: i * 0.11,
        });
      }
    }
  }

  // Realistic 3D ordnance models for rockets, Javelin missiles, 120mm tank shells, and 155mm artillery!
  _spawnProjectile(cfg) {
    const isRocketLike = cfg.kind === 'rocket' || cfg.kind === 'javelin';
    const isTank = cfg.kind === 'tank_shell';
    const group = new THREE.Group();

    const metalMat = new THREE.MeshStandardMaterial({
      color: isTank ? '#334155' : cfg.kind === 'javelin' ? '#4d5d47' : '#d6d3cb',
      roughness: 0.35,
      metalness: 0.72,
    });
    const noseMat = new THREE.MeshStandardMaterial({
      color: isTank ? '#f59e0b' : cfg.kind === 'javelin' ? '#c084fc' : '#b91c1c',
      roughness: 0.4,
      metalness: 0.45,
    });

    // Cylindrical warhead body
    const bodyLen = isRocketLike ? 1.45 : isTank ? 1.15 : 0.9;
    const bodyRad = isRocketLike ? 0.11 : isTank ? 0.085 : 0.12;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(bodyRad, bodyRad, bodyLen, 8), metalMat);
    body.rotation.x = Math.PI / 2;
    group.add(body);

    // Pointed aerodynamic ogive nosecone
    const nose = new THREE.Mesh(new THREE.ConeGeometry(bodyRad, 0.45, 8), noseMat);
    nose.rotation.x = -Math.PI / 2;
    nose.position.z = -bodyLen / 2 - 0.22;
    group.add(nose);

    // Cruciform stabilizing tail fins
    const finMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.5, metalness: 0.6 });
    const finH = new THREE.Mesh(new THREE.BoxGeometry(bodyRad * 3.8, 0.03, 0.34), finMat);
    finH.position.z = bodyLen / 2 - 0.12;
    group.add(finH);
    const finV = new THREE.Mesh(new THREE.BoxGeometry(0.03, bodyRad * 3.8, 0.34), finMat);
    finV.position.z = bodyLen / 2 - 0.12;
    group.add(finV);

    // Bright incandescent rocket motor plume / glowing tank tracer base!
    const flameLen = isRocketLike ? 1.35 : isTank ? 2.2 : 0.75;
    const flameColor = cfg.kind === 'javelin' ? '#38bdf8' : isTank ? '#ffea8a' : '#ff6a00';
    const tail = new THREE.Mesh(
      new THREE.ConeGeometry(bodyRad * (isTank ? 1.1 : 1.55), flameLen, 8),
      new THREE.MeshBasicMaterial({
        color: flameColor,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    tail.rotation.x = Math.PI / 2;
    tail.position.z = bodyLen / 2 + flameLen / 2;
    group.add(tail);

    group.position.copy(cfg.pos);
    this.scene.add(group);

    const startPos = cfg.pos.clone();
    const dist = startPos.distanceTo(cfg.targetPos);
    const totalTime = Math.max(0.14, dist / cfg.speed);

    this.projectiles.push({
      ...cfg,
      mesh: group,
      startPos,
      elapsed: -(cfg.delay || 0),
      totalTime,
      smokeTimer: 0,
    });
  }

  _updateProjectiles(dt) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.elapsed += dt;
      if (p.elapsed < 0) {
        p.mesh.visible = false;
        continue;
      }
      p.mesh.visible = true;
      const t = Math.min(1, p.elapsed / p.totalTime);

      const pos = new THREE.Vector3().lerpVectors(p.startPos, p.targetPos, t);
      if (p.arcHeight) pos.y += Math.sin(t * Math.PI) * p.arcHeight;

      const prevPos = p.mesh.position.clone();
      p.mesh.position.copy(pos);
      const dir = pos.clone().sub(prevPos);
      if (dir.lengthSq() > 0.0001) {
        // Point nose (-Z local) toward travel direction
        p.mesh.lookAt(pos.clone().sub(dir));
      }

      p.smokeTimer -= dt;
      if (p.smokeTimer <= 0) {
        if (p.kind === 'rocket' || p.kind === 'javelin') {
          p.smokeTimer = 0.025;
          this.vfx.spawnRocketExhaust(pos, p.kind === 'javelin' ? '#38bdf8' : '#ff8c24', 0.85);
          this.vfx.spawnSmokePuff(pos, 1.05, '#e2e8f0', 0.95);
        } else if (p.kind === 'tank_shell') {
          p.smokeTimer = 0.018;
          this.vfx.spawnRocketExhaust(pos, '#ffe074', 0.55);
          this.vfx.spawnSmokePuff(pos, 0.45, '#cbd5e1', 0.45);
        } else {
          p.smokeTimer = 0.045;
          this.vfx.spawnSmokePuff(pos, 0.65, '#9ca3af', 0.8);
        }
      }

      if (t >= 1) {
        this.scene.remove(p.mesh);
        const blastColor = p.kind === 'javelin' ? '#fb923c' : p.kind === 'rocket' ? '#ff4d1a' : '#ff8c24';
        this.vfx.spawnExplosion(p.targetPos, p.splashRadius * 0.92, blastColor, true);
        sound.playExplosion(true);
        this._addCameraShake(p.kind === 'rocket' || p.kind === 'howitzer' ? 0.38 : 0.3, 0.3);

        for (const e of this.enemies) {
          if (e.dead) continue;
          const dist = Math.hypot(e.position.x - p.targetPos.x, e.position.z - p.targetPos.z);
          if (dist <= p.splashRadius + e.radius) {
            const falloff = 1 - (dist / (p.splashRadius + e.radius + 0.5)) * 0.4;
            this._damageEnemy(e, p.damage * falloff, p.armorPierce, p.sourceUnit, false);
          }
        }
        this.projectiles.splice(i, 1);
      }
    }
  }

  _updateJets(dt) {
    for (let i = this.activeJets.length - 1; i >= 0; i--) {
      const jet = this.activeJets[i];
      jet.z -= jet.speed * dt;
      jet.mesh.position.set(jet.x, jet.y, jet.z);

      // Wingtip contrail smoke
      jet.smokeTimer -= dt;
      if (jet.smokeTimer <= 0) {
        jet.smokeTimer = 0.045;
        this.vfx.spawnSmokePuff(new THREE.Vector3(jet.x - 4.1, jet.y, jet.z + 1.2), 0.7, '#d1d5db', 0.65);
        this.vfx.spawnSmokePuff(new THREE.Vector3(jet.x + 4.1, jet.y, jet.z + 1.2), 0.7, '#d1d5db', 0.65);
      }

      // GAU-8 30mm nose cannon strafing tracers into highway ahead of jet!
      jet.strafeTimer -= dt;
      if (jet.z < 12 && jet.z > -48 && jet.strafeTimer <= 0) {
        jet.strafeTimer = 0.085;
        const muzzle = new THREE.Vector3(jet.x, jet.y - 0.3, jet.z - 3.2);
        const groundHit = new THREE.Vector3(jet.x + (Math.random() - 0.5) * 4.5, 0.15, jet.z - 14);
        this.vfx.spawnBulletBolt(muzzle, groundHit, {
          color: '#ff9636',
          speed: 145,
          length: 4.5,
          radius: 0.075,
        });
        this.vfx.spawnImpact(groundHit, '#ff9636', false);
      }

      // Release physically falling 3D MK-82 bombs!
      while (jet.droppedIndex < jet.dropZs.length && jet.z <= jet.dropZs[jet.droppedIndex] + 15) {
        const targetZ = jet.dropZs[jet.droppedIndex];
        jet.droppedIndex += 1;
        const targetX = jet.x + (Math.random() - 0.5) * 4.5;
        const bombMesh = createBombModel();
        bombMesh.position.set(jet.x, jet.y - 0.8, jet.z);
        this.scene.add(bombMesh);
        this.fallingBombs.push({
          mesh: bombMesh,
          startPos: bombMesh.position.clone(),
          targetPos: new THREE.Vector3(targetX, 0.25, targetZ),
          age: 0,
          duration: 0.44,
        });
      }

      if (jet.z < -88) {
        this.scene.remove(jet.mesh);
        this.activeJets.splice(i, 1);
      }
    }

    // Update falling MK-82 bombs with realistic ballistic drop & detonation
    for (let i = this.fallingBombs.length - 1; i >= 0; i--) {
      const b = this.fallingBombs[i];
      b.age += dt;
      const t = Math.min(1, b.age / b.duration);
      const x = THREE.MathUtils.lerp(b.startPos.x, b.targetPos.x, t);
      const z = THREE.MathUtils.lerp(b.startPos.z, b.targetPos.z, t);
      const y = THREE.MathUtils.lerp(b.startPos.y, b.targetPos.y, t * t); // gravity acceleration!
      b.mesh.position.set(x, y, z);
      b.mesh.rotation.x = 0.25 + t * 0.35;

      if (t >= 1) {
        this.scene.remove(b.mesh);
        this.vfx.spawnExplosion(b.targetPos, 5.6, '#ff4500', true);
        sound.playExplosion(true);
        this._addCameraShake(0.42, 0.35);

        const bombDmg = 340 * (1 + (this.state.armory.ammo || 0) * 0.15 + this.getCommanderRank().bonusDmg);
        for (const e of this.enemies) {
          if (e.dead) continue;
          const dist = Math.hypot(e.position.x - b.targetPos.x, e.position.z - b.targetPos.z);
          if (dist <= 7.8 + e.radius) this._damageEnemy(e, bombDmg, 0.72, null, false);
        }
        this.fallingBombs.splice(i, 1);
      }
    }
  }

  _updateEnemies(dt) {
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (e.dead) {
        this.enemies.splice(i, 1);
        continue;
      }

      if (e.burnTimer > 0) {
        e.burnTimer -= dt;
        this._damageEnemy(e, e.burnDps * dt, 0.35, null, false);
        if (e.dead) {
          this.enemies.splice(i, 1);
          continue;
        }
      }
      if (e.slowTimer > 0) e.slowTimer -= dt;
      if (e.empTimer > 0) e.empTimer -= dt;

      let speedFactor = 1.0;
      if (e.slowTimer > 0) speedFactor *= e.slowFactor;
      if (e.empTimer > 0) speedFactor *= 0.35;

      // High-wave sprint entry: zombies sprint rapidly from spawn until clearly on screen, then charge at wave speed!
      const stopZ = BATTLEFIELD_BOUNDS.barricadeZ - 0.9 - e.radius * 0.5;
      if (e.position.z < stopZ) {
        const entryBoost = e.position.z < (BATTLEFIELD_BOUNDS.engageMinZ ?? -58) ? 1.55 : 1.0;
        e.position.z += e.speed * speedFactor * entryBoost * dt;
        e.position.x += Math.sin(this.elapsed * 1.4 + e.walkPhase) * 0.38 * dt;
        e.position.x = THREE.MathUtils.clamp(e.position.x, -BATTLEFIELD_BOUNDS.laneHalfWidth, BATTLEFIELD_BOUNDS.laneHalfWidth);

        e.walkPhase += dt * e.speed * speedFactor * (e.isCrawler ? 4.2 : 2.8);
        const swing = Math.sin(e.walkPhase) * 0.62;
        e.model.limbs.leftLeg.rotation.x = swing;
        e.model.limbs.rightLeg.rotation.x = -swing;
        e.model.limbs.leftArm.rotation.x = -Math.PI * 0.42 + swing * 0.35;
        e.model.limbs.rightArm.rotation.x = -Math.PI * 0.42 - swing * 0.35;
        if (!e.isCrawler) {
          e.model.bodyGroup.position.y = Math.abs(Math.sin(e.walkPhase)) * 0.1;
          e.model.bodyGroup.rotation.z = Math.sin(e.walkPhase) * 0.06;
        }
      } else {
        e.attackCooldown -= dt;
        const lunge = Math.sin(this.elapsed * 8 + e.walkPhase) * 0.35;
        e.model.limbs.leftArm.rotation.x = -Math.PI * 0.48 + lunge;
        e.model.limbs.rightArm.rotation.x = -Math.PI * 0.48 - lunge;

        if (e.attackCooldown <= 0) {
          e.attackCooldown = e.attackInterval;
          this.state.baseHp = Math.max(0, this.state.baseHp - e.damage);
          this._addCameraShake(e.isBoss ? 0.45 : 0.15, 0.18);
          this.vfx.spawnImpact(new THREE.Vector3(e.position.x, 1.1, BATTLEFIELD_BOUNDS.barricadeZ - 0.3), '#ef4444', false);
          this._spawnFloatingText(e.position.x, 1.8, BATTLEFIELD_BOUNDS.barricadeZ, `-${e.damage}`, '#ef4444');

          if (e.explodesOnBarricade) {
            this.vfx.spawnExplosion(e.position.clone().add(new THREE.Vector3(0, 1.0, 0)), 3.4, '#84cc16', false);
            sound.playExplosion(false);
            e.dead = true;
            this.scene.remove(e.model.root);
            this.enemies.splice(i, 1);
            continue;
          }

          if (this.state.baseHp <= 0) {
            this.gameOver = true;
            this.paused = true;
            sound.playExplosion(true);
            this._emitHud(true);
            return;
          }
        }
      }

      e.model.root.position.copy(e.position);

      if (e.hitFlash > 0) {
        e.hitFlash -= dt;
        e.model.materials.forEach((m) => m.emissive.setHex(0x883333));
      } else if (e.empTimer > 0) {
        e.model.materials.forEach((m) => m.emissive.setHex(0x0c4a6e));
      } else if (e.burnTimer > 0) {
        e.model.materials.forEach((m) => m.emissive.setHex(0x8a2e0b));
      } else {
        e.model.materials.forEach((m) => m.emissive.setHex(0x000000));
      }

      const hpRatio = Math.max(0.001, e.hp / e.maxHp);
      e.model.hpGroup.lookAt(this.camera.position);
      e.model.hpFill.scale.x = hpRatio;
      e.model.hpFill.position.x = -(1 - hpRatio) * e.model.barWidth * 0.5;
      if (!e.isBoss && e.armor < 0.55) {
        e.model.hpFillMat.color.setHex(hpRatio > 0.5 ? 0x22c55e : hpRatio > 0.25 ? 0xf59e0b : 0xef4444);
      }
    }
  }

  _updateWaves(dt) {
    if (!this.waveActive) {
      this.waveCountdown -= dt;
      if (this.waveCountdown <= 0) this._startNextWave();
      return;
    }

    this.waveElapsed += dt;
    while (this.spawnQueue.length > 0 && this.spawnQueue[0].spawnAt <= this.waveElapsed) {
      const next = this.spawnQueue.shift();
      this._spawnEnemy(next.type);
    }

    if (this.spawnQueue.length === 0 && this.enemies.length === 0) {
      this.waveActive = false;
      const bonus = this.currentWaveConfig ? this.currentWaveConfig.rewardGold : 75;
      this.state.gold += bonus;
      this.state.score += this.state.wave * 240;
      sound.playUI('upgrade');
      this._notify(`第 ${this.state.wave} 波防线守卫成功！战区补给 +${bonus} 金币`, 'info');

      if (!this.endlessMode && this.state.wave >= this.state.totalWaves) {
        this.victory = true;
        this.paused = true;
      } else {
        this.waveCountdown = 9.0;
      }
      this._emitHud(true);
    }
  }

  _addCameraShake(intensity, duration) {
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    this.shakeTime = Math.max(this.shakeTime, duration);
  }

  _bindEvents() {
    const dom = this.renderer.domElement;

    const updatePointer = (ev) => {
      const rect = dom.getBoundingClientRect();
      this.pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    };

    dom.addEventListener('pointermove', (ev) => {
      updatePointer(ev);
      this.raycaster.setFromCamera(this.pointer, this.camera);

      const zoneHits = this.raycaster.intersectObject(this.envData.deployPlane, false);
      if (zoneHits.length > 0) {
        this.hoverPoint = zoneHits[0].point.clone();
        if (this.selectedCardId || this.movingUnit) {
          dom.style.cursor = 'crosshair';
        } else {
          const uHits = this.raycaster.intersectObjects(this.units.map((u) => u.pickMesh), false);
          dom.style.cursor = uHits.length > 0 ? 'pointer' : 'default';
        }
      } else {
        this.hoverPoint = null;
        if (!this.selectedCardId && !this.movingUnit) {
          const uHits = this.raycaster.intersectObjects(this.units.map((u) => u.pickMesh), false);
          dom.style.cursor = uHits.length > 0 ? 'pointer' : 'default';
        } else {
          dom.style.cursor = 'not-allowed';
        }
      }

      if (this.selectedCardId || this.movingUnit) {
        this._updatePlacementVisuals();
      }
    });

    dom.addEventListener('pointerdown', (ev) => {
      if (ev.button === 2) {
        this.cancelSelection();
        return;
      }
      if (ev.button !== 0 || !this.started || this.gameOver) return;
      updatePointer(ev);
      this.raycaster.setFromCamera(this.pointer, this.camera);

      if (this.movingUnit) {
        const zoneHits = this.raycaster.intersectObject(this.envData.deployPlane, false);
        if (zoneHits.length > 0) this.completeReposition(zoneHits[0].point.x, zoneHits[0].point.z);
        return;
      }

      if (this.selectedCardId) {
        const zoneHits = this.raycaster.intersectObject(this.envData.deployPlane, false);
        if (zoneHits.length > 0) this.deployAtPoint(zoneHits[0].point.x, zoneHits[0].point.z);
        return;
      }

      const pickMeshes = this.units.map((u) => u.pickMesh);
      const uHits = this.raycaster.intersectObjects(pickMeshes, false);
      if (uHits.length > 0) {
        this.selectedUnit = uHits[0].object.userData.unitRef;
        sound.playUI('click');
        this._updatePlacementVisuals();
        this._emitHud(true);
      } else if (this.selectedUnit) {
        this.selectedUnit = null;
        this._updatePlacementVisuals();
        this._emitHud(true);
      }
    });

    dom.addEventListener('contextmenu', (ev) => {
      ev.preventDefault();
      this.cancelSelection();
    });

    window.addEventListener('resize', () => {
      const w = this.container.clientWidth || window.innerWidth;
      const h = this.container.clientHeight || window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });
  }

  _spawnFloatingText(x, y, z, text, color) {
    if (!this.callbacks.onFloatingText) return;
    const v = new THREE.Vector3(x, y, z);
    v.project(this.camera);
    if (v.z > 1) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.callbacks.onFloatingText((v.x * 0.5 + 0.5) * w, (-v.y * 0.5 + 0.5) * h, text, color);
  }

  _notify(message, kind = 'info') {
    if (this.callbacks.onToast) this.callbacks.onToast(message, kind);
  }

  _emitHud(force = false) {
    if (!this.callbacks.onHudUpdate) return;
    const now = performance.now();
    if (!force && this._lastHudEmit && now - this._lastHudEmit < 100) return;
    this._lastHudEmit = now;

    const boss = this.enemies.find((e) => e.isBoss && !e.dead) || null;

    this.callbacks.onHudUpdate({
      state: { ...this.state },
      rank: this.getCommanderRank(),
      nextRank: this.getNextRank(),
      started: this.started,
      paused: this.paused,
      gameOver: this.gameOver,
      victory: this.victory,
      endlessMode: this.endlessMode,
      speedMultiplier: this.speedMultiplier,
      waveActive: this.waveActive,
      waveCountdown: Math.max(0, Math.ceil(this.waveCountdown)),
      enemiesRemaining: this.enemies.length + this.spawnQueue.length,
      nextWaveConfig: this.nextWaveConfig,
      deployMode: this.deployMode,
      selectedCardId: this.selectedCardId,
      movingUnit: this.movingUnit ? this.movingUnit.id : null,
      selectedUnit: this.selectedUnit
        ? {
            ...this.selectedUnit,
            stats: this.getUnitEffectiveStats(this.selectedUnit),
            nextStats:
              this.selectedUnit.level < 3
                ? this.getUnitEffectiveStats(this.selectedUnit, this.selectedUnit.level + 1)
                : null,
            repairCost: this.getUnitRepairCost(this.selectedUnit),
            refund: Math.round(this.selectedUnit.totalInvested * 0.72),
          }
        : null,
      skillCooldowns: { ...this.skillCooldowns },
      overdriveTimer: this.overdriveTimer,
      empActiveTimer: this.empActiveTimer,
      deployedCount: this.units.length,
      maxSlots: BATTLEFIELD_BOUNDS.maxTotalUnits,
      boss: boss ? { name: boss.name, hp: Math.ceil(boss.hp), maxHp: boss.maxHp } : null,
    });
  }

  _loop(now) {
    this._rafId = requestAnimationFrame((t) => this._loop(t));
    const rawDt = Math.min(0.05, (now - this._lastTime) / 1000);
    this._lastTime = now;

    const dt = this.paused ? 0 : rawDt * this.speedMultiplier;
    this.elapsed += rawDt;

    updateBattlefieldAmbience(this.envData, rawDt, this.elapsed);

    if (!this.paused && this.started && !this.gameOver && !this.victory) {
      this.state.energy = Math.min(this.state.maxEnergy, this.state.energy + this.state.energyRegen * dt);

      for (const k of Object.keys(this.skillCooldowns)) {
        if (this.skillCooldowns[k] > 0) this.skillCooldowns[k] = Math.max(0, this.skillCooldowns[k] - dt);
      }
      if (this.overdriveTimer > 0) this.overdriveTimer = Math.max(0, this.overdriveTimer - dt);
      if (this.empActiveTimer > 0) this.empActiveTimer = Math.max(0, this.empActiveTimer - dt);

      this._updateWaves(dt);
      this._updateUnits(dt);
      this._updateProjectiles(dt);
      this._updateJets(dt);
      this._updateEnemies(dt);
      this.vfx.update(dt);
      this._emitHud(false);
    } else {
      this.vfx.update(rawDt * 0.5);
    }

    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - rawDt);
      const amt = this.shakeIntensity * (this.shakeTime / 0.35);
      this.camera.position.set(
        this.baseCamPos.x + (Math.random() - 0.5) * amt,
        this.baseCamPos.y + (Math.random() - 0.5) * amt,
        this.baseCamPos.z
      );
      if (this.shakeTime <= 0) {
        this.shakeIntensity = 0;
        this.camera.position.copy(this.baseCamPos);
      }
      this.camera.lookAt(this.baseCamLook);
    }

    this.renderer.render(this.scene, this.camera);
  }
}
