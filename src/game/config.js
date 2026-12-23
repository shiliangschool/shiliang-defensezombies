export const BATTLEFIELD_BOUNDS = {
  // Expanded >2x larger free-placement defense apron (24.4m wide x 11.4m deep) + deeper 81m combat highway!
  deployMinX: -12.2,
  deployMaxX: 12.2,
  deployMinZ: 8.2,
  deployMaxZ: 19.6,
  barricadeZ: 7.0,
  spawnZ: -68,
  engageMinZ: -58, // Turrets engage once zombies surge clearly into the visible highway screen!
  laneHalfWidth: 11.6,
  maxTotalUnits: 42,
};

export const INITIAL_STATE = {
  gold: 540,
  score: 0,
  xp: 0,
  level: 1,
  baseHp: 1400,
  maxBaseHp: 1400,
  energy: 65,
  maxEnergy: 100,
  energyRegen: 2.6,
  wave: 0,
  totalWaves: 15,
};

export const DEPLOY_MODES = {
  single: { id: 'single', label: '单件部署', count: 1, discount: 1.0, short: '×1 个' },
  squad: { id: 'squad', label: '编组部署', count: 3, discount: 0.92, short: '×3 组' },
};

export const QUALITY_TIERS = {
  common: { id: 'common', label: '普通', color: '#94a3b8', bg: 'rgba(148,163,184,0.18)' },
  rare: { id: 'rare', label: '精良', color: '#34d399', bg: 'rgba(52,211,153,0.18)' },
  epic: { id: 'epic', label: '重装', color: '#c084fc', bg: 'rgba(192,132,252,0.2)' },
  legendary: { id: 'legendary', label: '战略', color: '#fbbf24', bg: 'rgba(251,191,36,0.22)' },
};

export const COMMANDER_RANKS = [
  { level: 1, title: '列兵指挥官', xpRequired: 0, bonusDmg: 0 },
  { level: 2, title: '下士指挥官', xpRequired: 240, bonusDmg: 0.06 },
  { level: 3, title: '中士指挥官', xpRequired: 600, bonusDmg: 0.12 },
  { level: 4, title: '少尉指挥官', xpRequired: 1150, bonusDmg: 0.18 },
  { level: 5, title: '上尉指挥官', xpRequired: 1950, bonusDmg: 0.25 },
  { level: 6, title: '少校指挥官', xpRequired: 3000, bonusDmg: 0.34 },
  { level: 7, title: '上校指挥官', xpRequired: 4400, bonusDmg: 0.44 },
  { level: 8, title: '战区将军', xpRequired: 6200, bonusDmg: 0.56 },
];

export const ARMORY_UPGRADES = [
  {
    id: 'ammo',
    name: '钨芯穿甲弹药',
    desc: '全军伤害 +15%，穿甲 +6%',
    maxLevel: 5,
    baseCost: 180,
    costStep: 160,
  },
  {
    id: 'reload',
    name: '供弹与装填优化',
    desc: '全军所有武器射速 +12%',
    maxLevel: 5,
    baseCost: 190,
    costStep: 165,
  },
  {
    id: 'fortify',
    name: '钢筋混凝土防线',
    desc: '防线血量上限 +350 并立即修复',
    maxLevel: 5,
    baseCost: 160,
    costStep: 130,
  },
  {
    id: 'reactor',
    name: '战地支援通讯车',
    desc: '战术能量上限 +25，充能 +25%',
    maxLevel: 4,
    baseCost: 200,
    costStep: 160,
  },
];

