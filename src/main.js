import './styles.css';
import {
  ARMORY_UPGRADES,
  DEPLOY_MODES,
  ENEMY_TYPES,
  QUALITY_TIERS,
  TACTICAL_SKILLS,
  UNIT_ORDER,
  UNIT_TYPES,
  getDeployCost,
} from './game/config.js';
import { GameEngine } from './game/engine.js';
import { sound } from './game/audio.js';

const UNIT_SVGS = {
  rifleman: `<svg viewBox="0 0 64 38" fill="none"><rect x="4" y="16" width="12" height="6" rx="1" fill="#334155"/><rect x="15" y="14" width="17" height="7.5" rx="1.2" fill="#475569"/><rect x="23" y="21" width="5" height="9.5" rx="1" transform="rotate(-12 23 21)" fill="#64748b"/><rect x="32" y="15.5" width="13" height="4.8" rx="1" fill="#b4a382"/><rect x="45" y="16.5" width="15" height="2.6" rx="1" fill="#e2e8f0"/><rect x="20" y="9.5" width="8.5" height="4.5" rx="1" fill="#1e293b"/><circle cx="24" cy="11.7" r="1.2" fill="#60a5fa"/></svg>`,
  shotgunner: `<svg viewBox="0 0 64 38" fill="none"><path d="M5 24L16 17H36V23H20L10 29Z" fill="#334155"/><rect x="24" y="14.5" width="14" height="6.5" rx="1" fill="#475569"/><rect x="38" y="15" width="22" height="3" rx="1" fill="#e2e8f0"/><rect x="38" y="19" width="19" height="2.8" rx="1" fill="#64748b"/><rect x="41" y="18.5" width="10" height="4" rx="1" fill="#b4a382"/><circle cx="61" cy="12" r="1.6" fill="#fbbf24"/><circle cx="62" cy="16.5" r="1.6" fill="#fbbf24"/><circle cx="61" cy="21" r="1.6" fill="#fbbf24"/></svg>`,
  m2hb: `<svg viewBox="0 0 64 38" fill="none"><rect x="3" y="26" width="56" height="7.5" rx="3.5" fill="#9c896a"/><rect x="7" y="21" width="46" height="6" rx="3" fill="#bda884"/><rect x="14" y="11" width="21" height="8.5" rx="1.2" fill="#334155"/><rect x="35" y="13" width="25" height="3.4" rx="1" fill="#e2e8f0"/><rect x="33" y="8" width="4.5" height="14.5" rx="1" fill="#5c6e53"/><rect x="17" y="18.5" width="8.5" height="6" rx="1" fill="#687d5b"/><rect x="23" y="16" width="5" height="2" fill="#fbbf24"/><path d="M21 19.5L16 29M30 19.5L35 29" stroke="#94a3b8" stroke-width="2.2"/></svg>`,
  flamer: `<svg viewBox="0 0 64 38" fill="none"><path d="M10 33L16 18H44L50 33H10Z" fill="#64748b"/><rect x="14" y="12" width="9" height="15" rx="4.5" fill="#dc2626"/><rect x="36" y="12" width="9" height="15" rx="4.5" fill="#dc2626"/><rect x="23" y="13" width="13" height="8" rx="3" fill="#334155"/><path d="M36 16.5H54" stroke="#cbd5e1" stroke-width="3.8" stroke-linecap="round"/><path d="M53 16.5C59 10 63 16.5 58 21.5C61 19.5 59 24.5 53 19.5Z" fill="#fb923c"/></svg>`,
  m82_sniper: `<svg viewBox="0 0 64 38" fill="none"><rect x="3" y="17" width="22" height="6.8" rx="1" fill="#334155"/><rect x="17" y="23.5" width="7.5" height="7.2" rx="1" fill="#475569"/><rect x="25" y="18.8" width="30" height="3.2" rx="1" fill="#e2e8f0"/><polygon points="55,16.5 62,18.8 62,22 55,24.2" fill="#94a3b8"/><rect x="13" y="11" width="16" height="4.2" rx="1.8" fill="#1e293b"/><circle cx="29" cy="13.1" r="2.3" fill="#38bdf8"/><path d="M35 22L39 31.5M30 22L26 31.5" stroke="#94a3b8" stroke-width="2"/></svg>`,
  m134_minigun: `<svg viewBox="0 0 64 38" fill="none"><path d="M13 34L18 24H35L40 34H13Z" fill="#334155"/><rect x="15" y="12" width="18" height="11.5" rx="2" fill="#475569"/><rect x="33" y="12" width="27" height="2.2" rx="1" fill="#e2e8f0"/><rect x="33" y="15.8" width="27" height="2.2" rx="1" fill="#94a3b8"/><rect x="33" y="19.6" width="27" height="2.2" rx="1" fill="#e2e8f0"/><rect x="44" y="11" width="3.2" height="12" fill="#1e293b"/><rect x="54" y="11" width="3.2" height="12" fill="#1e293b"/><rect x="19" y="7" width="10" height="5" rx="1" fill="#2dd4bf"/></svg>`,
  javelin: `<svg viewBox="0 0 64 38" fill="none"><path d="M22 34L30 23L38 34" stroke="#94a3b8" stroke-width="2.5"/><g transform="rotate(-24 32 19)"><rect x="12" y="13" width="38" height="9" rx="2" fill="#5c6e53"/><rect x="9" y="11.5" width="5" height="12" rx="1.5" fill="#1e293b"/><rect x="48" y="11.5" width="5" height="12" rx="1.5" fill="#1e293b"/><rect x="24" y="21" width="11" height="6" rx="1" fill="#334155"/><circle cx="31" cy="24" r="1.8" fill="#c084fc"/></g></svg>`,
  m777_howitzer: `<svg viewBox="0 0 64 38" fill="none"><path d="M7 32L24 26L39 30" stroke="#5c6e53" stroke-width="4.2" stroke-linecap="round"/><circle cx="26" cy="27.5" r="6.5" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><g transform="rotate(-18 28 20)"><rect x="15" y="15.5" width="17" height="7.5" rx="1.5" fill="#5c6e53"/><rect x="30" y="17" width="28" height="4.2" rx="1" fill="#cbd5e1"/><rect x="55" y="15.5" width="6.5" height="7.2" rx="1" fill="#475569"/></g></svg>`,
  himars_mlrs: `<svg viewBox="0 0 64 38" fill="none"><rect x="6" y="23" width="50" height="6" rx="1.5" fill="#334155"/><circle cx="14" cy="30" r="4.5" fill="#111827" stroke="#94a3b8" stroke-width="1.6"/><circle cx="38" cy="30" r="4.5" fill="#111827" stroke="#94a3b8" stroke-width="1.6"/><circle cx="50" cy="30" r="4.5" fill="#111827" stroke="#94a3b8" stroke-width="1.6"/><rect x="7" y="13" width="15" height="11" rx="2" fill="#b4a382"/><rect x="8" y="15" width="6.5" height="4.5" rx="0.8" fill="#1e3a5f"/><g transform="rotate(-24 38 17)"><rect x="25" y="8.5" width="29" height="13" rx="1.5" fill="#9c8d6e"/><circle cx="52" cy="12" r="2" fill="#fbbf24"/><circle cx="52" cy="17.5" r="2" fill="#fbbf24"/></g></svg>`,
  m1a2_tank: `<svg viewBox="0 0 64 38" fill="none"><rect x="6" y="25" width="44" height="8.5" rx="4" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/><path d="M8 25L14 19H46L51 25H8Z" fill="#b8a682"/><path d="M16 19L21 11H41L45 19H16Z" fill="#c7b58f"/><rect x="40" y="13.5" width="22" height="3.2" rx="1" fill="#cbd5e1"/><rect x="48" y="12.5" width="6" height="5" rx="1" fill="#94a3b8"/><rect x="24" y="8" width="6" height="3" rx="0.8" fill="#475569"/></svg>`,
};