// 10 Authentic Modern Weapons with Quality Pricing & Firing Durability (breaks & explodes at 0 durability!)
export const UNIT_TYPES = {
  rifleman: {
    id: 'rifleman',
    hotkey: '1',
    quality: 'common',
    name: 'M4A1 突击步枪兵',
    shortName: 'M4A1 步兵',
    caliber: '5.56mm',
    role: '基础步兵',
    tagColor: '#94a3b8',
    cost: 60,
    upgradeCosts: [90, 185],
    upgradeTitles: ['单兵步枪手', '双人机枪小组', '特种三人精锐班'],
    footprintRadius: 0.64,
    squadSpacing: 1.55,
    damage: 11,
    fireRate: 4.5,
    range: 32,
    armorPierce: 0.08,
    maxDurability: 190,
    projectileType: 'bullet',
    splashRadius: 0,
    powerRating: 1,
    description: '【普通】现代制式步兵，造价最低、占地极小。每发消耗耐久，报废后需重新部署。',
  },
  shotgunner: {
    id: 'shotgunner',
    hotkey: '2',
    quality: 'common',
    name: 'M1014 战术霰弹兵',
    shortName: 'M1014 霰弹',
    caliber: '12G 鹿弹',
    role: '近距散射',
    tagColor: '#60a5fa',
    cost: 95,
    upgradeCosts: [135, 250],
    upgradeTitles: ['战术破门手', '防爆双人霰弹组', 'AA-12 全自动霰弹班'],
    footprintRadius: 0.68,
    squadSpacing: 1.65,
    damage: 14,
    pellets: 5,
    fireRate: 1.45,
    range: 22,
    armorPierce: 0.14,
    slowFactor: 0.72,
    maxDurability: 88,
    projectileType: 'shotgun',
    splashRadius: 0,
    powerRating: 2,
    description: '【普通】近距离一次轰出多枚高速鹿弹并击退减速，专克冲锋潜伏者与疾行者！',
  },
  m2hb: {
    id: 'm2hb',
    hotkey: '3',
    quality: 'common',
    name: 'M2HB 重机枪阵地',
    shortName: 'M2 重机枪',
    caliber: '12.7mm',
    role: '持续压制',
    tagColor: '#38bdf8',
    cost: 145,
    upgradeCosts: [195, 360],
    upgradeTitles: ['沙袋重机枪位', '重盾双人火力堡', '双联遥控重机枪碉堡'],
    footprintRadius: 1.02,
    squadSpacing: 2.38,
    damage: 18,
    fireRate: 6.0,
    range: 39,
    armorPierce: 0.22,
    maxDurability: 320,
    projectileType: 'heavy_bullet',
    splashRadius: 0,
    powerRating: 2,
    description: '【普通】12.7mm 勃朗宁重机枪沙袋工事，射速稳定，中程压制大批行尸主力。',
  },
  flamer: {
    id: 'flamer',
    hotkey: '4',
    quality: 'rare',
    name: 'M2A1 喷火防化堡',
    shortName: 'M2 喷火堡',
    caliber: '凝固汽油',
    role: '烈焰灼烧',
    tagColor: '#fb923c',
    cost: 230,
    upgradeCosts: [280, 480],
    upgradeTitles: ['钢筋喷火地堡', '双罐重甲喷火堡', '重型双联喷火战堡'],
    footprintRadius: 1.04,
    squadSpacing: 2.35,
    damage: 21,
    fireRate: 5.2,
    range: 25,
    armorPierce: 0.35,
    burnDps: 19,
    burnDuration: 4.0,
    slowFactor: 0.76,
    maxDurability: 250,
    projectileType: 'flame',
    splashRadius: 3.8,
    powerRating: 3,
    description: '【精良】带压力燃油罐与防爆射击孔的喷火碉堡，穿透整片尸群持续灼烧减速！',
  },
  m82_sniper: {
    id: 'm82_sniper',
    hotkey: '5',
    quality: 'rare',
    name: 'M82A1 反器材狙击',
    shortName: 'M82 巴雷特',
    caliber: '12.7 AP',
    role: '超远破甲',
    tagColor: '#34d399',
    cost: 290,
    upgradeCosts: [330, 560],
    upgradeTitles: ['巴雷特狙击位', '伪装网双人观测组', '20mm 混凝土反器材堡'],
    footprintRadius: 0.88,
    squadSpacing: 2.05,
    damage: 150,
    fireRate: 0.68,
    range: 82,
    armorPierce: 0.86,
    critChance: 0.3,
    critMult: 1.9,
    maxDurability: 58,
    projectileType: 'sniper',
    splashRadius: 0,
    powerRating: 3,
    description: '【精良】全图超远精准穿甲与高额爆头暴击，远程点杀自爆者与重甲目标。',
  },
  m134_minigun: {
    id: 'm134_minigun',
    hotkey: '6',
    quality: 'rare',
    name: 'M134 六管加特林',
    shortName: 'M134 火神炮',
    caliber: '7.62×6',
    role: '金属风暴',
    tagColor: '#2dd4bf',
    cost: 380,
    upgradeCosts: [420, 690],
    upgradeTitles: ['电动六管火神炮', '重甲双鼓旋管炮塔', '双联12管近防炮 CIWS'],
    footprintRadius: 1.05,
    squadSpacing: 2.45,
    damage: 18,
    fireRate: 13.5,
    range: 36,
    armorPierce: 0.34,
    maxDurability: 680,
    projectileType: 'minigun',
    splashRadius: 0,
    powerRating: 4,
    description: '【精良】电动高速旋转六管机炮倾泻火链弹幕，枪管高负荷运转需留意耐久寿命！',
  },
  javelin: {
    id: 'javelin',
    hotkey: '7',
    quality: 'epic',
    name: 'FGM-148 标枪导弹',
    shortName: '标枪导弹',
    caliber: '127mm 攻顶',
    role: '重甲斩杀',
    tagColor: '#c084fc',
    cost: 520,
    upgradeCosts: [560, 880],
    upgradeTitles: ['标枪导弹发射组', '双联反装甲发射架', '四联装重型攻顶导弹塔'],
    footprintRadius: 1.02,
    squadSpacing: 2.4,
    damage: 380,
    fireRate: 0.38,
    range: 84,
    armorPierce: 1.0,
    maxDurability: 34,
    projectileType: 'javelin',
    projectileSpeed: 38,
    splashRadius: 3.6,
    powerRating: 4,
    description: '【重装】高抛攻顶制导导弹，100% 无视重甲，专克重装泰坦尸与厚血末日暴君 BOSS！',
  },
  m777_howitzer: {
    id: 'm777_howitzer',
    hotkey: '8',
    quality: 'epic',
    name: 'M777 155mm 榴弹炮',
    shortName: 'M777 榴弹炮',
    caliber: '155mm HE',
    role: '重炮轰击',
    tagColor: '#a855f7',
    cost: 680,
    upgradeCosts: [680, 1080],
    upgradeTitles: ['M777 牵引榴弹炮', '加固炮位双人重炮', 'M777ER 52倍径超远程榴弹炮'],
    footprintRadius: 1.44,
    squadSpacing: 3.25,
    damage: 265,
    fireRate: 0.45,
    range: 86,
    armorPierce: 0.68,
    maxDurability: 42,
    projectileType: 'howitzer',
    projectileSpeed: 46,
    splashRadius: 6.4,
    powerRating: 5,
    description: '【重装】155mm 开放式牵引榴弹炮，Lv.3 进化为 52 倍径加长重管、四联液压驻退与三人精锐炮班的超远程榴弹炮阵地！',
  },
  himars_mlrs: {
    id: 'himars_mlrs',
    hotkey: '9',
    quality: 'legendary',
    name: 'HIMARS 多管火箭炮',
    shortName: 'HIMARS 火箭',
    caliber: '227mm',
    role: '饱和轰炸',
    tagColor: '#f59e0b',
    cost: 920,
    upgradeCosts: [880, 1380],
    upgradeTitles: ['6×6 海马斯火箭车', '重甲8联装火箭车', '8×8 12联装重型导弹车'],
    footprintRadius: 1.58,
    squadSpacing: 3.55,
    damage: 175,
    fireRate: 0.44,
    burstCount: 3,
    range: 88,
    armorPierce: 0.6,
    maxDurability: 38,
    projectileType: 'rocket',
    projectileSpeed: 42,
    splashRadius: 6.8,
    powerRating: 5,
    description: '【战略】高机动轮式多管火箭车，带尾焰反喷与拉烟制导火箭弹饱和覆盖尸海！',
  },
  m1a2_tank: {
    id: 'm1a2_tank',
    hotkey: '0',
    quality: 'legendary',
    name: 'M1A2 主战坦克',
    shortName: 'M1A2 坦克',
    caliber: '120mm 滑膛',
    role: '终极王牌',
    tagColor: '#f43f5e',
    cost: 1280,
    upgradeCosts: [1150, 1750],
    upgradeTitles: ['M1A2 艾布拉姆斯', 'TUSK 城市战反应装甲型', '双联120mm 超重型战车'],
    footprintRadius: 1.68,
    squadSpacing: 3.8,
    damage: 360,
    fireRate: 0.72,
    range: 74,
    armorPierce: 0.9,
    maxDurability: 64,
    projectileType: 'tank_shell',
    projectileSpeed: 105,
    splashRadius: 4.8,
    powerRating: 5,
    description: '【战略】重型主战坦克！120mm 高速脱壳高爆炮弹 + 顶置遥控机枪，轰穿一切防线！',
  },
};