const SKILL_SVGS = {
  airstrike: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7l3-7z"/></svg>`,
  emp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  overdrive: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12h6M12 9v6"/></svg>`,
};

const els = {
  viewport: document.getElementById('viewport'),
  floatLayer: document.getElementById('floating-layer'),
  toastContainer: document.getElementById('toast-container'),
  hpFill: document.getElementById('hp-fill'),
  hpText: document.getElementById('hp-text'),
  energyFill: document.getElementById('energy-fill'),
  energyText: document.getElementById('energy-text'),
  xpFill: document.getElementById('xp-fill'),
  rankTitle: document.getElementById('rank-title'),
  rankBonus: document.getElementById('rank-bonus'),
  goldVal: document.getElementById('gold-val'),
  scoreVal: document.getElementById('score-val'),
  waveVal: document.getElementById('wave-val'),
  waveStatus: document.getElementById('wave-status'),
  btnCallWave: document.getElementById('btn-call-wave'),
  btnSpeed: document.getElementById('btn-speed'),
  btnPause: document.getElementById('btn-pause'),
  btnMute: document.getElementById('btn-mute'),
  slotCounter: document.getElementById('slot-counter'),
  buffBadges: document.getElementById('buff-badges'),
  bossBanner: document.getElementById('boss-banner'),
  bossName: document.getElementById('boss-name'),
  bossHpFill: document.getElementById('boss-hp-fill'),
  bossHpText: document.getElementById('boss-hp-text'),
  cardDeck: document.getElementById('card-deck'),
  skillDeck: document.getElementById('skill-deck'),
  btnModeSingle: document.getElementById('btn-mode-single'),
  btnModeSquad: document.getElementById('btn-mode-squad'),
  sideInspector: document.getElementById('side-inspector'),
  sideArmory: document.getElementById('side-armory'),
  armoryList: document.getElementById('armory-list'),
  intelList: document.getElementById('intel-list'),
  startModal: document.getElementById('start-modal'),
  endModal: document.getElementById('end-modal'),
  endTitle: document.getElementById('end-title'),
  endSub: document.getElementById('end-sub'),
  endStats: document.getElementById('end-stats'),
  btnContinueEndless: document.getElementById('btn-continue-endless'),
  btnStart: document.getElementById('btn-start'),
  btnRestart: document.getElementById('btn-restart'),
  placementHint: document.getElementById('placement-hint'),
};