export const UNIT_ORDER = [
  'rifleman',
  'shotgunner',
  'm2hb',
  'flamer',
  'm82_sniper',
  'm134_minigun',
  'javelin',
  'm777_howitzer',
  'himars_mlrs',
  'm1a2_tank',
];

export const TACTICAL_SKILLS = {
  airstrike: {
    id: 'airstrike',
    hotkey: 'Q',
    name: 'A-10 双机空袭',
    desc: '呼叫双机编队 A-10 低空机炮扫射 + 投下 10 枚 MK-82 航弹（冷却 130 秒）',
    energyCost: 45,
    cooldown: 130,
    color: '#ef4444',
  },
  emp: {
    id: 'emp',
    hotkey: 'W',
    name: '闪光震撼弹幕',
    desc: '全战区投射震撼干扰弹，令敌军僵直减速 65% 并破甲 55% 持续 7 秒（冷却 130 秒）',
    energyCost: 35,
    cooldown: 130,
    color: '#38bdf8',
  },
  overdrive: {
    id: 'overdrive',
    hotkey: 'E',
    name: '工兵抢修与超频',
    desc: '立即修复防线 +350 HP，全军射速 +45% 持续 9 秒，并恢复全军 30% 耐久（冷却 130 秒）',
    energyCost: 40,
    cooldown: 130,
    color: '#22c55e',
  },
};