let soundOn = true;
let lastHud = null;
let lastIntelWave = -1;
let lastInspectorKey = '';

function spawnFloatingText(x, y, text, color) {
  const el = document.createElement('div');
  el.className = 'float-text';
  el.textContent = text;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.color = color || '#fff';
  els.floatLayer.appendChild(el);
  setTimeout(() => el.remove(), 950);
}

function showToast(msg, kind = 'info') {
  const t = document.createElement('div');
  t.className = `toast toast-${kind}`;
  t.textContent = msg;
  els.toastContainer.appendChild(t);
  setTimeout(() => {
    t.classList.add('toast-out');
    setTimeout(() => t.remove(), 300);
  }, 3200);
}

const engine = new GameEngine(els.viewport, {
  onHudUpdate: renderHud,
  onFloatingText: spawnFloatingText,
  onToast: showToast,
});

function renderPips(count) {
  return Array.from({ length: 5 }, (_, i) => `<span class="pip ${i < count ? 'on' : ''}"></span>`).join('');
}

// Build static DOM ONCE (zero innerHTML thrashing during gameplay!)
function initStaticUI() {
  // 1. Tactical Weapon Cards with Quality Tier Badge, caliber & power pips
  els.cardDeck.innerHTML = UNIT_ORDER.map((id) => {
    const u = UNIT_TYPES[id];
    const q = QUALITY_TIERS[u.quality] || QUALITY_TIERS.common;
    return `
      <button class="unit-card quality-${u.quality}" data-unit="${id}" style="--accent:${q.color}" title="${u.name} (${q.label} · ${u.caliber}) - ${u.description}">
        <div class="card-stripe"></div>
        <div class="card-top">
          <span class="card-key">${u.hotkey}</span>
          <span class="card-quality" style="color:${q.color};background:${q.bg}">${q.label}</span>
        </div>
        <div class="card-art-frame">
          <div class="card-art">${UNIT_SVGS[id]}</div>
        </div>
        <div class="card-name">${u.shortName}</div>
        <div class="card-pips" aria-label="火力评级">${renderPips(u.powerRating)}</div>
        <div class="card-cost"><span class="coin-dot"></span><span class="cost-num">${u.cost}</span></div>
      </button>
    `;
  }).join('');

  els.cardDeck.addEventListener('click', (ev) => {
    const card = ev.target.closest('.unit-card');
    if (card) engine.selectCard(card.dataset.unit);
  });

  // 2. Tactical Skill Buttons
  els.skillDeck.innerHTML = Object.values(TACTICAL_SKILLS)
    .map(
      (s) => `
      <button class="skill-btn" data-skill="${s.id}" style="--skill-color:${s.color}" title="${s.desc}">
        <span class="skill-key">${s.hotkey}</span>
        <div class="skill-icon">${SKILL_SVGS[s.id]}</div>
        <div class="skill-info">
          <span class="skill-name">${s.name}</span>
          <span class="skill-cost">⚡ ${s.energyCost}</span>
        </div>
        <div class="skill-cd-overlay" data-cd="${s.id}"></div>
      </button>
    `
    )
    .join('');

  els.skillDeck.addEventListener('click', (ev) => {
    const btn = ev.target.closest('.skill-btn');
    if (btn) engine.triggerSkill(btn.dataset.skill);
  });

  // 3. Global Armory List built ONCE + single event delegation (fixes lost clicks completely!)
  els.armoryList.innerHTML = ARMORY_UPGRADES.map(
    (a) => `
      <div class="armory-item" data-armory-row="${a.id}">
        <div class="armory-meta">
          <div class="armory-title">${a.name} <span class="lv-pill" data-armory-lv="${a.id}">Lv.0/${a.maxLevel}</span></div>
          <div class="armory-desc">${a.desc}</div>
        </div>
        <button class="btn-mini" data-armory="${a.id}">💰${a.baseCost}</button>
      </div>
    `
  ).join('');

  els.armoryList.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-armory]');
    if (btn && !btn.disabled) {
      engine.buyArmoryUpgrade(btn.dataset.armory);
    }
  });

  // 4. Side Inspector built ONCE as stable template + single event delegation (100% reliable clicks!)
  els.sideInspector.innerHTML = `
    <div class="panel-header">
      <div>
        <div class="insp-title" id="insp-name"></div>
        <div class="insp-sub" id="insp-sub"></div>
      </div>
      <button class="icon-close" id="btn-close-insp" title="关闭">✕</button>
    </div>
    <div class="insp-tier-badge" id="insp-tier-badge"></div>
    <div class="insp-dur-wrap">
      <div class="insp-dur-head">
        <span>武器剩余耐久（归零损毁）</span>
        <strong id="insp-dur-text">100 / 100</strong>
      </div>
      <div class="bar-track bar-thin">
        <div class="bar-fill dur-fill" id="insp-dur-fill" style="width: 100%"></div>
      </div>
    </div>
    <p class="insp-desc" id="insp-desc"></p>
    <div class="stat-grid">
      <div class="stat-box"><span>单发火力</span><strong id="insp-dmg"></strong></div>
      <div class="stat-box"><span>射速 / 秒</span><strong id="insp-rate"></strong></div>
      <div class="stat-box"><span>有效射程</span><strong id="insp-range"></strong></div>
      <div class="stat-box"><span>穿甲系数</span><strong id="insp-ap"></strong></div>
    </div>
    <div class="upgrade-preview" id="insp-upg-preview"></div>
    <div class="priority-row">
      <span class="row-label">索敌策略</span>
      <div class="prio-btns">
        <button class="prio-btn" data-prio="nearest">最逼近</button>
        <button class="prio-btn" data-prio="strongest">高威胁</button>
        <button class="prio-btn" data-prio="lowest">补残血</button>
      </div>
    </div>
    <div class="insp-actions">
      <button class="btn-upgrade" id="btn-upgrade-unit"></button>
      <button class="btn-repair hidden" id="btn-repair-unit"></button>
      <div class="insp-row-2">
        <button class="btn-move" id="btn-move-unit">自由移位 [M]</button>
        <button class="btn-sell" id="btn-sell-unit"></button>
      </div>
    </div>
  `;

  els.sideInspector.addEventListener('click', (ev) => {
    if (ev.target.closest('#btn-close-insp')) {
      engine.cancelSelection();
    } else if (ev.target.closest('#btn-upgrade-unit')) {
      engine.upgradeSelectedUnit();
    } else if (ev.target.closest('#btn-repair-unit')) {
      engine.repairSelectedUnit();
    } else if (ev.target.closest('#btn-move-unit')) {
      engine.startRepositionSelectedUnit();
    } else if (ev.target.closest('#btn-sell-unit')) {
      engine.sellSelectedUnit();
    } else {
      const prioBtn = ev.target.closest('.prio-btn');
      if (prioBtn) engine.setSelectedUnitPriority(prioBtn.dataset.prio);
    }
  });
}

// Update armory buttons in-place WITHOUT wiping innerHTML
function updateArmoryInPlace(hud) {
  for (const a of ARMORY_UPGRADES) {
    const lv = hud.state.armory[a.id] || 0;
    const isMax = lv >= a.maxLevel;
    const cost = a.baseCost + lv * a.costStep;
    const canAfford = !isMax && hud.state.gold >= cost;

    const lvEl = els.armoryList.querySelector(`[data-armory-lv="${a.id}"]`);
    if (lvEl) lvEl.textContent = `Lv.${lv}/${a.maxLevel}`;

    const btn = els.armoryList.querySelector(`button[data-armory="${a.id}"]`);
    if (btn) {
      btn.textContent = isMax ? '已满级' : `💰${cost}`;
      btn.disabled = isMax || !canAfford;
      btn.classList.toggle('can-afford', canAfford);
    }
  }

  if (hud.nextWaveConfig && hud.nextWaveConfig.wave !== lastIntelWave) {
    lastIntelWave = hud.nextWaveConfig.wave;
    const counts = {};
    for (const g of hud.nextWaveConfig.groups) counts[g.type] = (counts[g.type] || 0) + g.count;
    els.intelList.innerHTML = Object.entries(counts)
      .map(([type, count]) => {
        const e = ENEMY_TYPES[type];
        return `<span class="intel-chip ${e.isBoss ? 'intel-boss' : e.armor >= 0.55 ? 'intel-heavy' : ''}">${e.name} ×${count}</span>`;
      })
      .join('');
  }
}