// Fewer Bosses per Boss wave, but MASSIVELY thicker Boss HP (16,500 base HP!)
export const ENEMY_TYPES = {
  shambler: {
    id: 'shambler',
    name: '感染行尸',
    hp: 145,
    speed: 3.1,
    armor: 0.06,
    damage: 8,
    attackInterval: 1.25,
    gold: 11,
    score: 40,
    xp: 9,
    energyGain: 0.7,
    scale: 1.0,
    radius: 0.62,
    color: '#6b7764',
  },
  crawler: {
    id: 'crawler',
    name: '爬行潜伏者',
    hp: 102,
    speed: 4.85,
    armor: 0,
    damage: 7,
    attackInterval: 0.95,
    gold: 10,
    score: 45,
    xp: 9,
    energyGain: 0.65,
    scale: 0.78,
    radius: 0.52,
    color: '#5c6655',
    isCrawler: true,
  },
  runner: {
    id: 'runner',
    name: '狂暴疾行者',
    hp: 115,
    speed: 6.45,
    armor: 0,
    damage: 7,
    attackInterval: 0.8,
    gold: 13,
    score: 60,
    xp: 11,
    energyGain: 0.85,
    scale: 0.92,
    radius: 0.55,
    color: '#824b4b',
  },
  hazmat: {
    id: 'hazmat',
    name: '生化防化尸',
    hp: 325,
    speed: 2.95,
    armor: 0.35,
    damage: 12,
    attackInterval: 1.35,
    gold: 22,
    score: 95,
    xp: 16,
    energyGain: 1.2,
    scale: 1.1,
    radius: 0.72,
    color: '#ca9a24',
  },
  bloater: {
    id: 'bloater',
    name: '生化自爆者',
    hp: 430,
    speed: 2.7,
    armor: 0.22,
    damage: 42,
    attackInterval: 1.7,
    explodesOnBarricade: true,
    gold: 28,
    score: 125,
    xp: 20,
    energyGain: 1.5,
    scale: 1.25,
    radius: 0.88,
    color: '#576e49',
  },
  brute: {
    id: 'brute',
    name: '防爆装甲尸',
    hp: 780,
    speed: 2.2,
    armor: 0.6,
    damage: 22,
    attackInterval: 1.55,
    gold: 38,
    score: 170,
    xp: 28,
    energyGain: 2.0,
    scale: 1.42,
    radius: 0.95,
    color: '#46525c',
  },
  juggernaut: {
    id: 'juggernaut',
    name: '重装泰坦尸',
    hp: 1880,
    speed: 1.75,
    armor: 0.7,
    damage: 36,
    attackInterval: 1.7,
    gold: 74,
    score: 360,
    xp: 55,
    energyGain: 4.0,
    scale: 1.78,
    radius: 1.18,
    color: '#343b42',
  },
  tyrant: {
    id: 'tyrant',
    name: '末日暴君 [BOSS]',
    hp: 16500,
    speed: 1.42,
    armor: 0.65,
    damage: 65,
    attackInterval: 1.85,
    isBoss: true,
    gold: 520,
    score: 2600,
    xp: 360,
    energyGain: 22,
    scale: 2.75,
    radius: 1.75,
    color: '#4a2b2d',
  },
};