// Update unit inspector in-place WITHOUT wiping innerHTML!
function updateInspectorInPlace(hud) {
  const u = hud.selectedUnit;
  if (!u) {
    lastInspectorKey = '';
    els.sideInspector.classList.add('hidden');
    els.sideArmory.classList.remove('hidden');
    updateArmoryInPlace(hud);
    return;
  }

  els.sideArmory.classList.add('hidden');
  els.sideInspector.classList.remove('hidden');

  const cfg = UNIT_TYPES[u.typeId];
  const st = u.stats;
  const next = u.nextStats;
  const canUpgrade = st.upgradeCost !== null && hud.state.gold >= st.upgradeCost;

  const key = `${u.id}_${u.level}_${u.priority}`;
  if (key !== lastInspectorKey) {
    lastInspectorKey = key;
    const nameEl = document.getElementById('insp-name');
    nameEl.textContent = cfg.name;
    nameEl.style.color = cfg.tagColor;

    document.getElementById('insp-desc').textContent = cfg.description;
    const tierEl = document.getElementById('insp-tier-badge');
    const stars = '★'.repeat(u.level) + '☆'.repeat(3 - u.level);
    tierEl.textContent = `${stars}  Lv.${u.level} ${st.levelTitle}`;
    tierEl.className = `insp-tier-badge tier-${u.level}`;

    els.sideInspector.querySelectorAll('.prio-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.prio === u.priority);
    });
  }

  document.getElementById('insp-sub').textContent = `${cfg.caliber} · 击杀 ${u.kills} · 伤害 ${Math.round(u.totalDamage)}`;

  // Live Durability Bar & Repair Button
  const durPct = Math.max(0, Math.min(100, (u.durability / u.maxDurability) * 100));
  document.getElementById('insp-dur-text').textContent = `${Math.ceil(u.durability)} / ${u.maxDurability} (${Math.round(durPct)}%)`;
  const durFill = document.getElementById('insp-dur-fill');
  durFill.style.width = `${durPct}%`;
  durFill.className = `bar-fill dur-fill ${durPct < 25 ? 'danger' : durPct < 60 ? 'warn' : ''}`;

  const repBtn = document.getElementById('btn-repair-unit');
  if (u.repairCost > 0) {
    repBtn.classList.remove('hidden');
    const canRep = hud.state.gold >= u.repairCost;
    repBtn.textContent = canRep ? `🔧 战地修复耐久 [R] · 💰 ${u.repairCost}` : `修复需 💰 ${u.repairCost}`;
    repBtn.disabled = !canRep;
    repBtn.classList.toggle('ready', canRep);
  } else {
    repBtn.classList.add('hidden');
  }
  document.getElementById('insp-dmg').innerHTML = next
    ? `${st.damage} <em class="up-val">→${next.damage}</em>`
    : `${st.damage}`;
  document.getElementById('insp-rate').innerHTML = next
    ? `${st.fireRate} <em class="up-val">→${next.fireRate}</em>`
    : `${st.fireRate}`;
  document.getElementById('insp-range').innerHTML = next
    ? `${st.range}m <em class="up-val">→${next.range}m</em>`
    : `${st.range}m`;
  document.getElementById('insp-ap').innerHTML = next
    ? `${Math.round(st.armorPierce * 100)}% <em class="up-val">→${Math.round(next.armorPierce * 100)}%</em>`
    : `${Math.round(st.armorPierce * 100)}%`;

  const previewEl = document.getElementById('insp-upg-preview');
  if (next) {
    previewEl.classList.remove('hidden');
    previewEl.textContent = `下阶形态进化：${next.levelTitle}`;
  } else {
    previewEl.classList.add('hidden');
  }

  const upgBtn = document.getElementById('btn-upgrade-unit');
  if (st.upgradeCost !== null) {
    upgBtn.textContent = canUpgrade
      ? `⬆ 强化至 Lv.${u.level + 1} [U] · 💰 ${st.upgradeCost}`
      : `军费不足 (需 💰 ${st.upgradeCost})`;
    upgBtn.disabled = !canUpgrade;
    upgBtn.classList.toggle('ready', canUpgrade);
  } else {
    upgBtn.textContent = '★ 已达最高军工形态 (MAX)';
    upgBtn.disabled = true;
    upgBtn.classList.remove('ready');
  }

  document.getElementById('btn-sell-unit').textContent = `拆除 [X] +${u.refund}`;
}

function renderHud(hud) {
  lastHud = hud;
  const s = hud.state;

  const hpPct = Math.max(0, Math.min(100, (s.baseHp / s.maxBaseHp) * 100));
  els.hpFill.style.width = `${hpPct}%`;
  els.hpFill.classList.toggle('danger', hpPct < 30);
  els.hpText.textContent = `${Math.ceil(s.baseHp)}/${s.maxBaseHp}`;

  const enPct = Math.max(0, Math.min(100, (s.energy / s.maxEnergy) * 100));
  els.energyFill.style.width = `${enPct}%`;
  els.energyText.textContent = `${Math.floor(s.energy)}/${s.maxEnergy}`;

  els.rankTitle.textContent = `Lv.${hud.rank.level} ${hud.rank.title}`;
  els.rankBonus.textContent = `+${Math.round(hud.rank.bonusDmg * 100)}% 伤`;
  if (hud.nextRank) {
    const span = hud.nextRank.xpRequired - hud.rank.xpRequired;
    const prog = ((s.xp - hud.rank.xpRequired) / span) * 100;
    els.xpFill.style.width = `${Math.max(0, Math.min(100, prog))}%`;
  } else {
    els.xpFill.style.width = '100%';
  }

  els.goldVal.textContent = Math.floor(s.gold).toLocaleString();
  els.scoreVal.textContent = Math.floor(s.score).toLocaleString();
  els.slotCounter.textContent = `阵地兵力 ${hud.deployedCount}/${hud.maxSlots}`;

  const waveTotalLabel = hud.endlessMode ? '∞' : s.totalWaves;
  els.waveVal.textContent = `第 ${Math.max(1, s.wave || 1)}/${waveTotalLabel} 波`;
  if (hud.waveActive) {
    els.waveStatus.textContent = `交战中 · 剩余 ${hud.enemiesRemaining}`;
    els.btnCallWave.classList.add('hidden');
  } else {
    els.waveStatus.textContent = `整备 ${hud.waveCountdown}s`;
    els.btnCallWave.classList.toggle('hidden', !hud.started || hud.gameOver);
  }

  els.btnSpeed.textContent = `${hud.speedMultiplier}x`;
  els.btnSpeed.classList.toggle('active', hud.speedMultiplier > 1);
  els.btnPause.textContent = hud.paused ? '▶' : '⏸';

  els.btnModeSingle.classList.toggle('active', hud.deployMode === 'single');
  els.btnModeSquad.classList.toggle('active', hud.deployMode === 'squad');

  const buffs = [];
  if (hud.overdriveTimer > 0) buffs.push(`<span class="buff-pill buff-green">射速超频 ${hud.overdriveTimer.toFixed(1)}s</span>`);
  if (hud.empActiveTimer > 0) buffs.push(`<span class="buff-pill buff-cyan">震撼减速 ${hud.empActiveTimer.toFixed(1)}s</span>`);
  els.buffBadges.innerHTML = buffs.join('');

  if (hud.boss) {
    els.bossBanner.classList.remove('hidden');
    els.bossName.textContent = hud.boss.name;
    els.bossHpFill.style.width = `${(hud.boss.hp / hud.boss.maxHp) * 100}%`;
    els.bossHpText.textContent = `${hud.boss.hp} / ${hud.boss.maxHp}`;
  } else {
    els.bossBanner.classList.add('hidden');
  }

  const mode = DEPLOY_MODES[hud.deployMode];
  els.cardDeck.querySelectorAll('.unit-card').forEach((card) => {
    const id = card.dataset.unit;
    const cost = getDeployCost(id, hud.deployMode);
    const numEl = card.querySelector('.cost-num');
    if (numEl) numEl.textContent = mode.count > 1 ? `${cost} (×3)` : `${cost}`;
    card.classList.toggle('selected', hud.selectedCardId === id);
    card.classList.toggle('unaffordable', s.gold < cost);
  });

  if (hud.movingUnit) {
    els.placementHint.textContent = '在前方布防区任意空白位置点击即可完成自由移位 · 右键 / ESC 取消';
    els.placementHint.classList.remove('hidden');
  } else if (hud.selectedCardId) {
    const u = UNIT_TYPES[hud.selectedCardId];
    const mLabel = mode.count > 1 ? '3单位三角编组' : '单个单位';
    els.placementHint.textContent = `在前景蓝框布防区任意位置点击摆放【${u.name} · ${mLabel}】· [G]切换单/组 · 右键取消`;
    els.placementHint.classList.remove('hidden');
  } else {
    els.placementHint.classList.add('hidden');
  }

  els.skillDeck.querySelectorAll('.skill-btn').forEach((btn) => {
    const id = btn.dataset.skill;
    const skill = TACTICAL_SKILLS[id];
    const cd = hud.skillCooldowns[id] || 0;
    const ready = cd <= 0 && s.energy >= skill.energyCost;
    btn.classList.toggle('ready', ready);
    btn.classList.toggle('disabled', !ready);
    const cdEl = btn.querySelector(`[data-cd="${id}"]`);
    if (cd > 0) {
      cdEl.style.display = 'flex';
      cdEl.textContent = `${Math.ceil(cd)}s`;
    } else {
      cdEl.style.display = 'none';
    }
  });

  updateInspectorInPlace(hud);

  els.startModal.classList.toggle('hidden', hud.started);
  if (hud.gameOver || hud.victory) {
    els.endModal.classList.remove('hidden');
    els.endTitle.textContent = hud.victory ? '战区守卫胜利！' : '防线失守';
    els.endTitle.className = hud.victory ? 'modal-title victory' : 'modal-title defeat';
    els.endSub.textContent = hud.victory
      ? '你成功击退了全部 15 波末日尸潮，稳固了人类最后防线！'
      : `防线在第 ${s.wave} 波攻势中沦陷——记得及时将主力武器升至 Lv.2 / Lv.3 并研发军械穿甲科技！`;
    els.endStats.innerHTML = `
      <div><span>最终得分</span><strong>${s.score.toLocaleString()}</strong></div>
      <div><span>击杀怪物</span><strong>${s.kills}</strong></div>
      <div><span>最高军衔</span><strong>${hud.rank.title}</strong></div>
      <div><span>坚守波次</span><strong>第 ${s.wave} 波</strong></div>
    `;
    els.btnContinueEndless.classList.toggle('hidden', !hud.victory);
  } else {
    els.endModal.classList.add('hidden');
  }
}