export function generateWaveConfig(waveNum) {
  const hpMult =
    1 +
    (waveNum - 1) * 0.28 +
    Math.max(0, waveNum - 4) * 0.24 +
    Math.max(0, waveNum - 8) * 0.38;

  // High-wave speed surge: smooth early waves, then dramatic speed acceleration from Wave 6+ and especially Wave 10+!
  const baseSpeed = 1 + (waveNum - 1) * 0.04;
  const midSurge = Math.max(0, waveNum - 5) * 0.065;
  const highSurge = Math.max(0, waveNum - 9) * 0.11;
  const speedMult = Math.min(2.85, +(baseSpeed + midSurge + highSurge).toFixed(2));

  const groups = [];

  if (waveNum === 1) {
    groups.push({ type: 'shambler', count: 28, interval: 0.5, delay: 0.3 });
    groups.push({ type: 'crawler', count: 14, interval: 0.58, delay: 3.4 });
  } else if (waveNum === 2) {
    groups.push({ type: 'shambler', count: 36, interval: 0.4, delay: 0.2 });
    groups.push({ type: 'crawler', count: 22, interval: 0.38, delay: 1.8 });
    groups.push({ type: 'runner', count: 18, interval: 0.46, delay: 4.0 });
  } else if (waveNum === 3) {
    groups.push({ type: 'shambler', count: 44, interval: 0.34, delay: 0.2 });
    groups.push({ type: 'crawler', count: 24, interval: 0.35, delay: 1.4 });
    groups.push({ type: 'runner', count: 26, interval: 0.38, delay: 2.2 });
    groups.push({ type: 'hazmat', count: 14, interval: 0.72, delay: 3.2 });
    groups.push({ type: 'brute', count: 7, interval: 1.5, delay: 5.0 });
  } else if (waveNum === 4) {
    groups.push({ type: 'crawler', count: 36, interval: 0.28, delay: 0.2 });
    groups.push({ type: 'shambler', count: 48, interval: 0.29, delay: 0.8 });
    groups.push({ type: 'runner', count: 28, interval: 0.33, delay: 2.0 });
    groups.push({ type: 'hazmat', count: 18, interval: 0.65, delay: 2.8 });
    groups.push({ type: 'bloater', count: 12, interval: 0.9, delay: 3.6 });
    groups.push({ type: 'brute', count: 9, interval: 1.25, delay: 4.8 });
    groups.push({ type: 'juggernaut', count: 3, interval: 2.8, delay: 7.5 });
  } else {
    const isBoss = waveNum % 5 === 0;
    // Extra exponential swarm density boost starting at Wave 8+ so late-game highways stay packed!
    const lateWaveMult = 1 + Math.max(0, waveNum - 7) * 0.16;

    const shamblerCount = Math.floor((44 + waveNum * 10.5) * lateWaveMult);
    const crawlerCount = Math.floor((28 + waveNum * 7.2) * lateWaveMult);
    const runnerCount = Math.floor((28 + waveNum * 8.0) * lateWaveMult);
    const hazmatCount = Math.floor((14 + waveNum * 3.8) * lateWaveMult);
    const bloaterCount = Math.floor((11 + waveNum * 3.0) * lateWaveMult);
    const bruteCount = Math.floor((9 + waveNum * 2.9) * lateWaveMult);
    const juggCount = Math.floor((3 + Math.max(0, waveNum - 4) * 1.65) * (1 + Math.max(0, waveNum - 9) * 0.12));

    // Ultra-fast overlapping multi-lane intervals at Wave 10+ so hordes overwhelm killzones visibly!
    const fastGap = Math.max(0.045, 0.22 - waveNum * 0.013);
    groups.push({ type: 'runner', count: runnerCount, interval: fastGap, delay: 0.15 });
    groups.push({ type: 'crawler', count: crawlerCount, interval: fastGap, delay: 0.25 });
    groups.push({ type: 'shambler', count: shamblerCount, interval: Math.max(0.04, 0.2 - waveNum * 0.012), delay: 0.35 });
    groups.push({ type: 'hazmat', count: hazmatCount, interval: Math.max(0.14, 0.48 - waveNum * 0.025), delay: 1.2 });
    groups.push({ type: 'bloater', count: bloaterCount, interval: Math.max(0.18, 0.62 - waveNum * 0.03), delay: 1.8 });
    groups.push({ type: 'brute', count: bruteCount, interval: Math.max(0.22, 0.78 - waveNum * 0.038), delay: 2.2 });
    groups.push({ type: 'juggernaut', count: juggCount, interval: Math.max(0.55, 1.65 - waveNum * 0.07), delay: 3.5 });

    // Wave 9+ Vanguard Blitz: an instant second high-speed runner & crawler wave mid-round!
    if (waveNum >= 9) {
      groups.push({
        type: 'runner',
        count: Math.floor(25 + (waveNum - 8) * 10),
        interval: 0.06,
        delay: 6.5,
      });
      groups.push({
        type: 'crawler',
        count: Math.floor(22 + (waveNum - 8) * 9),
        interval: 0.065,
        delay: 7.5,
      });
    }

    if (isBoss) {
      const bossCount = waveNum >= 15 ? 2 : 1;
      groups.push({ type: 'tyrant', count: bossCount, interval: 8.0, delay: 5.5 });
    }
  }

  return {
    wave: waveNum,
    hpMult,
    speedMult,
    isBossWave: waveNum % 5 === 0,
    rewardGold: 130 + waveNum * 40,
    groups,
  };
}