els.btnStart.addEventListener('click', () => engine.startGame());
els.btnRestart.addEventListener('click', () => {
  engine.resetGame();
  engine.startGame();
});
els.btnContinueEndless.addEventListener('click', () => engine.continueEndless());
els.btnCallWave.addEventListener('click', () => engine.callNextWaveEarly());
els.btnSpeed.addEventListener('click', () => engine.toggleSpeed());
els.btnPause.addEventListener('click', () => engine.togglePause());
els.btnModeSingle.addEventListener('click', () => engine.setDeployMode('single'));
els.btnModeSquad.addEventListener('click', () => engine.setDeployMode('squad'));
els.btnMute.addEventListener('click', () => {
  soundOn = !soundOn;
  sound.setEnabled(soundOn);
  els.btnMute.textContent = soundOn ? '🔊' : '🔇';
});

window.addEventListener('keydown', (ev) => {
  if (!lastHud || !lastHud.started) return;
  const k = ev.key.toLowerCase();
  if (k >= '1' && k <= '9') {
    const id = UNIT_ORDER[Number(k) - 1];
    if (id) engine.selectCard(id);
  } else if (k === '0') {
    const id = UNIT_ORDER[9];
    if (id) engine.selectCard(id);
  } else if (k === 'g') {
    engine.toggleDeployMode();
  } else if (k === 'm') {
    engine.startRepositionSelectedUnit();
  } else if (k === 'q') {
    engine.triggerSkill('airstrike');
  } else if (k === 'w') {
    engine.triggerSkill('emp');
  } else if (k === 'e') {
    engine.triggerSkill('overdrive');
  } else if (k === 'u') {
    engine.upgradeSelectedUnit();
  } else if (k === 'r') {
    engine.repairSelectedUnit();
  } else if (k === 'x') {
    engine.sellSelectedUnit();
  } else if (k === 'escape') {
    engine.cancelSelection();
  } else if (k === ' ') {
    ev.preventDefault();
    engine.togglePause();
  }
});

initStaticUI();