export function getDeployCost(unitTypeId, deployModeId) {
  const unit = UNIT_TYPES[unitTypeId];
  const mode = DEPLOY_MODES[deployModeId] || DEPLOY_MODES.single;
  return Math.round(unit.cost * mode.count * mode.discount);
}

export function getUnitStatsAtLevel(unitTypeId, level, armoryLevels = {}, commanderRankBonus = 0) {
  const base = UNIT_TYPES[unitTypeId];
  const dmgScale = [1, 1.75, 3.05][level - 1] || 1;
  const rateScale = [1, 1.22, 1.48][level - 1] || 1;
  const rangeScale = [1, 1.09, 1.2][level - 1] || 1;
  const durScale = [1, 1.45, 2.05][level - 1] || 1;
  const apFlatBonus = [0, 0.12, 0.24][level - 1] || 0;

  const ammoBonus = 1 + (armoryLevels.ammo || 0) * 0.15 + commanderRankBonus;
  const armoryAp = (armoryLevels.ammo || 0) * 0.06;
  const reloadBonus = 1 + (armoryLevels.reload || 0) * 0.12;

  return {
    ...base,
    level,
    levelTitle: base.upgradeTitles ? base.upgradeTitles[level - 1] : base.name,
    damage: Math.round(base.damage * dmgScale * ammoBonus),
    fireRate: +(base.fireRate * rateScale * reloadBonus).toFixed(2),
    range: +(base.range * rangeScale).toFixed(1),
    maxDurability: Math.round((base.maxDurability || 120) * durScale),
    armorPierce: Math.min(0.99, +(base.armorPierce + apFlatBonus + armoryAp).toFixed(2)),
    splashRadius: base.splashRadius ? +(base.splashRadius * (1 + (level - 1) * 0.15)).toFixed(1) : 0,
    pellets: base.pellets ? base.pellets + (level - 1) * 2 : 1,
    burstCount: base.burstCount ? base.burstCount + (level - 1) * 2 : 1,
    upgradeCost: level < 3 ? base.upgradeCosts[level - 1] : null,
  };
}
