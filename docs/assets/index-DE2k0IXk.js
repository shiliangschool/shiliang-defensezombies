(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const me={deployMinX:-12.2,deployMaxX:12.2,deployMinZ:8.2,deployMaxZ:19.6,barricadeZ:7,spawnZ:-68,engageMinZ:-58,laneHalfWidth:11.6,maxTotalUnits:42},ua={gold:540,score:0,xp:0,level:1,baseHp:1400,maxBaseHp:1400,energy:65,maxEnergy:100,energyRegen:2.6,wave:0,totalWaves:15},Nn={single:{id:"single",label:"单件部署",count:1,discount:1,short:"×1 个"},squad:{id:"squad",label:"编组部署",count:3,discount:.92,short:"×3 组"}},fa={common:{id:"common",label:"普通",color:"#94a3b8",bg:"rgba(148,163,184,0.18)"},rare:{id:"rare",label:"精良",color:"#34d399",bg:"rgba(52,211,153,0.18)"},epic:{id:"epic",label:"重装",color:"#c084fc",bg:"rgba(192,132,252,0.2)"},legendary:{id:"legendary",label:"战略",color:"#fbbf24",bg:"rgba(251,191,36,0.22)"}},or=[{level:1,title:"列兵指挥官",xpRequired:0,bonusDmg:0},{level:2,title:"下士指挥官",xpRequired:240,bonusDmg:.06},{level:3,title:"中士指挥官",xpRequired:600,bonusDmg:.12},{level:4,title:"少尉指挥官",xpRequired:1150,bonusDmg:.18},{level:5,title:"上尉指挥官",xpRequired:1950,bonusDmg:.25},{level:6,title:"少校指挥官",xpRequired:3e3,bonusDmg:.34},{level:7,title:"上校指挥官",xpRequired:4400,bonusDmg:.44},{level:8,title:"战区将军",xpRequired:6200,bonusDmg:.56}],Bo=[{id:"ammo",name:"钨芯穿甲弹药",desc:"全军伤害 +15%，穿甲 +6%",maxLevel:5,baseCost:180,costStep:160},{id:"reload",name:"供弹与装填优化",desc:"全军所有武器射速 +12%",maxLevel:5,baseCost:190,costStep:165},{id:"fortify",name:"钢筋混凝土防线",desc:"防线血量上限 +350 并立即修复",maxLevel:5,baseCost:160,costStep:130},{id:"reactor",name:"战地支援通讯车",desc:"战术能量上限 +25，充能 +25%",maxLevel:4,baseCost:200,costStep:160}],Fe={rifleman:{id:"rifleman",hotkey:"1",quality:"common",name:"M4A1 突击步枪兵",shortName:"M4A1 步兵",caliber:"5.56mm",role:"基础步兵",tagColor:"#94a3b8",cost:60,upgradeCosts:[90,185],upgradeTitles:["单兵步枪手","双人机枪小组","特种三人精锐班"],footprintRadius:.64,squadSpacing:1.55,damage:11,fireRate:4.5,range:32,armorPierce:.08,maxDurability:190,projectileType:"bullet",splashRadius:0,powerRating:1,description:"【普通】现代制式步兵，造价最低、占地极小。每发消耗耐久，报废后需重新部署。"},shotgunner:{id:"shotgunner",hotkey:"2",quality:"common",name:"M1014 战术霰弹兵",shortName:"M1014 霰弹",caliber:"12G 鹿弹",role:"近距散射",tagColor:"#60a5fa",cost:95,upgradeCosts:[135,250],upgradeTitles:["战术破门手","防爆双人霰弹组","AA-12 全自动霰弹班"],footprintRadius:.68,squadSpacing:1.65,damage:14,pellets:5,fireRate:1.45,range:22,armorPierce:.14,slowFactor:.72,maxDurability:88,projectileType:"shotgun",splashRadius:0,powerRating:2,description:"【普通】近距离一次轰出多枚高速鹿弹并击退减速，专克冲锋潜伏者与疾行者！"},m2hb:{id:"m2hb",hotkey:"3",quality:"common",name:"M2HB 重机枪阵地",shortName:"M2 重机枪",caliber:"12.7mm",role:"持续压制",tagColor:"#38bdf8",cost:145,upgradeCosts:[195,360],upgradeTitles:["沙袋重机枪位","重盾双人火力堡","双联遥控重机枪碉堡"],footprintRadius:1.02,squadSpacing:2.38,damage:18,fireRate:6,range:39,armorPierce:.22,maxDurability:320,projectileType:"heavy_bullet",splashRadius:0,powerRating:2,description:"【普通】12.7mm 勃朗宁重机枪沙袋工事，射速稳定，中程压制大批行尸主力。"},flamer:{id:"flamer",hotkey:"4",quality:"rare",name:"M2A1 喷火防化堡",shortName:"M2 喷火堡",caliber:"凝固汽油",role:"烈焰灼烧",tagColor:"#fb923c",cost:230,upgradeCosts:[280,480],upgradeTitles:["钢筋喷火地堡","双罐重甲喷火堡","重型双联喷火战堡"],footprintRadius:1.04,squadSpacing:2.35,damage:21,fireRate:5.2,range:25,armorPierce:.35,burnDps:19,burnDuration:4,slowFactor:.76,maxDurability:250,projectileType:"flame",splashRadius:3.8,powerRating:3,description:"【精良】带压力燃油罐与防爆射击孔的喷火碉堡，穿透整片尸群持续灼烧减速！"},m82_sniper:{id:"m82_sniper",hotkey:"5",quality:"rare",name:"M82A1 反器材狙击",shortName:"M82 巴雷特",caliber:"12.7 AP",role:"超远破甲",tagColor:"#34d399",cost:290,upgradeCosts:[330,560],upgradeTitles:["巴雷特狙击位","伪装网双人观测组","20mm 混凝土反器材堡"],footprintRadius:.88,squadSpacing:2.05,damage:150,fireRate:.68,range:82,armorPierce:.86,critChance:.3,critMult:1.9,maxDurability:58,projectileType:"sniper",splashRadius:0,powerRating:3,description:"【精良】全图超远精准穿甲与高额爆头暴击，远程点杀自爆者与重甲目标。"},m134_minigun:{id:"m134_minigun",hotkey:"6",quality:"rare",name:"M134 六管加特林",shortName:"M134 火神炮",caliber:"7.62×6",role:"金属风暴",tagColor:"#2dd4bf",cost:380,upgradeCosts:[420,690],upgradeTitles:["电动六管火神炮","重甲双鼓旋管炮塔","双联12管近防炮 CIWS"],footprintRadius:1.05,squadSpacing:2.45,damage:18,fireRate:13.5,range:36,armorPierce:.34,maxDurability:680,projectileType:"minigun",splashRadius:0,powerRating:4,description:"【精良】电动高速旋转六管机炮倾泻火链弹幕，枪管高负荷运转需留意耐久寿命！"},javelin:{id:"javelin",hotkey:"7",quality:"epic",name:"FGM-148 标枪导弹",shortName:"标枪导弹",caliber:"127mm 攻顶",role:"重甲斩杀",tagColor:"#c084fc",cost:520,upgradeCosts:[560,880],upgradeTitles:["标枪导弹发射组","双联反装甲发射架","四联装重型攻顶导弹塔"],footprintRadius:1.02,squadSpacing:2.4,damage:380,fireRate:.38,range:84,armorPierce:1,maxDurability:34,projectileType:"javelin",projectileSpeed:38,splashRadius:3.6,powerRating:4,description:"【重装】高抛攻顶制导导弹，100% 无视重甲，专克重装泰坦尸与厚血末日暴君 BOSS！"},m777_howitzer:{id:"m777_howitzer",hotkey:"8",quality:"epic",name:"M777 155mm 榴弹炮",shortName:"M777 榴弹炮",caliber:"155mm HE",role:"重炮轰击",tagColor:"#a855f7",cost:680,upgradeCosts:[680,1080],upgradeTitles:["M777 牵引榴弹炮","加固炮位双人重炮","M109 履带自行巨炮"],footprintRadius:1.44,squadSpacing:3.25,damage:265,fireRate:.45,range:86,armorPierce:.68,maxDurability:42,projectileType:"howitzer",projectileSpeed:46,splashRadius:6.4,powerRating:5,description:"【重装】155mm 远程高爆榴弹炮，大范围粉碎尸群；Lv.3 进化为 M109 履带自行重炮！"},himars_mlrs:{id:"himars_mlrs",hotkey:"9",quality:"legendary",name:"HIMARS 多管火箭炮",shortName:"HIMARS 火箭",caliber:"227mm",role:"饱和轰炸",tagColor:"#f59e0b",cost:920,upgradeCosts:[880,1380],upgradeTitles:["6×6 海马斯火箭车","重甲8联装火箭车","8×8 12联装重型导弹车"],footprintRadius:1.58,squadSpacing:3.55,damage:175,fireRate:.44,burstCount:3,range:88,armorPierce:.6,maxDurability:38,projectileType:"rocket",projectileSpeed:42,splashRadius:6.8,powerRating:5,description:"【战略】高机动轮式多管火箭车，带尾焰反喷与拉烟制导火箭弹饱和覆盖尸海！"},m1a2_tank:{id:"m1a2_tank",hotkey:"0",quality:"legendary",name:"M1A2 主战坦克",shortName:"M1A2 坦克",caliber:"120mm 滑膛",role:"终极王牌",tagColor:"#f43f5e",cost:1280,upgradeCosts:[1150,1750],upgradeTitles:["M1A2 艾布拉姆斯","TUSK 城市战反应装甲型","双联120mm 超重型战车"],footprintRadius:1.68,squadSpacing:3.8,damage:360,fireRate:.72,range:74,armorPierce:.9,maxDurability:64,projectileType:"tank_shell",projectileSpeed:105,splashRadius:4.8,powerRating:5,description:"【战略】重型主战坦克！120mm 高速脱壳高爆炮弹 + 顶置遥控机枪，轰穿一切防线！"}},qr=["rifleman","shotgunner","m2hb","flamer","m82_sniper","m134_minigun","javelin","m777_howitzer","himars_mlrs","m1a2_tank"],zo={airstrike:{id:"airstrike",hotkey:"Q",name:"A-10 双机空袭",desc:"呼叫双机编队 A-10 低空机炮扫射 + 投下 10 枚 MK-82 航弹（冷却 130 秒）",energyCost:45,cooldown:130,color:"#ef4444"},emp:{id:"emp",hotkey:"W",name:"闪光震撼弹幕",desc:"全战区投射震撼干扰弹，令敌军僵直减速 65% 并破甲 55% 持续 7 秒（冷却 130 秒）",energyCost:35,cooldown:130,color:"#38bdf8"},overdrive:{id:"overdrive",hotkey:"E",name:"工兵抢修与超频",desc:"立即修复防线 +350 HP，全军射速 +45% 持续 9 秒，并恢复全军 30% 耐久（冷却 130 秒）",energyCost:40,cooldown:130,color:"#22c55e"}},$r={shambler:{id:"shambler",name:"感染行尸",hp:145,speed:3.1,armor:.06,damage:8,attackInterval:1.25,gold:11,score:40,xp:9,energyGain:.7,scale:1,radius:.62,color:"#6b7764"},crawler:{id:"crawler",name:"爬行潜伏者",hp:102,speed:4.85,armor:0,damage:7,attackInterval:.95,gold:10,score:45,xp:9,energyGain:.65,scale:.78,radius:.52,color:"#5c6655",isCrawler:!0},runner:{id:"runner",name:"狂暴疾行者",hp:115,speed:6.45,armor:0,damage:7,attackInterval:.8,gold:13,score:60,xp:11,energyGain:.85,scale:.92,radius:.55,color:"#824b4b"},hazmat:{id:"hazmat",name:"生化防化尸",hp:325,speed:2.95,armor:.35,damage:12,attackInterval:1.35,gold:22,score:95,xp:16,energyGain:1.2,scale:1.1,radius:.72,color:"#ca9a24"},bloater:{id:"bloater",name:"生化自爆者",hp:430,speed:2.7,armor:.22,damage:42,attackInterval:1.7,explodesOnBarricade:!0,gold:28,score:125,xp:20,energyGain:1.5,scale:1.25,radius:.88,color:"#576e49"},brute:{id:"brute",name:"防爆装甲尸",hp:780,speed:2.2,armor:.6,damage:22,attackInterval:1.55,gold:38,score:170,xp:28,energyGain:2,scale:1.42,radius:.95,color:"#46525c"},juggernaut:{id:"juggernaut",name:"重装泰坦尸",hp:1880,speed:1.75,armor:.7,damage:36,attackInterval:1.7,gold:74,score:360,xp:55,energyGain:4,scale:1.78,radius:1.18,color:"#343b42"},tyrant:{id:"tyrant",name:"末日暴君 [BOSS]",hp:16500,speed:1.42,armor:.65,damage:65,attackInterval:1.85,isBoss:!0,gold:520,score:2600,xp:360,energyGain:22,scale:2.75,radius:1.75,color:"#4a2b2d"}};function ki(s){const t=1+(s-1)*.28+Math.max(0,s-4)*.24+Math.max(0,s-8)*.38,e=1+(s-1)*.04,n=Math.max(0,s-5)*.065,i=Math.max(0,s-9)*.11,r=Math.min(2.85,+(e+n+i).toFixed(2)),o=[];if(s===1)o.push({type:"shambler",count:28,interval:.5,delay:.3}),o.push({type:"crawler",count:14,interval:.58,delay:3.4});else if(s===2)o.push({type:"shambler",count:36,interval:.4,delay:.2}),o.push({type:"crawler",count:22,interval:.38,delay:1.8}),o.push({type:"runner",count:18,interval:.46,delay:4});else if(s===3)o.push({type:"shambler",count:44,interval:.34,delay:.2}),o.push({type:"crawler",count:24,interval:.35,delay:1.4}),o.push({type:"runner",count:26,interval:.38,delay:2.2}),o.push({type:"hazmat",count:14,interval:.72,delay:3.2}),o.push({type:"brute",count:7,interval:1.5,delay:5});else if(s===4)o.push({type:"crawler",count:36,interval:.28,delay:.2}),o.push({type:"shambler",count:48,interval:.29,delay:.8}),o.push({type:"runner",count:28,interval:.33,delay:2}),o.push({type:"hazmat",count:18,interval:.65,delay:2.8}),o.push({type:"bloater",count:12,interval:.9,delay:3.6}),o.push({type:"brute",count:9,interval:1.25,delay:4.8}),o.push({type:"juggernaut",count:3,interval:2.8,delay:7.5});else{const a=s%5===0,l=1+Math.max(0,s-7)*.16,c=Math.floor((44+s*10.5)*l),h=Math.floor((28+s*7.2)*l),u=Math.floor((28+s*8)*l),f=Math.floor((14+s*3.8)*l),m=Math.floor((11+s*3)*l),g=Math.floor((9+s*2.9)*l),_=Math.floor((3+Math.max(0,s-4)*1.65)*(1+Math.max(0,s-9)*.12)),p=Math.max(.045,.22-s*.013);if(o.push({type:"runner",count:u,interval:p,delay:.15}),o.push({type:"crawler",count:h,interval:p,delay:.25}),o.push({type:"shambler",count:c,interval:Math.max(.04,.2-s*.012),delay:.35}),o.push({type:"hazmat",count:f,interval:Math.max(.14,.48-s*.025),delay:1.2}),o.push({type:"bloater",count:m,interval:Math.max(.18,.62-s*.03),delay:1.8}),o.push({type:"brute",count:g,interval:Math.max(.22,.78-s*.038),delay:2.2}),o.push({type:"juggernaut",count:_,interval:Math.max(.55,1.65-s*.07),delay:3.5}),s>=9&&(o.push({type:"runner",count:Math.floor(25+(s-8)*10),interval:.06,delay:6.5}),o.push({type:"crawler",count:Math.floor(22+(s-8)*9),interval:.065,delay:7.5})),a){const d=s>=15?2:1;o.push({type:"tyrant",count:d,interval:8,delay:5.5})}}return{wave:s,hpMult:t,speedMult:r,isBossWave:s%5===0,rewardGold:130+s*40,groups:o}}function Tl(s,t){const e=Fe[s],n=Nn[t]||Nn.single;return Math.round(e.cost*n.count*n.discount)}function pa(s,t,e={},n=0){const i=Fe[s],r=[1,1.75,3.05][t-1]||1,o=[1,1.22,1.48][t-1]||1,a=[1,1.09,1.2][t-1]||1,l=[1,1.45,2.05][t-1]||1,c=[0,.12,.24][t-1]||0,h=1+(e.ammo||0)*.15+n,u=(e.ammo||0)*.06,f=1+(e.reload||0)*.12;return{...i,level:t,levelTitle:i.upgradeTitles?i.upgradeTitles[t-1]:i.name,damage:Math.round(i.damage*r*h),fireRate:+(i.fireRate*o*f).toFixed(2),range:+(i.range*a).toFixed(1),maxDurability:Math.round((i.maxDurability||120)*l),armorPierce:Math.min(.99,+(i.armorPierce+c+u).toFixed(2)),splashRadius:i.splashRadius?+(i.splashRadius*(1+(t-1)*.15)).toFixed(1):0,pellets:i.pellets?i.pellets+(t-1)*2:1,burstCount:i.burstCount?i.burstCount+(t-1)*2:1,upgradeCost:t<3?i.upgradeCosts[t-1]:null}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ko="170",vc=0,ma=1,xc=2,Al=1,Cl=2,vn=3,kn=0,Re=1,xe=2,On=0,Bn=1,be=2,ga=3,_a=4,Mc=5,jn=100,yc=101,wc=102,Sc=103,bc=104,Ec=200,Tc=201,Ac=202,Cc=203,Yr=204,Zr=205,Rc=206,Pc=207,Lc=208,Ic=209,Uc=210,Dc=211,Nc=212,Fc=213,Oc=214,jr=0,Jr=1,Kr=2,Ri=3,Qr=4,to=5,eo=6,no=7,Rl=0,Bc=1,zc=2,zn=0,kc=1,Gc=2,Hc=3,Pl=4,Vc=5,Wc=6,Xc=7,Ll=300,Pi=301,Li=302,io=303,so=304,tr=306,es=1e3,Kn=1001,ro=1002,nn=1003,qc=1004,hs=1005,ln=1006,ar=1007,Qn=1008,bn=1009,Il=1010,Ul=1011,ns=1012,Go=1013,ni=1014,Mn=1015,rs=1016,Ho=1017,Vo=1018,Ii=1020,Dl=35902,Nl=1021,Fl=1022,en=1023,Ol=1024,Bl=1025,Ti=1026,Ui=1027,zl=1028,Wo=1029,kl=1030,Xo=1031,qo=1033,Vs=33776,Ws=33777,Xs=33778,qs=33779,oo=35840,ao=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37808,mo=37809,go=37810,_o=37811,vo=37812,xo=37813,Mo=37814,yo=37815,wo=37816,So=37817,bo=37818,Eo=37819,To=37820,Ao=37821,$s=36492,Co=36494,Ro=36495,Gl=36283,Po=36284,Lo=36285,Io=36286,$c=3200,Yc=3201,Hl=0,Zc=1,Fn="",Oe="srgb",Ni="srgb-linear",er="linear",ae="srgb",oi=7680,va=519,jc=512,Jc=513,Kc=514,Vl=515,Qc=516,th=517,eh=518,nh=519,Uo=35044,xa="300 es",yn=2e3,Zs=2001;class Fi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ma=1234567;const Ai=Math.PI/180,is=180/Math.PI;function wn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[s&255]+Te[s>>8&255]+Te[s>>16&255]+Te[s>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function Se(s,t,e){return Math.max(t,Math.min(e,s))}function $o(s,t){return(s%t+t)%t}function ih(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function sh(s,t,e){return s!==t?(e-s)/(t-s):0}function Ki(s,t,e){return(1-e)*s+e*t}function rh(s,t,e,n){return Ki(s,t,1-Math.exp(-e*n))}function oh(s,t=1){return t-Math.abs($o(s,t*2)-t)}function ah(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function lh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function ch(s,t){return s+Math.floor(Math.random()*(t-s+1))}function hh(s,t){return s+Math.random()*(t-s)}function dh(s){return s*(.5-Math.random())}function uh(s){s!==void 0&&(Ma=s);let t=Ma+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fh(s){return s*Ai}function ph(s){return s*is}function mh(s){return(s&s-1)===0&&s!==0}function gh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function _h(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function vh(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),m=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*m,a*c);break;case"YXY":s.set(l*m,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function tn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function oe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ds={DEG2RAD:Ai,RAD2DEG:is,generateUUID:wn,clamp:Se,euclideanModulo:$o,mapLinear:ih,inverseLerp:sh,lerp:Ki,damp:rh,pingpong:oh,smoothstep:ah,smootherstep:lh,randInt:ch,randFloat:hh,randFloatSpread:dh,seededRandom:uh,degToRad:fh,radToDeg:ph,isPowerOfTwo:mh,ceilPowerOfTwo:gh,floorPowerOfTwo:_h,setQuaternionFromProperEuler:vh,normalize:oe,denormalize:tn};class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(t,e,n,i,r,o,a,l,c){Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],_=i[0],p=i[3],d=i[6],x=i[1],S=i[4],M=i[7],U=i[2],C=i[5],T=i[8];return r[0]=o*_+a*x+l*U,r[3]=o*p+a*S+l*C,r[6]=o*d+a*M+l*T,r[1]=c*_+h*x+u*U,r[4]=c*p+h*S+u*C,r[7]=c*d+h*M+u*T,r[2]=f*_+m*x+g*U,r[5]=f*p+m*S+g*C,r[8]=f*d+m*M+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,m=c*r-o*l,g=e*u+n*f+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(lr.makeScale(t,e)),this}rotate(t){return this.premultiply(lr.makeRotation(-t)),this}translate(t,e){return this.premultiply(lr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const lr=new Gt;function Wl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function js(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xh(){const s=js("canvas");return s.style.display="block",s}const ya={};function ji(s){s in ya||(ya[s]=!0,console.warn(s))}function Mh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function yh(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function wh(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const te={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(s.r=Sn(s.r),s.g=Sn(s.g),s.b=Sn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?er:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Sn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ci(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const wa=[.64,.33,.3,.6,.15,.06],Sa=[.2126,.7152,.0722],ba=[.3127,.329],Ea=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ta=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[Ni]:{primaries:wa,whitePoint:ba,transfer:er,toXYZ:Ea,fromXYZ:Ta,luminanceCoefficients:Sa,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:wa,whitePoint:ba,transfer:ae,toXYZ:Ea,fromXYZ:Ta,luminanceCoefficients:Sa,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}});let ai;class Sh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ai===void 0&&(ai=js("canvas")),ai.width=t.width,ai.height=t.height;const n=ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ai}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=js("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Sn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Sn(e[n]/255)*255):e[n]=Sn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bh=0;class Xl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=wn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(cr(i[o].image)):r.push(cr(i[o]))}else r=cr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function cr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Sh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Eh=0;class De extends Fi{constructor(t=De.DEFAULT_IMAGE,e=De.DEFAULT_MAPPING,n=Kn,i=Kn,r=ln,o=Qn,a=en,l=bn,c=De.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=wn(),this.name="",this.source=new Xl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Ll;De.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,i=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],g=l[9],_=l[2],p=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,M=(m+1)/2,U=(d+1)/2,C=(h+f)/4,T=(u+_)/4,I=(g+p)/4;return S>M&&S>U?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=C/n,r=T/n):M>U?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=C/i,r=I/i):U<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(U),n=T/r,i=I/r),this.set(n,i,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Th extends Fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new De(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Xl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends Th{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ql extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ah extends De{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class os{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==m||h!==g){let p=1-a;const d=l*f+c*m+h*g+u*_,x=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){const U=Math.sqrt(S),C=Math.atan2(U,d*x);p=Math.sin(p*C)/U,a=Math.sin(a*C)/U}const M=a*x;if(l=l*p+f*M,c=c*p+m*M,h=h*p+g*M,u=u*p+_*M,p===1-a){const U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*m-c*f,t[e+1]=l*g+h*f+c*u-a*m,t[e+2]=c*g+h*m+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),m=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"YZX":this._x=f*h*u+c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u-f*m*g;break;case"XZY":this._x=f*h*u-c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-i)*m}else if(n>a&&n>u){const m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+c)/m}else if(a>u){const m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-n-a);this._w=(o-i)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Aa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Aa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hr.copy(this).projectOnVector(t),this.sub(hr)}reflect(t){return this.sub(hr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hr=new L,Aa=new os;class as{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ze):Ze.fromBufferAttribute(r,o),Ze.applyMatrix4(t.matrixWorld),this.expandByPoint(Ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),us.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),us.copy(n.boundingBox)),us.applyMatrix4(t.matrixWorld),this.union(us)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ze),Ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gi),fs.subVectors(this.max,Gi),li.subVectors(t.a,Gi),ci.subVectors(t.b,Gi),hi.subVectors(t.c,Gi),Cn.subVectors(ci,li),Rn.subVectors(hi,ci),Hn.subVectors(li,hi);let e=[0,-Cn.z,Cn.y,0,-Rn.z,Rn.y,0,-Hn.z,Hn.y,Cn.z,0,-Cn.x,Rn.z,0,-Rn.x,Hn.z,0,-Hn.x,-Cn.y,Cn.x,0,-Rn.y,Rn.x,0,-Hn.y,Hn.x,0];return!dr(e,li,ci,hi,fs)||(e=[1,0,0,0,1,0,0,0,1],!dr(e,li,ci,hi,fs))?!1:(ps.crossVectors(Cn,Rn),e=[ps.x,ps.y,ps.z],dr(e,li,ci,hi,fs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const fn=[new L,new L,new L,new L,new L,new L,new L,new L],Ze=new L,us=new as,li=new L,ci=new L,hi=new L,Cn=new L,Rn=new L,Hn=new L,Gi=new L,fs=new L,ps=new L,Vn=new L;function dr(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Vn.fromArray(s,r);const a=i.x*Math.abs(Vn.x)+i.y*Math.abs(Vn.y)+i.z*Math.abs(Vn.z),l=t.dot(Vn),c=e.dot(Vn),h=n.dot(Vn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Ch=new as,Hi=new L,ur=new L;class nr{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ch.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hi.subVectors(t,this.center);const e=Hi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Hi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ur.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hi.copy(t.center).add(ur)),this.expandByPoint(Hi.copy(t.center).sub(ur))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pn=new L,fr=new L,ms=new L,Pn=new L,pr=new L,gs=new L,mr=new L;class Yo{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){fr.copy(t).add(e).multiplyScalar(.5),ms.copy(e).sub(t).normalize(),Pn.copy(this.origin).sub(fr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ms),a=Pn.dot(this.direction),l=-Pn.dot(ms),c=Pn.lengthSq(),h=Math.abs(1-o*o);let u,f,m,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,m=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(fr).addScaledVector(ms,f),m}intersectSphere(t,e){pn.subVectors(t.center,this.origin);const n=pn.dot(this.direction),i=pn.dot(pn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,n,i,r){pr.subVectors(e,t),gs.subVectors(n,t),mr.crossVectors(pr,gs);let o=this.direction.dot(mr),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pn.subVectors(this.origin,t);const l=a*this.direction.dot(gs.crossVectors(Pn,gs));if(l<0)return null;const c=a*this.direction.dot(pr.cross(Pn));if(c<0||l+c>o)return null;const h=-a*Pn.dot(mr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,i,r,o,a,l,c,h,u,f,m,g,_,p){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,m,g,_,p)}set(t,e,n,i,r,o,a,l,c,h,u,f,m,g,_,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/di.setFromMatrixColumn(t,0).length(),r=1/di.setFromMatrixColumn(t,1).length(),o=1/di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,m=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,m=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,m=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,m=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-m,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,m=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*l,m=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rh,t,Ph)}lookAt(t,e,n){const i=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),Ln.crossVectors(n,ke),Ln.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),Ln.crossVectors(n,ke)),Ln.normalize(),_s.crossVectors(ke,Ln),i[0]=Ln.x,i[4]=_s.x,i[8]=ke.x,i[1]=Ln.y,i[5]=_s.y,i[9]=ke.y,i[2]=Ln.z,i[6]=_s.z,i[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],_=n[6],p=n[10],d=n[14],x=n[3],S=n[7],M=n[11],U=n[15],C=i[0],T=i[4],I=i[8],y=i[12],v=i[1],A=i[5],N=i[9],D=i[13],F=i[2],H=i[6],W=i[10],Z=i[14],V=i[3],nt=i[7],ct=i[11],vt=i[15];return r[0]=o*C+a*v+l*F+c*V,r[4]=o*T+a*A+l*H+c*nt,r[8]=o*I+a*N+l*W+c*ct,r[12]=o*y+a*D+l*Z+c*vt,r[1]=h*C+u*v+f*F+m*V,r[5]=h*T+u*A+f*H+m*nt,r[9]=h*I+u*N+f*W+m*ct,r[13]=h*y+u*D+f*Z+m*vt,r[2]=g*C+_*v+p*F+d*V,r[6]=g*T+_*A+p*H+d*nt,r[10]=g*I+_*N+p*W+d*ct,r[14]=g*y+_*D+p*Z+d*vt,r[3]=x*C+S*v+M*F+U*V,r[7]=x*T+S*A+M*H+U*nt,r[11]=x*I+S*N+M*W+U*ct,r[15]=x*y+S*D+M*Z+U*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],m=t[14],g=t[3],_=t[7],p=t[11],d=t[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*m-n*l*m)+_*(+e*l*m-e*c*f+r*o*f-i*o*m+i*c*h-r*l*h)+p*(+e*c*u-e*a*m-r*o*u+n*o*m+r*a*h-n*c*h)+d*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],m=t[11],g=t[12],_=t[13],p=t[14],d=t[15],x=u*p*c-_*f*c+_*l*m-a*p*m-u*l*d+a*f*d,S=g*f*c-h*p*c-g*l*m+o*p*m+h*l*d-o*f*d,M=h*_*c-g*u*c+g*a*m-o*_*m-h*a*d+o*u*d,U=g*u*l-h*_*l-g*a*f+o*_*f+h*a*p-o*u*p,C=e*x+n*S+i*M+r*U;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/C;return t[0]=x*T,t[1]=(_*f*r-u*p*r-_*i*m+n*p*m+u*i*d-n*f*d)*T,t[2]=(a*p*r-_*l*r+_*i*c-n*p*c-a*i*d+n*l*d)*T,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*m-n*l*m)*T,t[4]=S*T,t[5]=(h*p*r-g*f*r+g*i*m-e*p*m-h*i*d+e*f*d)*T,t[6]=(g*l*r-o*p*r-g*i*c+e*p*c+o*i*d-e*l*d)*T,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*m+e*l*m)*T,t[8]=M*T,t[9]=(g*u*r-h*_*r-g*n*m+e*_*m+h*n*d-e*u*d)*T,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*d+e*a*d)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*m-e*a*m)*T,t[12]=U*T,t[13]=(h*_*i-g*u*i+g*n*f-e*_*f-h*n*p+e*u*p)*T,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*p-e*a*p)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,m=r*h,g=r*u,_=o*h,p=o*u,d=a*u,x=l*c,S=l*h,M=l*u,U=n.x,C=n.y,T=n.z;return i[0]=(1-(_+d))*U,i[1]=(m+M)*U,i[2]=(g-S)*U,i[3]=0,i[4]=(m-M)*C,i[5]=(1-(f+d))*C,i[6]=(p+x)*C,i[7]=0,i[8]=(g+S)*T,i[9]=(p-x)*T,i[10]=(1-(f+_))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=di.set(i[0],i[1],i[2]).length();const o=di.set(i[4],i[5],i[6]).length(),a=di.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],je.copy(this);const c=1/r,h=1/o,u=1/a;return je.elements[0]*=c,je.elements[1]*=c,je.elements[2]*=c,je.elements[4]*=h,je.elements[5]*=h,je.elements[6]*=h,je.elements[8]*=u,je.elements[9]*=u,je.elements[10]*=u,e.setFromRotationMatrix(je),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=yn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let m,g;if(a===yn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Zs)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=yn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*c,m=(n+i)*h;let g,_;if(a===yn)g=(o+r)*u,_=-2*u;else if(a===Zs)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const di=new L,je=new he,Rh=new L(0,0,0),Ph=new L(1,1,1),Ln=new L,_s=new L,ke=new L,Ca=new he,Ra=new os;class cn{constructor(t=0,e=0,n=0,i=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ca.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ca,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ra.setFromEuler(this),this.setFromQuaternion(Ra,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class Zo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Lh=0;const Pa=new L,ui=new os,mn=new he,vs=new L,Vi=new L,Ih=new L,Uh=new os,La=new L(1,0,0),Ia=new L(0,1,0),Ua=new L(0,0,1),Da={type:"added"},Dh={type:"removed"},fi={type:"childadded",child:null},gr={type:"childremoved",child:null};class jt extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const t=new L,e=new cn,n=new os,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new Gt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.multiply(ui),this}rotateOnWorldAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.premultiply(ui),this}rotateX(t){return this.rotateOnAxis(La,t)}rotateY(t){return this.rotateOnAxis(Ia,t)}rotateZ(t){return this.rotateOnAxis(Ua,t)}translateOnAxis(t,e){return Pa.copy(t).applyQuaternion(this.quaternion),this.position.add(Pa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(La,t)}translateY(t){return this.translateOnAxis(Ia,t)}translateZ(t){return this.translateOnAxis(Ua,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vs.copy(t):vs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Vi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(Vi,vs,this.up):mn.lookAt(vs,Vi,this.up),this.quaternion.setFromRotationMatrix(mn),i&&(mn.extractRotation(i.matrixWorld),ui.setFromRotationMatrix(mn),this.quaternion.premultiply(ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Da),fi.child=t,this.dispatchEvent(fi),fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dh),gr.child=t,this.dispatchEvent(gr),gr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Da),fi.child=t,this.dispatchEvent(fi),fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,t,Ih),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,Uh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}jt.DEFAULT_UP=new L(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Je=new L,gn=new L,_r=new L,_n=new L,pi=new L,mi=new L,Na=new L,vr=new L,xr=new L,Mr=new L,yr=new le,wr=new le,Sr=new le;class Ve{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Je.subVectors(t,e),i.cross(Je);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Je.subVectors(i,e),gn.subVectors(n,e),_r.subVectors(t,e);const o=Je.dot(Je),a=Je.dot(gn),l=Je.dot(_r),c=gn.dot(gn),h=gn.dot(_r),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,m=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_n.x),l.addScaledVector(o,_n.y),l.addScaledVector(a,_n.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return yr.setScalar(0),wr.setScalar(0),Sr.setScalar(0),yr.fromBufferAttribute(t,e),wr.fromBufferAttribute(t,n),Sr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(yr,r.x),o.addScaledVector(wr,r.y),o.addScaledVector(Sr,r.z),o}static isFrontFacing(t,e,n,i){return Je.subVectors(n,e),gn.subVectors(t,e),Je.cross(gn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Je.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),Je.cross(gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ve.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ve.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Ve.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Ve.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ve.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;pi.subVectors(i,n),mi.subVectors(r,n),vr.subVectors(t,n);const l=pi.dot(vr),c=mi.dot(vr);if(l<=0&&c<=0)return e.copy(n);xr.subVectors(t,i);const h=pi.dot(xr),u=mi.dot(xr);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(pi,o);Mr.subVectors(t,r);const m=pi.dot(Mr),g=mi.dot(Mr);if(g>=0&&m<=g)return e.copy(r);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(mi,a);const p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Na.subVectors(r,i),a=(u-h)/(u-h+(m-g)),e.copy(i).addScaledVector(Na,a);const d=1/(p+_+f);return o=_*d,a=f*d,e.copy(n).addScaledVector(pi,o).addScaledVector(mi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},xs={h:0,s:0,l:0};function br(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=$o(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=br(o,r,t+1/3),this.g=br(o,r,t),this.b=br(o,r,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const n=$l[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Sn(t.r),this.g=Sn(t.g),this.b=Sn(t.b),this}copyLinearToSRGB(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return te.fromWorkingColorSpace(Ae.copy(this),t),Math.round(Se(Ae.r*255,0,255))*65536+Math.round(Se(Ae.g*255,0,255))*256+Math.round(Se(Ae.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Ae.copy(this),e);const n=Ae.r,i=Ae.g,r=Ae.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=Oe){te.fromWorkingColorSpace(Ae.copy(this),t);const e=Ae.r,n=Ae.g,i=Ae.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(In),t.getHSL(xs);const n=Ki(In.h,xs.h,e),i=Ki(In.s,xs.s,e),r=Ki(In.l,xs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ae=new Xt;Xt.NAMES=$l;let Nh=0;class si extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=wn(),this.name="",this.blending=Bn,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yr,this.blendDst=Zr,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ri,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=va,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bn&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yr&&(n.blendSrc=this.blendSrc),this.blendDst!==Zr&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ri&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==va&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class $t extends si{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new L,Ms=new mt;class sn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uo,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ms.fromBufferAttribute(this,e),Ms.applyMatrix3(t),this.setXY(e,Ms.x,Ms.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uo&&(t.usage=this.usage),t}}class Yl extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Zl extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ce extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Fh=0;const qe=new he,Er=new jt,gi=new L,Ge=new as,Wi=new as,we=new L;class Pe extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wl(t)?Zl:Yl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qe.makeRotationFromQuaternion(t),this.applyMatrix4(qe),this}rotateX(t){return qe.makeRotationX(t),this.applyMatrix4(qe),this}rotateY(t){return qe.makeRotationY(t),this.applyMatrix4(qe),this}rotateZ(t){return qe.makeRotationZ(t),this.applyMatrix4(qe),this}translate(t,e,n){return qe.makeTranslation(t,e,n),this.applyMatrix4(qe),this}scale(t,e,n){return qe.makeScale(t,e,n),this.applyMatrix4(qe),this}lookAt(t){return Er.lookAt(t),Er.updateMatrix(),this.applyMatrix4(Er.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gi).negate(),this.translate(gi.x,gi.y,gi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ge.setFromBufferAttribute(r),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Wi.setFromBufferAttribute(a),this.morphTargetsRelative?(we.addVectors(Ge.min,Wi.min),Ge.expandByPoint(we),we.addVectors(Ge.max,Wi.max),Ge.expandByPoint(we)):(Ge.expandByPoint(Wi.min),Ge.expandByPoint(Wi.max))}Ge.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)we.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(we));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)we.fromBufferAttribute(a,c),l&&(gi.fromBufferAttribute(t,c),we.add(gi)),i=Math.max(i,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new L,l[I]=new L;const c=new L,h=new L,u=new L,f=new mt,m=new mt,g=new mt,_=new L,p=new L;function d(I,y,v){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,y),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),m.sub(f),g.sub(f);const A=1/(m.x*g.y-g.x*m.y);isFinite(A)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(A),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(A),a[I].add(_),a[y].add(_),a[v].add(_),l[I].add(p),l[y].add(p),l[v].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,y=x.length;I<y;++I){const v=x[I],A=v.start,N=v.count;for(let D=A,F=A+N;D<F;D+=3)d(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const S=new L,M=new L,U=new L,C=new L;function T(I){U.fromBufferAttribute(i,I),C.copy(U);const y=a[I];S.copy(y),S.sub(U.multiplyScalar(U.dot(y))).normalize(),M.crossVectors(C,y);const A=M.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,A)}for(let I=0,y=x.length;I<y;++I){const v=x[I],A=v.start,N=v.count;for(let D=A,F=A+N;D<F;D+=3)T(t.getX(D+0)),T(t.getX(D+1)),T(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,m=t.count;f<m;f+=3){const g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*h;for(let d=0;d<h;d++)f[g++]=c[m++]}return new sn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fa=new he,Wn=new Yo,ys=new nr,Oa=new L,ws=new L,Ss=new L,bs=new L,Tr=new L,Es=new L,Ba=new L,Ts=new L;class E extends jt{constructor(t=new Pe,e=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Es.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Tr.fromBufferAttribute(u,t),o?Es.addScaledVector(Tr,h):Es.addScaledVector(Tr.sub(e),h))}e.add(Es)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(r),Wn.copy(t.ray).recast(t.near),!(ys.containsPoint(Wn.origin)===!1&&(Wn.intersectSphere(ys,Oa)===null||Wn.origin.distanceToSquared(Oa)>(t.far-t.near)**2))&&(Fa.copy(r).invert(),Wn.copy(t.ray).applyMatrix4(Fa),!(n.boundingBox!==null&&Wn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],d=o[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,U=S;M<U;M+=3){const C=a.getX(M),T=a.getX(M+1),I=a.getX(M+2);i=As(this,d,t,n,c,h,u,C,T,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const x=a.getX(p),S=a.getX(p+1),M=a.getX(p+2);i=As(this,o,t,n,c,h,u,x,S,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],d=o[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,U=S;M<U;M+=3){const C=M,T=M+1,I=M+2;i=As(this,d,t,n,c,h,u,C,T,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const x=p,S=p+1,M=p+2;i=As(this,o,t,n,c,h,u,x,S,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Oh(s,t,e,n,i,r,o,a){let l;if(t.side===Re?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===kn,a),l===null)return null;Ts.copy(a),Ts.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ts);return c<e.near||c>e.far?null:{distance:c,point:Ts.clone(),object:s}}function As(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,ws),s.getVertexPosition(l,Ss),s.getVertexPosition(c,bs);const h=Oh(s,t,e,n,ws,Ss,bs,Ba);if(h){const u=new L;Ve.getBarycoord(Ba,ws,Ss,bs,u),i&&(h.uv=Ve.getInterpolatedAttribute(i,a,l,c,u,new mt)),r&&(h.uv1=Ve.getInterpolatedAttribute(r,a,l,c,u,new mt)),o&&(h.normal=Ve.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new L,materialIndex:0};Ve.getNormal(ws,Ss,bs,f.normal),h.face=f,h.barycoord=u}return h}class k extends Pe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function g(_,p,d,x,S,M,U,C,T,I,y){const v=M/T,A=U/I,N=M/2,D=U/2,F=C/2,H=T+1,W=I+1;let Z=0,V=0;const nt=new L;for(let ct=0;ct<W;ct++){const vt=ct*A-D;for(let Ht=0;Ht<H;Ht++){const Jt=Ht*v-N;nt[_]=Jt*x,nt[p]=vt*S,nt[d]=F,c.push(nt.x,nt.y,nt.z),nt[_]=0,nt[p]=0,nt[d]=C>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Ht/T),u.push(1-ct/I),Z+=1}}for(let ct=0;ct<I;ct++)for(let vt=0;vt<T;vt++){const Ht=f+vt+H*ct,Jt=f+vt+H*(ct+1),J=f+(vt+1)+H*(ct+1),j=f+(vt+1)+H*ct;l.push(Ht,Jt,j),l.push(Jt,J,j),V+=6}a.addGroup(m,V,y),m+=V,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new k(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Di(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ue(s){const t={};for(let e=0;e<s.length;e++){const n=Di(s[e]);for(const i in n)t[i]=n[i]}return t}function Bh(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function jl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const zh={clone:Di,merge:Ue};var kh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends si{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kh,this.fragmentShader=Gh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Di(t.uniforms),this.uniformsGroups=Bh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Jl extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Un=new L,za=new mt,ka=new mt;class He extends Jl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ai*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Ai*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Un.x,Un.y).multiplyScalar(-t/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Un.x,Un.y).multiplyScalar(-t/Un.z)}getViewSize(t,e){return this.getViewBounds(t,za,ka),e.subVectors(ka,za)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ai*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _i=-90,vi=1;class Hh extends jt{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new He(_i,vi,t,e);i.layers=this.layers,this.add(i);const r=new He(_i,vi,t,e);r.layers=this.layers,this.add(r);const o=new He(_i,vi,t,e);o.layers=this.layers,this.add(o);const a=new He(_i,vi,t,e);a.layers=this.layers,this.add(a);const l=new He(_i,vi,t,e);l.layers=this.layers,this.add(l);const c=new He(_i,vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Kl extends De{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Pi,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vh extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Kl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new k(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:On});r.uniforms.tEquirect.value=e;const o=new E(i,r),a=e.minFilter;return e.minFilter===Qn&&(e.minFilter=ln),new Hh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const Ar=new L,Wh=new L,Xh=new Gt;class Yn{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ar.subVectors(n,e).cross(Wh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ar),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Xh.getNormalMatrix(t),i=this.coplanarPoint(Ar).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xn=new nr,Cs=new L;class jo{constructor(t=new Yn,e=new Yn,n=new Yn,i=new Yn,r=new Yn,o=new Yn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],m=i[8],g=i[9],_=i[10],p=i[11],d=i[12],x=i[13],S=i[14],M=i[15];if(n[0].setComponents(l-r,f-c,p-m,M-d).normalize(),n[1].setComponents(l+r,f+c,p+m,M+d).normalize(),n[2].setComponents(l+o,f+h,p+g,M+x).normalize(),n[3].setComponents(l-o,f-h,p-g,M-x).normalize(),n[4].setComponents(l-a,f-u,p-_,M-S).normalize(),e===yn)n[5].setComponents(l+a,f+u,p+_,M+S).normalize();else if(e===Zs)n[5].setComponents(a,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xn)}intersectsSprite(t){return Xn.center.set(0,0,0),Xn.radius=.7071067811865476,Xn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Cs.x=i.normal.x>0?t.max.x:t.min.x,Cs.y=i.normal.y>0?t.max.y:t.min.y,Cs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Cs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ql(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function qh(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=s.SHORT;else if(c instanceof Uint32Array)m=s.UNSIGNED_INT;else if(c instanceof Int32Array)m=s.INT;else if(c instanceof Int8Array)m=s.BYTE;else if(c instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){const g=u[f],_=u[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){const _=u[m];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}class Be extends Pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,m=[],g=[],_=[],p=[];for(let d=0;d<h;d++){const x=d*f-o;for(let S=0;S<c;S++){const M=S*u-r;g.push(M,-x,0),_.push(0,0,1),p.push(S/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){const S=x+c*d,M=x+c*(d+1),U=x+1+c*(d+1),C=x+1+c*d;m.push(S,M,C),m.push(M,U,C)}this.setIndex(m),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.width,t.height,t.widthSegments,t.heightSegments)}}var $h=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Zh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ed=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,id=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,od=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ad=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,gd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_d=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,vd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Md=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sd="gl_FragColor = linearToOutputTexel( gl_FragColor );",bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ed=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ad=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Cd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Pd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Id=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Nd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Od=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,zd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Xd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$d=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,nu=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,su=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ru=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ou=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,au=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lu=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,cu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,du=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,uu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mu=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,gu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_u=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,wu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Su=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Au=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ru=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Pu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Lu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Iu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uu=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Du=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nu=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Fu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ou=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zu=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ku=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gu=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Hu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Xu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$u=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zu=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ju=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ju=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ku=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Qu=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,tf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ef=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,of=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,af=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,lf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,df=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,uf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ff=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,pf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,mf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_f=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,vf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,wf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ef=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Tf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wt={alphahash_fragment:$h,alphahash_pars_fragment:Yh,alphamap_fragment:Zh,alphamap_pars_fragment:jh,alphatest_fragment:Jh,alphatest_pars_fragment:Kh,aomap_fragment:Qh,aomap_pars_fragment:td,batching_pars_vertex:ed,batching_vertex:nd,begin_vertex:id,beginnormal_vertex:sd,bsdfs:rd,iridescence_fragment:od,bumpmap_pars_fragment:ad,clipping_planes_fragment:ld,clipping_planes_pars_fragment:cd,clipping_planes_pars_vertex:hd,clipping_planes_vertex:dd,color_fragment:ud,color_pars_fragment:fd,color_pars_vertex:pd,color_vertex:md,common:gd,cube_uv_reflection_fragment:_d,defaultnormal_vertex:vd,displacementmap_pars_vertex:xd,displacementmap_vertex:Md,emissivemap_fragment:yd,emissivemap_pars_fragment:wd,colorspace_fragment:Sd,colorspace_pars_fragment:bd,envmap_fragment:Ed,envmap_common_pars_fragment:Td,envmap_pars_fragment:Ad,envmap_pars_vertex:Cd,envmap_physical_pars_fragment:zd,envmap_vertex:Rd,fog_vertex:Pd,fog_pars_vertex:Ld,fog_fragment:Id,fog_pars_fragment:Ud,gradientmap_pars_fragment:Dd,lightmap_pars_fragment:Nd,lights_lambert_fragment:Fd,lights_lambert_pars_fragment:Od,lights_pars_begin:Bd,lights_toon_fragment:kd,lights_toon_pars_fragment:Gd,lights_phong_fragment:Hd,lights_phong_pars_fragment:Vd,lights_physical_fragment:Wd,lights_physical_pars_fragment:Xd,lights_fragment_begin:qd,lights_fragment_maps:$d,lights_fragment_end:Yd,logdepthbuf_fragment:Zd,logdepthbuf_pars_fragment:jd,logdepthbuf_pars_vertex:Jd,logdepthbuf_vertex:Kd,map_fragment:Qd,map_pars_fragment:tu,map_particle_fragment:eu,map_particle_pars_fragment:nu,metalnessmap_fragment:iu,metalnessmap_pars_fragment:su,morphinstance_vertex:ru,morphcolor_vertex:ou,morphnormal_vertex:au,morphtarget_pars_vertex:lu,morphtarget_vertex:cu,normal_fragment_begin:hu,normal_fragment_maps:du,normal_pars_fragment:uu,normal_pars_vertex:fu,normal_vertex:pu,normalmap_pars_fragment:mu,clearcoat_normal_fragment_begin:gu,clearcoat_normal_fragment_maps:_u,clearcoat_pars_fragment:vu,iridescence_pars_fragment:xu,opaque_fragment:Mu,packing:yu,premultiplied_alpha_fragment:wu,project_vertex:Su,dithering_fragment:bu,dithering_pars_fragment:Eu,roughnessmap_fragment:Tu,roughnessmap_pars_fragment:Au,shadowmap_pars_fragment:Cu,shadowmap_pars_vertex:Ru,shadowmap_vertex:Pu,shadowmask_pars_fragment:Lu,skinbase_vertex:Iu,skinning_pars_vertex:Uu,skinning_vertex:Du,skinnormal_vertex:Nu,specularmap_fragment:Fu,specularmap_pars_fragment:Ou,tonemapping_fragment:Bu,tonemapping_pars_fragment:zu,transmission_fragment:ku,transmission_pars_fragment:Gu,uv_pars_fragment:Hu,uv_pars_vertex:Vu,uv_vertex:Wu,worldpos_vertex:Xu,background_vert:qu,background_frag:$u,backgroundCube_vert:Yu,backgroundCube_frag:Zu,cube_vert:ju,cube_frag:Ju,depth_vert:Ku,depth_frag:Qu,distanceRGBA_vert:tf,distanceRGBA_frag:ef,equirect_vert:nf,equirect_frag:sf,linedashed_vert:rf,linedashed_frag:of,meshbasic_vert:af,meshbasic_frag:lf,meshlambert_vert:cf,meshlambert_frag:hf,meshmatcap_vert:df,meshmatcap_frag:uf,meshnormal_vert:ff,meshnormal_frag:pf,meshphong_vert:mf,meshphong_frag:gf,meshphysical_vert:_f,meshphysical_frag:vf,meshtoon_vert:xf,meshtoon_frag:Mf,points_vert:yf,points_frag:wf,shadow_vert:Sf,shadow_frag:bf,sprite_vert:Ef,sprite_frag:Tf},ht={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},on={basic:{uniforms:Ue([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ue([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ue([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ue([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ue([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ue([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ue([ht.points,ht.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ue([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ue([ht.common,ht.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ue([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ue([ht.sprite,ht.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ue([ht.common,ht.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ue([ht.lights,ht.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};on.physical={uniforms:Ue([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const Rs={r:0,b:0,g:0},qn=new cn,Af=new he;function Cf(s,t,e,n,i,r,o){const a=new Xt(0);let l=r===!0?0:1,c,h,u=null,f=0,m=null;function g(x){let S=x.isScene===!0?x.background:null;return S&&S.isTexture&&(S=(x.backgroundBlurriness>0?e:t).get(S)),S}function _(x){let S=!1;const M=g(x);M===null?d(a,l):M&&M.isColor&&(d(M,1),S=!0);const U=s.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(x,S){const M=g(S);M&&(M.isCubeTexture||M.mapping===tr)?(h===void 0&&(h=new E(new k(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Di(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),qn.copy(S.backgroundRotation),qn.x*=-1,qn.y*=-1,qn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Af.makeRotationFromEuler(qn)),h.material.toneMapped=te.getTransfer(M.colorSpace)!==ae,(u!==M||f!==M.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,m=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new E(new Be(2,2),new En({name:"BackgroundMaterial",uniforms:Di(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=te.getTransfer(M.colorSpace)!==ae,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,m=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,S){x.getRGB(Rs,jl(s)),n.buffers.color.setClear(Rs.r,Rs.g,Rs.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),l=S,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(a,l)},render:_,addToRenderList:p}}function Rf(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(v,A,N,D,F){let H=!1;const W=u(D,N,A);r!==W&&(r=W,c(r.object)),H=m(v,D,N,F),H&&g(v,D,N,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(v,A,N,D),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,A,N){const D=N.wireframe===!0;let F=n[v.id];F===void 0&&(F={},n[v.id]=F);let H=F[A.id];H===void 0&&(H={},F[A.id]=H);let W=H[D];return W===void 0&&(W=f(l()),H[D]=W),W}function f(v){const A=[],N=[],D=[];for(let F=0;F<e;F++)A[F]=0,N[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:N,attributeDivisors:D,object:v,attributes:{},index:null}}function m(v,A,N,D){const F=r.attributes,H=A.attributes;let W=0;const Z=N.getAttributes();for(const V in Z)if(Z[V].location>=0){const ct=F[V];let vt=H[V];if(vt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(vt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(vt=v.instanceColor)),ct===void 0||ct.attribute!==vt||vt&&ct.data!==vt.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function g(v,A,N,D){const F={},H=A.attributes;let W=0;const Z=N.getAttributes();for(const V in Z)if(Z[V].location>=0){let ct=H[V];ct===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor));const vt={};vt.attribute=ct,ct&&ct.data&&(vt.data=ct.data),F[V]=vt,W++}r.attributes=F,r.attributesNum=W,r.index=D}function _(){const v=r.newAttributes;for(let A=0,N=v.length;A<N;A++)v[A]=0}function p(v){d(v,0)}function d(v,A){const N=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;N[v]=1,D[v]===0&&(s.enableVertexAttribArray(v),D[v]=1),F[v]!==A&&(s.vertexAttribDivisor(v,A),F[v]=A)}function x(){const v=r.newAttributes,A=r.enabledAttributes;for(let N=0,D=A.length;N<D;N++)A[N]!==v[N]&&(s.disableVertexAttribArray(N),A[N]=0)}function S(v,A,N,D,F,H,W){W===!0?s.vertexAttribIPointer(v,A,N,F,H):s.vertexAttribPointer(v,A,N,D,F,H)}function M(v,A,N,D){_();const F=D.attributes,H=N.getAttributes(),W=A.defaultAttributeValues;for(const Z in H){const V=H[Z];if(V.location>=0){let nt=F[Z];if(nt===void 0&&(Z==="instanceMatrix"&&v.instanceMatrix&&(nt=v.instanceMatrix),Z==="instanceColor"&&v.instanceColor&&(nt=v.instanceColor)),nt!==void 0){const ct=nt.normalized,vt=nt.itemSize,Ht=t.get(nt);if(Ht===void 0)continue;const Jt=Ht.buffer,J=Ht.type,j=Ht.bytesPerElement,st=J===s.INT||J===s.UNSIGNED_INT||nt.gpuType===Go;if(nt.isInterleavedBufferAttribute){const rt=nt.data,Rt=rt.stride,It=nt.offset;if(rt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<V.locationSize;Ft++)d(V.location+Ft,rt.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ft=0;Ft<V.locationSize;Ft++)p(V.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let Ft=0;Ft<V.locationSize;Ft++)S(V.location+Ft,vt/V.locationSize,J,ct,Rt*j,(It+vt/V.locationSize*Ft)*j,st)}else{if(nt.isInstancedBufferAttribute){for(let rt=0;rt<V.locationSize;rt++)d(V.location+rt,nt.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let rt=0;rt<V.locationSize;rt++)p(V.location+rt);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let rt=0;rt<V.locationSize;rt++)S(V.location+rt,vt/V.locationSize,J,ct,vt*j,vt/V.locationSize*rt*j,st)}}else if(W!==void 0){const ct=W[Z];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(V.location,ct);break;case 3:s.vertexAttrib3fv(V.location,ct);break;case 4:s.vertexAttrib4fv(V.location,ct);break;default:s.vertexAttrib1fv(V.location,ct)}}}}x()}function U(){I();for(const v in n){const A=n[v];for(const N in A){const D=A[N];for(const F in D)h(D[F].object),delete D[F];delete A[N]}delete n[v]}}function C(v){if(n[v.id]===void 0)return;const A=n[v.id];for(const N in A){const D=A[N];for(const F in D)h(D[F].object),delete D[F];delete A[N]}delete n[v.id]}function T(v){for(const A in n){const N=n[A];if(N[v.id]===void 0)continue;const D=N[v.id];for(const F in D)h(D[F].object),delete D[F];delete N[v.id]}}function I(){y(),o=!0,r!==i&&(r=i,c(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:y,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function Pf(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,n,1)}function l(c,h,u,f){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lf(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==en&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const I=T===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==bn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Mn&&!I)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:U,maxSamples:C}}function If(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Yn,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const m=u.length!==0||f||n!==0||i;return i=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{const x=r?0:n,S=x*4;let M=d.clippingState||null;l.value=M,M=h(g,f,S,m);for(let U=0;U!==S;++U)M[U]=e[U];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const d=m+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<d)&&(p=new Float32Array(d));for(let S=0,M=m;S!==_;++S,M+=4)o.copy(u[S]).applyMatrix4(x,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Uf(s){let t=new WeakMap;function e(o,a){return a===io?o.mapping=Pi:a===so&&(o.mapping=Li),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===io||a===so)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Vh(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class tc extends Jl{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ei=4,Ga=[.125,.215,.35,.446,.526,.582],Jn=20,Cr=new tc,Ha=new Xt;let Rr=null,Pr=0,Lr=0,Ir=!1;const Zn=(1+Math.sqrt(5))/2,xi=1/Zn,Va=[new L(-Zn,xi,0),new L(Zn,xi,0),new L(-xi,0,Zn),new L(xi,0,Zn),new L(0,Zn,-xi),new L(0,Zn,xi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Do{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Rr=this._renderer.getRenderTarget(),Pr=this._renderer.getActiveCubeFace(),Lr=this._renderer.getActiveMipmapLevel(),Ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Rr,Pr,Lr),this._renderer.xr.enabled=Ir,t.scissorTest=!1,Ps(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pi||t.mapping===Li?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rr=this._renderer.getRenderTarget(),Pr=this._renderer.getActiveCubeFace(),Lr=this._renderer.getActiveMipmapLevel(),Ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:rs,format:en,colorSpace:Ni,depthBuffer:!1},i=Wa(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wa(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Df(r)),this._blurMaterial=Nf(r,t,e)}return i}_compileMaterial(t){const e=new E(this._lodPlanes[0],t);this._renderer.compile(e,Cr)}_sceneToCubeUV(t,e,n,i){const a=new He(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ha),h.toneMapping=zn,h.autoClear=!1;const m=new $t({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),g=new E(new k,m);let _=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,_=!0):(m.color.copy(Ha),_=!0);for(let d=0;d<6;d++){const x=d%3;x===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):x===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const S=this._cubeSize;Ps(i,x*S,d>2?S:0,S,S),h.setRenderTarget(i),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Pi||t.mapping===Li;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=qa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xa());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new E(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Ps(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Cr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Va[(i-r-1)%Va.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new E(this._lodPlanes[i],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Jn-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Jn;p>Jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Jn}`);const d=[];let x=0;for(let T=0;T<Jn;++T){const I=T/_,y=Math.exp(-I*I/2);d.push(y),T===0?x+=y:T<p&&(x+=2*y)}for(let T=0;T<d.length;T++)d[T]=d[T]/x;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const M=this._sizeLods[i],U=3*M*(i>S-Ei?i-S+Ei:0),C=4*(this._cubeSize-M);Ps(e,U,C,3*M,2*M),l.setRenderTarget(e),l.render(u,Cr)}}function Df(s){const t=[],e=[],n=[];let i=s;const r=s-Ei+1+Ga.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Ei?l=Ga[o-s+Ei-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,_=3,p=2,d=1,x=new Float32Array(_*g*m),S=new Float32Array(p*g*m),M=new Float32Array(d*g*m);for(let C=0;C<m;C++){const T=C%3*2/3-1,I=C>2?0:-1,y=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];x.set(y,_*g*C),S.set(f,p*g*C);const v=[C,C,C,C,C,C];M.set(v,d*g*C)}const U=new Pe;U.setAttribute("position",new sn(x,_)),U.setAttribute("uv",new sn(S,p)),U.setAttribute("faceIndex",new sn(M,d)),t.push(U),i>Ei&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wa(s,t,e){const n=new ii(s,t,e);return n.texture.mapping=tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ps(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Nf(s,t,e){const n=new Float32Array(Jn),i=new L(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:Jn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Xa(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function qa(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Jo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ff(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===io||l===so,h=l===Pi||l===Li;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Do(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const m=a.image;return c&&m&&m.height>0||h&&m&&i(m)?(e===null&&(e=new Do(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Of(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ji("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Bf(s,t,e,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let p=0,d=_.length;p<d;p++)t.remove(_[p])}f.removeEventListener("dispose",o),delete i[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],s.ARRAY_BUFFER);const m=u.morphAttributes;for(const g in m){const _=m[g];for(let p=0,d=_.length;p<d;p++)t.update(_[p],s.ARRAY_BUFFER)}}function c(u){const f=[],m=u.index,g=u.attributes.position;let _=0;if(m!==null){const x=m.array;_=m.version;for(let S=0,M=x.length;S<M;S+=3){const U=x[S+0],C=x[S+1],T=x[S+2];f.push(U,C,C,T,T,U)}}else if(g!==void 0){const x=g.array;_=g.version;for(let S=0,M=x.length/3-1;S<M;S+=3){const U=S+0,C=S+1,T=S+2;f.push(U,C,C,T,T,U)}}else return;const p=new(Wl(f)?Zl:Yl)(f,1);p.version=_;const d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){const f=r.get(u);if(f){const m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function zf(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){s.drawElements(n,m,r,f*o),e.update(m,n,1)}function c(f,m,g){g!==0&&(s.drawElementsInstanced(n,m,r,f*o,g),e.update(m,n,g))}function h(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];e.update(p,n,1)}function u(f,m,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/o,m[d],_[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,_,0,g);let d=0;for(let x=0;x<g;x++)d+=m[x]*_[x];e.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function kf(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Gf(s,t,e){const n=new WeakMap,i=new le;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let v=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var m=v;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),p===!0&&(M=3);let U=a.attributes.position.count*M,C=1;U>t.maxTextureSize&&(C=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const T=new Float32Array(U*C*4*u),I=new ql(T,U,C,u);I.type=Mn,I.needsUpdate=!0;const y=M*4;for(let A=0;A<u;A++){const N=d[A],D=x[A],F=S[A],H=U*C*4*A;for(let W=0;W<N.count;W++){const Z=W*y;g===!0&&(i.fromBufferAttribute(N,W),T[H+Z+0]=i.x,T[H+Z+1]=i.y,T[H+Z+2]=i.z,T[H+Z+3]=0),_===!0&&(i.fromBufferAttribute(D,W),T[H+Z+4]=i.x,T[H+Z+5]=i.y,T[H+Z+6]=i.z,T[H+Z+7]=0),p===!0&&(i.fromBufferAttribute(F,W),T[H+Z+8]=i.x,T[H+Z+9]=i.y,T[H+Z+10]=i.z,T[H+Z+11]=F.itemSize===4?i.w:1)}}f={count:u,texture:I,size:new mt(U,C)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Hf(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class ec extends De{constructor(t,e,n,i,r,o,a,l,c,h=Ti){if(h!==Ti&&h!==Ui)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ti&&(n=ni),n===void 0&&h===Ui&&(n=Ii),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const nc=new De,$a=new ec(1,1),ic=new ql,sc=new Ah,rc=new Kl,Ya=[],Za=[],ja=new Float32Array(16),Ja=new Float32Array(9),Ka=new Float32Array(4);function Oi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Ya[i];if(r===void 0&&(r=new Float32Array(i),Ya[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Me(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ye(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ir(s,t){let e=Za[t];e===void 0&&(e=new Int32Array(t),Za[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Vf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Wf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2fv(this.addr,t),ye(e,t)}}function Xf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;s.uniform3fv(this.addr,t),ye(e,t)}}function qf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4fv(this.addr,t),ye(e,t)}}function $f(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;Ka.set(n),s.uniformMatrix2fv(this.addr,!1,Ka),ye(e,n)}}function Yf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;Ja.set(n),s.uniformMatrix3fv(this.addr,!1,Ja),ye(e,n)}}function Zf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;ja.set(n),s.uniformMatrix4fv(this.addr,!1,ja),ye(e,n)}}function jf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Jf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2iv(this.addr,t),ye(e,t)}}function Kf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3iv(this.addr,t),ye(e,t)}}function Qf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4iv(this.addr,t),ye(e,t)}}function tp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ep(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2uiv(this.addr,t),ye(e,t)}}function np(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3uiv(this.addr,t),ye(e,t)}}function ip(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4uiv(this.addr,t),ye(e,t)}}function sp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?($a.compareFunction=Vl,r=$a):r=nc,e.setTexture2D(t||r,i)}function rp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||sc,i)}function op(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||rc,i)}function ap(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ic,i)}function lp(s){switch(s){case 5126:return Vf;case 35664:return Wf;case 35665:return Xf;case 35666:return qf;case 35674:return $f;case 35675:return Yf;case 35676:return Zf;case 5124:case 35670:return jf;case 35667:case 35671:return Jf;case 35668:case 35672:return Kf;case 35669:case 35673:return Qf;case 5125:return tp;case 36294:return ep;case 36295:return np;case 36296:return ip;case 35678:case 36198:case 36298:case 36306:case 35682:return sp;case 35679:case 36299:case 36307:return rp;case 35680:case 36300:case 36308:case 36293:return op;case 36289:case 36303:case 36311:case 36292:return ap}}function cp(s,t){s.uniform1fv(this.addr,t)}function hp(s,t){const e=Oi(t,this.size,2);s.uniform2fv(this.addr,e)}function dp(s,t){const e=Oi(t,this.size,3);s.uniform3fv(this.addr,e)}function up(s,t){const e=Oi(t,this.size,4);s.uniform4fv(this.addr,e)}function fp(s,t){const e=Oi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function pp(s,t){const e=Oi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function mp(s,t){const e=Oi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function gp(s,t){s.uniform1iv(this.addr,t)}function _p(s,t){s.uniform2iv(this.addr,t)}function vp(s,t){s.uniform3iv(this.addr,t)}function xp(s,t){s.uniform4iv(this.addr,t)}function Mp(s,t){s.uniform1uiv(this.addr,t)}function yp(s,t){s.uniform2uiv(this.addr,t)}function wp(s,t){s.uniform3uiv(this.addr,t)}function Sp(s,t){s.uniform4uiv(this.addr,t)}function bp(s,t,e){const n=this.cache,i=t.length,r=ir(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||nc,r[o])}function Ep(s,t,e){const n=this.cache,i=t.length,r=ir(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||sc,r[o])}function Tp(s,t,e){const n=this.cache,i=t.length,r=ir(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||rc,r[o])}function Ap(s,t,e){const n=this.cache,i=t.length,r=ir(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ic,r[o])}function Cp(s){switch(s){case 5126:return cp;case 35664:return hp;case 35665:return dp;case 35666:return up;case 35674:return fp;case 35675:return pp;case 35676:return mp;case 5124:case 35670:return gp;case 35667:case 35671:return _p;case 35668:case 35672:return vp;case 35669:case 35673:return xp;case 5125:return Mp;case 36294:return yp;case 36295:return wp;case 36296:return Sp;case 35678:case 36198:case 36298:case 36306:case 35682:return bp;case 35679:case 36299:case 36307:return Ep;case 35680:case 36300:case 36308:case 36293:return Tp;case 36289:case 36303:case 36311:case 36292:return Ap}}class Rp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lp(e.type)}}class Pp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cp(e.type)}}class Lp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Ur=/(\w+)(\])?(\[|\.)?/g;function Qa(s,t){s.seq.push(t),s.map[t.id]=t}function Ip(s,t,e){const n=s.name,i=n.length;for(Ur.lastIndex=0;;){const r=Ur.exec(n),o=Ur.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Qa(e,c===void 0?new Rp(a,s,t):new Pp(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Lp(a),Qa(e,u)),e=u}}}class Ys{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Ip(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function tl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Up=37297;let Dp=0;function Np(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const el=new Gt;function Fp(s){te._getMatrix(el,te.workingColorSpace,s);const t=`mat3( ${el.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case er:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function nl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Np(s.getShaderSource(t),o)}else return i}function Op(s,t){const e=Fp(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Bp(s,t){let e;switch(t){case kc:e="Linear";break;case Gc:e="Reinhard";break;case Hc:e="Cineon";break;case Pl:e="ACESFilmic";break;case Wc:e="AgX";break;case Xc:e="Neutral";break;case Vc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ls=new L;function zp(){te.getLuminanceCoefficients(Ls);const s=Ls.x.toFixed(4),t=Ls.y.toFixed(4),e=Ls.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ji).join(`
`)}function Gp(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hp(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ji(s){return s!==""}function il(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Vp=/^[ \t]*#include +<([\w\d./]+)>/gm;function No(s){return s.replace(Vp,Xp)}const Wp=new Map;function Xp(s,t){let e=Wt[t];if(e===void 0){const n=Wp.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return No(e)}const qp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rl(s){return s.replace(qp,$p)}function $p(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ol(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Yp(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Al?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Cl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vn&&(t="SHADOWMAP_TYPE_VSM"),t}function Zp(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Pi:case Li:t="ENVMAP_TYPE_CUBE";break;case tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jp(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Li:t="ENVMAP_MODE_REFRACTION";break}return t}function Jp(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Rl:t="ENVMAP_BLENDING_MULTIPLY";break;case Bc:t="ENVMAP_BLENDING_MIX";break;case zc:t="ENVMAP_BLENDING_ADD";break}return t}function Kp(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Qp(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Yp(e),c=Zp(e),h=jp(e),u=Jp(e),f=Kp(e),m=kp(e),g=Gp(r),_=i.createProgram();let p,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ji).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ji).join(`
`),d.length>0&&(d+=`
`)):(p=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ji).join(`
`),d=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==zn?Bp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Op("linearToOutputTexel",e.outputColorSpace),zp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ji).join(`
`)),o=No(o),o=il(o,e),o=sl(o,e),a=No(a),a=il(a,e),a=sl(a,e),o=rl(o),a=rl(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===xa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=x+p+o,M=x+d+a,U=tl(i,i.VERTEX_SHADER,S),C=tl(i,i.FRAGMENT_SHADER,M);i.attachShader(_,U),i.attachShader(_,C),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(A){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(_).trim(),D=i.getShaderInfoLog(U).trim(),F=i.getShaderInfoLog(C).trim();let H=!0,W=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,U,C);else{const Z=nl(i,U,"vertex"),V=nl(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+Z+`
`+V)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||F==="")&&(W=!1);W&&(A.diagnostics={runnable:H,programLog:N,vertexShader:{log:D,prefix:p},fragmentShader:{log:F,prefix:d}})}i.deleteShader(U),i.deleteShader(C),I=new Ys(i,_),y=Hp(i,_)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,Up)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dp++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=C,this}let tm=0;class em{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new nm(t),e.set(t,n)),n}}class nm{constructor(t){this.id=tm++,this.code=t,this.usedTimes=0}}function im(s,t,e,n,i,r,o){const a=new Zo,l=new em,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let m=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,v,A,N,D){const F=N.fog,H=D.geometry,W=y.isMeshStandardMaterial?N.environment:null,Z=(y.isMeshStandardMaterial?e:t).get(y.envMap||W),V=Z&&Z.mapping===tr?Z.image.height:null,nt=g[y.type];y.precision!==null&&(m=i.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const ct=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,vt=ct!==void 0?ct.length:0;let Ht=0;H.morphAttributes.position!==void 0&&(Ht=1),H.morphAttributes.normal!==void 0&&(Ht=2),H.morphAttributes.color!==void 0&&(Ht=3);let Jt,J,j,st;if(nt){const re=on[nt];Jt=re.vertexShader,J=re.fragmentShader}else Jt=y.vertexShader,J=y.fragmentShader,l.update(y),j=l.getVertexShaderID(y),st=l.getFragmentShaderID(y);const rt=s.getRenderTarget(),Rt=s.state.buffers.depth.getReversed(),It=D.isInstancedMesh===!0,Ft=D.isBatchedMesh===!0,ge=!!y.map,Zt=!!y.matcap,et=!!Z,P=!!y.aoMap,Pt=!!y.lightMap,bt=!!y.bumpMap,Ut=!!y.normalMap,xt=!!y.displacementMap,qt=!!y.emissiveMap,Et=!!y.metalnessMap,R=!!y.roughnessMap,w=y.anisotropy>0,G=y.clearcoat>0,Q=y.dispersion>0,K=y.iridescence>0,$=y.sheen>0,St=y.transmission>0,lt=w&&!!y.anisotropyMap,Mt=G&&!!y.clearcoatMap,Qt=G&&!!y.clearcoatNormalMap,ot=G&&!!y.clearcoatRoughnessMap,yt=K&&!!y.iridescenceMap,Dt=K&&!!y.iridescenceThicknessMap,Nt=$&&!!y.sheenColorMap,wt=$&&!!y.sheenRoughnessMap,Kt=!!y.specularMap,Vt=!!y.specularColorMap,de=!!y.specularIntensityMap,O=St&&!!y.transmissionMap,dt=St&&!!y.thicknessMap,Y=!!y.gradientMap,tt=!!y.alphaMap,gt=y.alphaTest>0,ft=!!y.alphaHash,zt=!!y.extensions;let _e=zn;y.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(_e=s.toneMapping);const Ee={shaderID:nt,shaderType:y.type,shaderName:y.name,vertexShader:Jt,fragmentShader:J,defines:y.defines,customVertexShaderID:j,customFragmentShaderID:st,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Ft,batchingColor:Ft&&D._colorsTexture!==null,instancing:It,instancingColor:It&&D.instanceColor!==null,instancingMorph:It&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Ni,alphaToCoverage:!!y.alphaToCoverage,map:ge,matcap:Zt,envMap:et,envMapMode:et&&Z.mapping,envMapCubeUVHeight:V,aoMap:P,lightMap:Pt,bumpMap:bt,normalMap:Ut,displacementMap:f&&xt,emissiveMap:qt,normalMapObjectSpace:Ut&&y.normalMapType===Zc,normalMapTangentSpace:Ut&&y.normalMapType===Hl,metalnessMap:Et,roughnessMap:R,anisotropy:w,anisotropyMap:lt,clearcoat:G,clearcoatMap:Mt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:ot,dispersion:Q,iridescence:K,iridescenceMap:yt,iridescenceThicknessMap:Dt,sheen:$,sheenColorMap:Nt,sheenRoughnessMap:wt,specularMap:Kt,specularColorMap:Vt,specularIntensityMap:de,transmission:St,transmissionMap:O,thicknessMap:dt,gradientMap:Y,opaque:y.transparent===!1&&y.blending===Bn&&y.alphaToCoverage===!1,alphaMap:tt,alphaTest:gt,alphaHash:ft,combine:y.combine,mapUv:ge&&_(y.map.channel),aoMapUv:P&&_(y.aoMap.channel),lightMapUv:Pt&&_(y.lightMap.channel),bumpMapUv:bt&&_(y.bumpMap.channel),normalMapUv:Ut&&_(y.normalMap.channel),displacementMapUv:xt&&_(y.displacementMap.channel),emissiveMapUv:qt&&_(y.emissiveMap.channel),metalnessMapUv:Et&&_(y.metalnessMap.channel),roughnessMapUv:R&&_(y.roughnessMap.channel),anisotropyMapUv:lt&&_(y.anisotropyMap.channel),clearcoatMapUv:Mt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:wt&&_(y.sheenRoughnessMap.channel),specularMapUv:Kt&&_(y.specularMap.channel),specularColorMapUv:Vt&&_(y.specularColorMap.channel),specularIntensityMapUv:de&&_(y.specularIntensityMap.channel),transmissionMapUv:O&&_(y.transmissionMap.channel),thicknessMapUv:dt&&_(y.thicknessMap.channel),alphaMapUv:tt&&_(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ut||w),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(ge||tt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Ht,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:_e,decodeVideoTexture:ge&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===ae,decodeVideoTextureEmissive:qt&&y.emissiveMap.isVideoTexture===!0&&te.getTransfer(y.emissiveMap.colorSpace)===ae,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===xe,flipSided:y.side===Re,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:zt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&y.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function d(y){const v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(const A in y.defines)v.push(A),v.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(x(v,y),S(v,y),v.push(s.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function x(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function S(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){const v=g[y.type];let A;if(v){const N=on[v];A=zh.clone(N.uniforms)}else A=y.uniforms;return A}function U(y,v){let A;for(let N=0,D=h.length;N<D;N++){const F=h[N];if(F.cacheKey===v){A=F,++A.usedTimes;break}}return A===void 0&&(A=new Qp(s,v,y,r),h.push(A)),A}function C(y){if(--y.usedTimes===0){const v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function T(y){l.remove(y)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:M,acquireProgram:U,releaseProgram:C,releaseShaderCache:T,programs:h,dispose:I}}function sm(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function rm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function al(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ll(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,m,g,_,p){let d=s[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},s[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=p),t++,d}function a(u,f,m,g,_,p){const d=o(u,f,m,g,_,p);m.transmission>0?n.push(d):m.transparent===!0?i.push(d):e.push(d)}function l(u,f,m,g,_,p){const d=o(u,f,m,g,_,p);m.transmission>0?n.unshift(d):m.transparent===!0?i.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||rm),n.length>1&&n.sort(f||al),i.length>1&&i.sort(f||al)}function h(){for(let u=t,f=s.length;u<f;u++){const m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function om(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new ll,s.set(n,[o])):i>=r.length?(o=new ll,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function am(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Xt};break;case"SpotLight":e={position:new L,direction:new L,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function lm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let cm=0;function hm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function dm(s){const t=new am,e=lm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,r=new he,o=new he;function a(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,g=0,_=0,p=0,d=0,x=0,S=0,M=0,U=0,C=0,T=0;c.sort(hm);for(let y=0,v=c.length;y<v;y++){const A=c[y],N=A.color,D=A.intensity,F=A.distance,H=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=N.r*D,u+=N.g*D,f+=N.b*D;else if(A.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(A.sh.coefficients[W],D);T++}else if(A.isDirectionalLight){const W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const Z=A.shadow,V=e.get(A);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=A.shadow.matrix,x++}n.directional[m]=W,m++}else if(A.isSpotLight){const W=t.get(A);W.position.setFromMatrixPosition(A.matrixWorld),W.color.copy(N).multiplyScalar(D),W.distance=F,W.coneCos=Math.cos(A.angle),W.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),W.decay=A.decay,n.spot[_]=W;const Z=A.shadow;if(A.map&&(n.spotLightMap[U]=A.map,U++,Z.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[_]=Z.matrix,A.castShadow){const V=e.get(A);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=H,M++}_++}else if(A.isRectAreaLight){const W=t.get(A);W.color.copy(N).multiplyScalar(D),W.halfWidth.set(A.width*.5,0,0),W.halfHeight.set(0,A.height*.5,0),n.rectArea[p]=W,p++}else if(A.isPointLight){const W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),W.distance=A.distance,W.decay=A.decay,A.castShadow){const Z=A.shadow,V=e.get(A);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=A.shadow.matrix,S++}n.point[g]=W,g++}else if(A.isHemisphereLight){const W=t.get(A);W.skyColor.copy(A.color).multiplyScalar(D),W.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[d]=W,d++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==m||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==p||I.hemiLength!==d||I.numDirectionalShadows!==x||I.numPointShadows!==S||I.numSpotShadows!==M||I.numSpotMaps!==U||I.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+U-C,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,I.directionalLength=m,I.pointLength=g,I.spotLength=_,I.rectAreaLength=p,I.hemiLength=d,I.numDirectionalShadows=x,I.numPointShadows=S,I.numSpotShadows=M,I.numSpotMaps=U,I.numLightProbes=T,n.version=cm++)}function l(c,h){let u=0,f=0,m=0,g=0,_=0;const p=h.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){const S=c[d];if(S.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),u++}else if(S.isSpotLight){const M=n.spot[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function cl(s){const t=new dm(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function um(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new cl(s),t.set(i,[a])):r>=o.length?(a=new cl(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class fm extends si{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$c,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pm extends si{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const mm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function _m(s,t,e){let n=new jo;const i=new mt,r=new mt,o=new le,a=new fm({depthPacking:Yc}),l=new pm,c={},h=e.maxTextureSize,u={[kn]:Re,[Re]:kn,[xe]:xe},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:mm,fragmentShader:gm}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Pe;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new E(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let d=this.type;this.render=function(C,T,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;const y=s.getRenderTarget(),v=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),N=s.state;N.setBlending(On),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const D=d!==vn&&this.type===vn,F=d===vn&&this.type!==vn;for(let H=0,W=C.length;H<W;H++){const Z=C[H],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const nt=V.getFrameExtents();if(i.multiply(nt),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/nt.x),i.x=r.x*nt.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/nt.y),i.y=r.y*nt.y,V.mapSize.y=r.y)),V.map===null||D===!0||F===!0){const vt=this.type!==vn?{minFilter:nn,magFilter:nn}:{};V.map!==null&&V.map.dispose(),V.map=new ii(i.x,i.y,vt),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const ct=V.getViewportCount();for(let vt=0;vt<ct;vt++){const Ht=V.getViewport(vt);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),N.viewport(o),V.updateMatrices(Z,vt),n=V.getFrustum(),M(T,I,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===vn&&x(V,I),V.needsUpdate=!1}d=this.type,p.needsUpdate=!1,s.setRenderTarget(y,v,A)};function x(C,T){const I=t.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ii(i.x,i.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(T,null,I,f,_,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(T,null,I,m,_,null)}function S(C,T,I,y){let v=null;const A=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)v=A;else if(v=I.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=v.uuid,D=T.uuid;let F=c[N];F===void 0&&(F={},c[N]=F);let H=F[D];H===void 0&&(H=v.clone(),F[D]=H,T.addEventListener("dispose",U)),v=H}if(v.visible=T.visible,v.wireframe=T.wireframe,y===vn?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:u[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const N=s.properties.get(v);N.light=I}return v}function M(C,T,I,y,v){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===vn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const D=t.update(C),F=C.material;if(Array.isArray(F)){const H=D.groups;for(let W=0,Z=H.length;W<Z;W++){const V=H[W],nt=F[V.materialIndex];if(nt&&nt.visible){const ct=S(C,nt,y,v);C.onBeforeShadow(s,C,T,I,D,ct,V),s.renderBufferDirect(I,null,D,ct,C,V),C.onAfterShadow(s,C,T,I,D,ct,V)}}}else if(F.visible){const H=S(C,F,y,v);C.onBeforeShadow(s,C,T,I,D,H,null),s.renderBufferDirect(I,null,D,H,C,null),C.onAfterShadow(s,C,T,I,D,H,null)}}const N=C.children;for(let D=0,F=N.length;D<F;D++)M(N[D],T,I,y,v)}function U(C){C.target.removeEventListener("dispose",U);for(const I in c){const y=c[I],v=C.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}const vm={[jr]:Jr,[Kr]:eo,[Qr]:no,[Ri]:to,[Jr]:jr,[eo]:Kr,[no]:Qr,[to]:Ri};function xm(s,t){function e(){let O=!1;const dt=new le;let Y=null;const tt=new le(0,0,0,0);return{setMask:function(gt){Y!==gt&&!O&&(s.colorMask(gt,gt,gt,gt),Y=gt)},setLocked:function(gt){O=gt},setClear:function(gt,ft,zt,_e,Ee){Ee===!0&&(gt*=_e,ft*=_e,zt*=_e),dt.set(gt,ft,zt,_e),tt.equals(dt)===!1&&(s.clearColor(gt,ft,zt,_e),tt.copy(dt))},reset:function(){O=!1,Y=null,tt.set(-1,0,0,0)}}}function n(){let O=!1,dt=!1,Y=null,tt=null,gt=null;return{setReversed:function(ft){if(dt!==ft){const zt=t.get("EXT_clip_control");dt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const _e=gt;gt=null,this.setClear(_e)}dt=ft},getReversed:function(){return dt},setTest:function(ft){ft?rt(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(ft){Y!==ft&&!O&&(s.depthMask(ft),Y=ft)},setFunc:function(ft){if(dt&&(ft=vm[ft]),tt!==ft){switch(ft){case jr:s.depthFunc(s.NEVER);break;case Jr:s.depthFunc(s.ALWAYS);break;case Kr:s.depthFunc(s.LESS);break;case Ri:s.depthFunc(s.LEQUAL);break;case Qr:s.depthFunc(s.EQUAL);break;case to:s.depthFunc(s.GEQUAL);break;case eo:s.depthFunc(s.GREATER);break;case no:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}tt=ft}},setLocked:function(ft){O=ft},setClear:function(ft){gt!==ft&&(dt&&(ft=1-ft),s.clearDepth(ft),gt=ft)},reset:function(){O=!1,Y=null,tt=null,gt=null,dt=!1}}}function i(){let O=!1,dt=null,Y=null,tt=null,gt=null,ft=null,zt=null,_e=null,Ee=null;return{setTest:function(re){O||(re?rt(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(re){dt!==re&&!O&&(s.stencilMask(re),dt=re)},setFunc:function(re,$e,dn){(Y!==re||tt!==$e||gt!==dn)&&(s.stencilFunc(re,$e,dn),Y=re,tt=$e,gt=dn)},setOp:function(re,$e,dn){(ft!==re||zt!==$e||_e!==dn)&&(s.stencilOp(re,$e,dn),ft=re,zt=$e,_e=dn)},setLocked:function(re){O=re},setClear:function(re){Ee!==re&&(s.clearStencil(re),Ee=re)},reset:function(){O=!1,dt=null,Y=null,tt=null,gt=null,ft=null,zt=null,_e=null,Ee=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,x=null,S=null,M=null,U=null,C=null,T=new Xt(0,0,0),I=0,y=!1,v=null,A=null,N=null,D=null,F=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Z=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=Z>=2);let nt=null,ct={};const vt=s.getParameter(s.SCISSOR_BOX),Ht=s.getParameter(s.VIEWPORT),Jt=new le().fromArray(vt),J=new le().fromArray(Ht);function j(O,dt,Y,tt){const gt=new Uint8Array(4),ft=s.createTexture();s.bindTexture(O,ft),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<Y;zt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,tt,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D(dt+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return ft}const st={};st[s.TEXTURE_2D]=j(s.TEXTURE_2D,s.TEXTURE_2D,1),st[s.TEXTURE_CUBE_MAP]=j(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[s.TEXTURE_2D_ARRAY]=j(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),st[s.TEXTURE_3D]=j(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(s.DEPTH_TEST),o.setFunc(Ri),bt(!1),Ut(ma),rt(s.CULL_FACE),P(On);function rt(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Rt(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function It(O,dt){return u[O]!==dt?(s.bindFramebuffer(O,dt),u[O]=dt,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=dt),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function Ft(O,dt){let Y=m,tt=!1;if(O){Y=f.get(dt),Y===void 0&&(Y=[],f.set(dt,Y));const gt=O.textures;if(Y.length!==gt.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,zt=gt.length;ft<zt;ft++)Y[ft]=s.COLOR_ATTACHMENT0+ft;Y.length=gt.length,tt=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,tt=!0);tt&&s.drawBuffers(Y)}function ge(O){return g!==O?(s.useProgram(O),g=O,!0):!1}const Zt={[jn]:s.FUNC_ADD,[yc]:s.FUNC_SUBTRACT,[wc]:s.FUNC_REVERSE_SUBTRACT};Zt[Sc]=s.MIN,Zt[bc]=s.MAX;const et={[Ec]:s.ZERO,[Tc]:s.ONE,[Ac]:s.SRC_COLOR,[Yr]:s.SRC_ALPHA,[Uc]:s.SRC_ALPHA_SATURATE,[Lc]:s.DST_COLOR,[Rc]:s.DST_ALPHA,[Cc]:s.ONE_MINUS_SRC_COLOR,[Zr]:s.ONE_MINUS_SRC_ALPHA,[Ic]:s.ONE_MINUS_DST_COLOR,[Pc]:s.ONE_MINUS_DST_ALPHA,[Dc]:s.CONSTANT_COLOR,[Nc]:s.ONE_MINUS_CONSTANT_COLOR,[Fc]:s.CONSTANT_ALPHA,[Oc]:s.ONE_MINUS_CONSTANT_ALPHA};function P(O,dt,Y,tt,gt,ft,zt,_e,Ee,re){if(O===On){_===!0&&(Rt(s.BLEND),_=!1);return}if(_===!1&&(rt(s.BLEND),_=!0),O!==Mc){if(O!==p||re!==y){if((d!==jn||M!==jn)&&(s.blendEquation(s.FUNC_ADD),d=jn,M=jn),re)switch(O){case Bn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case be:s.blendFunc(s.ONE,s.ONE);break;case ga:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _a:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Bn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case be:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ga:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _a:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,S=null,U=null,C=null,T.set(0,0,0),I=0,p=O,y=re}return}gt=gt||dt,ft=ft||Y,zt=zt||tt,(dt!==d||gt!==M)&&(s.blendEquationSeparate(Zt[dt],Zt[gt]),d=dt,M=gt),(Y!==x||tt!==S||ft!==U||zt!==C)&&(s.blendFuncSeparate(et[Y],et[tt],et[ft],et[zt]),x=Y,S=tt,U=ft,C=zt),(_e.equals(T)===!1||Ee!==I)&&(s.blendColor(_e.r,_e.g,_e.b,Ee),T.copy(_e),I=Ee),p=O,y=!1}function Pt(O,dt){O.side===xe?Rt(s.CULL_FACE):rt(s.CULL_FACE);let Y=O.side===Re;dt&&(Y=!Y),bt(Y),O.blending===Bn&&O.transparent===!1?P(On):P(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const tt=O.stencilWrite;a.setTest(tt),tt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),qt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function bt(O){v!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),v=O)}function Ut(O){O!==vc?(rt(s.CULL_FACE),O!==A&&(O===ma?s.cullFace(s.BACK):O===xc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),A=O}function xt(O){O!==N&&(W&&s.lineWidth(O),N=O)}function qt(O,dt,Y){O?(rt(s.POLYGON_OFFSET_FILL),(D!==dt||F!==Y)&&(s.polygonOffset(dt,Y),D=dt,F=Y)):Rt(s.POLYGON_OFFSET_FILL)}function Et(O){O?rt(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function R(O){O===void 0&&(O=s.TEXTURE0+H-1),nt!==O&&(s.activeTexture(O),nt=O)}function w(O,dt,Y){Y===void 0&&(nt===null?Y=s.TEXTURE0+H-1:Y=nt);let tt=ct[Y];tt===void 0&&(tt={type:void 0,texture:void 0},ct[Y]=tt),(tt.type!==O||tt.texture!==dt)&&(nt!==Y&&(s.activeTexture(Y),nt=Y),s.bindTexture(O,dt||st[O]),tt.type=O,tt.texture=dt)}function G(){const O=ct[nt];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function St(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qt(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(O){Jt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Jt.copy(O))}function wt(O){J.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),J.copy(O))}function Kt(O,dt){let Y=c.get(dt);Y===void 0&&(Y=new WeakMap,c.set(dt,Y));let tt=Y.get(O);tt===void 0&&(tt=s.getUniformBlockIndex(dt,O.name),Y.set(O,tt))}function Vt(O,dt){const tt=c.get(dt).get(O);l.get(dt)!==tt&&(s.uniformBlockBinding(dt,tt,O.__bindingPointIndex),l.set(dt,tt))}function de(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},nt=null,ct={},u={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,x=null,S=null,M=null,U=null,C=null,T=new Xt(0,0,0),I=0,y=!1,v=null,A=null,N=null,D=null,F=null,Jt.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Rt,bindFramebuffer:It,drawBuffers:Ft,useProgram:ge,setBlending:P,setMaterial:Pt,setFlipSided:bt,setCullFace:Ut,setLineWidth:xt,setPolygonOffset:qt,setScissorTest:Et,activeTexture:R,bindTexture:w,unbindTexture:G,compressedTexImage2D:Q,compressedTexImage3D:K,texImage2D:yt,texImage3D:Dt,updateUBOMapping:Kt,uniformBlockBinding:Vt,texStorage2D:Qt,texStorage3D:ot,texSubImage2D:$,texSubImage3D:St,compressedTexSubImage2D:lt,compressedTexSubImage3D:Mt,scissor:Nt,viewport:wt,reset:de}}function hl(s,t,e,n){const i=Mm(n);switch(e){case Nl:return s*t;case Ol:return s*t;case Bl:return s*t*2;case zl:return s*t/i.components*i.byteLength;case Wo:return s*t/i.components*i.byteLength;case kl:return s*t*2/i.components*i.byteLength;case Xo:return s*t*2/i.components*i.byteLength;case Fl:return s*t*3/i.components*i.byteLength;case en:return s*t*4/i.components*i.byteLength;case qo:return s*t*4/i.components*i.byteLength;case Vs:case Ws:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xs:case qs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ao:case co:return Math.max(s,16)*Math.max(t,8)/4;case oo:case lo:return Math.max(s,8)*Math.max(t,8)/2;case ho:case uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case vo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case xo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case yo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case So:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case bo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case To:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case $s:case Co:case Ro:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Gl:case Po:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Lo:case Io:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mm(s){switch(s){case bn:case Il:return{byteLength:1,components:1};case ns:case Ul:case rs:return{byteLength:2,components:1};case Ho:case Vo:return{byteLength:2,components:4};case ni:case Go:case Mn:return{byteLength:4,components:1};case Dl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function ym(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap;let u;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return m?new OffscreenCanvas(R,w):js("canvas")}function _(R,w,G){let Q=1;const K=Et(R);if((K.width>G||K.height>G)&&(Q=G/Math.max(K.width,K.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const $=Math.floor(Q*K.width),St=Math.floor(Q*K.height);u===void 0&&(u=g($,St));const lt=w?g($,St):u;return lt.width=$,lt.height=St,lt.getContext("2d").drawImage(R,0,0,$,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+$+"x"+St+")."),lt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function p(R){return R.generateMipmaps}function d(R){s.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(R,w,G,Q,K=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=w;if(w===s.RED&&(G===s.FLOAT&&($=s.R32F),G===s.HALF_FLOAT&&($=s.R16F),G===s.UNSIGNED_BYTE&&($=s.R8)),w===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.R8UI),G===s.UNSIGNED_SHORT&&($=s.R16UI),G===s.UNSIGNED_INT&&($=s.R32UI),G===s.BYTE&&($=s.R8I),G===s.SHORT&&($=s.R16I),G===s.INT&&($=s.R32I)),w===s.RG&&(G===s.FLOAT&&($=s.RG32F),G===s.HALF_FLOAT&&($=s.RG16F),G===s.UNSIGNED_BYTE&&($=s.RG8)),w===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RG8UI),G===s.UNSIGNED_SHORT&&($=s.RG16UI),G===s.UNSIGNED_INT&&($=s.RG32UI),G===s.BYTE&&($=s.RG8I),G===s.SHORT&&($=s.RG16I),G===s.INT&&($=s.RG32I)),w===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGB8UI),G===s.UNSIGNED_SHORT&&($=s.RGB16UI),G===s.UNSIGNED_INT&&($=s.RGB32UI),G===s.BYTE&&($=s.RGB8I),G===s.SHORT&&($=s.RGB16I),G===s.INT&&($=s.RGB32I)),w===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGBA8UI),G===s.UNSIGNED_SHORT&&($=s.RGBA16UI),G===s.UNSIGNED_INT&&($=s.RGBA32UI),G===s.BYTE&&($=s.RGBA8I),G===s.SHORT&&($=s.RGBA16I),G===s.INT&&($=s.RGBA32I)),w===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),w===s.RGBA){const St=K?er:te.getTransfer(Q);G===s.FLOAT&&($=s.RGBA32F),G===s.HALF_FLOAT&&($=s.RGBA16F),G===s.UNSIGNED_BYTE&&($=St===ae?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function M(R,w){let G;return R?w===null||w===ni||w===Ii?G=s.DEPTH24_STENCIL8:w===Mn?G=s.DEPTH32F_STENCIL8:w===ns&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ni||w===Ii?G=s.DEPTH_COMPONENT24:w===Mn?G=s.DEPTH_COMPONENT32F:w===ns&&(G=s.DEPTH_COMPONENT16),G}function U(R,w){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==nn&&R.minFilter!==ln?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){const w=R.target;w.removeEventListener("dispose",C),I(w),w.isVideoTexture&&h.delete(w)}function T(R){const w=R.target;w.removeEventListener("dispose",T),v(w)}function I(R){const w=n.get(R);if(w.__webglInit===void 0)return;const G=R.source,Q=f.get(G);if(Q){const K=Q[w.__cacheKey];K.usedTimes--,K.usedTimes===0&&y(R),Object.keys(Q).length===0&&f.delete(G)}n.remove(R)}function y(R){const w=n.get(R);s.deleteTexture(w.__webglTexture);const G=R.source,Q=f.get(G);delete Q[w.__cacheKey],o.memory.textures--}function v(R){const w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let K=0;K<w.__webglFramebuffer[Q].length;K++)s.deleteFramebuffer(w.__webglFramebuffer[Q][K]);else s.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)s.deleteFramebuffer(w.__webglFramebuffer[Q]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=R.textures;for(let Q=0,K=G.length;Q<K;Q++){const $=n.get(G[Q]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(G[Q])}n.remove(R)}let A=0;function N(){A=0}function D(){const R=A;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),A+=1,R}function F(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function H(R,w){const G=n.get(R);if(R.isVideoTexture&&xt(R),R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){const Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(G,R,w);return}}e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+w)}function W(R,w){const G=n.get(R);if(R.version>0&&G.__version!==R.version){J(G,R,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+w)}function Z(R,w){const G=n.get(R);if(R.version>0&&G.__version!==R.version){J(G,R,w);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+w)}function V(R,w){const G=n.get(R);if(R.version>0&&G.__version!==R.version){j(G,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+w)}const nt={[es]:s.REPEAT,[Kn]:s.CLAMP_TO_EDGE,[ro]:s.MIRRORED_REPEAT},ct={[nn]:s.NEAREST,[qc]:s.NEAREST_MIPMAP_NEAREST,[hs]:s.NEAREST_MIPMAP_LINEAR,[ln]:s.LINEAR,[ar]:s.LINEAR_MIPMAP_NEAREST,[Qn]:s.LINEAR_MIPMAP_LINEAR},vt={[jc]:s.NEVER,[nh]:s.ALWAYS,[Jc]:s.LESS,[Vl]:s.LEQUAL,[Kc]:s.EQUAL,[eh]:s.GEQUAL,[Qc]:s.GREATER,[th]:s.NOTEQUAL};function Ht(R,w){if(w.type===Mn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ln||w.magFilter===ar||w.magFilter===hs||w.magFilter===Qn||w.minFilter===ln||w.minFilter===ar||w.minFilter===hs||w.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,nt[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,nt[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,nt[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ct[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ct[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,vt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===nn||w.minFilter!==hs&&w.minFilter!==Qn||w.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Jt(R,w){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",C));const Q=w.source;let K=f.get(Q);K===void 0&&(K={},f.set(Q,K));const $=F(w);if($!==R.__cacheKey){K[$]===void 0&&(K[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),K[$].usedTimes++;const St=K[R.__cacheKey];St!==void 0&&(K[R.__cacheKey].usedTimes--,St.usedTimes===0&&y(w)),R.__cacheKey=$,R.__webglTexture=K[$].texture}return G}function J(R,w,G){let Q=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=s.TEXTURE_3D);const K=Jt(R,w),$=w.source;e.bindTexture(Q,R.__webglTexture,s.TEXTURE0+G);const St=n.get($);if($.version!==St.__version||K===!0){e.activeTexture(s.TEXTURE0+G);const lt=te.getPrimaries(te.workingColorSpace),Mt=w.colorSpace===Fn?null:te.getPrimaries(w.colorSpace),Qt=w.colorSpace===Fn||lt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ot=_(w.image,!1,i.maxTextureSize);ot=qt(w,ot);const yt=r.convert(w.format,w.colorSpace),Dt=r.convert(w.type);let Nt=S(w.internalFormat,yt,Dt,w.colorSpace,w.isVideoTexture);Ht(Q,w);let wt;const Kt=w.mipmaps,Vt=w.isVideoTexture!==!0,de=St.__version===void 0||K===!0,O=$.dataReady,dt=U(w,ot);if(w.isDepthTexture)Nt=M(w.format===Ui,w.type),de&&(Vt?e.texStorage2D(s.TEXTURE_2D,1,Nt,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,Nt,ot.width,ot.height,0,yt,Dt,null));else if(w.isDataTexture)if(Kt.length>0){Vt&&de&&e.texStorage2D(s.TEXTURE_2D,dt,Nt,Kt[0].width,Kt[0].height);for(let Y=0,tt=Kt.length;Y<tt;Y++)wt=Kt[Y],Vt?O&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,wt.width,wt.height,yt,Dt,wt.data):e.texImage2D(s.TEXTURE_2D,Y,Nt,wt.width,wt.height,0,yt,Dt,wt.data);w.generateMipmaps=!1}else Vt?(de&&e.texStorage2D(s.TEXTURE_2D,dt,Nt,ot.width,ot.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot.width,ot.height,yt,Dt,ot.data)):e.texImage2D(s.TEXTURE_2D,0,Nt,ot.width,ot.height,0,yt,Dt,ot.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Vt&&de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,Nt,Kt[0].width,Kt[0].height,ot.depth);for(let Y=0,tt=Kt.length;Y<tt;Y++)if(wt=Kt[Y],w.format!==en)if(yt!==null)if(Vt){if(O)if(w.layerUpdates.size>0){const gt=hl(wt.width,wt.height,w.format,w.type);for(const ft of w.layerUpdates){const zt=wt.data.subarray(ft*gt/wt.data.BYTES_PER_ELEMENT,(ft+1)*gt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,ft,wt.width,wt.height,1,yt,zt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,ot.depth,yt,wt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,Nt,wt.width,wt.height,ot.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,ot.depth,yt,Dt,wt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Y,Nt,wt.width,wt.height,ot.depth,0,yt,Dt,wt.data)}else{Vt&&de&&e.texStorage2D(s.TEXTURE_2D,dt,Nt,Kt[0].width,Kt[0].height);for(let Y=0,tt=Kt.length;Y<tt;Y++)wt=Kt[Y],w.format!==en?yt!==null?Vt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,wt.width,wt.height,yt,wt.data):e.compressedTexImage2D(s.TEXTURE_2D,Y,Nt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?O&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,wt.width,wt.height,yt,Dt,wt.data):e.texImage2D(s.TEXTURE_2D,Y,Nt,wt.width,wt.height,0,yt,Dt,wt.data)}else if(w.isDataArrayTexture)if(Vt){if(de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,Nt,ot.width,ot.height,ot.depth),O)if(w.layerUpdates.size>0){const Y=hl(ot.width,ot.height,w.format,w.type);for(const tt of w.layerUpdates){const gt=ot.data.subarray(tt*Y/ot.data.BYTES_PER_ELEMENT,(tt+1)*Y/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,ot.width,ot.height,1,yt,Dt,gt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,yt,Dt,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Nt,ot.width,ot.height,ot.depth,0,yt,Dt,ot.data);else if(w.isData3DTexture)Vt?(de&&e.texStorage3D(s.TEXTURE_3D,dt,Nt,ot.width,ot.height,ot.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,yt,Dt,ot.data)):e.texImage3D(s.TEXTURE_3D,0,Nt,ot.width,ot.height,ot.depth,0,yt,Dt,ot.data);else if(w.isFramebufferTexture){if(de)if(Vt)e.texStorage2D(s.TEXTURE_2D,dt,Nt,ot.width,ot.height);else{let Y=ot.width,tt=ot.height;for(let gt=0;gt<dt;gt++)e.texImage2D(s.TEXTURE_2D,gt,Nt,Y,tt,0,yt,Dt,null),Y>>=1,tt>>=1}}else if(Kt.length>0){if(Vt&&de){const Y=Et(Kt[0]);e.texStorage2D(s.TEXTURE_2D,dt,Nt,Y.width,Y.height)}for(let Y=0,tt=Kt.length;Y<tt;Y++)wt=Kt[Y],Vt?O&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,yt,Dt,wt):e.texImage2D(s.TEXTURE_2D,Y,Nt,yt,Dt,wt);w.generateMipmaps=!1}else if(Vt){if(de){const Y=Et(ot);e.texStorage2D(s.TEXTURE_2D,dt,Nt,Y.width,Y.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,Dt,ot)}else e.texImage2D(s.TEXTURE_2D,0,Nt,yt,Dt,ot);p(w)&&d(Q),St.__version=$.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function j(R,w,G){if(w.image.length!==6)return;const Q=Jt(R,w),K=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+G);const $=n.get(K);if(K.version!==$.__version||Q===!0){e.activeTexture(s.TEXTURE0+G);const St=te.getPrimaries(te.workingColorSpace),lt=w.colorSpace===Fn?null:te.getPrimaries(w.colorSpace),Mt=w.colorSpace===Fn||St===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const Qt=w.isCompressedTexture||w.image[0].isCompressedTexture,ot=w.image[0]&&w.image[0].isDataTexture,yt=[];for(let tt=0;tt<6;tt++)!Qt&&!ot?yt[tt]=_(w.image[tt],!0,i.maxCubemapSize):yt[tt]=ot?w.image[tt].image:w.image[tt],yt[tt]=qt(w,yt[tt]);const Dt=yt[0],Nt=r.convert(w.format,w.colorSpace),wt=r.convert(w.type),Kt=S(w.internalFormat,Nt,wt,w.colorSpace),Vt=w.isVideoTexture!==!0,de=$.__version===void 0||Q===!0,O=K.dataReady;let dt=U(w,Dt);Ht(s.TEXTURE_CUBE_MAP,w);let Y;if(Qt){Vt&&de&&e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,Kt,Dt.width,Dt.height);for(let tt=0;tt<6;tt++){Y=yt[tt].mipmaps;for(let gt=0;gt<Y.length;gt++){const ft=Y[gt];w.format!==en?Nt!==null?Vt?O&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,0,0,ft.width,ft.height,Nt,ft.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,Kt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,0,0,ft.width,ft.height,Nt,wt,ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,Kt,ft.width,ft.height,0,Nt,wt,ft.data)}}}else{if(Y=w.mipmaps,Vt&&de){Y.length>0&&dt++;const tt=Et(yt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,Kt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ot){Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,yt[tt].width,yt[tt].height,Nt,wt,yt[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Kt,yt[tt].width,yt[tt].height,0,Nt,wt,yt[tt].data);for(let gt=0;gt<Y.length;gt++){const zt=Y[gt].image[tt].image;Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,0,0,zt.width,zt.height,Nt,wt,zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,Kt,zt.width,zt.height,0,Nt,wt,zt.data)}}else{Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Nt,wt,yt[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Kt,Nt,wt,yt[tt]);for(let gt=0;gt<Y.length;gt++){const ft=Y[gt];Vt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,0,0,Nt,wt,ft.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,Kt,Nt,wt,ft.image[tt])}}}p(w)&&d(s.TEXTURE_CUBE_MAP),$.__version=K.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function st(R,w,G,Q,K,$){const St=r.convert(G.format,G.colorSpace),lt=r.convert(G.type),Mt=S(G.internalFormat,St,lt,G.colorSpace),Qt=n.get(w),ot=n.get(G);if(ot.__renderTarget=w,!Qt.__hasExternalTextures){const yt=Math.max(1,w.width>>$),Dt=Math.max(1,w.height>>$);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?e.texImage3D(K,$,Mt,yt,Dt,w.depth,0,St,lt,null):e.texImage2D(K,$,Mt,yt,Dt,0,St,lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),Ut(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,K,ot.__webglTexture,0,bt(w)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,K,ot.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(R,w,G){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){const Q=w.depthTexture,K=Q&&Q.isDepthTexture?Q.type:null,$=M(w.stencilBuffer,K),St=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=bt(w);Ut(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,$,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,$,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,$,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,R)}else{const Q=w.textures;for(let K=0;K<Q.length;K++){const $=Q[K],St=r.convert($.format,$.colorSpace),lt=r.convert($.type),Mt=S($.internalFormat,St,lt,$.colorSpace),Qt=bt(w);G&&Ut(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Qt,Mt,w.width,w.height):Ut(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Qt,Mt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);const K=Q.__webglTexture,$=bt(w);if(w.depthTexture.format===Ti)Ut(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(w.depthTexture.format===Ui)Ut(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function It(R){const w=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const Q=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){const K=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",K)};Q.addEventListener("dispose",K),w.__depthDisposeCallback=K}w.__boundDepthTexture=Q}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Rt(w.__webglFramebuffer,R)}else if(G){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=s.createRenderbuffer(),rt(w.__webglDepthbuffer[Q],R,!1);else{const K=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),rt(w.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,K)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(R,w,G){const Q=n.get(R);w!==void 0&&st(Q.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&It(R)}function ge(R){const w=R.texture,G=n.get(R),Q=n.get(w);R.addEventListener("dispose",T);const K=R.textures,$=R.isWebGLCubeRenderTarget===!0,St=K.length>1;if(St||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=w.version,o.memory.textures++),$){G.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[lt]=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)G.__webglFramebuffer[lt][Mt]=s.createFramebuffer()}else G.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let lt=0;lt<w.mipmaps.length;lt++)G.__webglFramebuffer[lt]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(St)for(let lt=0,Mt=K.length;lt<Mt;lt++){const Qt=n.get(K[lt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&Ut(R)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let lt=0;lt<K.length;lt++){const Mt=K[lt];G.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[lt]);const Qt=r.convert(Mt.format,Mt.colorSpace),ot=r.convert(Mt.type),yt=S(Mt.internalFormat,Qt,ot,Mt.colorSpace,R.isXRRenderTarget===!0),Dt=bt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt,yt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,G.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),Ht(s.TEXTURE_CUBE_MAP,w);for(let lt=0;lt<6;lt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)st(G.__webglFramebuffer[lt][Mt],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Mt);else st(G.__webglFramebuffer[lt],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);p(w)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let lt=0,Mt=K.length;lt<Mt;lt++){const Qt=K[lt],ot=n.get(Qt);e.bindTexture(s.TEXTURE_2D,ot.__webglTexture),Ht(s.TEXTURE_2D,Qt),st(G.__webglFramebuffer,R,Qt,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,0),p(Qt)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,Q.__webglTexture),Ht(lt,w),w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)st(G.__webglFramebuffer[Mt],R,w,s.COLOR_ATTACHMENT0,lt,Mt);else st(G.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,lt,0);p(w)&&d(lt),e.unbindTexture()}R.depthBuffer&&It(R)}function Zt(R){const w=R.textures;for(let G=0,Q=w.length;G<Q;G++){const K=w[G];if(p(K)){const $=x(R),St=n.get(K).__webglTexture;e.bindTexture($,St),d($),e.unbindTexture()}}}const et=[],P=[];function Pt(R){if(R.samples>0){if(Ut(R)===!1){const w=R.textures,G=R.width,Q=R.height;let K=s.COLOR_BUFFER_BIT;const $=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=n.get(R),lt=w.length>1;if(lt)for(let Mt=0;Mt<w.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Mt=0;Mt<w.length;Mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);const Qt=n.get(w[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qt,0)}s.blitFramebuffer(0,0,G,Q,0,0,G,Q,K,s.NEAREST),l===!0&&(et.length=0,P.length=0,et.push(s.COLOR_ATTACHMENT0+Mt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(et.push($),P.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let Mt=0;Mt<w.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);const Qt=n.get(w[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,Qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function bt(R){return Math.min(i.maxSamples,R.samples)}function Ut(R){const w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function xt(R){const w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function qt(R,w){const G=R.colorSpace,Q=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Ni&&G!==Fn&&(te.getTransfer(G)===ae?(Q!==en||K!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function Et(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=W,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=Ft,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Ut}function wm(s,t){function e(n,i=Fn){let r;const o=te.getTransfer(i);if(n===bn)return s.UNSIGNED_BYTE;if(n===Ho)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Dl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Il)return s.BYTE;if(n===Ul)return s.SHORT;if(n===ns)return s.UNSIGNED_SHORT;if(n===Go)return s.INT;if(n===ni)return s.UNSIGNED_INT;if(n===Mn)return s.FLOAT;if(n===rs)return s.HALF_FLOAT;if(n===Nl)return s.ALPHA;if(n===Fl)return s.RGB;if(n===en)return s.RGBA;if(n===Ol)return s.LUMINANCE;if(n===Bl)return s.LUMINANCE_ALPHA;if(n===Ti)return s.DEPTH_COMPONENT;if(n===Ui)return s.DEPTH_STENCIL;if(n===zl)return s.RED;if(n===Wo)return s.RED_INTEGER;if(n===kl)return s.RG;if(n===Xo)return s.RG_INTEGER;if(n===qo)return s.RGBA_INTEGER;if(n===Vs||n===Ws||n===Xs||n===qs)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oo||n===ao||n===lo||n===co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===po||n===mo||n===go||n===_o||n===vo||n===xo||n===Mo||n===yo||n===wo||n===So||n===bo||n===Eo||n===To||n===Ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===po)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===So)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===To)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ao)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$s||n===Co||n===Ro)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$s)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Po||n===Lo||n===Io)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$s)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ii?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class Sm extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Yt extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bm={type:"move"};class Dr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),d=this._getHandJoint(c,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Em=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Am{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new De,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new En({vertexShader:Em,fragmentShader:Tm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new E(new Be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cm extends Fi{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,g=null;const _=new Am,p=e.getContextAttributes();let d=null,x=null;const S=[],M=[],U=new mt;let C=null;const T=new He;T.viewport=new le;const I=new He;I.viewport=new le;const y=[T,I],v=new Sm;let A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let j=S[J];return j===void 0&&(j=new Dr,S[J]=j),j.getTargetRaySpace()},this.getControllerGrip=function(J){let j=S[J];return j===void 0&&(j=new Dr,S[J]=j),j.getGripSpace()},this.getHand=function(J){let j=S[J];return j===void 0&&(j=new Dr,S[J]=j),j.getHandSpace()};function D(J){const j=M.indexOf(J.inputSource);if(j===-1)return;const st=S[j];st!==void 0&&(st.update(J.inputSource,J.frame,c||o),st.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",H);for(let J=0;J<S.length;J++){const j=M[J];j!==null&&(M[J]=null,S[J].disconnect(j))}A=null,N=null,_.reset(),t.setRenderTarget(d),m=null,f=null,u=null,i=null,x=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(d=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",F),i.addEventListener("inputsourceschange",H),p.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(U),i.renderState.layers===void 0){const j={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,e,j),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new ii(m.framebufferWidth,m.framebufferHeight,{format:en,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let j=null,st=null,rt=null;p.depth&&(rt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=p.stencil?Ui:Ti,st=p.stencil?Ii:ni);const Rt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Rt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new ii(f.textureWidth,f.textureHeight,{format:en,type:bn,depthTexture:new ec(f.textureWidth,f.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(J){for(let j=0;j<J.removed.length;j++){const st=J.removed[j],rt=M.indexOf(st);rt>=0&&(M[rt]=null,S[rt].disconnect(st))}for(let j=0;j<J.added.length;j++){const st=J.added[j];let rt=M.indexOf(st);if(rt===-1){for(let It=0;It<S.length;It++)if(It>=M.length){M.push(st),rt=It;break}else if(M[It]===null){M[It]=st,rt=It;break}if(rt===-1)break}const Rt=S[rt];Rt&&Rt.connect(st)}}const W=new L,Z=new L;function V(J,j,st){W.setFromMatrixPosition(j.matrixWorld),Z.setFromMatrixPosition(st.matrixWorld);const rt=W.distanceTo(Z),Rt=j.projectionMatrix.elements,It=st.projectionMatrix.elements,Ft=Rt[14]/(Rt[10]-1),ge=Rt[14]/(Rt[10]+1),Zt=(Rt[9]+1)/Rt[5],et=(Rt[9]-1)/Rt[5],P=(Rt[8]-1)/Rt[0],Pt=(It[8]+1)/It[0],bt=Ft*P,Ut=Ft*Pt,xt=rt/(-P+Pt),qt=xt*-P;if(j.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(qt),J.translateZ(xt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Rt[10]===-1)J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Et=Ft+xt,R=ge+xt,w=bt-qt,G=Ut+(rt-qt),Q=Zt*ge/R*Et,K=et*ge/R*Et;J.projectionMatrix.makePerspective(w,G,Q,K,Et,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function nt(J,j){j===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(j.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let j=J.near,st=J.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(st=_.depthFar)),v.near=I.near=T.near=j,v.far=I.far=T.far=st,(A!==v.near||N!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),A=v.near,N=v.far),T.layers.mask=J.layers.mask|2,I.layers.mask=J.layers.mask|4,v.layers.mask=T.layers.mask|I.layers.mask;const rt=J.parent,Rt=v.cameras;nt(v,rt);for(let It=0;It<Rt.length;It++)nt(Rt[It],rt);Rt.length===2?V(v,T,I):v.projectionMatrix.copy(T.projectionMatrix),ct(J,v,rt)};function ct(J,j,st){st===null?J.matrix.copy(j.matrixWorld):(J.matrix.copy(st.matrixWorld),J.matrix.invert(),J.matrix.multiply(j.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=is*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let vt=null;function Ht(J,j){if(h=j.getViewerPose(c||o),g=j,h!==null){const st=h.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let rt=!1;st.length!==v.cameras.length&&(v.cameras.length=0,rt=!0);for(let It=0;It<st.length;It++){const Ft=st[It];let ge=null;if(m!==null)ge=m.getViewport(Ft);else{const et=u.getViewSubImage(f,Ft);ge=et.viewport,It===0&&(t.setRenderTargetTextures(x,et.colorTexture,f.ignoreDepthValues?void 0:et.depthStencilTexture),t.setRenderTarget(x))}let Zt=y[It];Zt===void 0&&(Zt=new He,Zt.layers.enable(It),Zt.viewport=new le,y[It]=Zt),Zt.matrix.fromArray(Ft.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Ft.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ge.x,ge.y,ge.width,ge.height),It===0&&(v.matrix.copy(Zt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),rt===!0&&v.cameras.push(Zt)}const Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const It=u.getDepthInformation(st[0]);It&&It.isValid&&It.texture&&_.init(t,It,i.renderState)}}for(let st=0;st<S.length;st++){const rt=M[st],Rt=S[st];rt!==null&&Rt!==void 0&&Rt.update(rt,j,c||o)}vt&&vt(J,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const Jt=new Ql;Jt.setAnimationLoop(Ht),this.setAnimationLoop=function(J){vt=J},this.dispose=function(){}}}const $n=new cn,Rm=new he;function Pm(s,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,jl(s)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,x,S,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,M)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),_(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,x,S):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Re&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Re&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const x=t.get(d),S=x.envMap,M=x.envMapRotation;S&&(p.envMap.value=S,$n.copy(M),$n.x*=-1,$n.y*=-1,$n.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),p.envMapRotation.value.setFromMatrix4(Rm.makeRotationFromEuler($n)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,x,S){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*x,p.scale.value=S*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,x){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Re&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){const x=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Lm(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){const M=S.program;n.uniformBlockBinding(x,M)}function c(x,S){let M=i[x.id];M===void 0&&(g(x),M=h(x),i[x.id]=M,x.addEventListener("dispose",p));const U=S.program;n.updateUBOMapping(x,U);const C=t.render.frame;r[x.id]!==C&&(f(x),r[x.id]=C)}function h(x){const S=u();x.__bindingPointIndex=S;const M=s.createBuffer(),U=x.__size,C=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,U,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,M),M}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const S=i[x.id],M=x.uniforms,U=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let C=0,T=M.length;C<T;C++){const I=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,v=I.length;y<v;y++){const A=I[y];if(m(A,C,y,U)===!0){const N=A.__offset,D=Array.isArray(A.value)?A.value:[A.value];let F=0;for(let H=0;H<D.length;H++){const W=D[H],Z=_(W);typeof W=="number"||typeof W=="boolean"?(A.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,N+F,A.__data)):W.isMatrix3?(A.__data[0]=W.elements[0],A.__data[1]=W.elements[1],A.__data[2]=W.elements[2],A.__data[3]=0,A.__data[4]=W.elements[3],A.__data[5]=W.elements[4],A.__data[6]=W.elements[5],A.__data[7]=0,A.__data[8]=W.elements[6],A.__data[9]=W.elements[7],A.__data[10]=W.elements[8],A.__data[11]=0):(W.toArray(A.__data,F),F+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(x,S,M,U){const C=x.value,T=S+"_"+M;if(U[T]===void 0)return typeof C=="number"||typeof C=="boolean"?U[T]=C:U[T]=C.clone(),!0;{const I=U[T];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return U[T]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function g(x){const S=x.uniforms;let M=0;const U=16;for(let T=0,I=S.length;T<I;T++){const y=Array.isArray(S[T])?S[T]:[S[T]];for(let v=0,A=y.length;v<A;v++){const N=y[v],D=Array.isArray(N.value)?N.value:[N.value];for(let F=0,H=D.length;F<H;F++){const W=D[F],Z=_(W),V=M%U,nt=V%Z.boundary,ct=V+nt;M+=nt,ct!==0&&U-ct<Z.storage&&(M+=U-ct),N.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=Z.storage}}}const C=M%U;return C>0&&(M+=U-C),x.__size=M,x.__cache={},this}function _(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function p(x){const S=x.target;S.removeEventListener("dispose",p);const M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function d(){for(const x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:l,update:c,dispose:d}}class Im{constructor(t={}){const{canvas:e=xh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,d=null;const x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this.toneMapping=zn,this.toneMappingExposure=1;const M=this;let U=!1,C=0,T=0,I=null,y=-1,v=null;const A=new le,N=new le;let D=null;const F=new Xt(0);let H=0,W=e.width,Z=e.height,V=1,nt=null,ct=null;const vt=new le(0,0,W,Z),Ht=new le(0,0,W,Z);let Jt=!1;const J=new jo;let j=!1,st=!1;const rt=new he,Rt=new he,It=new L,Ft=new le,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function et(){return I===null?V:1}let P=n;function Pt(b,B){return e.getContext(b,B)}try{const b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ko}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),P===null){const B="webgl2";if(P=Pt(B,b),P===null)throw Pt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let bt,Ut,xt,qt,Et,R,w,G,Q,K,$,St,lt,Mt,Qt,ot,yt,Dt,Nt,wt,Kt,Vt,de,O;function dt(){bt=new Of(P),bt.init(),Vt=new wm(P,bt),Ut=new Lf(P,bt,t,Vt),xt=new xm(P,bt),Ut.reverseDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),qt=new kf(P),Et=new sm,R=new ym(P,bt,xt,Et,Ut,Vt,qt),w=new Uf(M),G=new Ff(M),Q=new qh(P),de=new Rf(P,Q),K=new Bf(P,Q,qt,de),$=new Hf(P,K,Q,qt),Nt=new Gf(P,Ut,R),ot=new If(Et),St=new im(M,w,G,bt,Ut,de,ot),lt=new Pm(M,Et),Mt=new om,Qt=new um(bt),Dt=new Cf(M,w,G,xt,$,m,l),yt=new _m(M,$,Ut),O=new Lm(P,qt,Ut,xt),wt=new Pf(P,bt,qt),Kt=new zf(P,bt,qt),qt.programs=St.programs,M.capabilities=Ut,M.extensions=bt,M.properties=Et,M.renderLists=Mt,M.shadowMap=yt,M.state=xt,M.info=qt}dt();const Y=new Cm(M,P);this.xr=Y,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const b=bt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=bt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(W,Z,!1))},this.getSize=function(b){return b.set(W,Z)},this.setSize=function(b,B,X=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,Z=B,e.width=Math.floor(b*V),e.height=Math.floor(B*V),X===!0&&(e.style.width=b+"px",e.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(W*V,Z*V).floor()},this.setDrawingBufferSize=function(b,B,X){W=b,Z=B,V=X,e.width=Math.floor(b*X),e.height=Math.floor(B*X),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(A)},this.getViewport=function(b){return b.copy(vt)},this.setViewport=function(b,B,X,q){b.isVector4?vt.set(b.x,b.y,b.z,b.w):vt.set(b,B,X,q),xt.viewport(A.copy(vt).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(Ht)},this.setScissor=function(b,B,X,q){b.isVector4?Ht.set(b.x,b.y,b.z,b.w):Ht.set(b,B,X,q),xt.scissor(N.copy(Ht).multiplyScalar(V).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(b){xt.setScissorTest(Jt=b)},this.setOpaqueSort=function(b){nt=b},this.setTransparentSort=function(b){ct=b},this.getClearColor=function(b){return b.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(b=!0,B=!0,X=!0){let q=0;if(b){let z=!1;if(I!==null){const at=I.texture.format;z=at===qo||at===Xo||at===Wo}if(z){const at=I.texture.type,pt=at===bn||at===ni||at===ns||at===Ii||at===Ho||at===Vo,Tt=Dt.getClearColor(),At=Dt.getClearAlpha(),Ot=Tt.r,kt=Tt.g,Ct=Tt.b;pt?(g[0]=Ot,g[1]=kt,g[2]=Ct,g[3]=At,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Ot,_[1]=kt,_[2]=Ct,_[3]=At,P.clearBufferiv(P.COLOR,0,_))}else q|=P.COLOR_BUFFER_BIT}B&&(q|=P.DEPTH_BUFFER_BIT),X&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Mt.dispose(),Qt.dispose(),Et.dispose(),w.dispose(),G.dispose(),$.dispose(),de.dispose(),O.dispose(),St.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",sa),Y.removeEventListener("sessionend",ra),Gn.stop()};function tt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const b=qt.autoReset,B=yt.enabled,X=yt.autoUpdate,q=yt.needsUpdate,z=yt.type;dt(),qt.autoReset=b,yt.enabled=B,yt.autoUpdate=X,yt.needsUpdate=q,yt.type=z}function ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function zt(b){const B=b.target;B.removeEventListener("dispose",zt),_e(B)}function _e(b){Ee(b),Et.remove(b)}function Ee(b){const B=Et.get(b).programs;B!==void 0&&(B.forEach(function(X){St.releaseProgram(X)}),b.isShaderMaterial&&St.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,X,q,z,at){B===null&&(B=ge);const pt=z.isMesh&&z.matrixWorld.determinant()<0,Tt=mc(b,B,X,q,z);xt.setMaterial(q,pt);let At=X.index,Ot=1;if(q.wireframe===!0){if(At=K.getWireframeAttribute(X),At===void 0)return;Ot=2}const kt=X.drawRange,Ct=X.attributes.position;let ee=kt.start*Ot,ue=(kt.start+kt.count)*Ot;at!==null&&(ee=Math.max(ee,at.start*Ot),ue=Math.min(ue,(at.start+at.count)*Ot)),At!==null?(ee=Math.max(ee,0),ue=Math.min(ue,At.count)):Ct!=null&&(ee=Math.max(ee,0),ue=Math.min(ue,Ct.count));const fe=ue-ee;if(fe<0||fe===1/0)return;de.setup(z,q,Tt,X,At);let Ne,ne=wt;if(At!==null&&(Ne=Q.get(At),ne=Kt,ne.setIndex(Ne)),z.isMesh)q.wireframe===!0?(xt.setLineWidth(q.wireframeLinewidth*et()),ne.setMode(P.LINES)):ne.setMode(P.TRIANGLES);else if(z.isLine){let Lt=q.linewidth;Lt===void 0&&(Lt=1),xt.setLineWidth(Lt*et()),z.isLineSegments?ne.setMode(P.LINES):z.isLineLoop?ne.setMode(P.LINE_LOOP):ne.setMode(P.LINE_STRIP)}else z.isPoints?ne.setMode(P.POINTS):z.isSprite&&ne.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ne.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(bt.get("WEBGL_multi_draw"))ne.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Lt=z._multiDrawStarts,un=z._multiDrawCounts,ie=z._multiDrawCount,Ye=At?Q.get(At).bytesPerElement:1,ri=Et.get(q).currentProgram.getUniforms();for(let ze=0;ze<ie;ze++)ri.setValue(P,"_gl_DrawID",ze),ne.render(Lt[ze]/Ye,un[ze])}else if(z.isInstancedMesh)ne.renderInstances(ee,fe,z.count);else if(X.isInstancedBufferGeometry){const Lt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,un=Math.min(X.instanceCount,Lt);ne.renderInstances(ee,fe,un)}else ne.render(ee,fe)};function re(b,B,X){b.transparent===!0&&b.side===xe&&b.forceSinglePass===!1?(b.side=Re,b.needsUpdate=!0,cs(b,B,X),b.side=kn,b.needsUpdate=!0,cs(b,B,X),b.side=xe):cs(b,B,X)}this.compile=function(b,B,X=null){X===null&&(X=b),d=Qt.get(X),d.init(B),S.push(d),X.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),b!==X&&b.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights();const q=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const at=z.material;if(at)if(Array.isArray(at))for(let pt=0;pt<at.length;pt++){const Tt=at[pt];re(Tt,X,z),q.add(Tt)}else re(at,X,z),q.add(at)}),S.pop(),d=null,q},this.compileAsync=function(b,B,X=null){const q=this.compile(b,B,X);return new Promise(z=>{function at(){if(q.forEach(function(pt){Et.get(pt).currentProgram.isReady()&&q.delete(pt)}),q.size===0){z(b);return}setTimeout(at,10)}bt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let $e=null;function dn(b){$e&&$e(b)}function sa(){Gn.stop()}function ra(){Gn.start()}const Gn=new Ql;Gn.setAnimationLoop(dn),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(b){$e=b,Y.setAnimationLoop(b),b===null?Gn.stop():Gn.start()},Y.addEventListener("sessionstart",sa),Y.addEventListener("sessionend",ra),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(B),B=Y.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,B,I),d=Qt.get(b,S.length),d.init(B),S.push(d),Rt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),J.setFromProjectionMatrix(Rt),st=this.localClippingEnabled,j=ot.init(this.clippingPlanes,st),p=Mt.get(b,x.length),p.init(),x.push(p),Y.enabled===!0&&Y.isPresenting===!0){const at=M.xr.getDepthSensingMesh();at!==null&&rr(at,B,-1/0,M.sortObjects)}rr(b,B,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(nt,ct),Zt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Zt&&Dt.addToRenderList(p,b),this.info.render.frame++,j===!0&&ot.beginShadows();const X=d.state.shadowsArray;yt.render(X,b,B),j===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=p.opaque,z=p.transmissive;if(d.setupLights(),B.isArrayCamera){const at=B.cameras;if(z.length>0)for(let pt=0,Tt=at.length;pt<Tt;pt++){const At=at[pt];aa(q,z,b,At)}Zt&&Dt.render(b);for(let pt=0,Tt=at.length;pt<Tt;pt++){const At=at[pt];oa(p,b,At,At.viewport)}}else z.length>0&&aa(q,z,b,B),Zt&&Dt.render(b),oa(p,b,B);I!==null&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(M,b,B),de.resetDefaultState(),y=-1,v=null,S.pop(),S.length>0?(d=S[S.length-1],j===!0&&ot.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function rr(b,B,X,q){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||J.intersectsSprite(b)){q&&Ft.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Rt);const pt=$.update(b),Tt=b.material;Tt.visible&&p.push(b,pt,Tt,X,Ft.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||J.intersectsObject(b))){const pt=$.update(b),Tt=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ft.copy(b.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ft.copy(pt.boundingSphere.center)),Ft.applyMatrix4(b.matrixWorld).applyMatrix4(Rt)),Array.isArray(Tt)){const At=pt.groups;for(let Ot=0,kt=At.length;Ot<kt;Ot++){const Ct=At[Ot],ee=Tt[Ct.materialIndex];ee&&ee.visible&&p.push(b,pt,ee,X,Ft.z,Ct)}}else Tt.visible&&p.push(b,pt,Tt,X,Ft.z,null)}}const at=b.children;for(let pt=0,Tt=at.length;pt<Tt;pt++)rr(at[pt],B,X,q)}function oa(b,B,X,q){const z=b.opaque,at=b.transmissive,pt=b.transparent;d.setupLightsView(X),j===!0&&ot.setGlobalState(M.clippingPlanes,X),q&&xt.viewport(A.copy(q)),z.length>0&&ls(z,B,X),at.length>0&&ls(at,B,X),pt.length>0&&ls(pt,B,X),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function aa(b,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new ii(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float")?rs:bn,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const at=d.state.transmissionRenderTarget[q.id],pt=q.viewport||A;at.setSize(pt.z,pt.w);const Tt=M.getRenderTarget();M.setRenderTarget(at),M.getClearColor(F),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),Zt&&Dt.render(X);const At=M.toneMapping;M.toneMapping=zn;const Ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),j===!0&&ot.setGlobalState(M.clippingPlanes,q),ls(b,X,q),R.updateMultisampleRenderTarget(at),R.updateRenderTargetMipmap(at),bt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Ct=0,ee=B.length;Ct<ee;Ct++){const ue=B[Ct],fe=ue.object,Ne=ue.geometry,ne=ue.material,Lt=ue.group;if(ne.side===xe&&fe.layers.test(q.layers)){const un=ne.side;ne.side=Re,ne.needsUpdate=!0,la(fe,X,q,Ne,ne,Lt),ne.side=un,ne.needsUpdate=!0,kt=!0}}kt===!0&&(R.updateMultisampleRenderTarget(at),R.updateRenderTargetMipmap(at))}M.setRenderTarget(Tt),M.setClearColor(F,H),Ot!==void 0&&(q.viewport=Ot),M.toneMapping=At}function ls(b,B,X){const q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,at=b.length;z<at;z++){const pt=b[z],Tt=pt.object,At=pt.geometry,Ot=q===null?pt.material:q,kt=pt.group;Tt.layers.test(X.layers)&&la(Tt,B,X,At,Ot,kt)}}function la(b,B,X,q,z,at){b.onBeforeRender(M,B,X,q,z,at),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(M,B,X,q,b,at),z.transparent===!0&&z.side===xe&&z.forceSinglePass===!1?(z.side=Re,z.needsUpdate=!0,M.renderBufferDirect(X,B,q,z,b,at),z.side=kn,z.needsUpdate=!0,M.renderBufferDirect(X,B,q,z,b,at),z.side=xe):M.renderBufferDirect(X,B,q,z,b,at),b.onAfterRender(M,B,X,q,z,at)}function cs(b,B,X){B.isScene!==!0&&(B=ge);const q=Et.get(b),z=d.state.lights,at=d.state.shadowsArray,pt=z.state.version,Tt=St.getParameters(b,z.state,at,B,X),At=St.getProgramCacheKey(Tt);let Ot=q.programs;q.environment=b.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(b.isMeshStandardMaterial?G:w).get(b.envMap||q.environment),q.envMapRotation=q.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Ot===void 0&&(b.addEventListener("dispose",zt),Ot=new Map,q.programs=Ot);let kt=Ot.get(At);if(kt!==void 0){if(q.currentProgram===kt&&q.lightsStateVersion===pt)return ha(b,Tt),kt}else Tt.uniforms=St.getUniforms(b),b.onBeforeCompile(Tt,M),kt=St.acquireProgram(Tt,At),Ot.set(At,kt),q.uniforms=Tt.uniforms;const Ct=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ct.clippingPlanes=ot.uniform),ha(b,Tt),q.needsLights=_c(b),q.lightsStateVersion=pt,q.needsLights&&(Ct.ambientLightColor.value=z.state.ambient,Ct.lightProbe.value=z.state.probe,Ct.directionalLights.value=z.state.directional,Ct.directionalLightShadows.value=z.state.directionalShadow,Ct.spotLights.value=z.state.spot,Ct.spotLightShadows.value=z.state.spotShadow,Ct.rectAreaLights.value=z.state.rectArea,Ct.ltc_1.value=z.state.rectAreaLTC1,Ct.ltc_2.value=z.state.rectAreaLTC2,Ct.pointLights.value=z.state.point,Ct.pointLightShadows.value=z.state.pointShadow,Ct.hemisphereLights.value=z.state.hemi,Ct.directionalShadowMap.value=z.state.directionalShadowMap,Ct.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ct.spotShadowMap.value=z.state.spotShadowMap,Ct.spotLightMatrix.value=z.state.spotLightMatrix,Ct.spotLightMap.value=z.state.spotLightMap,Ct.pointShadowMap.value=z.state.pointShadowMap,Ct.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=kt,q.uniformsList=null,kt}function ca(b){if(b.uniformsList===null){const B=b.currentProgram.getUniforms();b.uniformsList=Ys.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function ha(b,B){const X=Et.get(b);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function mc(b,B,X,q,z){B.isScene!==!0&&(B=ge),R.resetTextureUnits();const at=B.fog,pt=q.isMeshStandardMaterial?B.environment:null,Tt=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ni,At=(q.isMeshStandardMaterial?G:w).get(q.envMap||pt),Ot=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,kt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ct=!!X.morphAttributes.position,ee=!!X.morphAttributes.normal,ue=!!X.morphAttributes.color;let fe=zn;q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(fe=M.toneMapping);const Ne=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ne=Ne!==void 0?Ne.length:0,Lt=Et.get(q),un=d.state.lights;if(j===!0&&(st===!0||b!==v)){const Xe=b===v&&q.id===y;ot.setState(q,b,Xe)}let ie=!1;q.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==un.state.version||Lt.outputColorSpace!==Tt||z.isBatchedMesh&&Lt.batching===!1||!z.isBatchedMesh&&Lt.batching===!0||z.isBatchedMesh&&Lt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Lt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Lt.instancing===!1||!z.isInstancedMesh&&Lt.instancing===!0||z.isSkinnedMesh&&Lt.skinning===!1||!z.isSkinnedMesh&&Lt.skinning===!0||z.isInstancedMesh&&Lt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Lt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Lt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Lt.instancingMorph===!1&&z.morphTexture!==null||Lt.envMap!==At||q.fog===!0&&Lt.fog!==at||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==ot.numPlanes||Lt.numIntersection!==ot.numIntersection)||Lt.vertexAlphas!==Ot||Lt.vertexTangents!==kt||Lt.morphTargets!==Ct||Lt.morphNormals!==ee||Lt.morphColors!==ue||Lt.toneMapping!==fe||Lt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Lt.__version=q.version);let Ye=Lt.currentProgram;ie===!0&&(Ye=cs(q,B,z));let ri=!1,ze=!1,Bi=!1;const pe=Ye.getUniforms(),rn=Lt.uniforms;if(xt.useProgram(Ye.program)&&(ri=!0,ze=!0,Bi=!0),q.id!==y&&(y=q.id,ze=!0),ri||v!==b){xt.buffers.depth.getReversed()?(rt.copy(b.projectionMatrix),yh(rt),wh(rt),pe.setValue(P,"projectionMatrix",rt)):pe.setValue(P,"projectionMatrix",b.projectionMatrix),pe.setValue(P,"viewMatrix",b.matrixWorldInverse);const Tn=pe.map.cameraPosition;Tn!==void 0&&Tn.setValue(P,It.setFromMatrixPosition(b.matrixWorld)),Ut.logarithmicDepthBuffer&&pe.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&pe.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,ze=!0,Bi=!0)}if(z.isSkinnedMesh){pe.setOptional(P,z,"bindMatrix"),pe.setOptional(P,z,"bindMatrixInverse");const Xe=z.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),pe.setValue(P,"boneTexture",Xe.boneTexture,R))}z.isBatchedMesh&&(pe.setOptional(P,z,"batchingTexture"),pe.setValue(P,"batchingTexture",z._matricesTexture,R),pe.setOptional(P,z,"batchingIdTexture"),pe.setValue(P,"batchingIdTexture",z._indirectTexture,R),pe.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&pe.setValue(P,"batchingColorTexture",z._colorsTexture,R));const zi=X.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&Nt.update(z,X,Ye),(ze||Lt.receiveShadow!==z.receiveShadow)&&(Lt.receiveShadow=z.receiveShadow,pe.setValue(P,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(rn.envMap.value=At,rn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(rn.envMapIntensity.value=B.environmentIntensity),ze&&(pe.setValue(P,"toneMappingExposure",M.toneMappingExposure),Lt.needsLights&&gc(rn,Bi),at&&q.fog===!0&&lt.refreshFogUniforms(rn,at),lt.refreshMaterialUniforms(rn,q,V,Z,d.state.transmissionRenderTarget[b.id]),Ys.upload(P,ca(Lt),rn,R)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ys.upload(P,ca(Lt),rn,R),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&pe.setValue(P,"center",z.center),pe.setValue(P,"modelViewMatrix",z.modelViewMatrix),pe.setValue(P,"normalMatrix",z.normalMatrix),pe.setValue(P,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Xe=q.uniformsGroups;for(let Tn=0,An=Xe.length;Tn<An;Tn++){const da=Xe[Tn];O.update(da,Ye),O.bind(da,Ye)}}return Ye}function gc(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function _c(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,B,X){Et.get(b.texture).__webglTexture=B,Et.get(b.depthTexture).__webglTexture=X;const q=Et.get(b);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,B){const X=Et.get(b);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,X=0){I=b,C=B,T=X;let q=!0,z=null,at=!1,pt=!1;if(b){const At=Et.get(b);if(At.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(At.__webglFramebuffer===void 0)R.setupRenderTarget(b);else if(At.__hasExternalTextures)R.rebindTextures(b,Et.get(b.texture).__webglTexture,Et.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ct=b.depthTexture;if(At.__boundDepthTexture!==Ct){if(Ct!==null&&Et.has(Ct)&&(b.width!==Ct.image.width||b.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(b)}}const Ot=b.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(pt=!0);const kt=Et.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(kt[B])?z=kt[B][X]:z=kt[B],at=!0):b.samples>0&&R.useMultisampledRTT(b)===!1?z=Et.get(b).__webglMultisampledFramebuffer:Array.isArray(kt)?z=kt[X]:z=kt,A.copy(b.viewport),N.copy(b.scissor),D=b.scissorTest}else A.copy(vt).multiplyScalar(V).floor(),N.copy(Ht).multiplyScalar(V).floor(),D=Jt;if(xt.bindFramebuffer(P.FRAMEBUFFER,z)&&q&&xt.drawBuffers(b,z),xt.viewport(A),xt.scissor(N),xt.setScissorTest(D),at){const At=Et.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,At.__webglTexture,X)}else if(pt){const At=Et.get(b.texture),Ot=B||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,At.__webglTexture,X||0,Ot)}y=-1},this.readRenderTargetPixels=function(b,B,X,q,z,at,pt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pt!==void 0&&(Tt=Tt[pt]),Tt){xt.bindFramebuffer(P.FRAMEBUFFER,Tt);try{const At=b.texture,Ot=At.format,kt=At.type;if(!Ut.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-q&&X>=0&&X<=b.height-z&&P.readPixels(B,X,q,z,Vt.convert(Ot),Vt.convert(kt),at)}finally{const At=I!==null?Et.get(I).__webglFramebuffer:null;xt.bindFramebuffer(P.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(b,B,X,q,z,at,pt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pt!==void 0&&(Tt=Tt[pt]),Tt){const At=b.texture,Ot=At.format,kt=At.type;if(!Ut.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=b.width-q&&X>=0&&X<=b.height-z){xt.bindFramebuffer(P.FRAMEBUFFER,Tt);const Ct=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ct),P.bufferData(P.PIXEL_PACK_BUFFER,at.byteLength,P.STREAM_READ),P.readPixels(B,X,q,z,Vt.convert(Ot),Vt.convert(kt),0);const ee=I!==null?Et.get(I).__webglFramebuffer:null;xt.bindFramebuffer(P.FRAMEBUFFER,ee);const ue=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Mh(P,ue,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ct),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,at),P.deleteBuffer(Ct),P.deleteSync(ue),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,B=null,X=0){b.isTexture!==!0&&(ji("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,b=arguments[1]);const q=Math.pow(2,-X),z=Math.floor(b.image.width*q),at=Math.floor(b.image.height*q),pt=B!==null?B.x:0,Tt=B!==null?B.y:0;R.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,pt,Tt,z,at),xt.unbindTexture()},this.copyTextureToTexture=function(b,B,X=null,q=null,z=0){b.isTexture!==!0&&(ji("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,b=arguments[1],B=arguments[2],z=arguments[3]||0,X=null);let at,pt,Tt,At,Ot,kt,Ct,ee,ue;const fe=b.isCompressedTexture?b.mipmaps[z]:b.image;X!==null?(at=X.max.x-X.min.x,pt=X.max.y-X.min.y,Tt=X.isBox3?X.max.z-X.min.z:1,At=X.min.x,Ot=X.min.y,kt=X.isBox3?X.min.z:0):(at=fe.width,pt=fe.height,Tt=fe.depth||1,At=0,Ot=0,kt=0),q!==null?(Ct=q.x,ee=q.y,ue=q.z):(Ct=0,ee=0,ue=0);const Ne=Vt.convert(B.format),ne=Vt.convert(B.type);let Lt;B.isData3DTexture?(R.setTexture3D(B,0),Lt=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),Lt=P.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),Lt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);const un=P.getParameter(P.UNPACK_ROW_LENGTH),ie=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ye=P.getParameter(P.UNPACK_SKIP_PIXELS),ri=P.getParameter(P.UNPACK_SKIP_ROWS),ze=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,fe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,fe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,At),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ot),P.pixelStorei(P.UNPACK_SKIP_IMAGES,kt);const Bi=b.isDataArrayTexture||b.isData3DTexture,pe=B.isDataArrayTexture||B.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const rn=Et.get(b),zi=Et.get(B),Xe=Et.get(rn.__renderTarget),Tn=Et.get(zi.__renderTarget);xt.bindFramebuffer(P.READ_FRAMEBUFFER,Xe.__webglFramebuffer),xt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Tn.__webglFramebuffer);for(let An=0;An<Tt;An++)Bi&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.get(b).__webglTexture,z,kt+An),b.isDepthTexture?(pe&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.get(B).__webglTexture,z,ue+An),P.blitFramebuffer(At,Ot,at,pt,Ct,ee,at,pt,P.DEPTH_BUFFER_BIT,P.NEAREST)):pe?P.copyTexSubImage3D(Lt,z,Ct,ee,ue+An,At,Ot,at,pt):P.copyTexSubImage2D(Lt,z,Ct,ee,ue+An,At,Ot,at,pt);xt.bindFramebuffer(P.READ_FRAMEBUFFER,null),xt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else pe?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(Lt,z,Ct,ee,ue,at,pt,Tt,Ne,ne,fe.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Lt,z,Ct,ee,ue,at,pt,Tt,Ne,fe.data):P.texSubImage3D(Lt,z,Ct,ee,ue,at,pt,Tt,Ne,ne,fe):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,z,Ct,ee,at,pt,Ne,ne,fe.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,z,Ct,ee,fe.width,fe.height,Ne,fe.data):P.texSubImage2D(P.TEXTURE_2D,z,Ct,ee,at,pt,Ne,ne,fe);P.pixelStorei(P.UNPACK_ROW_LENGTH,un),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ie),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ye),P.pixelStorei(P.UNPACK_SKIP_ROWS,ri),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ze),z===0&&B.generateMipmaps&&P.generateMipmap(Lt),xt.unbindTexture()},this.copyTextureToTexture3D=function(b,B,X=null,q=null,z=0){return b.isTexture!==!0&&(ji("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,b=arguments[2],B=arguments[3],z=arguments[4]||0),ji('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,B,X,q,z)},this.initRenderTarget=function(b){Et.get(b).__webglFramebuffer===void 0&&R.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?R.setTextureCube(b,0):b.isData3DTexture?R.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?R.setTexture2DArray(b,0):R.setTexture2D(b,0),xt.unbindTexture()},this.resetState=function(){C=0,T=0,I=null,xt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}class Ko{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new Ko(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class oc extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Um{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uo,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Le=new L;class Js{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=tn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Js(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class an extends si{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Mi;const Xi=new L,yi=new L,wi=new L,Si=new mt,qi=new mt,ac=new he,Is=new L,$i=new L,Us=new L,dl=new mt,Nr=new mt,ul=new mt;class xn extends jt{constructor(t=new an){if(super(),this.isSprite=!0,this.type="Sprite",Mi===void 0){Mi=new Pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Um(e,5);Mi.setIndex([0,1,2,0,2,3]),Mi.setAttribute("position",new Js(n,3,0,!1)),Mi.setAttribute("uv",new Js(n,2,3,!1))}this.geometry=Mi,this.material=t,this.center=new mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yi.setFromMatrixScale(this.matrixWorld),ac.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yi.multiplyScalar(-wi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Ds(Is.set(-.5,-.5,0),wi,o,yi,i,r),Ds($i.set(.5,-.5,0),wi,o,yi,i,r),Ds(Us.set(.5,.5,0),wi,o,yi,i,r),dl.set(0,0),Nr.set(1,0),ul.set(1,1);let a=t.ray.intersectTriangle(Is,$i,Us,!1,Xi);if(a===null&&(Ds($i.set(-.5,.5,0),wi,o,yi,i,r),Nr.set(0,1),a=t.ray.intersectTriangle(Is,Us,$i,!1,Xi),a===null))return;const l=t.ray.origin.distanceTo(Xi);l<t.near||l>t.far||e.push({distance:l,point:Xi.clone(),uv:Ve.getInterpolation(Xi,Is,$i,Us,dl,Nr,ul,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ds(s,t,e,n,i,r){Si.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(qi.x=r*Si.x-i*Si.y,qi.y=i*Si.x+r*Si.y):qi.copy(Si),s.copy(t),s.x+=qi.x,s.y+=qi.y,s.applyMatrix4(ac)}class lc extends si{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ks=new L,Qs=new L,fl=new he,Yi=new Yo,Ns=new nr,Fr=new L,pl=new L;class Dm extends jt{constructor(t=new Pe,e=new lc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ks.fromBufferAttribute(e,i-1),Qs.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ks.distanceTo(Qs);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(i),Ns.radius+=r,t.ray.intersectsSphere(Ns)===!1)return;fl.copy(i).invert(),Yi.copy(t.ray).applyMatrix4(fl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=m,p=g-1;_<p;_+=c){const d=h.getX(_),x=h.getX(_+1),S=Fs(this,t,Yi,l,d,x);S&&e.push(S)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(m),d=Fs(this,t,Yi,l,_,p);d&&e.push(d)}}else{const m=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=m,p=g-1;_<p;_+=c){const d=Fs(this,t,Yi,l,_,_+1);d&&e.push(d)}if(this.isLineLoop){const _=Fs(this,t,Yi,l,g-1,m);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Fs(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(Ks.fromBufferAttribute(o,i),Qs.fromBufferAttribute(o,r),e.distanceSqToSegment(Ks,Qs,Fr,pl)>n)return;Fr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Fr);if(!(l<t.near||l>t.far))return{distance:l,point:pl.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const ml=new L,gl=new L;class Nm extends Dm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)ml.fromBufferAttribute(e,i),gl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ml.distanceTo(gl);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cc extends De{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,m=(o-h)/f;return(i+m)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new mt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,i=[],r=[],o=[],a=new L,l=new he;for(let m=0;m<=t;m++){const g=m/t;i[m]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Se(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(i[m],r[m])}if(e===!0){let m=Math.acos(Se(r[0].dot(r[t]),-1,1));m/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],m*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Qo extends hn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*u+this.aX,c=f*u+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Fm extends Qo{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ta(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,m*=h,i(o,a,f,m)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Os=new L,Or=new ta,Br=new ta,zr=new ta;class Om extends hn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Os.subVectors(i[0],i[1]).add(i[0]),c=Os);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Os.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Os),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),m),_=Math.pow(u.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Or.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,p),Br.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,p),zr.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Or.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Br.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),zr.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Or.calc(l),Br.calc(l),zr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function _l(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Bm(s,t){const e=1-s;return e*e*t}function zm(s,t){return 2*(1-s)*s*t}function km(s,t){return s*s*t}function Qi(s,t,e,n){return Bm(s,t)+zm(s,e)+km(s,n)}function Gm(s,t){const e=1-s;return e*e*e*t}function Hm(s,t){const e=1-s;return 3*e*e*s*t}function Vm(s,t){return 3*(1-s)*s*s*t}function Wm(s,t){return s*s*s*t}function ts(s,t,e,n,i){return Gm(s,t)+Hm(s,e)+Vm(s,n)+Wm(s,i)}class hc extends hn{constructor(t=new mt,e=new mt,n=new mt,i=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new mt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ts(t,i.x,r.x,o.x,a.x),ts(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xm extends hn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ts(t,i.x,r.x,o.x,a.x),ts(t,i.y,r.y,o.y,a.y),ts(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dc extends hn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qm extends hn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uc extends hn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Qi(t,i.x,r.x,o.x),Qi(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $m extends hn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Qi(t,i.x,r.x,o.x),Qi(t,i.y,r.y,o.y),Qi(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fc extends hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(_l(a,l.x,c.x,h.x,u.x),_l(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new mt().fromArray(i))}return this}}var vl=Object.freeze({__proto__:null,ArcCurve:Fm,CatmullRomCurve3:Om,CubicBezierCurve:hc,CubicBezierCurve3:Xm,EllipseCurve:Qo,LineCurve:dc,LineCurve3:qm,QuadraticBezierCurve:uc,QuadraticBezierCurve3:$m,SplineCurve:fc});class Ym extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new vl[i.type]().fromJSON(i))}return this}}class Zm extends Ym{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new dc(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new uc(this.currentPoint.clone(),new mt(t,e),new mt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new hc(this.currentPoint.clone(),new mt(t,e),new mt(n,i),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new fc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Qo(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ea extends Pe{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Se(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new L,f=new mt,m=new L,g=new L,_=new L;let p=0,d=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,m.x=d*1,m.y=-p,m.z=d*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:p=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,m.x=d*1,m.y=-p,m.z=d*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(g)}for(let x=0;x<=e;x++){const S=n+x*h*i,M=Math.sin(S),U=Math.cos(S);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*M,u.y=t[C].y,u.z=t[C].x*U,o.push(u.x,u.y,u.z),f.x=x/e,f.y=C/(t.length-1),a.push(f.x,f.y);const T=l[3*C+0]*M,I=l[3*C+1],y=l[3*C+0]*U;c.push(T,I,y)}}for(let x=0;x<e;x++)for(let S=0;S<t.length-1;S++){const M=S+x*t.length,U=M,C=M+t.length,T=M+t.length+1,I=M+1;r.push(U,C,I),r.push(T,I,C)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.points,t.segments,t.phiStart,t.phiLength)}}class sr extends ea{constructor(t=1,e=1,n=4,i=8){const r=new Zm;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new sr(t.radius,t.length,t.capSegments,t.radialSegments)}}class ti extends Pe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new L,h=new mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const m=n+u/e*i;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class it extends Pe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],m=[];let g=0;const _=[],p=n/2;let d=0;x(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(m,2));function x(){const M=new L,U=new L;let C=0;const T=(e-t)/n;for(let I=0;I<=r;I++){const y=[],v=I/r,A=v*(e-t)+t;for(let N=0;N<=i;N++){const D=N/i,F=D*l+a,H=Math.sin(F),W=Math.cos(F);U.x=A*H,U.y=-v*n+p,U.z=A*W,u.push(U.x,U.y,U.z),M.set(H,T,W).normalize(),f.push(M.x,M.y,M.z),m.push(D,1-v),y.push(g++)}_.push(y)}for(let I=0;I<i;I++)for(let y=0;y<r;y++){const v=_[y][I],A=_[y+1][I],N=_[y+1][I+1],D=_[y][I+1];(t>0||y!==0)&&(h.push(v,A,D),C+=3),(e>0||y!==r-1)&&(h.push(A,N,D),C+=3)}c.addGroup(d,C,0),d+=C}function S(M){const U=g,C=new mt,T=new L;let I=0;const y=M===!0?t:e,v=M===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,p*v,0),f.push(0,v,0),m.push(.5,.5),g++;const A=g;for(let N=0;N<=i;N++){const F=N/i*l+a,H=Math.cos(F),W=Math.sin(F);T.x=y*W,T.y=p*v,T.z=y*H,u.push(T.x,T.y,T.z),f.push(0,v,0),C.x=H*.5+.5,C.y=W*.5*v+.5,m.push(C.x,C.y),g++}for(let N=0;N<i;N++){const D=U+N,F=A+N;M===!0?h.push(F,F+1,D):h.push(F+1,F,D),I+=3}c.addGroup(d,I,M===!0?1:2),d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new it(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ce extends it{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ce(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Bs=new L,zs=new L,kr=new L,ks=new Ve;class jm extends Pe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(Ai*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},m=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:p,c:d}=ks;if(_.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),ks.getNormal(kr),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,u[2]=`${Math.round(d.x*i)},${Math.round(d.y*i)},${Math.round(d.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){const S=(x+1)%3,M=u[x],U=u[S],C=ks[h[x]],T=ks[h[S]],I=`${M}_${U}`,y=`${U}_${M}`;y in f&&f[y]?(kr.dot(f[y].normal)<=r&&(m.push(C.x,C.y,C.z),m.push(T.x,T.y,T.z)),f[y]=null):I in f||(f[I]={index0:c[x],index1:c[S],normal:kr.clone()})}}for(const g in f)if(f[g]){const{index0:_,index1:p}=f[g];Bs.fromBufferAttribute(a,_),zs.fromBufferAttribute(a,p),m.push(Bs.x,Bs.y,Bs.z),m.push(zs.x,zs.y,zs.z)}this.setAttribute("position",new ce(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class ei extends Pe{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,m=new L,g=new mt;for(let _=0;_<=i;_++){for(let p=0;p<=n;p++){const d=r+p/n*o;m.x=u*Math.cos(d),m.y=u*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<i;_++){const p=_*(n+1);for(let d=0;d<n;d++){const x=d+p,S=x,M=x+n+1,U=x+n+2,C=x+1;a.push(S,M,C),a.push(M,U,C)}}this.setIndex(a),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class We extends Pe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new L,f=new L,m=[],g=[],_=[],p=[];for(let d=0;d<=n;d++){const x=[],S=d/n;let M=0;d===0&&o===0?M=.5/e:d===n&&l===Math.PI&&(M=-.5/e);for(let U=0;U<=e;U++){const C=U/e;u.x=-t*Math.cos(i+C*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(i+C*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(C+M,1-S),x.push(c++)}h.push(x)}for(let d=0;d<n;d++)for(let x=0;x<e;x++){const S=h[d][x+1],M=h[d][x],U=h[d+1][x],C=h[d+1][x+1];(d!==0||o>0)&&m.push(S,M,C),(d!==n-1||l<Math.PI)&&m.push(M,U,C)}this.setIndex(m),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class na extends Pe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new L,u=new L,f=new L;for(let m=0;m<=n;m++)for(let g=0;g<=i;g++){const _=g/i*r,p=m/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){const _=(i+1)*m+g-1,p=(i+1)*(m-1)+g-1,d=(i+1)*(m-1)+g,x=(i+1)*m+g;o.push(_,p,x),o.push(p,d,x)}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new na(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class _t extends si{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ia extends jt{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Jm extends ia{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Gr=new he,xl=new L,Ml=new L;class pc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jo,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;xl.setFromMatrixPosition(t.matrixWorld),e.position.copy(xl),Ml.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ml),e.updateMatrixWorld(),Gr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const yl=new he,Zi=new L,Hr=new L;class Km extends pc{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Zi),Hr.copy(n.position),Hr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Hr),n.updateMatrixWorld(),i.makeTranslation(-Zi.x,-Zi.y,-Zi.z),yl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl)}}class ss extends ia{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Km}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Qm extends pc{constructor(){super(new tc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wl extends ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Qm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Sl=new he;class t0{constructor(t,e,n=0,i=1/0){this.ray=new Yo(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sl),this}intersectObject(t,e=!0,n=[]){return Fo(t,this,n,e),n.sort(bl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Fo(t[i],this,n,e);return n.sort(bl),n}}function bl(s,t){return s.distance-t.distance}function Fo(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Fo(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ko}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ko);class e0 extends oc{constructor(){super();const t=new k;t.deleteAttribute("uv");const e=new _t({side:Re}),n=new _t,i=new ss(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new E(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new E(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new E(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new E(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new E(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new E(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new E(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new E(t,bi(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const m=new E(t,bi(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);const g=new E(t,bi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new E(t,bi(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const p=new E(t,bi(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const d=new E(t,bi(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function bi(s){const t=new $t;return t.color.setScalar(s),t}function Ke(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function Qe(s,t=1,e=1,n=!0){const i=new cc(s);return i.wrapS=es,i.wrapT=es,i.repeat.set(t,e),i.anisotropy=8,n&&(i.colorSpace=Oe),i.needsUpdate=!0,i}function n0(){const s=Ke(512,1024),t=s.getContext("2d");t.fillStyle="#2a2d31",t.fillRect(0,0,512,1024);for(let v=0;v<48e3;v++){const A=Math.random()*512,N=Math.random()*1024,D=32+Math.floor(Math.random()*28);t.fillStyle=`rgb(${D},${D+1},${D+3})`,t.fillRect(A,N,2,2)}[95,195,315,415].forEach(v=>{const A=t.createLinearGradient(v-26,0,v+26,0);A.addColorStop(0,"rgba(15,17,20,0)"),A.addColorStop(.5,"rgba(14,15,18,0.42)"),A.addColorStop(1,"rgba(15,17,20,0)"),t.fillStyle=A,t.fillRect(v-26,0,52,1024)}),t.fillStyle="rgba(205, 200, 185, 0.55)",t.fillRect(18,0,8,1024),t.fillRect(486,0,8,1024),t.fillStyle="rgba(198, 152, 58, 0.62)",t.fillRect(247,0,6,1024),t.fillRect(259,0,6,1024),t.fillStyle="rgba(195, 192, 180, 0.48)";for(let v=0;v<1024;v+=128)t.fillRect(136,v+14,6,68),t.fillRect(370,v+14,6,68);t.strokeStyle="rgba(12, 13, 15, 0.72)",t.lineWidth=2;for(let v=0;v<14;v++){let A=Math.random()*512,N=Math.random()*1024;t.beginPath(),t.moveTo(A,N);for(let D=0;D<6;D++)A+=(Math.random()-.5)*44,N+=(Math.random()-.5)*44,t.lineTo(A,N);t.stroke()}for(let v=0;v<6;v++){const A=40+Math.random()*432,N=40+Math.random()*944,D=20+Math.random()*34,F=t.createRadialGradient(A,N,2,A,N,D);F.addColorStop(0,"rgba(10, 10, 12, 0.72)"),F.addColorStop(.55,"rgba(22, 18, 16, 0.35)"),F.addColorStop(1,"rgba(22, 18, 16, 0)"),t.fillStyle=F,t.beginPath(),t.arc(A,N,D,0,Math.PI*2),t.fill()}const n=Ke(512,1024),i=n.getContext("2d");i.fillStyle="#808080",i.fillRect(0,0,512,1024);for(let v=0;v<36e3;v++){const A=90+Math.floor(Math.random()*75);i.fillStyle=`rgb(${A},${A},${A})`,i.fillRect(Math.random()*512,Math.random()*1024,2,2)}const r=Ke(256,256),o=r.getContext("2d");o.fillStyle="#6c7072",o.fillRect(0,0,256,256);for(let v=0;v<12e3;v++){const A=86+Math.floor(Math.random()*44);o.fillStyle=`rgb(${A},${A+2},${A+3})`,o.fillRect(Math.random()*256,Math.random()*256,2,2)}o.strokeStyle="rgba(30, 32, 35, 0.55)",o.lineWidth=3,o.strokeRect(2,2,252,252),o.beginPath(),o.moveTo(0,128),o.lineTo(256,128),o.stroke();const a=Ke(256,64),l=a.getContext("2d");l.fillStyle="#c89b2b",l.fillRect(0,0,256,64),l.fillStyle="#1b1d20";for(let v=-64;v<320;v+=48)l.beginPath(),l.moveTo(v,0),l.lineTo(v+24,0),l.lineTo(v+56,64),l.lineTo(v+32,64),l.closePath(),l.fill();for(let v=0;v<2e3;v++)l.fillStyle="rgba(70,68,62,0.22)",l.fillRect(Math.random()*256,Math.random()*64,3,3);const c=Ke(128,128),h=c.getContext("2d");h.fillStyle="#8b7b5e",h.fillRect(0,0,128,128),h.strokeStyle="rgba(55, 45, 32, 0.25)",h.lineWidth=1;for(let v=0;v<128;v+=4)h.beginPath(),h.moveTo(0,v),h.lineTo(128,v),h.stroke();for(let v=0;v<128;v+=4)h.beginPath(),h.moveTo(v,0),h.lineTo(v,128),h.stroke();const u=Ke(256,256),f=u.getContext("2d");f.fillStyle="#38332c",f.fillRect(0,0,256,256);for(let v=0;v<16e3;v++){const A=42+Math.floor(Math.random()*34),N=37+Math.floor(Math.random()*28),D=30+Math.floor(Math.random()*22);f.fillStyle=`rgb(${A},${N},${D})`,f.fillRect(Math.random()*256,Math.random()*256,3,3)}const m=Ke(256,256),g=m.getContext("2d");g.fillStyle="#475241",g.fillRect(0,0,256,256);const _=["#374033","#59634e","#2d332a","#686b56"];for(let v=0;v<36;v++)g.fillStyle=_[v%_.length],g.fillRect(Math.random()*220,Math.random()*220,20+Math.random()*45,16+Math.random()*35);g.strokeStyle="rgba(255,255,255,0.06)";for(let v=0;v<120;v++){const A=Math.random()*256;g.beginPath(),g.moveTo(0,A),g.lineTo(256,A),g.stroke()}const p=Ke(128,128),d=p.getContext("2d"),x=d.createRadialGradient(64,64,2,64,64,62);x.addColorStop(0,"rgba(255,255,255,1)"),x.addColorStop(.28,"rgba(255,235,180,0.82)"),x.addColorStop(.65,"rgba(255,120,40,0.28)"),x.addColorStop(1,"rgba(255,80,10,0)"),d.fillStyle=x,d.fillRect(0,0,128,128);const S=Ke(128,128),M=S.getContext("2d"),U=M.createRadialGradient(64,64,6,64,64,60);U.addColorStop(0,"rgba(90,92,96,0.72)"),U.addColorStop(.5,"rgba(48,50,54,0.38)"),U.addColorStop(1,"rgba(25,26,28,0)"),M.fillStyle=U,M.fillRect(0,0,128,128);const C=Ke(128,128),T=C.getContext("2d");T.fillStyle="#5e665a",T.fillRect(0,0,128,128);for(let v=0;v<3200;v++){const A=65+Math.floor(Math.random()*48);T.fillStyle=`rgb(${A},${A+6},${A-4})`,T.fillRect(Math.random()*128,Math.random()*128,3,3)}for(let v=0;v<14;v++){const A=Math.random()*128,N=Math.random()*128,D=8+Math.random()*18,F=T.createRadialGradient(A,N,1,A,N,D);F.addColorStop(0,v%2===0?"rgba(92, 14, 16, 0.72)":"rgba(34, 24, 38, 0.65)"),F.addColorStop(1,"rgba(34, 24, 38, 0)"),T.fillStyle=F,T.beginPath(),T.arc(A,N,D,0,Math.PI*2),T.fill()}T.strokeStyle="rgba(128, 12, 16, 0.78)",T.lineWidth=2;for(let v=0;v<10;v++){let A=Math.random()*128,N=Math.random()*128;T.beginPath(),T.moveTo(A,N);for(let D=0;D<4;D++)A+=(Math.random()-.5)*26,N+=(Math.random()-.5)*26,T.lineTo(A,N);T.stroke()}const I=Ke(256,512),y=I.getContext("2d");y.fillStyle="#252932",y.fillRect(0,0,256,512);for(let v=0;v<8e3;v++){const A=26+Math.floor(Math.random()*24);y.fillStyle=`rgb(${A},${A+2},${A+5})`,y.fillRect(Math.random()*256,Math.random()*512,2,2)}for(let v=0;v<12;v++){const A=16+v*41;y.fillStyle="#1a1d24",y.fillRect(0,A-6,256,5);for(let N=0;N<5;N++){const D=14+N*48,F=Math.random();F<.09?y.fillStyle="#b45318":F<.16?y.fillStyle="#3b4a5e":y.fillStyle="#0e1117",y.fillRect(D,A,32,24),y.strokeStyle="#333945",y.lineWidth=2,y.strokeRect(D,A,32,24)}}return{roadMap:Qe(s,1,5.2,!0),roadBump:Qe(n,1,5.2,!1),concreteMap:Qe(r,2,2,!0),hazardMap:Qe(a,4,1,!0),sandbagMap:Qe(c,2,2,!0),dirtMap:Qe(u,14,18,!0),camoMap:Qe(m,1,1,!0),zombieSkinMap:Qe(C,1,1,!0),buildingMap:Qe(I,1,1,!0),glowSprite:Qe(p,1,1,!0),smokeSprite:Qe(S,1,1,!0)}}function i0(){const s=document.createElement("canvas");s.width=512,s.height=128;const t=s.getContext("2d");t.fillStyle="#15442f",t.fillRect(0,0,512,128),t.strokeStyle="#cbd5e1",t.lineWidth=6,t.strokeRect(8,8,496,112),t.fillStyle="#e2e8f0",t.font="bold 34px sans-serif",t.textAlign="center",t.fillText("SECTOR 07 · QUARANTINE",256,56),t.fillStyle="#f59e0b",t.font="bold 26px sans-serif",t.fillText("▲ 隔离区封锁线 · 禁止通行 ▲",256,98);for(let n=0;n<850;n++)t.fillStyle="rgba(14,16,14,0.34)",t.fillRect(Math.random()*512,Math.random()*128,4,4);const e=new cc(s);return e.colorSpace=Oe,e}function s0(s,t,e,n=1,i){const r=new Yt,o=new E(new it(.11*n,.24*n,4.4*n,7),i);o.position.y=2.1*n,o.rotation.z=(Math.random()-.5)*.14,o.castShadow=!0,r.add(o);for(let a=0;a<4;a++){const l=new E(new it(.03*n,.09*n,2*n,5),i),c=a*Math.PI/2+Math.random()*.6;l.position.set(Math.cos(c)*.55*n,(2.6+a*.35)*n,Math.sin(c)*.55*n),l.rotation.z=Math.cos(c)*.85,l.rotation.x=Math.sin(c)*.85,r.add(l)}r.position.set(t,0,e),s.add(r)}function r0(s,t,e,n,i){const r=new Yt;for(let o=0;o<5;o++){const a=.7+Math.random()*1.4,l=.35+Math.random()*.75,c=.6+Math.random()*1.2,h=new E(new k(a,l,c),o%2===0?n:i);h.position.set((Math.random()-.5)*2.2,l*.45,(Math.random()-.5)*2),h.rotation.set((Math.random()-.5)*.5,Math.random()*Math.PI,(Math.random()-.5)*.4),h.castShadow=!0,h.receiveShadow=!0,r.add(h)}r.position.set(t,0,e),s.add(r)}function o0(s,t){const e={deployPlane:null,zoneBorderMat:null,zoneFillMat:null,burningLights:[],ambientSmoke:[],searchlights:[],radarDishes:[],beacons:[],embers:[],barricadeGroup:null},n=new We(165,32,20),i=new En({side:Re,depthWrite:!1,uniforms:{topColor:{value:new Xt("#080d17")},midColor:{value:new Xt("#1d222e")},horizonColor:{value:new Xt("#7c381a")},glowColor:{value:new Xt("#c85a22")}},vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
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
    `});s.add(new E(n,i)),s.fog=new Ko("#141720",.0098);const r=new Jm("#6f8bb3","#2a221c",.78);s.add(r);const o=new wl("#ffc48e",1.6);o.position.set(-22,42,26),o.castShadow=!0,o.shadow.mapSize.width=2048,o.shadow.mapSize.height=2048,o.shadow.camera.near=5,o.shadow.camera.far=160,o.shadow.camera.left=-38,o.shadow.camera.right=38,o.shadow.camera.top=62,o.shadow.camera.bottom=-62,o.shadow.bias=-5e-4,s.add(o);const a=new wl("#8eb4e8",.65);a.position.set(22,24,34),s.add(a);for(const et of[-8.5,0,8.5]){const P=new ss("#ddeaff",10.5,19,1.65);P.position.set(et,7.6,13.8),s.add(P)}const l=new _t({map:t.concreteMap,color:"#6e747a",roughness:.88,metalness:.06}),c=new _t({map:t.concreteMap,color:"#464b52",roughness:.9,metalness:.08}),h=new _t({color:"#4a535e",roughness:.44,metalness:.62}),u=new _t({color:"#524036",roughness:.78,metalness:.45}),f=new _t({map:t.camoMap,color:"#4f5c44",roughness:.74,metalness:.16}),m=new _t({color:"#4e5942",roughness:.92,metalness:.02}),g=new _t({map:t.sandbagMap,color:"#9e8d70",roughness:.94,metalness:.02}),_=new _t({map:t.hazardMap,roughness:.72,metalness:.12}),p=new _t({color:"#2d2621",roughness:.96,metalness:.02}),d=new E(new Be(240,250),new _t({map:t.dirtMap,color:"#6e655c",roughness:.96,metalness:.03}));d.rotation.x=-Math.PI/2,d.position.set(0,-.08,-32),d.receiveShadow=!0,s.add(d);const x=new E(new Be(25.8,128),new _t({map:t.roadMap,bumpMap:t.roadBump,bumpScale:.09,roughness:.82,metalness:.08}));x.rotation.x=-Math.PI/2,x.position.set(0,0,-34),x.receiveShadow=!0,s.add(x);for(const et of[-1,1])for(let P=-84;P<=22;P+=6.2){if(P<-12&&(P===-28||P===-52))continue;const Pt=new E(new k(.82,1.1,5.85),l);Pt.position.set(et*13.25,.54,P),P<-14&&Math.abs(P%18)<4&&(Pt.rotation.y=et*.08),Pt.castShadow=!0,Pt.receiveShadow=!0,s.add(Pt)}const S=me.deployMaxX-me.deployMinX,M=me.deployMaxZ-me.deployMinZ,U=(me.deployMinZ+me.deployMaxZ)/2,C=new E(new k(S+2.4,.22,M+2.4),new _t({map:t.concreteMap,color:"#4e555e",roughness:.84,metalness:.12}));C.position.set(0,.05,U),C.receiveShadow=!0,s.add(C);const T=new E(new Be(S,.26),_);T.rotation.x=-Math.PI/2,T.position.set(0,.168,me.deployMinZ-.16),s.add(T);const I=new $t({color:"#38bdf8",transparent:!0,opacity:.025,side:xe,depthWrite:!1}),y=new E(new Be(S,M),I);y.rotation.x=-Math.PI/2,y.position.set(0,.175,U),y.userData={isDeployZone:!0},s.add(y),e.deployPlane=y,e.zoneFillMat=I;const v=new jm(new k(S,.04,M)),A=new lc({color:"#38bdf8",transparent:!0,opacity:.34}),N=new Nm(v,A);N.position.set(0,.19,U),s.add(N),e.zoneBorderMat=A;for(const et of[-1,1]){const P=new Yt,Pt=new E(new k(5.2,2.7,6.4),l);Pt.position.set(0,1.35,0),Pt.castShadow=!0,Pt.receiveShadow=!0,P.add(Pt);const bt=new E(new k(5.5,.34,6.7),h);bt.position.set(0,2.78,0),bt.castShadow=!0,P.add(bt);const Ut=new E(new k(1.1,.55,1.2),h);Ut.position.set(et*1.4,3.15,1.6),P.add(Ut);const xt=new E(new k(3.4,.56,.14),h);xt.position.set(0,2.05,-3.22),P.add(xt);const qt=new E(new Be(3.1,.34),new $t({color:"#d97706"}));qt.position.set(0,2.05,-3.3),qt.rotation.y=Math.PI,P.add(qt);for(let K=0;K<4;K++){const $=new E(new k(1.45,1.45,1.45),g);$.position.set(et*(3.5+K*1.52),.72,-2.2),$.castShadow=!0,$.receiveShadow=!0,P.add($)}const Et=new E(new k(4.4,1.8,3.8),m);Et.position.set(et*5.6,.9,1.8),Et.castShadow=!0,P.add(Et);const R=new E(new it(.1,3.2,1.35,4),m);R.rotation.y=Math.PI/4,R.position.set(et*5.6,2.45,1.8),P.add(R);const w=new E(new k(1.5,1.05,1.7),f);w.position.set(et*-1,.52,4.3),w.castShadow=!0,P.add(w);const G=new E(new k(1.1,.75,1.2),f);G.position.set(et*-1,1.4,4.2),G.rotation.y=.25,P.add(G);const Q=new _t({color:"#7f1d1d",roughness:.52,metalness:.45});for(let K=0;K<2;K++){const $=new E(new it(.36,.36,1.02,12),Q);$.position.set(et*(.65+K*.78),.51,4.35+K*.2),$.castShadow=!0,P.add($)}if(et===-1){const K=new E(new it(.55,.75,1.2,10),h);K.position.set(0,3.5,0),P.add(K);const $=new Yt;$.position.set(0,4.35,0);const St=new E(new k(2.8,.85,.22),f);St.castShadow=!0,$.add(St);const lt=new E(new k(3.1,.16,.3),h);lt.position.y=.42,$.add(lt),P.add($),e.radarDishes.push($)}else{const K=new E(new it(.12,.28,6.2,8),h);K.position.set(0,5.8,.4),K.castShadow=!0,P.add(K);const $=new E(new k(2.2,.1,.1),h);$.position.set(0,7.6,.4),P.add($);const St=new $t({color:"#ef4444"}),lt=new E(new We(.24,10,10),St);lt.position.set(0,9,.4),P.add(lt),e.beacons.push(St)}P.position.set(et*16.9,0,12.6),s.add(P)}const D=new Yt;for(let et=-11.2;et<=11.2;et+=2.8){const P=new E(new k(2.68,1.38,.92),l);P.position.set(et,.69,me.barricadeZ),P.castShadow=!0,P.receiveShadow=!0,D.add(P);const Pt=new E(new k(2.7,.26,.96),_);Pt.position.set(et,1.14,me.barricadeZ),D.add(Pt);const bt=new E(new k(2.44,.92,.15),h);bt.position.set(et,.54,me.barricadeZ-.52),bt.rotation.x=.26,bt.castShadow=!0,D.add(bt)}const F=new _t({color:"#78808a",roughness:.38,metalness:.85}),H=new na(.36,.024,6,14);for(let et=-12.2;et<=12.2;et+=.54){const P=new E(H,F);P.position.set(et,.38,me.barricadeZ-1.15),P.rotation.y=Math.PI*.42+et%.7*.2,D.add(P)}const W=new Ce(.45,.95,4);for(let et=-11.2;et<=11.2;et+=2.8){const P=new E(W,l);P.position.set(et,.47,me.barricadeZ-2.25),P.rotation.y=Math.PI/4,P.castShadow=!0,D.add(P)}for(const et of[-1,1]){const P=new Yt,Pt=new E(new it(.18,.28,9.2,8),h);Pt.position.y=4.6,Pt.castShadow=!0,P.add(Pt);const bt=new E(new k(1.25,.65,.7),h);bt.position.set(0,9.3,-.2),bt.rotation.x=.35,P.add(bt);const Ut=new E(new Be(1,.45),new $t({color:"#e2f1ff"}));Ut.position.set(0,9.24,-.56),Ut.rotation.x=.35,Ut.rotation.y=Math.PI,P.add(Ut);const xt=new E(new Ce(4.4,24,16,1,!0),new $t({color:"#b8dcff",transparent:!0,opacity:.055,side:xe,depthWrite:!1,blending:be}));xt.position.set(et*-1.4,4.4,-10.5),xt.rotation.x=-Math.PI*.36,xt.rotation.z=et*.14,P.add(xt),e.searchlights.push(xt),P.position.set(et*14.3,0,8.2),D.add(P)}s.add(D),e.barricadeGroup=D;const Z=new Yt;for(const et of[-1,1]){const P=new E(new it(.34,.4,10.2,8),h);P.position.set(et*14,5.1,0),P.castShadow=!0,Z.add(P)}const V=new E(new k(28.8,.7,.7),h);V.position.set(0,9.8,0),V.castShadow=!0,Z.add(V);const nt=new E(new k(10.6,2.5,.18),new _t({map:i0(),roughness:.72,metalness:.2}));nt.position.set(0,9.6,.44),nt.rotation.z=-.032,nt.castShadow=!0,Z.add(nt),Z.position.set(0,0,-32),s.add(Z);const ct=new _t({map:t.buildingMap,roughness:.88,metalness:.1});for(const et of[-1,1]){for(let Pt=-62;Pt<=4;Pt+=6){const bt=new E(new it(.06,.08,2.4,6),u);bt.position.set(et*19.6,1.2,Pt),s.add(bt)}const P=new E(new k(.05,.05,68),u);P.position.set(et*19.6,2.2,-29),s.add(P)}[[-17.2,2.5],[17.5,1.5],[-20.5,-8.5],[21.2,-10],[-18.2,-20],[19.2,-31.5],[-21,-42],[20.5,-52]].forEach(([et,P])=>r0(s,et,P,c,u)),[[-22.5,4.2,1.2],[-25.5,-3.5,1.35],[-18.8,-14.5,1],[-24,-32,1.3],[22.2,3.8,1.15],[25.8,-5.5,1.4],[19.5,-24.5,1.05],[24.5,-39,1.25]].forEach(([et,P,Pt])=>s0(s,et,P,Pt,p));const Jt=new E(new k(72,2.1,5.8),c);Jt.position.set(0,11.4,-66),Jt.rotation.z=-.025,Jt.castShadow=!0,s.add(Jt);for(const et of[-17,17,-29,29]){const P=new E(new k(2.3,12,2.5),c);P.position.set(et,5.8,-66),P.castShadow=!0,s.add(P)}[{x:-42,z:-84,w:14,h:38,d:14},{x:-24,z:-94,w:15,h:52,d:15},{x:-4,z:-102,w:18,h:44,d:15},{x:18,z:-96,w:14,h:54,d:14},{x:38,z:-86,w:16,h:40,d:13},{x:-31,z:-48,w:12,h:24,d:12},{x:32,z:-42,w:12,h:27,d:12},{x:-28,z:-18,w:10,h:17,d:11},{x:29,z:-16,w:11,h:19,d:11}].forEach((et,P)=>{const Pt=new Yt,bt=new E(new k(et.w,et.h,et.d),ct);bt.position.y=et.h/2-.5,bt.castShadow=!0,Pt.add(bt);const Ut=new E(new k(et.w+.5,.8,et.d+.5),c);Ut.position.y=et.h-.3,Pt.add(Ut);const xt=new E(new k(et.w*.42,2.8,et.d*.42),c);if(xt.position.set((P%2===0?-1:1)*et.w*.16,et.h+1.1,0),Pt.add(xt),et.h>22){const qt=new E(new it(.08,.16,7.5,6),h);qt.position.set(0,et.h+4,0),Pt.add(qt)}Pt.position.set(et.x,0,et.z),Pt.rotation.y=(P%3-1)*.06,s.add(Pt)});for(const et of[-1,1])for(let P=-60;P<=-4;P+=14){const Pt=new E(new it(.1,.14,7.4,6),h);Pt.position.set(et*13.7,3.7,P),P===-32&&et===-1&&(Pt.rotation.z=-.35),Pt.castShadow=!0,s.add(Pt);const bt=new E(new k(2.2,.12,.14),h);bt.position.set(et*12.6,7.3,P),s.add(bt)}const j=new Yt,st=new E(new k(2.8,2.5,8.8),new _t({color:"#4c4637",roughness:.86,metalness:.2}));st.position.y=1.65,st.castShadow=!0,j.add(st);const rt=new E(new k(2.86,.32,8.84),new _t({color:"#8f3024",roughness:.8}));rt.position.y=1.25,j.add(rt);const Rt=new E(new k(2.84,.88,7.6),new _t({color:"#11151c",roughness:.3,metalness:.7}));Rt.position.y=2.18,j.add(Rt),j.position.set(15.6,0,-15),j.rotation.y=-.28,j.rotation.z=.08,s.add(j);const It=new E(new k(2.6,2.5,6.4),new _t({color:"#2b4052",roughness:.78,metalness:.35}));It.position.set(-17.4,1.2,-6.5),It.rotation.y=.36,It.castShadow=!0,s.add(It);const Ft=new _t({color:"#1b1d20",roughness:.85,metalness:.45});[{x:-15.5,z:-24,rot:.42},{x:15.8,z:-42,rot:-.58},{x:-15.2,z:-56,rot:.25}].forEach(et=>{const P=new Yt,Pt=new E(new k(2.4,1,4.8),Ft);Pt.position.y=.65,Pt.castShadow=!0,P.add(Pt);const bt=new E(new k(2,.85,2.3),Ft);bt.position.set(0,1.45,-.3),bt.castShadow=!0,P.add(bt),P.position.set(et.x,0,et.z),P.rotation.y=et.rot,s.add(P);const Ut=new ss("#ff641a",9.5,22,1.5);Ut.position.set(et.x,2.2,et.z),s.add(Ut),e.burningLights.push({light:Ut,baseIntensity:9.5,phase:Math.random()*Math.PI*2});const xt=new xn(new an({map:t.glowSprite,color:"#ff7b29",transparent:!0,opacity:.9,blending:be,depthWrite:!1}));xt.position.set(et.x,1.9,et.z),xt.scale.set(3.5,3.5,1),s.add(xt);for(let qt=0;qt<5;qt++){const Et=new xn(new an({map:t.smokeSprite,color:"#222428",transparent:!0,opacity:.48,depthWrite:!1}));Et.position.set(et.x,2+qt*1.9,et.z);const R=2.6+qt*1.15;Et.scale.set(R,R,1),s.add(Et),e.ambientSmoke.push({sprite:Et,originX:et.x,originZ:et.z,age:qt*.9,maxAge:4.5})}});const Zt=new an({map:t.glowSprite,color:"#ff9636",transparent:!0,opacity:.85,blending:be,depthWrite:!1});for(let et=0;et<32;et++){const P=new xn(Zt);P.position.set((Math.random()-.5)*34,.8+Math.random()*11,-44+Math.random()*58);const Pt=.22+Math.random()*.28;P.scale.set(Pt,Pt,1),s.add(P),e.embers.push({sprite:P,vx:.4+Math.random()*.9,vy:.35+Math.random()*.65,phase:Math.random()*Math.PI*2})}return e}function a0(s,t,e){for(const n of s.burningLights)n.light.intensity=n.baseIntensity+Math.sin(e*9.5+n.phase)*2+Math.cos(e*17.3+n.phase*2)*1.2;s.searchlights.forEach((n,i)=>{const r=i===0?1:-1;n.rotation.z=r*(.14+Math.sin(e*.45+i*1.8)*.16)});for(const n of s.radarDishes)n.rotation.y+=t*1.15;for(const n of s.beacons){const i=Math.sin(e*4.2)>.2;n.color.set(i?"#ff2a2a":"#4a0d0d")}for(const n of s.ambientSmoke){n.age+=t,n.age>=n.maxAge&&(n.age=0);const i=n.age/n.maxAge;n.sprite.position.set(n.originX+i*2.2+Math.sin(e*.8+n.originZ)*.35,1.8+i*9.5,n.originZ+i*1);const r=2.4+i*5.8;n.sprite.scale.set(r,r,1),n.sprite.material.opacity=Math.sin(i*Math.PI)*.44}for(const n of s.embers)n.sprite.position.x+=n.vx*t+Math.sin(e*1.5+n.phase)*.35*t,n.sprite.position.y+=n.vy*t,(n.sprite.position.y>14||n.sprite.position.x>19)&&n.sprite.position.set(-17+Math.random()*30,.6+Math.random()*2,-44+Math.random()*58)}function l0(s){return{natoOlive:new _t({map:s.camoMap,color:"#7f916c",roughness:.68,metalness:.14}),heavyArmor:new _t({map:s.camoMap,color:"#9ca88c",roughness:.56,metalness:.24}),eliteArmor:new _t({color:"#c2b28f",roughness:.52,metalness:.22}),desertTan:new _t({color:"#c4b391",roughness:.7,metalness:.12}),parkerizedSteel:new _t({color:"#5c6673",roughness:.36,metalness:.72}),gunMetal:new _t({color:"#7a8696",roughness:.3,metalness:.78}),mattePolymer:new _t({color:"#3a414a",roughness:.72,metalness:.15}),rubberTire:new _t({color:"#2c3036",roughness:.9,metalness:.05}),brass:new _t({color:"#f2c14e",roughness:.25,metalness:.82}),sandbag:new _t({map:s.sandbagMap,color:"#c8b694",roughness:.92,metalness:.02}),concrete:new _t({map:s.concreteMap,color:"#9aa3ad",roughness:.82,metalness:.08}),glassCab:new _t({color:"#38bdf8",emissive:"#0c4a6e",emissiveIntensity:.45,roughness:.18,metalness:.75}),uniform:new _t({map:s.camoMap,color:"#637052",roughness:.86,metalness:.04}),specOpsUniform:new _t({color:"#465260",roughness:.72,metalness:.14}),plateCarrier:new _t({color:"#ae966e",roughness:.8,metalness:.06}),helmet:new _t({color:"#4b5540",roughness:.54,metalness:.2}),skin:new _t({color:"#d8ad8e",roughness:.8,metalness:.02}),opticGlass:new _t({color:"#38bdf8",emissive:"#0ea5e9",emissiveIntensity:1.1,roughness:.12,metalness:.85}),laserRed:new $t({color:"#ff2442",transparent:!0,opacity:.65}),ciwsDome:new _t({color:"#e6edf5",roughness:.36,metalness:.25}),goldAccent:new _t({color:"#fbbf24",emissive:"#d97706",emissiveIntensity:.45,roughness:.28,metalness:.75}),flameTank:new _t({color:"#b83227",roughness:.44,metalness:.42})}}function Dn(s,t,e=.95,n=7,i=2){const r=new sr(.145,.34,4,8);for(let o=0;o<i;o++)for(let a=0;a<n;a++){const l=-Math.PI*.85+a/(n-1)*Math.PI*.7,c=new E(r,t);c.rotation.z=Math.PI/2,c.rotation.y=-l+Math.PI/2,c.position.set(Math.cos(l)*e,.14+o*.23,Math.sin(l)*e-.1),c.castShadow=!0,c.receiveShadow=!0,s.add(c)}}function Ie(s,t="standing",e=!1){const n=new Yt,i=t==="kneeling"?.44:.68,r=e?s.specOpsUniform:s.uniform,o=e?s.parkerizedSteel:s.plateCarrier;if(t==="kneeling"){const g=new E(new k(.14,.36,.16),r);g.position.set(-.12,.18,-.06),n.add(g);const _=new E(new k(.14,.16,.38),r);_.position.set(.12,.1,.1),n.add(_)}else for(const g of[-.11,.11]){const _=new E(new k(.145,.52,.16),r);_.position.set(g,.26,g<0?-.05:.05),_.castShadow=!0,n.add(_);const p=new E(new k(.15,.12,.22),s.mattePolymer);p.position.set(g,.06,g<0?-.08:.02),n.add(p)}const a=new E(new k(.38,.48,.23),r);a.position.y=i,a.castShadow=!0,n.add(a);const l=new E(new k(.42,.35,.28),o);l.position.y=i+.02,n.add(l);for(const g of[-.1,0,.1]){const _=new E(new k(.075,.12,.05),e?s.mattePolymer:s.desertTan);_.position.set(g,i-.04,-.155),n.add(_)}const c=new E(new k(.28,.32,.14),o);c.position.set(0,i+.02,.18),n.add(c);const h=new E(new We(.13,10,10),s.skin);h.position.y=i+.36,n.add(h);const u=new E(new We(.165,12,8,0,Math.PI*2,0,Math.PI*.64),e?s.parkerizedSteel:s.helmet);u.position.y=i+.385,u.castShadow=!0,n.add(u);for(const g of[-.155,.155]){const _=new E(new k(.045,.085,.07),s.mattePolymer);_.position.set(g,i+.37,0),n.add(_)}const f=new E(new k(.055,.06,.07),s.gunMetal);f.position.set(0,i+.445,-.155),n.add(f);const m=new E(new k(.2,.075,.06),e?s.opticGlass:s.mattePolymer);m.position.set(0,i+.38,-.13),n.add(m);for(const g of[-.23,.23]){const _=new E(new k(.115,.115,.39),r);_.position.set(g*.85,i+.14,-.16),_.rotation.y=g<0?-.24:.24,_.castShadow=!0,n.add(_);const p=new E(new k(.04,.09,.09),e?s.goldAccent:s.plateCarrier);p.position.set(g*1.02,i+.16,-.02),n.add(p)}return n}function Gs(s,t=!1,e=!1){const n=new Yt,i=new E(new k(.05,.1,.24),s.mattePolymer);i.position.set(0,-.01,.28),n.add(i);const r=new E(new k(t?.095:.06,t?.12:.1,t?.38:.28),s.parkerizedSteel);r.castShadow=!0,n.add(r);const o=new E(t?new k(.13,.16,.14):new k(.045,.18,.08),t?s.natoOlive:s.gunMetal);o.position.set(0,-.12,-.03),t||(o.rotation.x=.18),n.add(o);const a=new E(new k(.055,.065,.12),s.mattePolymer);a.position.set(0,.085,.02),n.add(a);const l=new E(new k(.068,.075,.28),s.desertTan);l.position.set(0,.01,-.26),n.add(l);const c=new E(new it(.017,.02,t?.48:.34,8),s.gunMetal);if(c.rotation.x=Math.PI/2,c.position.set(0,.015,t?-.58:-.52),n.add(c),e){const h=new E(new it(.03,.03,.24,8),s.mattePolymer);h.rotation.x=Math.PI/2,h.position.set(0,.015,-.78),n.add(h)}return n}function Vr(s,t=.38,e=.22){const n=new Yt,i=new E(new it(t,t,e,16),s.rubberTire);i.rotation.z=Math.PI/2,i.castShadow=!0,n.add(i);const r=new E(new it(t*.56,t*.56,e+.02,12),s.natoOlive);r.rotation.z=Math.PI/2,n.add(r);const o=new E(new it(t*.22,t*.22,e+.04,8),s.parkerizedSteel);return o.rotation.z=Math.PI/2,n.add(o),n}function Wr(s,t,e,n={}){const i=l0(e),r=new Yt,o=new Yt,a=new Yt,l=[],c=[];if(t>=2&&!n.isGhost){const g=s==="rifleman"||s==="shotgunner"?.72:s==="himars_mlrs"||s==="m1a2_tank"?1.66:1.18,_=new E(new it(g*.96,g*1.04,.09,8),t===3?i.heavyArmor:i.concrete);_.position.y=.045,_.receiveShadow=!0,r.add(_);const p=new $t({color:t===3?"#fbbf24":"#38bdf8",transparent:!0,opacity:t===3?.9:.75,side:xe}),d=new E(new ei(g-.1,g+.04,32),p);d.rotation.x=-Math.PI/2,d.position.y=.095,r.add(d)}if(s==="rifleman"){if(o.position.set(0,t>=2?.08:0,0),r.add(o),t===1){const g=Ie(i,"standing",!1);o.add(g);const _=Gs(i,!1,!1);_.position.set(.08,.86,-.26),a.add(_);const p=new jt;p.position.set(.08,.88,-.98),a.add(p),l.push(p)}else if(t===2){Dn(r,i.sandbag,.66,5,1);const g=Ie(i,"kneeling",!1);g.position.set(-.24,0,.08),o.add(g);const _=Ie(i,"standing",!1);_.position.set(.28,0,.18),o.add(_);const p=Gs(i,!1,!0);p.position.set(-.16,.64,-.22),a.add(p);const d=Gs(i,!0,!1);d.position.set(.36,.86,-.14),a.add(d);const x=new jt;x.position.set(-.16,.65,-1.12);const S=new jt;S.position.set(.36,.88,-1),a.add(x,S),l.push(x,S)}else{Dn(r,i.sandbag,.74,6,2),[{x:0,z:-.05,pose:"kneeling",saw:!0},{x:-.38,z:.24,pose:"standing",saw:!1},{x:.38,z:.24,pose:"standing",saw:!1}].forEach(p=>{const d=Ie(i,p.pose,!0);d.position.set(p.x,0,p.z),o.add(d);const x=Gs(i,p.saw,!p.saw),S=p.pose==="kneeling"?.64:.88;x.position.set(p.x+.08,S,p.z-.26),a.add(x);const M=new jt;M.position.set(p.x+.08,S+.02,p.z-1.12),a.add(M),l.push(M)});const _=new E(new it(.01,.01,4.5,5),i.laserRed);_.rotation.x=Math.PI/2,_.position.set(.08,.66,-3.2),a.add(_)}o.add(a)}else if(s==="m2hb"){Dn(r,i.sandbag,.98,7,t>=2?3:2);const g=new E(new k(.34,.22,.2),i.natoOlive);if(g.position.set(.62,.14,.25),g.rotation.y=.35,r.add(g),t>=3){const d=new E(new it(.76,.88,.65,8),i.heavyArmor);d.position.set(0,.36,-.02),d.castShadow=!0,r.add(d)}else for(let d=0;d<3;d++){const x=d*(Math.PI*2/3)-Math.PI/2,S=new E(new it(.026,.032,.9,6),i.parkerizedSteel);S.position.set(Math.cos(x)*.28,.38,Math.sin(x)*.28-.08),S.rotation.z=Math.cos(x)*.52,S.rotation.x=-Math.sin(x)*.52,r.add(S)}if(o.position.set(0,t>=3?.92:.82,-.06),r.add(o),t<3){const d=Ie(i,"kneeling",t>=2);if(d.position.set(0,-.74,.54),o.add(d),t===2){const x=Ie(i,"kneeling",!1);x.position.set(-.5,-.74,.36),x.rotation.y=-.35,o.add(x)}}else{const d=new E(new k(1.12,.56,1.15),i.eliteArmor);d.castShadow=!0,o.add(d);const x=new E(new k(.86,.14,.86),i.gunMetal);x.position.y=.34,o.add(x);const S=new E(new k(1.15,.08,.2),i.goldAccent);S.position.set(0,.22,.42),o.add(S);const M=new E(new k(.28,.24,.32),i.parkerizedSteel);M.position.set(.32,.45,-.2),o.add(M);const U=new E(new ti(.08,12),i.opticGlass);U.position.set(.32,.45,-.37),U.rotation.y=Math.PI,o.add(U)}if((t>=3?[-.22,.22]:[0]).forEach(d=>{const x=new E(new k(.2,.22,.78),i.parkerizedSteel);x.position.set(d,0,0),x.castShadow=!0,a.add(x);const S=new E(new it(.056,.06,.4,10),i.gunMetal);S.rotation.x=Math.PI/2,S.position.set(d,.02,-.58),a.add(S);const M=new E(new it(.032,.04,t>=3?1.2:.98,10),i.parkerizedSteel);M.rotation.x=Math.PI/2,M.position.set(d,.02,t>=3?-1.18:-1.08),M.castShadow=!0,a.add(M);const U=new E(new it(.052,.032,.16,8),i.gunMetal);U.rotation.x=Math.PI/2,U.position.set(d,.02,t>=3?-1.8:-1.58),a.add(U);const C=new jt;C.position.set(d,.02,t>=3?-1.92:-1.68),a.add(C),l.push(C)}),(t>=3?[-.66,.66]:[-.24]).forEach(d=>{const x=new E(new k(.22,.3,.34),i.natoOlive);x.position.set(d,-.04,-.04),a.add(x);const S=new E(new k(.14,.05,.14),i.brass);S.position.set(d*.65,.04,-.04),a.add(S)}),t<3){const d=t>=2?.98:.56,x=new E(new k(d,.5,.06),t>=2?i.heavyArmor:i.natoOlive);x.position.set(0,.1,-.34),x.castShadow=!0,a.add(x)}o.add(a)}else if(s==="m82_sniper"){if(t>=3){const I=new E(new k(1.58,.85,1.58),i.concrete);I.position.y=.45,I.castShadow=!0,I.receiveShadow=!0,r.add(I);const y=new E(new k(1.66,.42,.24),i.heavyArmor);y.position.set(0,1.05,-.7),r.add(y)}else{const I=new E(new k(1.15,.06,1.55),i.desertTan);I.position.y=.04,r.add(I),Dn(r,i.sandbag,.74,5,t>=2?2:1)}if(t>=2){const I=Ie(i,"kneeling",t>=3);I.position.set(-.48,t>=3?.88:.08,.16),r.add(I);const y=new E(new k(.18,.16,.28),i.parkerizedSteel);y.position.set(-.48,t>=3?1.52:.72,-.2),r.add(y)}o.position.set(t>=2?.16:0,t>=3?1.46:.68,-.05),r.add(o);const g=Ie(i,"kneeling",t>=3);g.position.set(.06,-.56,.42),o.add(g);const _=t>=3,p=new E(new k(_?.17:.11,_?.22:.16,_?1.08:.88),i.parkerizedSteel);p.castShadow=!0,a.add(p);const d=new E(new k(.1,.26,.24),i.gunMetal);d.position.set(0,-.18,-.12),a.add(d);const x=new E(new it(.042,.034,.56,10),i.mattePolymer);x.rotation.x=Math.PI/2,x.position.set(0,_?.19:.14,-.04),a.add(x);const S=new E(new it(.056,.042,.14,10),i.opticGlass);S.rotation.x=Math.PI/2,S.position.set(0,_?.19:.14,-.32),a.add(S);const M=_?1.78:t===2?1.4:1.18,U=new E(new it(_?.042:.026,_?.052:.034,M,10),i.gunMetal);U.rotation.x=Math.PI/2,U.position.set(0,.02,-.46-M/2),U.castShadow=!0,a.add(U);const C=new E(new k(_?.24:.16,_?.12:.08,.26),i.parkerizedSteel);if(C.position.set(0,.02,-.5-M),a.add(C),t>=2){const I=new E(new it(.012,.012,7.5,5),i.laserRed);I.rotation.x=Math.PI/2,I.position.set(0,.08,-4.6),a.add(I)}const T=new jt;T.position.set(0,.02,-.7-M),a.add(T),l.push(T),o.add(a)}else if(s==="m134_minigun"){const g=new E(new it(t>=3?.92:.68,t>=3?1.12:.9,t>=3?.52:.34,8),t>=3?i.heavyArmor:i.parkerizedSteel);g.position.y=t>=3?.28:.18,g.castShadow=!0,r.add(g);const _=new E(new it(.24,.32,.72,10),i.natoOlive);if(_.position.y=.62,r.add(_),(t>=2?[-.62,.62]:[-.56]).forEach(M=>{const U=new E(new it(.34,.34,.48,14),i.natoOlive);U.position.set(M,.42,.18),U.castShadow=!0,r.add(U)}),o.position.set(0,t>=3?1.16:1.04,0),r.add(o),t>=3){const M=new E(new k(1.24,.68,1.2),i.eliteArmor);M.castShadow=!0,o.add(M);const U=new E(new k(1.28,.09,.22),i.goldAccent);U.position.set(0,.28,.44),o.add(U);const C=new E(new it(.36,.38,.62,14),i.ciwsDome);C.position.set(0,.65,.08),C.castShadow=!0,o.add(C);const T=new E(new We(.36,14,10,0,Math.PI*2,0,Math.PI/2),i.ciwsDome);T.position.set(0,.96,.08),o.add(T)}else{const M=new E(new k(t>=2?1.12:.86,t>=2?.7:.56,.07),t>=2?i.heavyArmor:i.natoOlive);M.position.set(0,.1,-.22),M.castShadow=!0,a.add(M)}const d=t>=3?[-.36,.36]:[0],x=t>=3?1.62:t===2?1.46:1.28,S=new it(.024,.024,x,6);d.forEach(M=>{const U=new E(new it(.22,.24,.72,12),i.parkerizedSteel);U.rotation.x=Math.PI/2,U.position.set(M,0,0),U.castShadow=!0,a.add(U);const C=new Yt;C.position.set(M,0,-.36);for(let I=0;I<6;I++){const y=I*Math.PI*2/6,v=new E(S,i.gunMetal);v.rotation.x=Math.PI/2,v.position.set(Math.cos(y)*.098,Math.sin(y)*.098,-x/2),v.castShadow=!0,C.add(v)}for(const I of[-x*.45,-x*.88]){const y=new E(new it(.14,.14,.075,12),i.parkerizedSteel);y.rotation.x=Math.PI/2,y.position.set(0,0,I),C.add(y)}a.add(C),c.push(C);const T=new jt;T.position.set(M,0,-.44-x),a.add(T),l.push(T)}),o.add(a)}else if(s==="m777_howitzer")if(t>=3){const g=new E(new k(2.05,.74,2.75),i.heavyArmor);g.position.set(0,.62,.15),g.castShadow=!0,g.receiveShadow=!0,r.add(g);for(const y of[-1.06,1.06]){const v=new E(new k(.42,.56,2.9),i.rubberTire);v.position.set(y,.32,.15),v.castShadow=!0,r.add(v);const A=new E(new k(.12,.34,2.86),i.natoOlive);A.position.set(y*1.18,.52,.15),r.add(A)}o.position.set(0,1.24,.25),r.add(o);const _=new E(new k(1.78,.82,2.05),i.eliteArmor);_.castShadow=!0,o.add(_);for(const y of[-.94,.94])for(let v=0;v<3;v++){const A=new E(new k(.12,.42,.48),i.heavyArmor);A.position.set(y,.04,-.5+v*.56),o.add(A)}const p=new E(new k(1.82,.1,.24),i.goldAccent);p.position.set(0,.42,.72),o.add(p);const d=new E(new it(.32,.34,.18,12),i.gunMetal);d.position.set(.44,.48,.15),o.add(d);const x=new Yt;x.position.set(0,.08,-.82),x.rotation.x=.22,o.add(x);const S=new E(new k(.76,.5,.52),i.parkerizedSteel);a.add(S);const M=3.65,U=new E(new it(.11,.16,M,14),i.parkerizedSteel);U.rotation.x=Math.PI/2,U.position.set(0,0,-M/2),U.castShadow=!0,a.add(U);const C=new E(new it(.18,.18,.65,14),i.gunMetal);C.rotation.x=Math.PI/2,C.position.set(0,0,-1.65),a.add(C);const T=new E(new k(.38,.26,.54),i.gunMetal);T.position.set(0,0,-M-.12),T.castShadow=!0,a.add(T);const I=new jt;I.position.set(0,0,-M-.45),a.add(I),l.push(I),x.add(a)}else{o.position.set(0,t>=2?.08:0,0),r.add(o);const g=new E(new k(.98,.38,.94),i.natoOlive);g.position.set(0,.48,.15),g.castShadow=!0,o.add(g);for(const C of[-1,1]){const T=new E(new k(.18,.18,1.85),i.natoOlive);T.position.set(C*.72,.24,1.02),T.rotation.y=C*-.42,T.rotation.x=-.14,T.castShadow=!0,o.add(T);const I=new E(new k(.36,.32,.12),i.parkerizedSteel);I.position.set(C*1.1,.14,1.82),o.add(I);const y=new E(new k(.16,.16,1.05),i.natoOlive);y.position.set(C*.62,.2,-.58),y.rotation.y=C*.44,o.add(y);const v=Vr(i,.44,.24);v.position.set(C*.88,.44,.08),o.add(v)}const _=Ie(i,"standing",t>=2);if(_.position.set(.96,0,.68),_.rotation.y=-.3,o.add(_),t===2){const C=Ie(i,"kneeling",!1);C.position.set(-.96,0,.62),C.rotation.y=.35,o.add(C);const T=new E(new k(1.55,.88,.08),i.heavyArmor);T.position.set(0,.94,-.38),T.castShadow=!0,o.add(T);for(let I=0;I<3;I++){const y=new E(new it(.06,.075,.48,8),i.brass);y.position.set(-1.15+I*.18,.24,.95),o.add(y)}}const p=new Yt;p.position.set(0,.84,.05),p.rotation.x=.26,o.add(p);const d=new E(new k(.46,.42,.95),i.natoOlive);d.castShadow=!0,a.add(d);for(const C of[-.26,.26]){const T=new E(new it(.085,.085,1.38,10),i.gunMetal);T.rotation.x=Math.PI/2,T.position.set(C,.02,-.68),a.add(T)}const x=t===2?3.05:2.75,S=new E(new it(.095,.14,x,12),i.parkerizedSteel);S.rotation.x=Math.PI/2,S.position.set(0,.04,-.4-x/2),S.castShadow=!0,a.add(S);const M=new E(new k(.32,.22,.44),i.gunMetal);M.position.set(0,.04,-.45-x),a.add(M);const U=new jt;U.position.set(0,.04,-.72-x),a.add(U),l.push(U),p.add(a)}else if(s==="himars_mlrs"){const g=t>=3?i.eliteArmor:t===2?i.heavyArmor:i.desertTan,_=t>=3,p=_?3.85:3.35,d=_?.92:.8,x=new E(new k(_?1.56:1.36,.28,p),i.parkerizedSteel);x.position.set(0,.56,0),x.castShadow=!0,r.add(x);const S=new E(new it(.2,.2,.82,10),i.gunMetal);S.rotation.x=Math.PI/2,S.position.set(-d+.05,.5,-.25),r.add(S);const M=new E(new k(.32,.3,.65),i.parkerizedSteel);M.position.set(d-.05,.5,-.25),r.add(M);for(const j of[-1,1]){const st=new E(new it(.07,.08,.6,8),i.gunMetal);st.position.set(j*(d+.14),.3,p/2-.15),r.add(st);const rt=new E(new k(.28,.08,.28),i.parkerizedSteel);rt.position.set(j*(d+.14),.04,p/2-.15),r.add(rt)}const U=_?[-1.35,-.48,.58,1.44]:[-1.1,.48,1.3];for(const j of U)for(const st of[-d,d]){const rt=Vr(i,.4,.26);rt.position.set(st,.4,j),r.add(rt);const Rt=new E(new k(.32,.07,.86),g);Rt.position.set(st,.86,j),r.add(Rt)}const C=_?-1.24:-1.04,T=_?1.72:1.5,I=new E(new k(T,.98,1.16),g);I.position.set(0,1.2,C),I.castShadow=!0,r.add(I);for(const j of[-T*.22,T*.22]){const st=new E(new k(T*.38,.34,.06),i.glassCab);st.position.set(j,1.38,C-.58),r.add(st)}const y=new E(new k(T+.14,.26,.24),i.parkerizedSteel);y.position.set(0,.72,C-.64),r.add(y);const v=new E(new k(T*.66,.3,.08),i.mattePolymer);v.position.set(0,.98,C-.59),r.add(v);for(const j of[-T*.38,T*.38]){const st=new E(new k(.16,.12,.08),new $t({color:"#fef3c7"}));st.position.set(j,.95,C-.6),r.add(st);const rt=new E(new k(.08,.22,.06),i.parkerizedSteel);rt.position.set(Math.sign(j)*(T/2+.12),1.36,C-.36),r.add(rt)}const A=Vr(i,.36,.22);A.rotation.y=Math.PI/2,A.position.set(-T*.32,1.15,C+.72),r.add(A);const N=new E(new it(.014,.02,1.5,5),i.parkerizedSteel);if(N.position.set(T*.42,2.4,C+.35),r.add(N),t>=2){const j=new E(new it(.28,.32,.16,12),i.parkerizedSteel);if(j.position.set(0,1.78,C),r.add(j),_){const st=new E(new k(.95,.26,.16),i.goldAccent);st.position.set(0,2,C),r.add(st)}}o.position.set(0,.95,_?.78:.68),r.add(o);const D=new E(new it(.66,.76,.34,12),i.parkerizedSteel);D.position.y=.06,o.add(D);for(const j of[-.62,.62]){const st=new E(new k(.14,.62,.85),i.gunMetal);st.position.set(j,.36,.1),o.add(st)}const F=new Yt;F.position.set(0,.64,0),F.rotation.x=.46,o.add(F);const H=_?1.74:t===2?1.4:1.12,W=_?1.08:.78,Z=_?2.45:2.02,V=new E(new k(H,W,Z),g);V.castShadow=!0,a.add(V);for(let j=-1;j<=1;j++){const st=new E(new k(H+.09,W+.07,.14),i.parkerizedSteel);st.position.set(0,0,j*(Z*.34)),a.add(st)}if(_){const j=new E(new k(H*.9,.07,.3),i.goldAccent);j.position.set(0,W/2+.04,.45),a.add(j)}const nt=new E(new k(H*.88,W*.82,.08),i.mattePolymer);nt.position.set(0,0,Z/2+.03),a.add(nt);const ct=_?3:2,vt=_||t===2?4:3,Ht=new it(.115,.115,.18,10),Jt=new Ce(.085,.24,10);for(let j=0;j<ct;j++)for(let st=0;st<vt;st++){const rt=(st/(vt-1)-.5)*(H-.34),Rt=(j/(ct-1)-.5)*(W-.32),It=new E(Ht,i.mattePolymer);It.rotation.x=Math.PI/2,It.position.set(rt,Rt,-Z/2-.04),a.add(It);const Ft=new E(Jt,i.brass);Ft.rotation.x=-Math.PI/2,Ft.position.set(rt,Rt,-Z/2-.09),a.add(Ft)}const J=new jt;J.position.set(0,.14,-Z/2-.22),a.add(J),l.push(J),F.add(a)}else if(s==="shotgunner"){o.position.set(0,t>=2?.08:0,0),r.add(o);const g=(_=!1)=>{const p=new Yt,d=new E(new k(.08,.12,.52),i.parkerizedSteel);p.add(d);const x=new E(new it(.025,.025,.48,8),i.gunMetal);x.rotation.x=Math.PI/2,x.position.set(0,.03,-.45),p.add(x);const S=new E(new it(.022,.022,.42,8),i.mattePolymer);if(S.rotation.x=Math.PI/2,S.position.set(0,-.02,-.42),p.add(S),_){const M=new E(new it(.09,.09,.08,12),i.desertTan);M.rotation.z=Math.PI/2,M.position.set(0,-.1,-.06),p.add(M)}return p};if(t===1){o.add(Ie(i,"standing",!1));const _=g(!1);_.position.set(.09,.85,-.26),a.add(_);const p=new jt;p.position.set(.09,.88,-.96),a.add(p),l.push(p)}else if(t===2){Dn(r,i.sandbag,.68,5,1);const _=Ie(i,"kneeling",!0);_.position.set(-.24,0,.06),o.add(_);const p=Ie(i,"standing",!1);p.position.set(.28,0,.16),o.add(p);const d=new E(new k(.46,.78,.06),i.parkerizedSteel);d.position.set(-.34,.56,-.34),o.add(d),[{x:-.14,y:.64,z:-.22},{x:.36,y:.86,z:-.16}].forEach(x=>{const S=g(!1);S.position.set(x.x,x.y,x.z),a.add(S);const M=new jt;M.position.set(x.x,x.y+.03,x.z-.72),a.add(M),l.push(M)})}else Dn(r,i.sandbag,.76,6,2),[{x:0,z:-.05,pose:"kneeling"},{x:-.38,z:.22,pose:"standing"},{x:.38,z:.22,pose:"standing"}].forEach(_=>{const p=Ie(i,_.pose,!0);p.position.set(_.x,0,_.z),o.add(p);const d=g(!0),x=_.pose==="kneeling"?.64:.88;d.position.set(_.x+.08,x,_.z-.24),a.add(d);const S=new jt;S.position.set(_.x+.08,x+.03,_.z-.96),a.add(S),l.push(S)});o.add(a)}else if(s==="flamer"){Dn(r,i.sandbag,1.12,7,1);const g=new E(new it(.86,1.02,.72,8),t>=3?i.eliteArmor:i.concrete);g.position.y=.38,g.castShadow=!0,g.receiveShadow=!0,r.add(g);const _=new E(new it(.92,.92,.12,8),i.parkerizedSteel);_.position.y=.78,r.add(_);const p=new E(new it(.95,.99,.12,8),new _t({map:e.hazardMap,roughness:.7}));p.position.y=.52,r.add(p);const d=new E(new k(.46,.56,.12),i.parkerizedSteel);d.position.set(0,.32,.9),r.add(d);const x=new E(new k(.68,.12,.08),new $t({color:"#ff8c24"}));x.position.set(0,.62,-.88),r.add(x),(t>=3?[[-.94,.1],[.94,.1],[-.78,.62],[.78,.62]]:t===2?[[-.92,.2],[.92,.2]]:[[.9,.2]]).forEach(([T,I])=>{const y=new E(new sr(.19,.54,6,10),i.flameTank);y.position.set(T,.56,I),y.castShadow=!0,r.add(y);for(const N of[.38,.72]){const D=new E(new it(.21,.21,.05,10),i.parkerizedSteel);D.position.set(T,N,I),r.add(D)}const v=new E(new it(.06,.06,.12,8),i.brass);v.position.set(T,.98,I),r.add(v);const A=new E(new it(.035,.035,.56,6),i.mattePolymer);A.position.set(T*.65,1,I*.5),A.rotation.z=T>0?1.25:-1.25,r.add(A)}),o.position.set(0,1.04,0),r.add(o);const M=new E(new it(.54,.68,.44,10),t>=3?i.heavyArmor:i.gunMetal);M.castShadow=!0,o.add(M);const U=new E(new it(.28,.3,.1,10),i.parkerizedSteel);U.position.set(0,.25,.08),o.add(U);for(const T of[-.48,.48]){const I=new E(new k(.12,.36,.62),i.natoOlive);I.position.set(T,0,-.15),o.add(I)}(t>=2?[-.24,.24]:[0]).forEach(T=>{const I=t>=3?1.32:1.06,y=new E(new it(.11,.12,I*.65,10),i.parkerizedSteel);y.rotation.x=Math.PI/2,y.position.set(T,.06,-.68),a.add(y);const v=new E(new it(.065,.08,I,10),i.gunMetal);v.rotation.x=Math.PI/2,v.position.set(T,.06,-.45-I/2),v.castShadow=!0,a.add(v);const A=new E(new it(.055,.055,.42,8),i.brass);A.rotation.x=Math.PI/2,A.position.set(T,-.09,-.85),a.add(A);const N=new E(new Ce(.11,.24,8),new _t({color:"#ff922b",emissive:"#ff4500",emissiveIntensity:1.9}));N.rotation.x=-Math.PI/2,N.position.set(T,.06,-.52-I),a.add(N);const D=new jt;D.position.set(T,.06,-.68-I),a.add(D),l.push(D)}),o.add(a)}else if(s==="javelin"){if(Dn(r,i.sandbag,.92,6,t>=2?2:1),t>=3){const p=new E(new it(.74,.92,.75,8),i.eliteArmor);p.position.y=.4,p.castShadow=!0,r.add(p)}else{const p=new E(new it(.1,.28,.75,8),i.parkerizedSteel);p.position.y=.38,r.add(p)}if(o.position.set(0,t>=3?1.05:.84,0),r.add(o),t<3){const p=Ie(i,"kneeling",t>=2);p.position.set(.32,-.78,.38),o.add(p)}else{const p=new E(new k(1,.52,.96),i.heavyArmor);p.castShadow=!0,o.add(p);const d=new E(new k(.36,.32,.42),i.parkerizedSteel);d.position.set(0,.42,-.25),o.add(d);const x=new E(new ti(.1,12),i.opticGlass);x.position.set(0,.42,-.47),x.rotation.y=Math.PI,o.add(x)}const g=new Yt;g.rotation.x=.48,o.add(g),(t>=3?[[-.42,.24],[.42,.24],[-.42,-.14],[.42,-.14]]:t===2?[[-.22,.08],[.22,.08]]:[[0,.08]]).forEach(([p,d])=>{const x=new E(new it(.12,.12,1.48,12),i.natoOlive);x.rotation.x=Math.PI/2,x.position.set(p,d,-.15),x.castShadow=!0,a.add(x);for(const M of[-.9,.6]){const U=new E(new it(.145,.145,.14,12),i.mattePolymer);U.rotation.x=Math.PI/2,U.position.set(p,d,M),a.add(U)}const S=new jt;S.position.set(p,d,-1),a.add(S),l.push(S)}),g.add(a)}else if(s==="m1a2_tank"){const g=t>=3?i.eliteArmor:t===2?i.heavyArmor:i.desertTan,_=new E(new k(1.96,.48,3.25),i.parkerizedSteel);_.position.set(0,.44,.08),r.add(_);const p=new E(new k(2.24,.34,3.12),g);p.position.set(0,.72,.08),p.castShadow=!0,p.receiveShadow=!0,r.add(p);const d=new E(new k(2.14,.28,.88),g);d.position.set(0,.64,-1.72),d.rotation.x=.32,d.castShadow=!0,r.add(d);const x=new E(new k(.46,.1,.42),i.parkerizedSteel);x.position.set(0,.88,-1.34),r.add(x);for(const F of[-.88,.88]){const H=new E(new k(.22,.16,.18),i.parkerizedSteel);H.position.set(F,.82,-1.76),r.add(H);const W=new E(new k(.14,.1,.06),new $t({color:"#fef3c7"}));W.position.set(F,.82,-1.86),r.add(W)}const S=new E(new k(1.68,.12,.92),i.mattePolymer);S.position.set(0,.9,1.18),r.add(S);const M=new it(.24,.24,.36,12),U=new it(.11,.11,.39,8);for(const F of[-1.14,1.14]){const H=new E(new k(.42,.14,3.55),i.rubberTire);H.position.set(F,.09,.05),r.add(H);const W=new E(new k(.42,.1,3.5),i.rubberTire);W.position.set(F,.56,.05),r.add(W);for(let V=0;V<7;V++){const nt=-1.42+V*.49,ct=new E(M,i.rubberTire);ct.rotation.z=Math.PI/2,ct.position.set(F,.28,nt),r.add(ct);const vt=new E(U,g);vt.rotation.z=Math.PI/2,vt.position.set(F,.28,nt),r.add(vt)}const Z=new E(new k(.11,.34,3.45),i.heavyArmor);if(Z.position.set(F*1.18,.58,.05),Z.castShadow=!0,r.add(Z),t>=2)for(let V=0;V<6;V++){const nt=new E(new k(.14,.3,.46),i.eliteArmor);nt.position.set(F*1.25,.58,-1.25+V*.52),r.add(nt)}}o.position.set(0,1.16,.04),r.add(o);const C=new E(new k(1.82,.58,2.28),g);C.castShadow=!0,o.add(C);for(const F of[-1,1]){const H=new E(new k(.68,.54,.72),g);H.position.set(F*.64,-.01,-1.04),H.rotation.y=F*-.34,H.castShadow=!0,o.add(H);const W=new E(new k(.16,.2,.28),i.parkerizedSteel);W.position.set(F*.98,.14,-.78),W.rotation.x=.35,W.rotation.y=F*-.25,o.add(W)}const T=new E(new k(1.76,.38,.58),i.parkerizedSteel);T.position.set(0,.08,1.42),o.add(T);for(const F of[-.74,.74]){const H=new E(new it(.012,.02,1.85,5),i.parkerizedSteel);H.position.set(F,1.15,1.05),H.rotation.x=-.1,o.add(H)}if(t>=3){const F=new E(new k(1.88,.09,.26),i.goldAccent);F.position.set(0,.31,.78),o.add(F)}const I=new E(new it(.32,.36,.18,12),i.gunMetal);I.position.set(.46,.36,-.05),o.add(I);const y=new E(new k(.18,.24,.55),i.parkerizedSteel);y.position.set(.46,.56,-.12),o.add(y);const v=new E(new it(.022,.026,.72,6),i.gunMetal);v.rotation.x=Math.PI/2,v.position.set(.46,.58,-.68),o.add(v);const A=new E(new it(.2,.24,.34,10),i.gunMetal);A.position.set(-.56,.44,-.42),o.add(A);const N=new E(new ti(.11,10),i.opticGlass);N.position.set(-.56,.46,-.64),N.rotation.y=Math.PI,o.add(N),(t>=3?[-.28,.28]:[0]).forEach(F=>{const H=new E(new k(.46,.42,.48),i.parkerizedSteel);H.position.set(F,0,-1.24),a.add(H);const W=t>=3?3.55:3.2,Z=new E(new it(.105,.128,1.35,12),g);Z.rotation.x=Math.PI/2,Z.position.set(F,0,-1.9),a.add(Z);const V=new E(new it(.078,.105,W,12),i.gunMetal);V.rotation.x=Math.PI/2,V.position.set(F,0,-1.25-W/2),V.castShadow=!0,a.add(V);const nt=new E(new it(.155,.155,.62,12),g);nt.rotation.x=Math.PI/2,nt.position.set(F,0,-2.62),a.add(nt);const ct=new E(new k(.05,.18,.06),i.parkerizedSteel);ct.position.set(F,.12,-1.2-W),a.add(ct);const vt=new jt;vt.position.set(F,0,-1.35-W),a.add(vt),l.push(vt)}),o.add(a)}let h=null,u=null,f=null;const m=1.24;if(!n.isGhost){const g=new E(new Be(m+.06,.15),new $t({color:"#0b111a",transparent:!0,opacity:.85,depthTest:!1}));f=new $t({color:"#38bdf8",depthTest:!1}),u=new E(new Be(m,.095),f),u.position.z=.01,h=new Yt,h.add(g),h.add(u),h.position.set(0,s==="m1a2_tank"||s==="himars_mlrs"?2.55:2,0),h.renderOrder=12,h.visible=!1,r.add(h)}return n.isGhost&&r.traverse(g=>{g.isMesh&&(g.castShadow=!1,g.receiveShadow=!1,g.material=new _t({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:.45,transparent:!0,opacity:.58,roughness:.4,depthWrite:!1}))}),{root:r,turretYaw:o,recoilGroup:a,muzzlePoints:l,spinGroups:c,durGroup:h,durFill:u,durFillMat:f,durBarWidth:m}}function c0(s,t=null){const e=new Yt,n=s.scale,i=s.id==="crawler"?"#7c3333":s.id==="runner"?"#8c6969":s.id==="bloater"?"#655970":s.id==="tyrant"?"#3b1e22":s.id==="juggernaut"?"#4c4648":"#788572",r=new _t({map:t?t.zombieSkinMap:null,color:i,roughness:.78,metalness:.06}),o=new _t({color:"#6e0d12",emissive:"#2b0406",emissiveIntensity:.35,roughness:.32,metalness:.15}),a=new _t({color:"#c4b89b",roughness:.75,metalness:.05}),l=s.id==="hazmat"?"#b88c14":s.id==="juggernaut"?"#262b33":s.id==="brute"?"#242b34":s.id==="runner"?"#381e20":"#2c2926",c=new _t({map:t&&s.id!=="hazmat"?t.zombieSkinMap:null,color:l,roughness:s.id==="hazmat"?.48:.9,metalness:s.id==="juggernaut"||s.id==="brute"?.48:.05}),h=s.id==="bloater"||s.id==="hazmat"?"#a3ff12":s.id==="tyrant"||s.id==="juggernaut"||s.id==="brute"?"#ff1e1e":s.id==="runner"||s.id==="crawler"?"#ff451a":"#e6ff8a",u=new $t({color:h}),f=new Yt;e.add(f);const m=new E(new k(.21,.72,.23),c);m.position.set(-.17,.36,0),f.add(m);const g=new E(new k(.21,.72,.23),c);g.position.set(.17,.36,0),f.add(g);const _=s.id==="juggernaut"?.96:s.id==="bloater"?.86:s.id==="brute"?.76:.54,p=s.id==="bloater"||s.id==="juggernaut"?.66:.34,d=new E(new k(_,.74,p),c);if(d.position.set(0,1.07,0),d.rotation.x=s.id==="runner"?.42:.18,d.castShadow=!0,f.add(d),s.id==="shambler"||s.id==="runner"||s.id==="crawler"){const N=new E(new k(.32,.32,.08),o);N.position.set(.03,1.08,p/2+.02),f.add(N);for(let D=0;D<3;D++){const F=new E(new k(.24,.035,.09),a);F.position.set(.03,1.16-D*.08,p/2+.03),f.add(F)}}const x=new E(new k(.35,.38,.35),s.id==="hazmat"?c:r);if(x.position.set(0,1.62,s.id==="runner"?.2:.08),x.rotation.z=s.id==="shambler"?.18:s.id==="runner"?-.14:0,x.castShadow=!0,f.add(x),s.id!=="hazmat"&&s.id!=="brute"&&s.id!=="juggernaut"){const N=new E(new k(.2,.1,.08),o);N.position.set(0,1.5,x.position.z+.16),f.add(N)}for(const N of[-.075,.075]){const D=new E(new k(.085,.065,.04),new $t({color:"#0c0506"}));D.position.set(N,1.66,x.position.z+.165),f.add(D);const F=new E(new k(.05,.038,.05),u);F.position.set(N,1.66,x.position.z+.18),f.add(F)}const S=s.id==="hazmat"||s.id==="juggernaut"?c:r,M=new E(new k(.17,.72,.17),S);M.position.set(-_/2-.09,1.23,.26),M.rotation.x=-Math.PI*.42,f.add(M);const U=new E(new k(.17,.72,.17),S);if(U.position.set(_/2+.09,1.23,.26),U.rotation.x=-Math.PI*.42,f.add(U),s.id==="runner"||s.id==="crawler"||s.id==="tyrant")for(const N of[M,U]){const D=new E(new Ce(.075,.24,5),o);D.position.set(0,-.44,0),D.rotation.x=Math.PI,N.add(D)}if(s.id==="crawler"){f.rotation.x=1.05,f.position.y=.26;for(let N=0;N<4;N++){const D=new E(new Ce(.06,.18,5),a);D.position.set(0,.86+N*.16,-.2),D.rotation.x=-Math.PI/2,f.add(D)}}else if(s.id==="hazmat"){const N=new E(new k(.32,.16,.06),new _t({color:"#111827",emissive:"#3f6212",emissiveIntensity:.45,roughness:.2,metalness:.8}));N.position.set(0,1.64,.25),f.add(N);const D=new E(new it(.07,.07,.12,8),new _t({color:"#1f2937"}));D.rotation.x=Math.PI/2,D.position.set(0,1.53,.28),f.add(D);const F=new E(new it(.18,.18,.62,8),new _t({color:"#84cc16",emissive:"#65a30d",emissiveIntensity:1}));F.position.set(0,1.15,-.28),f.add(F)}else if(s.id==="brute"){const N=new _t({color:"#2b3440",roughness:.42,metalness:.72}),D=new E(new k(.88,1.18,.12),N);D.position.set(-.22,1.05,.48),D.castShadow=!0,f.add(D);const F=new E(new k(.54,.45,.14),o);F.position.set(-.18,1.18,.49),f.add(F);const H=new E(new k(.42,.22,.42),N);H.position.set(0,1.72,.08),f.add(H)}else if(s.id==="juggernaut"){const N=new _t({color:"#39424d",roughness:.42,metalness:.7}),D=new E(new it(.46,.54,.28,10),N);D.position.set(0,1.5,.02),f.add(D);for(const W of[-.56,.56]){const Z=new E(new k(.36,.38,.46),N);Z.position.set(W,1.38,.04),Z.castShadow=!0,f.add(Z);const V=new E(new Ce(.08,.34,5),a);V.position.set(W*1.12,1.66,.04),V.rotation.z=W<0?.4:-.4,f.add(V)}const F=new E(new k(.9,.74,.18),N);F.position.set(0,1.06,.38),f.add(F);const H=new E(new k(.42,.34,.21),o);H.position.set(0,1.08,.39),f.add(H)}else if(s.id==="bloater"){const N=new _t({color:"#a3e635",emissive:"#65a30d",emissiveIntensity:1.25,roughness:.28}),D=new E(new We(.36,10,10),N);D.position.set(.2,1.24,-.22),f.add(D);const F=new E(new We(.28,10,10),N);F.position.set(-.24,1.12,.26),f.add(F);const H=new E(new We(.22,8,8),N);H.position.set(.18,.92,.28),f.add(H)}else if(s.id==="tyrant"){const N=new _t({color:"#dc2626",emissive:"#ef4444",emissiveIntensity:1.9,roughness:.25}),D=new E(new We(.34,12,10),N);D.position.set(0,1.14,.24),f.add(D);for(const F of[-.52,.52]){const H=new E(new k(.38,.4,.44),a);H.position.set(F,1.4,.02),H.rotation.z=F<0?.28:-.28,f.add(H)}for(const F of[-.14,.14]){const H=new E(new Ce(.075,.42,6),a);H.position.set(F,1.92,.06),H.rotation.z=F<0?.35:-.35,H.rotation.x=.25,f.add(H)}for(let F=0;F<6;F++){const H=F%2===0,W=new E(new Ce(.15,.64,6),F<4?a:N);W.position.set((H?-1:1)*(.3+(F<2?.18:0)),1.56-Math.floor(F/2)*.2,-.1),W.rotation.x=-.4,W.rotation.z=H?.38:-.38,f.add(W)}}f.scale.setScalar(n);const C=s.isBoss?2.7:1.05*Math.max(.85,n*.85),T=s.isBoss?.22:.11,I=new E(new Be(C,T),new $t({color:"#11161c",transparent:!0,opacity:.78,depthTest:!1})),y=new $t({color:s.isBoss?"#ef4444":s.armor>=.55?"#f59e0b":"#22c55e",depthTest:!1}),v=new E(new Be(C-.04,T-.03),y);v.position.z=.01;const A=new Yt;return A.add(I),A.add(v),A.position.set(0,(s.isCrawler?1.1:2.15*n)+.35,0),A.renderOrder=10,e.add(A),{root:e,bodyGroup:f,limbs:{leftLeg:m,rightLeg:g,leftArm:M,rightArm:U},materials:[r,c],hpGroup:A,hpFill:v,hpFillMat:y,barWidth:C-.04}}function h0(){const s=new Yt,t=new _t({color:"#4f5862",roughness:.44,metalness:.7}),e=new _t({color:"#1e242b",roughness:.38,metalness:.84}),n=new $t({color:"#ff9636"}),i=new E(new it(.32,.46,6.8,10),t);i.rotation.x=Math.PI/2,s.add(i);const r=new E(new We(.36,10,8),new _t({color:"#1e3a5f",roughness:.15,metalness:.9}));r.scale.set(.85,.65,2.2),r.position.set(0,.34,-1.3),s.add(r);const o=new E(new k(8.6,.15,1.48),t);o.position.set(0,-.05,-.2),s.add(o);const a=new E(new k(3.1,.12,.78),t);a.position.set(0,.24,2.85),s.add(a);for(const l of[-1.45,1.45]){const c=new E(new k(.11,1.08,.78),t);c.position.set(l,.66,2.85),s.add(c)}for(const l of[-.74,.74]){const c=new E(new it(.3,.3,1.75,10),e);c.rotation.x=Math.PI/2,c.position.set(l,.38,1.45),s.add(c);const h=new E(new Ce(.24,1.45,8),n);h.rotation.x=Math.PI/2,h.position.set(l,.38,2.9),s.add(h)}return s}function d0(){const s=new Yt,t=new E(new it(.14,.2,1.35,8),new _t({color:"#394235",roughness:.55,metalness:.45}));s.add(t);const e=new E(new Ce(.2,.42,8),new _t({color:"#eab308",roughness:.4,metalness:.5}));e.rotation.x=Math.PI,e.position.y=-.88,s.add(e);const n=new E(new k(.54,.36,.06),new _t({color:"#272c33",roughness:.5,metalness:.7}));return n.position.y=.62,s.add(n),s}class u0{constructor(t,e){this.scene=t,this.textures=e,this.effects=[],this.dynamicLights=[],this.sphereGeo=new We(1,12,10),this.ringGeo=new ei(.68,1,32),this.boxGeo=new k(.18,.18,.18),this.casingGeo=new it(.018,.018,.085,6),this.craterGeo=new ti(1,20),this.flashConeGeo=new Ce(.18,.85,6),this.flashConeGeo.rotateX(-Math.PI/2),this.flashConeGeo.translate(0,0,-.42)}spawnMuzzleFlash(t,e=null,n="#ffbe55",i=1,r=!0){const o=new xn(new an({map:this.textures.glowSprite,color:n,transparent:!0,opacity:.96,blending:be,depthWrite:!1}));if(o.position.copy(t),o.scale.set(i*1.35,i*1.35,1),this.scene.add(o),this.effects.push({mesh:o,age:0,maxAge:.075,update:(a,l)=>{o.material.opacity=1-l;const c=i*(1.2+l*.85);o.scale.set(c,c,1)}}),e&&this.effects.length<180){const a=new $t({color:"#ffe8a3",transparent:!0,opacity:.9,blending:be,depthWrite:!1}),l=new E(this.flashConeGeo,a);l.position.copy(t),l.lookAt(t.clone().add(e)),l.scale.setScalar(i*.9),this.scene.add(l),this.effects.push({mesh:l,age:0,maxAge:.06,update:(c,h)=>{a.opacity=(1-h)*.9,l.scale.setScalar(i*(.9+h*.55))}})}if(r&&this.dynamicLights.length<7){const a=new ss(n,5.5*i,12,1.7);a.position.copy(t),this.scene.add(a),this.dynamicLights.push({light:a,age:0,maxAge:.09,baseIntensity:5.5*i})}}spawnBulletBolt(t,e,n={}){const{color:i="#ffe27a",coreColor:r="#ffffff",speed:o=115,length:a=2.6,radius:l=.036,smokeTrail:c=!1}=n,h=new L().subVectors(e,t),u=h.length();if(u<.2)return;h.normalize();const f=new Yt,m=new it(l*.45,l,a,6,1,!0);m.rotateX(Math.PI/2);const g=new $t({color:i,transparent:!0,opacity:.95,blending:be,depthWrite:!1});f.add(new E(m,g));const _=new it(l*.2,l*.45,a*.85,5,1,!0);_.rotateX(Math.PI/2);const p=new $t({color:r,transparent:!0,opacity:1,blending:be,depthWrite:!1});f.add(new E(_,p)),f.position.copy(t),f.lookAt(e),this.scene.add(f);const d=Math.max(.055,Math.min(.28,u/o));if(this.effects.push({mesh:f,age:0,maxAge:d,disposeChildren:!0,update:(x,S)=>{f.position.lerpVectors(t,e,S),g.opacity=S>.85?(1-S)*6:.95,p.opacity=S>.85?(1-S)*6:1}}),c){const x=new it(.028,.015,u,6,1,!0);x.rotateX(Math.PI/2);const S=new $t({color:"#e2e8f0",transparent:!0,opacity:.36,depthWrite:!1}),M=new E(x,S);M.position.copy(t).addScaledVector(h,u*.5),M.lookAt(e),this.scene.add(M),this.effects.push({mesh:M,age:0,maxAge:.42,disposeGeo:!0,update:(U,C)=>{S.opacity=(1-C)*.36}})}}spawnMuzzleBlastV(t,e){const n=new L().crossVectors(e,new L(0,1,0)).normalize();for(const i of[-1,1]){const r=new xn(new an({map:this.textures.smokeSprite,color:"#e2e8f0",transparent:!0,opacity:.65,depthWrite:!1}));r.position.copy(t),r.scale.set(.55,.55,1),this.scene.add(r);const o=n.clone().multiplyScalar(i*5.2).addScaledVector(e,-1.6);o.y=.6,this.effects.push({mesh:r,age:0,maxAge:.38,update:(a,l,c)=>{r.position.addScaledVector(o,c*(1-l*.7));const h=.55+l*1.85;r.scale.set(h,h,1),r.material.opacity=(1-l)*.6}})}}spawnShellCasing(t,e=null){if(this.effects.length>160)return;const n=new _t({color:"#eab949",metalness:.92,roughness:.22}),i=new E(this.casingGeo,n);i.position.copy(t),this.scene.add(i);const o=(e?e.clone():new L(1,0,0)).multiplyScalar(1.8+Math.random()*1.4).add(new L(0,2.3+Math.random()*1.1,(Math.random()-.5)*1));this.effects.push({mesh:i,age:0,maxAge:.52,update:(a,l,c)=>{o.y-=13.5*c,i.position.addScaledVector(o,c),i.position.y<.22&&(i.position.y=.22,o.y=Math.abs(o.y)*.32,o.x*=.65,o.z*=.65),i.rotation.x+=c*18,i.rotation.z+=c*14}})}spawnFlameJet(t,e){if(this.effects.length>220)return;const n=new L().subVectors(e,t).normalize();for(let i=0;i<4;i++){const r=new xn(new an({map:this.textures.glowSprite,color:i%2===0?"#ff6a00":"#ffb703",transparent:!0,opacity:.9,blending:be,depthWrite:!1}));r.position.copy(t),r.scale.set(.65,.65,1),this.scene.add(r);const o=17+Math.random()*8,a=new L((Math.random()-.5)*.28,(Math.random()-.3)*.14,(Math.random()-.5)*.28),l=n.clone().add(a).normalize().multiplyScalar(o);this.effects.push({mesh:r,age:0,maxAge:.36+Math.random()*.14,update:(c,h,u)=>{r.position.addScaledVector(l,u),r.position.y=Math.max(.28,r.position.y+u*.85);const f=.7+h*2.5;r.scale.set(f,f,1),r.material.opacity=(1-h)*.88}})}}spawnMuzzleShockRing(t,e,n=1.6){const i=new $t({color:"#ffdf9e",transparent:!0,opacity:.85,side:xe,blending:be,depthWrite:!1}),r=new E(this.ringGeo,i);r.position.copy(t),r.lookAt(t.clone().add(e)),r.scale.setScalar(.35*n),this.scene.add(r),this.effects.push({mesh:r,age:0,maxAge:.24,update:(o,a)=>{r.scale.setScalar((.35+a*1.9)*n),i.opacity=(1-a)*.85}})}spawnRocketExhaust(t,e="#ff8c24",n=.72){if(this.effects.length>235)return;const i=new xn(new an({map:this.textures.glowSprite,color:e,transparent:!0,opacity:.92,blending:be,depthWrite:!1}));i.position.copy(t),i.scale.set(n,n,1),this.scene.add(i),this.effects.push({mesh:i,age:0,maxAge:.22,update:(r,o)=>{const a=n*(1+o*.9);i.scale.set(a,a,1),i.material.opacity=(1-o)*.92}})}spawnSmokePuff(t,e=1,n="#60646b",i=.7){if(this.effects.length>220)return;const r=new xn(new an({map:this.textures.smokeSprite,color:n,transparent:!0,opacity:.58,depthWrite:!1}));r.position.copy(t),r.scale.set(e,e,1),this.scene.add(r),this.effects.push({mesh:r,age:0,maxAge:i,update:(o,a,l)=>{r.position.y+=l*1.55;const c=e*(1+a*2.15);r.scale.set(c,c,1),r.material.opacity=(1-a)*.56}})}spawnImpact(t,e="#ff9f43",n=!1){const i=n?6:5;for(let r=0;r<i;r++){const o=new $t({color:n?r%2===0?"#991b1b":"#450a0a":e,transparent:!0,opacity:.92}),a=new E(this.boxGeo,o);a.position.copy(t),a.scale.setScalar(n?.58:.44),this.scene.add(a);const l=new L((Math.random()-.5)*7.2,2.4+Math.random()*4.8,(Math.random()-.5)*7.2);this.effects.push({mesh:a,age:0,maxAge:.36,update:(c,h,u)=>{l.y-=15*u,a.position.addScaledVector(l,u),a.rotation.x+=u*9,o.opacity=1-h}})}}spawnExplosion(t,e=3.8,n="#ff6a1a",i=!0){const r=new $t({color:"#fff6d6",transparent:!0,opacity:.98,blending:be,depthWrite:!1}),o=new E(this.sphereGeo,r);o.position.set(t.x,Math.max(.45,t.y),t.z),o.scale.setScalar(.35),this.scene.add(o),this.effects.push({mesh:o,age:0,maxAge:.38,update:(c,h)=>{o.scale.setScalar(.35+Math.pow(h,.55)*e*.8),r.opacity=(1-h)*.98}});for(let c=0;c<2;c++){const h=new $t({color:c===0?n:"#d6c7b2",transparent:!0,opacity:c===0?.92:.55,side:xe,blending:c===0?be:Bn,depthWrite:!1}),u=new E(this.ringGeo,h);u.rotation.x=-Math.PI/2,u.position.set(t.x,.14+c*.03,t.z),u.scale.setScalar(.4),this.scene.add(u),this.effects.push({mesh:u,age:0,maxAge:c===0?.45:.72,update:(f,m)=>{u.scale.setScalar(.4+Math.pow(m,.7)*e*(c===0?1.15:1.65)),h.opacity=(1-m)*(c===0?.92:.55)}})}const a=e>=4.2?14:9;for(let c=0;c<a;c++){const h=c>=Math.floor(a*.48),u=new xn(new an({map:h?this.textures.smokeSprite:this.textures.glowSprite,color:h?"#222428":c%3===0?"#fff0b3":c%2===0?n:"#ff9f1c",transparent:!0,opacity:h?.78:.96,blending:h?Bn:be,depthWrite:!1})),f=e*(h?.56:.42);u.position.set(t.x+(Math.random()-.5)*f,.4+Math.random()*1.1,t.z+(Math.random()-.5)*f);const m=e*(h?.95:.82);u.scale.set(m,m,1),this.scene.add(u);const g=(h?4.8:3.2)+Math.random()*5.2,_=(Math.random()-.5)*2.8,p=(Math.random()-.5)*2.8;this.effects.push({mesh:u,age:0,maxAge:h?1.5:.72,update:(d,x,S)=>{u.position.x+=_*S*(1-x),u.position.z+=p*S*(1-x),u.position.y+=g*S*(1-x*.6);const M=m*(.85+x*(h?2.1:1.45));u.scale.set(M,M,1),u.material.opacity=(1-x)*(h?.72:.94)}})}const l=e>=4?15:8;for(let c=0;c<l;c++){const h=new $t({color:c%2===0?"#ff9838":"#2d2a26",transparent:!0,opacity:.95}),u=new E(this.boxGeo,h);u.position.set(t.x,.6,t.z),u.scale.setScalar(.55+Math.random()*.65),this.scene.add(u);const f=new L((Math.random()-.5)*e*3.8,5.5+Math.random()*7.5,(Math.random()-.5)*e*3.8);this.effects.push({mesh:u,age:0,maxAge:.85,update:(m,g,_)=>{f.y-=18*_,u.position.addScaledVector(f,_),u.position.y=Math.max(.1,u.position.y),u.rotation.x+=_*11,u.rotation.y+=_*9,h.opacity=1-g}})}if(i){const c=new $t({color:"#0e0f11",transparent:!0,opacity:.62,depthWrite:!1}),h=new E(this.craterGeo,c);h.rotation.x=-Math.PI/2,h.position.set(t.x,.045,t.z),h.scale.setScalar(e*.45),this.scene.add(h),this.effects.push({mesh:h,age:0,maxAge:9,update:(u,f)=>{f>.7&&(c.opacity=(1-(f-.7)/.3)*.62)}})}if(this.dynamicLights.length<8){const c=new ss(n,18,e*6,1.45);c.position.set(t.x,2.4,t.z),this.scene.add(c),this.dynamicLights.push({light:c,age:0,maxAge:.42,baseIntensity:18})}}spawnEmpWave(t){const e=new $t({color:"#38bdf8",transparent:!0,opacity:.78,side:xe,blending:be,depthWrite:!1}),n=new E(this.ringGeo,e);n.rotation.x=-Math.PI/2,n.position.set(t.x,.35,t.z),n.scale.setScalar(1),this.scene.add(n),this.effects.push({mesh:n,age:0,maxAge:1.15,update:(i,r)=>{n.scale.setScalar(1+r*78),e.opacity=(1-r)*.78}})}update(t){for(let e=this.effects.length-1;e>=0;e--){const n=this.effects[e];n.age+=t;const i=Math.min(1,n.age/n.maxAge);n.update(n,i,t),n.age>=n.maxAge&&(this.scene.remove(n.mesh),n.disposeChildren?n.mesh.traverse(r=>{r.isMesh&&(r.geometry&&r.geometry.dispose(),r.material&&r.material.dispose())}):(n.disposeGeo&&n.mesh.geometry&&n.mesh.geometry.dispose(),n.mesh.material&&n.mesh.material.dispose()),this.effects.splice(e,1))}for(let e=this.dynamicLights.length-1;e>=0;e--){const n=this.dynamicLights[e];n.age+=t;const i=Math.min(1,n.age/n.maxAge);n.light.intensity=n.baseIntensity*(1-i),n.age>=n.maxAge&&(this.scene.remove(n.light),this.dynamicLights.splice(e,1))}}}class f0{constructor(){this.ctx=null,this.enabled=!0,this.masterGain=null,this.noiseBuffer=null,this.lastPlayed={}}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.34,this.masterGain.connect(this.ctx.destination);const e=this.ctx.sampleRate,n=e*1.5;this.noiseBuffer=this.ctx.createBuffer(1,n,e);const i=this.noiseBuffer.getChannelData(0);for(let r=0;r<n;r++)i[r]=Math.random()*2-1}setEnabled(t){this.enabled=t,this.masterGain&&(this.masterGain.gain.value=t?.34:0)}canPlay(t,e=45){if(!this.enabled||(this.init(),!this.ctx))return!1;const n=performance.now();return this.lastPlayed[t]&&n-this.lastPlayed[t]<e?!1:(this.lastPlayed[t]=n,!0)}playShot(t){const e=t==="minigun"?42:t==="bullet"||t==="heavy_bullet"?62:95;if(!this.canPlay(`shot_${t}`,e))return;const n=this.ctx.currentTime;if(t==="bullet"){const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1750+Math.random()*300,n),r.Q.value=1.6;const o=this.ctx.createGain();o.gain.setValueAtTime(.18,n),o.gain.exponentialRampToValueAtTime(.001,n+.055),i.connect(r).connect(o).connect(this.masterGain),i.start(n),i.stop(n+.06)}else if(t==="heavy_bullet"){const i=this.ctx.createOscillator();i.type="triangle",i.frequency.setValueAtTime(140,n),i.frequency.exponentialRampToValueAtTime(48,n+.08);const r=this.ctx.createGain();r.gain.setValueAtTime(.24,n),r.gain.exponentialRampToValueAtTime(.001,n+.09),i.connect(r).connect(this.masterGain),i.start(n),i.stop(n+.095);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1150;const l=this.ctx.createGain();l.gain.setValueAtTime(.24,n),l.gain.exponentialRampToValueAtTime(.001,n+.075),o.connect(a).connect(l).connect(this.masterGain),o.start(n),o.stop(n+.08)}else if(t==="minigun"){const i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.setValueAtTime(115+Math.random()*18,n);const r=this.ctx.createGain();r.gain.setValueAtTime(.15,n),r.gain.exponentialRampToValueAtTime(.001,n+.05),i.connect(r).connect(this.masterGain),i.start(n),i.stop(n+.055);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1600;const l=this.ctx.createGain();l.gain.setValueAtTime(.16,n),l.gain.exponentialRampToValueAtTime(.001,n+.045),o.connect(a).connect(l).connect(this.masterGain),o.start(n),o.stop(n+.05)}else if(t==="sniper"){const i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.setValueAtTime(210,n),i.frequency.exponentialRampToValueAtTime(38,n+.22);const r=this.ctx.createGain();r.gain.setValueAtTime(.38,n),r.gain.exponentialRampToValueAtTime(.001,n+.25),i.connect(r).connect(this.masterGain),i.start(n),i.stop(n+.26);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="highpass",a.frequency.value=950;const l=this.ctx.createGain();l.gain.setValueAtTime(.42,n),l.gain.exponentialRampToValueAtTime(.001,n+.16),o.connect(a).connect(l).connect(this.masterGain),o.start(n),o.stop(n+.17)}else if(t==="howitzer"){const i=this.ctx.createOscillator();i.type="sine",i.frequency.setValueAtTime(115,n),i.frequency.exponentialRampToValueAtTime(26,n+.42);const r=this.ctx.createGain();r.gain.setValueAtTime(.55,n),r.gain.exponentialRampToValueAtTime(.001,n+.45),i.connect(r).connect(this.masterGain),i.start(n),i.stop(n+.46);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(620,n),a.frequency.exponentialRampToValueAtTime(90,n+.45);const l=this.ctx.createGain();l.gain.setValueAtTime(.48,n),l.gain.exponentialRampToValueAtTime(.001,n+.46),o.connect(a).connect(l).connect(this.masterGain),o.start(n),o.stop(n+.48)}else if(t==="shotgun"){const i=this.ctx.createOscillator();i.type="triangle",i.frequency.setValueAtTime(175,n),i.frequency.exponentialRampToValueAtTime(38,n+.14);const r=this.ctx.createGain();r.gain.setValueAtTime(.36,n),r.gain.exponentialRampToValueAtTime(.001,n+.16),i.connect(r).connect(this.masterGain),i.start(n),i.stop(n+.17);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=1800;const l=this.ctx.createGain();l.gain.setValueAtTime(.32,n),l.gain.exponentialRampToValueAtTime(.001,n+.13),o.connect(a).connect(l).connect(this.masterGain),o.start(n),o.stop(n+.14)}else if(t==="flame"){const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(460+Math.random()*140,n),r.Q.value=.85;const o=this.ctx.createGain();o.gain.setValueAtTime(.16,n),o.gain.exponentialRampToValueAtTime(.001,n+.19),i.connect(r).connect(o).connect(this.masterGain),i.start(n),i.stop(n+.2)}else if(t==="javelin"){const i=this.ctx.createOscillator();i.type="sine",i.frequency.setValueAtTime(240,n),i.frequency.exponentialRampToValueAtTime(70,n+.12);const r=this.ctx.createGain();r.gain.setValueAtTime(.28,n),r.gain.exponentialRampToValueAtTime(.001,n+.14),i.connect(r).connect(this.masterGain),i.start(n),i.stop(n+.15);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1100,n),a.frequency.exponentialRampToValueAtTime(340,n+.42);const l=this.ctx.createGain();l.gain.setValueAtTime(.24,n),l.gain.exponentialRampToValueAtTime(.001,n+.44),o.connect(a).connect(l).connect(this.masterGain),o.start(n),o.stop(n+.45)}else if(t==="tank_shell"){const i=this.ctx.createOscillator();i.type="sawtooth",i.frequency.setValueAtTime(150,n),i.frequency.exponentialRampToValueAtTime(28,n+.34);const r=this.ctx.createGain();r.gain.setValueAtTime(.52,n),r.gain.exponentialRampToValueAtTime(.001,n+.38),i.connect(r).connect(this.masterGain),i.start(n),i.stop(n+.4);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1400,n),a.frequency.exponentialRampToValueAtTime(120,n+.36);const l=this.ctx.createGain();l.gain.setValueAtTime(.46,n),l.gain.exponentialRampToValueAtTime(.001,n+.38),o.connect(a).connect(l).connect(this.masterGain),o.start(n),o.stop(n+.4)}else if(t==="rocket"){const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(820,n),r.frequency.exponentialRampToValueAtTime(210,n+.36);const o=this.ctx.createGain();o.gain.setValueAtTime(.28,n),o.gain.exponentialRampToValueAtTime(.001,n+.38),i.connect(r).connect(o).connect(this.masterGain),i.start(n),i.stop(n+.39)}}playExplosion(t=!1){if(!this.canPlay(t?"exp_big":"exp",t?110:80))return;const e=this.ctx.currentTime,n=t?.65:.36,i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(t?540:420,e),r.frequency.exponentialRampToValueAtTime(55,e+n);const o=this.ctx.createGain();o.gain.setValueAtTime(t?.55:.32,e),o.gain.exponentialRampToValueAtTime(.001,e+n),i.connect(r).connect(o).connect(this.masterGain),i.start(e),i.stop(e+n+.02);const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(t?92:75,e),a.frequency.exponentialRampToValueAtTime(24,e+n*.8);const l=this.ctx.createGain();l.gain.setValueAtTime(t?.45:.25,e),l.gain.exponentialRampToValueAtTime(.001,e+n*.85),a.connect(l).connect(this.masterGain),a.start(e),a.stop(e+n)}playJetFlyby(){if(!this.canPlay("jet",500))return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(1600,t),n.frequency.exponentialRampToValueAtTime(260,t+1.4),n.Q.value=1.6;const i=this.ctx.createGain();i.gain.setValueAtTime(.01,t),i.gain.linearRampToValueAtTime(.45,t+.35),i.gain.exponentialRampToValueAtTime(.001,t+1.45),e.connect(n).connect(i).connect(this.masterGain),e.start(t),e.stop(t+1.5)}playEmp(){if(!this.canPlay("emp",300))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sine",e.frequency.setValueAtTime(620,t),e.frequency.exponentialRampToValueAtTime(55,t+.75);const n=this.ctx.createGain();n.gain.setValueAtTime(.38,t),n.gain.exponentialRampToValueAtTime(.001,t+.8),e.connect(n).connect(this.masterGain),e.start(t),e.stop(t+.82)}playUI(t="click"){if(!this.canPlay(`ui_${t}`,40))return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();t==="deploy"?(n.type="triangle",n.frequency.setValueAtTime(260,e),n.frequency.setValueAtTime(390,e+.05),i.gain.setValueAtTime(.24,e),i.gain.exponentialRampToValueAtTime(.001,e+.16),n.connect(i).connect(this.masterGain),n.start(e),n.stop(e+.17)):t==="upgrade"?(n.type="sine",n.frequency.setValueAtTime(440,e),n.frequency.setValueAtTime(587,e+.07),n.frequency.setValueAtTime(880,e+.14),i.gain.setValueAtTime(.22,e),i.gain.exponentialRampToValueAtTime(.001,e+.3),n.connect(i).connect(this.masterGain),n.start(e),n.stop(e+.31)):t==="alert"?(n.type="sawtooth",n.frequency.setValueAtTime(320,e),n.frequency.linearRampToValueAtTime(480,e+.2),n.frequency.linearRampToValueAtTime(320,e+.4),i.gain.setValueAtTime(.18,e),i.gain.exponentialRampToValueAtTime(.001,e+.45),n.connect(i).connect(this.masterGain),n.start(e),n.stop(e+.46)):t==="error"?(n.type="square",n.frequency.setValueAtTime(160,e),i.gain.setValueAtTime(.14,e),i.gain.exponentialRampToValueAtTime(.001,e+.12),n.connect(i).connect(this.masterGain),n.start(e),n.stop(e+.13)):(n.type="sine",n.frequency.setValueAtTime(720,e),i.gain.setValueAtTime(.12,e),i.gain.exponentialRampToValueAtTime(.001,e+.05),n.connect(i).connect(this.masterGain),n.start(e),n.stop(e+.06))}}const Bt=new f0;class p0{constructor(t,e={}){this.container=t,this.callbacks=e,this.state=null,this.units=[],this.enemies=[],this.projectiles=[],this.fallingBombs=[],this.spawnQueue=[],this.activeJets=[],this.deployMode="single",this.selectedCardId=null,this.selectedUnit=null,this.movingUnit=null,this.hoverPoint=null,this.paused=!0,this.started=!1,this.gameOver=!1,this.victory=!1,this.endlessMode=!1,this.speedMultiplier=1,this.elapsed=0,this.shakeTime=0,this.shakeIntensity=0,this.waveActive=!1,this.waveCountdown=6,this.currentWaveConfig=null,this.nextWaveConfig=ki(1),this.skillCooldowns={airstrike:0,emp:0,overdrive:0},this.overdriveTimer=0,this.empActiveTimer=0,this.raycaster=new t0,this.pointer=new mt(-99,-99),this._initThree(),this._initIndicators(),this.resetGame(),this._bindEvents(),this._lastTime=performance.now(),this._rafId=requestAnimationFrame(n=>this._loop(n))}_initThree(){this.scene=new oc;const t=this.container.clientWidth||window.innerWidth,e=this.container.clientHeight||window.innerHeight;this.camera=new He(46,t/e,.5,290),this.baseCamPos=new L(0,26.5,44.5),this.baseCamLook=new L(0,0,-3.5),this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseCamLook),this.renderer=new Im({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(t,e),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Cl,this.renderer.toneMapping=Pl,this.renderer.toneMappingExposure=1.08;const n=new Do(this.renderer),i=n.fromScene(new e0,.04).texture;this.scene.environment=i,this.scene.environmentIntensity=.6,n.dispose(),this.container.appendChild(this.renderer.domElement),this.textures=n0(),this.envData=o0(this.scene,this.textures),this.vfx=new u0(this.scene,this.textures)}_initIndicators(){this.rangeRing=new E(new ei(.97,1,64),new $t({color:"#38bdf8",transparent:!0,opacity:.65,side:xe,depthWrite:!1})),this.rangeRing.rotation.x=-Math.PI/2,this.rangeRing.position.y=.22,this.rangeRing.visible=!1,this.scene.add(this.rangeRing),this.rangeFill=new E(new ti(.97,64),new $t({color:"#38bdf8",transparent:!0,opacity:.075,side:xe,depthWrite:!1})),this.rangeFill.rotation.x=-Math.PI/2,this.rangeFill.position.y=.21,this.rangeFill.visible=!1,this.scene.add(this.rangeFill),this.selectionRing=new E(new ei(.9,1.06,32),new $t({color:"#fbbf24",transparent:!0,opacity:.9,side:xe,depthWrite:!1})),this.selectionRing.rotation.x=-Math.PI/2,this.selectionRing.position.y=.24,this.selectionRing.visible=!1,this.scene.add(this.selectionRing),this.ghostContainer=new Yt,this.ghostContainer.visible=!1,this.scene.add(this.ghostContainer),this.ghostItems=[],this.ghostSignature=""}resetGame(){for(const t of this.units)this.scene.remove(t.model.root);for(const t of this.enemies)this.scene.remove(t.model.root);for(const t of this.projectiles)this.scene.remove(t.mesh);for(const t of this.fallingBombs)this.scene.remove(t.mesh);for(const t of this.activeJets)this.scene.remove(t.mesh);this.units=[],this.enemies=[],this.projectiles=[],this.fallingBombs=[],this.spawnQueue=[],this.activeJets=[],this.state={...ua,kills:0,armory:{ammo:0,reload:0,fortify:0,reactor:0}},this.selectedCardId=null,this.selectedUnit=null,this.movingUnit=null,this.hoverPoint=null,this.gameOver=!1,this.victory=!1,this.endlessMode=!1,this.waveActive=!1,this.waveCountdown=6,this.currentWaveConfig=null,this.nextWaveConfig=ki(1),this.skillCooldowns={airstrike:0,emp:0,overdrive:0},this.overdriveTimer=0,this.empActiveTimer=0,this.speedMultiplier=1,this._rebuildGhostModels(),this._updatePlacementVisuals(),this._emitHud(!0)}startGame(){Bt.init(),Bt.playUI("deploy"),this.started=!0,this.paused=!1,this._emitHud(!0)}continueEndless(){this.victory=!1,this.endlessMode=!0,this.paused=!1,this.waveCountdown=4,this.nextWaveConfig=ki(this.state.wave+1),this._emitHud(!0)}togglePause(){!this.started||this.gameOver||this.victory||(this.paused=!this.paused,Bt.playUI("click"),this._emitHud(!0))}toggleSpeed(){this.speedMultiplier=this.speedMultiplier===1?2:1,Bt.playUI("click"),this._emitHud(!0)}setDeployMode(t){!Nn[t]||this.deployMode===t||(this.deployMode=t,Bt.playUI("click"),this._rebuildGhostModels(),this._updatePlacementVisuals(),this._emitHud(!0))}toggleDeployMode(){this.setDeployMode(this.deployMode==="single"?"squad":"single")}selectCard(t){this.movingUnit=null,this.selectedCardId===t?this.selectedCardId=null:(this.selectedCardId=t,this.selectedUnit=null,Bt.playUI("click")),this._rebuildGhostModels(),this._updatePlacementVisuals(),this._emitHud(!0)}startRepositionSelectedUnit(){this.selectedUnit&&(this.movingUnit=this.selectedUnit,this.selectedCardId=null,Bt.playUI("click"),this._rebuildGhostModels(),this._updatePlacementVisuals(),this._emitHud(!0))}cancelSelection(){this.selectedCardId=null,this.selectedUnit=null,this.movingUnit=null,this._rebuildGhostModels(),this._updatePlacementVisuals(),this._emitHud(!0)}callNextWaveEarly(){if(!this.started||this.paused||this.gameOver||this.waveActive)return;const t=Math.round(this.waveCountdown*6);t>0&&(this.state.gold+=t,this._spawnFloatingText(0,2.2,6.8,`+${t} 提前备战奖励`,"#fbbf24")),this._startNextWave()}getCommanderRank(){let t=or[0];for(const e of or)this.state.xp>=e.xpRequired&&(t=e);return t}getNextRank(){const t=this.getCommanderRank();return or.find(e=>e.level===t.level+1)||null}getUnitEffectiveStats(t,e=null){const n=this.getCommanderRank(),i=e!==null?e:t.level,r=pa(t.typeId,i,this.state.armory,n.bonusDmg);return this.overdriveTimer>0&&(r.fireRate=+(r.fireRate*1.45).toFixed(2)),r}_getFormationPositions(t,e,n,i=!1){const r=Fe[n];if((i?Nn.single:Nn[this.deployMode]).count===1)return[{x:t,z:e}];const a=r.squadSpacing||2.2;return[{x:t,z:e-a*.42},{x:t-a*.56,z:e+a*.42},{x:t+a*.56,z:e+a*.42}]}_checkPositionValid(t,e,n,i=null){const r=me;if(t-n*.65<r.deployMinX||t+n*.65>r.deployMaxX||e-n*.65<r.deployMinZ||e+n*.65>r.deployMaxZ)return!1;for(const o of this.units){if(o===i)continue;const a=Fe[o.typeId].footprintRadius,l=(n+a)*.92;if(Math.hypot(t-o.position.x,e-o.position.z)<l)return!1}return!0}_rebuildGhostModels(){const t=this.movingUnit?this.movingUnit.typeId:this.selectedCardId,e=this.movingUnit?1:Nn[this.deployMode].count,n=t?`${t}_${e}_${this.movingUnit?this.movingUnit.level:1}`:"";if(n===this.ghostSignature)return;for(this.ghostSignature=n;this.ghostContainer.children.length>0;)this.ghostContainer.remove(this.ghostContainer.children[0]);if(this.ghostItems=[],!t){this.ghostContainer.visible=!1;return}const i=Fe[t];for(let r=0;r<e;r++){const o=new Yt,a=Wr(t,this.movingUnit?this.movingUnit.level:1,this.textures,{isGhost:!0});o.add(a.root);const l=new $t({color:"#22c55e",transparent:!0,opacity:.75,side:xe,depthWrite:!1}),c=new E(new ei(i.footprintRadius*.84,i.footprintRadius,28),l);c.rotation.x=-Math.PI/2,c.position.y=.04,o.add(c),this.ghostContainer.add(o),this.ghostItems.push({wrap:o,ghostModel:a,footMat:l})}}_updatePlacementVisuals(){const t=!!(this.selectedCardId||this.movingUnit);if(this.envData.zoneFillMat.opacity=t?.095:.025,this.envData.zoneBorderMat.opacity=t?.85:.3,this.envData.zoneBorderMat.color.set(this.movingUnit?"#fbbf24":"#38bdf8"),t&&this.hoverPoint){const e=this.movingUnit?this.movingUnit.typeId:this.selectedCardId,n=Fe[e],i=this._getFormationPositions(this.hoverPoint.x,this.hoverPoint.z,e,!!this.movingUnit);this.ghostContainer.visible=!0;let r=!0;!this.movingUnit&&this.units.length+i.length>me.maxTotalUnits&&(r=!1),i.forEach((l,c)=>{const h=this.ghostItems[c];if(!h)return;const u=this._checkPositionValid(l.x,l.z,n.footprintRadius,this.movingUnit);u||(r=!1),h.wrap.position.set(l.x,.17,l.z);const f=u?this.movingUnit?"#fbbf24":"#38bdf8":"#ef4444";h.footMat.color.set(u?"#22c55e":"#ef4444"),h.ghostModel.root.traverse(m=>{m.isMesh&&m.material&&m.material.color&&(m.material.color.set(f),m.material.emissive&&m.material.emissive.set(u?"#0369a1":"#991b1b"))})}),this.rangeRing.position.set(this.hoverPoint.x,.22,this.hoverPoint.z),this.rangeFill.position.set(this.hoverPoint.x,.21,this.hoverPoint.z);const o=this.movingUnit?this.getUnitEffectiveStats(this.movingUnit).range:n.range;this.rangeRing.scale.setScalar(o),this.rangeFill.scale.setScalar(o);const a=r?n.tagColor:"#ef4444";this.rangeRing.material.color.set(a),this.rangeFill.material.color.set(a),this.rangeRing.visible=!0,this.rangeFill.visible=!0,this.selectionRing.visible=!1;return}if(this.ghostContainer.visible=!1,this.selectedUnit){const e=this.getUnitEffectiveStats(this.selectedUnit),n=Fe[this.selectedUnit.typeId].footprintRadius;this.rangeRing.position.set(this.selectedUnit.position.x,.22,this.selectedUnit.position.z),this.rangeFill.position.set(this.selectedUnit.position.x,.21,this.selectedUnit.position.z),this.rangeRing.scale.setScalar(e.range),this.rangeFill.scale.setScalar(e.range),this.rangeRing.material.color.set("#fbbf24"),this.rangeFill.material.color.set("#fbbf24"),this.rangeRing.visible=!0,this.rangeFill.visible=!0,this.selectionRing.position.set(this.selectedUnit.position.x,.24,this.selectedUnit.position.z),this.selectionRing.scale.setScalar(n*(this.selectedUnit.level>=3?1.32:1.18)),this.selectionRing.visible=!0}else this.rangeRing.visible=!1,this.rangeFill.visible=!1,this.selectionRing.visible=!1}_attachPickCollider(t){const e=Fe[t.typeId],n=Math.max(.85,e.footprintRadius*1.12),i=new E(new it(n,n,2.3,10),new $t({visible:!1}));i.position.y=1.1,i.userData={unitRef:t},t.model.root.add(i),t.pickMesh=i}_createDeployedUnit(t,e,n,i){const r=Wr(t,1,this.textures);r.root.position.set(e,.17,n),this.scene.add(r.root);const o=pa(t,1,this.state.armory,this.getCommanderRank().bonusDmg),a={id:`u_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,typeId:t,position:new L(e,.17,n),level:1,totalInvested:i,durability:o.maxDurability,maxDurability:o.maxDurability,kills:0,totalDamage:0,priority:"nearest",cooldown:.12+Math.random()*.12,recoil:0,spinSpeed:0,muzzleToggle:0,model:r,pickMesh:null};return this._attachPickCollider(a),this.units.push(a),a}deployAtPoint(t,e){if(!this.selectedCardId)return!1;const n=Fe[this.selectedCardId],i=Nn[this.deployMode],r=Tl(this.selectedCardId,this.deployMode),o=this._getFormationPositions(t,e,this.selectedCardId,!1);if(this.units.length+o.length>me.maxTotalUnits)return Bt.playUI("error"),this._notify(`阵地兵力已达上限 (${me.maxTotalUnits})，请点击已有武器进行强化升级！`,"warn"),!1;if(this.state.gold<r)return Bt.playUI("error"),this._notify(`军费不足！需要 ${r} 金币`,"warn"),!1;for(const h of o)if(!this._checkPositionValid(h.x,h.z,n.footprintRadius,null))return Bt.playUI("error"),this._notify("位置空间不足或与其他单位重叠，请微调摆放位置","warn"),!1;this.state.gold-=r;const a=Math.round(r/o.length);let l=null;o.forEach(h=>{l=this._createDeployedUnit(this.selectedCardId,h.x,h.z,a),this.vfx.spawnSmokePuff(new L(h.x,.35,h.z),1.2,"#94a3b8")}),Bt.playUI("deploy");const c=i.count>1?`编组部署 ${n.shortName} ×${i.count}`:`部署 ${n.shortName}`;return this._spawnFloatingText(t,1.9,e,c,"#38bdf8"),this.state.gold<r&&(this.selectedCardId=null,this.selectedUnit=l,this._rebuildGhostModels()),this._updatePlacementVisuals(),this._emitHud(!0),!0}completeReposition(t,e){const n=this.movingUnit;if(!n)return!1;const i=Fe[n.typeId];return this._checkPositionValid(t,e,i.footprintRadius,n)?(n.position.set(t,.17,e),n.model.root.position.copy(n.position),this.vfx.spawnSmokePuff(new L(t,.35,e),1.3,"#cbd5e1"),Bt.playUI("deploy"),this._spawnFloatingText(t,1.9,e,"阵地转移完成","#fbbf24"),this.movingUnit=null,this.selectedUnit=n,this._rebuildGhostModels(),this._updatePlacementVisuals(),this._emitHud(!0),!0):(Bt.playUI("error"),this._notify("该目标位置已被占用或超出布防区","warn"),!1)}upgradeSelectedUnit(){const t=this.selectedUnit;if(!t||t.level>=3)return!1;const n=this.getUnitEffectiveStats(t).upgradeCost;if(this.state.gold<n)return Bt.playUI("error"),this._notify(`军费不足！升级需要 ${n} 金币`,"warn"),!1;this.state.gold-=n,t.level+=1,t.totalInvested+=n;const i=t.model.turretYaw.rotation.y;this.scene.remove(t.model.root),t.model=Wr(t.typeId,t.level,this.textures),t.model.root.position.copy(t.position),t.model.turretYaw.rotation.y=i,this._attachPickCollider(t),this.scene.add(t.model.root);const r=this.getUnitEffectiveStats(t);return t.maxDurability=r.maxDurability,t.durability=r.maxDurability,Bt.playUI("upgrade"),this.vfx.spawnMuzzleFlash(t.position.clone().add(new L(0,1.3,0)),null,"#fbbf24",2.4,!0),this.vfx.spawnSmokePuff(t.position.clone().add(new L(0,.5,0)),1.7,"#fde68a",.55),this._spawnFloatingText(t.position.x,2.5,t.position.z,`★ 晋升 Lv.${t.level} ${r.levelTitle}!`,"#fbbf24"),this._notify(`武器已强化至 Lv.${t.level}：${r.levelTitle}（耐久已翻新满值）`,"rank"),this._updatePlacementVisuals(),this._emitHud(!0),!0}getUnitRepairCost(t){if(!t)return 0;const e=Math.max(0,1-t.durability/t.maxDurability);return e<=.01?0:Math.max(15,Math.round(t.totalInvested*.35*e))}repairSelectedUnit(){const t=this.selectedUnit;if(!t||t.durability>=t.maxDurability)return!1;const e=this.getUnitRepairCost(t);return this.state.gold<e?(Bt.playUI("error"),this._notify(`军费不足！维护耐久需要 ${e} 金币`,"warn"),!1):(this.state.gold-=e,t.durability=t.maxDurability,Bt.playUI("upgrade"),this.vfx.spawnMuzzleFlash(t.position.clone().add(new L(0,1.1,0)),null,"#38bdf8",1.6,!1),this._spawnFloatingText(t.position.x,2.1,t.position.z,"🔧 耐久已修复 100%","#38bdf8"),this._emitHud(!0),!0)}_destroyUnitByDurability(t){const e=Fe[t.typeId];this.vfx.spawnExplosion(t.position.clone().add(new L(0,.9,0)),3.2,"#ff6a1a",!1),this.vfx.spawnSmokePuff(t.position.clone().add(new L(0,1,0)),2.2,"#1f2328",1.3),Bt.playExplosion(!1),this._addCameraShake(.24,.24),this._spawnFloatingText(t.position.x,2.4,t.position.z,`💥 ${e.shortName} 耐久耗尽报废!`,"#ef4444"),this._notify(`【${e.name}】耐久耗尽炸毁报废！请重新购买部署`,"alert"),this.scene.remove(t.model.root),this.units=this.units.filter(n=>n!==t),this.selectedUnit===t&&(this.selectedUnit=null),this.movingUnit===t&&(this.movingUnit=null),this._rebuildGhostModels(),this._updatePlacementVisuals(),this._emitHud(!0)}setSelectedUnitPriority(t){this.selectedUnit&&(this.selectedUnit.priority=t,Bt.playUI("click"),this._emitHud(!0))}sellSelectedUnit(){const t=this.selectedUnit;if(!t)return;const e=Math.round(t.totalInvested*.72);this.state.gold+=e,this.scene.remove(t.model.root),this.units=this.units.filter(n=>n!==t),this.selectedUnit=null,this.movingUnit=null,Bt.playUI("click"),this.vfx.spawnSmokePuff(t.position,1.4,"#cbd5e1"),this._spawnFloatingText(t.position.x,1.6,t.position.z,`+${e} 回收`,"#fbbf24"),this._rebuildGhostModels(),this._updatePlacementVisuals(),this._emitHud(!0)}buyArmoryUpgrade(t){const e=Bo.find(r=>r.id===t);if(!e)return;const n=this.state.armory[t]||0;if(n>=e.maxLevel)return;const i=e.baseCost+n*e.costStep;if(this.state.gold<i){Bt.playUI("error"),this._notify(`军费不足！研发需要 ${i} 金币`,"warn");return}this.state.gold-=i,this.state.armory[t]=n+1,t==="fortify"?(this.state.maxBaseHp+=350,this.state.baseHp=Math.min(this.state.maxBaseHp,this.state.baseHp+350)):t==="reactor"&&(this.state.maxEnergy+=25,this.state.energyRegen=+(ua.energyRegen*(1+this.state.armory.reactor*.25)).toFixed(2),this.state.energy=Math.min(this.state.maxEnergy,this.state.energy+25)),Bt.playUI("upgrade"),this._notify(`军械升级完成：${e.name} Lv.${n+1}`,"info"),this._emitHud(!0)}triggerSkill(t){if(!this.started||this.paused||this.gameOver)return;const e=zo[t];if(e){if(this.skillCooldowns[t]>0){Bt.playUI("error");return}if(this.state.energy<e.energyCost){Bt.playUI("error"),this._notify("战术蓝条能量不足！","warn");return}this.state.energy-=e.energyCost,this.skillCooldowns[t]=e.cooldown,t==="airstrike"?this._executeAirstrike():t==="emp"?this._executeEmp():t==="overdrive"&&this._executeOverdrive(),this._emitHud(!0)}}_executeAirstrike(){Bt.playJetFlyby(),this._notify("A-10 双机编队呼啸入场！GAU-8 扫射 + 10 枚航弹饱和轰炸！","alert"),[{offsetX:-3.6,delayZ:0,bank:.14},{offsetX:3.6,delayZ:8.5,bank:-.14}].forEach((e,n)=>{const i=h0();i.position.set(e.offsetX,15.5,28+e.delayZ),i.rotation.z=e.bank,this.scene.add(i);const r=n===0?[-2,-12,-22,-32,-42]:[-7,-17,-27,-37,-47];this.activeJets.push({mesh:i,x:e.offsetX,y:15.5,z:28+e.delayZ,speed:52,dropZs:r,droppedIndex:0,strafeTimer:0,smokeTimer:0})})}_executeEmp(){Bt.playEmp(),this.empActiveTimer=7,this.vfx.spawnEmpWave(new L(0,.3,6.5)),this._addCameraShake(.32,.28),this._notify("全战区震撼干扰弹生效！敌军减速 65% 并破甲 55% 持续 7 秒","info");for(const t of this.enemies)t.empTimer=7}_executeOverdrive(){Bt.playUI("upgrade"),this.overdriveTimer=9;const t=Math.min(350,this.state.maxBaseHp-this.state.baseHp);this.state.baseHp=Math.min(this.state.maxBaseHp,this.state.baseHp+350),this._notify(`防线抢修 +${Math.round(t)} HP，全军射速 +45% 并回复 30% 武器耐久！`,"info"),this._spawnFloatingText(0,2.5,7,`+${Math.round(t)} HP & 全军维护`,"#4ade80");for(const e of this.units)e.durability=Math.min(e.maxDurability,e.durability+Math.round(e.maxDurability*.3)),this.vfx.spawnMuzzleFlash(e.position.clone().add(new L(0,1.1,0)),null,"#22c55e",1.4,!1)}_startNextWave(){this.state.wave+=1,this.currentWaveConfig=this.nextWaveConfig||ki(this.state.wave),this.nextWaveConfig=ki(this.state.wave+1),this.waveActive=!0,this.spawnQueue=[];for(const t of this.currentWaveConfig.groups)for(let e=0;e<t.count;e++)this.spawnQueue.push({type:t.type,spawnAt:t.delay+e*t.interval});this.spawnQueue.sort((t,e)=>t.spawnAt-e.spawnAt),this.waveElapsed=0,this.currentWaveConfig.isBossWave?(Bt.playUI("alert"),this._notify(`高危警报！第 ${this.state.wave} 波 —— 末日暴君 BOSS 携重甲军团逼近！`,"boss")):this.state.wave===4?(Bt.playUI("alert"),this._notify("第 4 波警报：重装泰坦尸登场！请务必升级武器穿甲火力！","warn")):(Bt.playUI("click"),this._notify(`第 ${this.state.wave} 波尸潮来袭！全军开火拦截`,"info")),this._emitHud(!0)}_spawnEnemy(t){const e=$r[t],n=this.currentWaveConfig?this.currentWaveConfig.hpMult:1,i=this.currentWaveConfig?this.currentWaveConfig.speedMult:1,r=Math.round(e.hp*n),o=c0(e,this.textures),a=(Math.random()-.5)*(me.laneHalfWidth*1.84),l=me.spawnZ-Math.random()*5.5;o.root.position.set(a,0,l),this.scene.add(o.root),this.enemies.push({id:`e_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,typeId:t,name:e.name,isBoss:!!e.isBoss,isCrawler:!!e.isCrawler,hp:r,maxHp:r,speed:e.speed*i,armor:e.armor,damage:e.damage,attackInterval:e.attackInterval,attackCooldown:.4,explodesOnBarricade:!!e.explodesOnBarricade,gold:e.gold,score:e.score,xp:e.xp,energyGain:e.energyGain,radius:e.radius,position:new L(a,0,l),walkPhase:Math.random()*Math.PI*2,hitFlash:0,burnTimer:0,burnDps:0,slowTimer:0,slowFactor:1,empTimer:0,dead:!1,model:o})}_damageEnemy(t,e,n=0,i=null,r=!1){if(t.dead)return;const o=Math.max(0,t.armor*(t.empTimer>0?.45:1)*(1-n)),a=Math.max(1,e*(1-o));t.hp-=a,t.hitFlash=.11,i&&(i.totalDamage+=a),r&&this._spawnFloatingText(t.position.x,t.position.y+2.1,t.position.z,`爆头 ${Math.round(a)}!`,"#f43f5e"),t.hp<=0&&this._killEnemy(t,i)}_killEnemy(t,e=null){if(t.dead)return;t.dead=!0,this.scene.remove(t.model.root),this.state.gold+=t.gold,this.state.score+=t.score,this.state.kills+=1,this.state.energy=Math.min(this.state.maxEnergy,this.state.energy+t.energyGain);const n=this.getCommanderRank().level;this.state.xp+=t.xp;const i=this.getCommanderRank();i.level>n&&(Bt.playUI("upgrade"),this._notify(`军衔晋升：${i.title}！全军伤害永久 +${Math.round(i.bonusDmg*100)}%`,"rank")),e&&(e.kills+=1),t.typeId==="bloater"||t.typeId==="hazmat"?(this.vfx.spawnExplosion(t.position.clone().add(new L(0,.9,0)),t.typeId==="bloater"?3:2,"#84cc16",!1),Bt.playExplosion(!1)):t.isBoss?(this.vfx.spawnExplosion(t.position.clone().add(new L(0,1.5,0)),6.5,"#ff4d2e",!0),Bt.playExplosion(!0),this._addCameraShake(.7,.6),this._spawnFloatingText(t.position.x,3.6,t.position.z,`BOSS 击杀! +${t.gold}G`,"#fbbf24")):t.typeId==="juggernaut"?(this.vfx.spawnExplosion(t.position.clone().add(new L(0,1.2,0)),3.5,"#f59e0b",!1),Bt.playExplosion(!1),this._spawnFloatingText(t.position.x,2.5,t.position.z,`重装泰坦击破! +${t.gold}`,"#fbbf24")):(this.vfx.spawnImpact(t.position.clone().add(new L(0,1,0)),"#991b1b",!0),(Math.random()<.25||t.gold>=30)&&this._spawnFloatingText(t.position.x,1.8,t.position.z,`+${t.gold}`,"#fbbf24"))}_updateUnits(t){for(let e=this.units.length-1;e>=0;e--){const n=this.units[e],i=this.getUnitEffectiveStats(n);if(n.cooldown>0&&(n.cooldown-=t),n.model.durGroup){const h=Math.max(.001,n.durability/n.maxDurability);if(n.model.durGroup.visible=h<.96||this.selectedUnit===n,n.model.durGroup.visible)if(n.model.durGroup.lookAt(this.camera.position),n.model.durFill.scale.x=h,n.model.durFill.position.x=-(1-h)*n.model.durBarWidth*.5,h<.25){const u=Math.sin(this.elapsed*14)>0;n.model.durFillMat.color.setHex(u?16722474:10033947)}else h<.6?n.model.durFillMat.color.setHex(16096779):n.model.durFillMat.color.setHex(3718648)}if(n.recoil>0){n.recoil=Math.max(0,n.recoil-t*(n.typeId==="m777_howitzer"||n.typeId==="m1a2_tank"?2.6:6));const h=n.typeId==="m777_howitzer"||n.typeId==="m1a2_tank"?.54:n.typeId==="rifleman"||n.typeId==="shotgunner"?.12:.22;n.model.recoilGroup.position.z=n.recoil*h,(n.typeId==="rifleman"||n.typeId==="shotgunner")&&(n.model.recoilGroup.rotation.x=n.recoil*.08)}n.model.spinGroups&&n.model.spinGroups.length>0&&n.spinSpeed>.1&&(n.model.spinGroups.forEach(h=>{h.rotation.z+=n.spinSpeed*t}),n.spinSpeed=Math.max(0,n.spinSpeed-t*26));const r=this._acquireTarget(n,i.range);if(!r)continue;const o=r.position.x-n.position.x,a=r.position.z-n.position.z;let c=Math.atan2(-o,-a)-n.model.turretYaw.rotation.y;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;n.model.turretYaw.rotation.y+=c*Math.min(1,t*(n.typeId==="m777_howitzer"||n.typeId==="m1a2_tank"?6:12)),n.cooldown<=0&&Math.abs(c)<.42&&(this._fireUnit(n,r,i),n.cooldown=1/i.fireRate,n.durability-=1,n.durability<=0&&this._destroyUnitByDurability(n))}}_acquireTarget(t,e){let n=null,i=-1/0;const r=e*e,o=me.engageMinZ;for(const a of this.enemies){if(a.dead||a.position.z<o)continue;const l=a.position.x-t.position.x,c=a.position.z-t.position.z,h=l*l+c*c;if(h>r)continue;let u=0;t.priority==="nearest"?u=a.position.z*10-Math.sqrt(h):t.priority==="strongest"?u=a.hp+(a.isBoss?8e4:a.typeId==="juggernaut"?15e3:0):u=-a.hp,u>i&&(i=u,n=a)}return n}_fireUnit(t,e,n){const i=t.model.muzzlePoints,r=i[t.muzzleToggle%i.length];t.muzzleToggle+=1;const o=new L;r.getWorldPosition(o);const a=e.isCrawler?.45:1.05*$r[e.typeId].scale*.72,l=e.position.clone().add(new L(0,a,0)),c=new L().subVectors(l,o).normalize(),h=new L().crossVectors(c,new L(0,1,0)).normalize();if(t.recoil=1,Bt.playShot(n.projectileType),n.projectileType==="bullet"||n.projectileType==="heavy_bullet"||n.projectileType==="minigun"){const u=n.projectileType==="minigun",f=n.projectileType==="heavy_bullet";u&&(t.spinSpeed=42),this.vfx.spawnMuzzleFlash(o,c,u?"#ffaa33":"#ffcf5c",f?1.15:u?1.05:.72,!u||Math.random()<.5),Math.random()<(u?.35:.72)&&this.vfx.spawnShellCasing(o.clone().addScaledVector(c,-.7),h);const m=u?.65:f?.34:.24,g=new L((Math.random()-.5)*m,(Math.random()-.5)*.24,0),_=l.clone().add(g);this.vfx.spawnBulletBolt(o,_,{color:u?"#ff8c24":f?"#ffd15c":"#ffe999",speed:f?130:u?120:108,length:f?3.2:u?2.6:2.1,radius:f?.052:u?.042:.032}),this._damageEnemy(e,n.damage,n.armorPierce,t,!1),(!u||Math.random()<.5)&&this.vfx.spawnImpact(_,"#ffcf66",!0)}else if(n.projectileType==="shotgun"){this.vfx.spawnMuzzleFlash(o,c,"#ffaa44",1.35,!0),this.vfx.spawnShellCasing(o.clone().addScaledVector(c,-.6),h);const u=n.pellets||5;for(let f=0;f<u;f++){const m=l.clone().add(new L((Math.random()-.5)*2.4,(Math.random()-.4)*.7,(Math.random()-.5)*1.4));this.vfx.spawnBulletBolt(o,m,{color:"#ffcf66",speed:105,length:1.8,radius:.032})}for(const f of this.enemies){if(f.dead)continue;const m=f.position.distanceTo(e.position);if(f===e||m<=2.6+f.radius){const g=f===e?u*.68:u*.36;this._damageEnemy(f,n.damage*g,n.armorPierce,t,!1),f.slowTimer=Math.max(f.slowTimer,1.3),f.slowFactor=Math.min(f.slowFactor,n.slowFactor||.72),!f.isBoss&&f.typeId!=="juggernaut"&&(f.position.z-=.42)}}this.vfx.spawnImpact(l,"#ff9f43",!0)}else if(n.projectileType==="flame"){this.vfx.spawnFlameJet(o,l);const u=new L(e.position.x-t.position.x,0,e.position.z-t.position.z).normalize();for(const f of this.enemies){if(f.dead)continue;const m=new L(f.position.x-t.position.x,0,f.position.z-t.position.z);if(m.length()>n.range+1.8)continue;(m.normalize().dot(u)>.84||f.position.distanceTo(e.position)<=n.splashRadius)&&(this._damageEnemy(f,n.damage,n.armorPierce,t,!1),f.burnTimer=n.burnDuration||4,f.burnDps=(n.burnDps||18)*(1+(t.level-1)*.55),f.slowTimer=Math.max(f.slowTimer,1.8),f.slowFactor=Math.min(f.slowFactor,n.slowFactor||.76))}}else if(n.projectileType==="javelin"){this.vfx.spawnMuzzleFlash(o,c,"#ffd166",1.8,!0),this.vfx.spawnSmokePuff(o,1.5,"#cbd5e1",.85);const u=t.level>=3?2:1;for(let f=0;f<u;f++)this._spawnProjectile({kind:"javelin",pos:o.clone().add(new L((f-(u-1)/2)*.3,.15,0)),targetPos:e.position.clone().add(new L(0,.5,0)),speed:n.projectileSpeed,damage:n.damage,armorPierce:n.armorPierce,splashRadius:n.splashRadius,sourceUnit:t,arcHeight:11.5,delay:f*.16})}else if(n.projectileType==="tank_shell")this.vfx.spawnMuzzleFlash(o,c,"#ffb238",3.4,!0),this.vfx.spawnMuzzleShockRing(o,c,1.85),this.vfx.spawnMuzzleBlastV(o,c),this.vfx.spawnSmokePuff(o,2.4,"#d1d5db",.95),this._addCameraShake(.3,.24),this._spawnProjectile({kind:"tank_shell",pos:o,targetPos:e.position.clone().add(new L(0,.65,0)),speed:n.projectileSpeed,damage:n.damage,armorPierce:n.armorPierce,splashRadius:n.splashRadius,sourceUnit:t,arcHeight:.45}),this.vfx.spawnBulletBolt(t.position.clone().add(new L(.45,1.65,-.35)),l.clone().add(new L((Math.random()-.5)*.8,0,0)),{color:"#ffe074",speed:135,length:3.4,radius:.044}),this._damageEnemy(e,Math.round(n.damage*.14),.35,t,!1);else if(n.projectileType==="sniper"){this.vfx.spawnMuzzleFlash(o,c,"#fff4cc",2,!0),this.vfx.spawnMuzzleBlastV(o,c),this.vfx.spawnShellCasing(o.clone().addScaledVector(c,-1),h),this.vfx.spawnBulletBolt(o,l,{color:"#fef08a",coreColor:"#ffffff",speed:195,length:5.5,radius:.068,smokeTrail:!0});const u=Math.random()<(n.critChance||.28),f=u?n.damage*(n.critMult||1.85):n.damage;this._damageEnemy(e,f,n.armorPierce,t,u),this.vfx.spawnImpact(l,"#f87171",!0)}else if(n.projectileType==="howitzer")this.vfx.spawnMuzzleFlash(o,c,"#ff9838",2.9,!0),this.vfx.spawnMuzzleBlastV(o,c),this.vfx.spawnSmokePuff(o,2.3,"#d1d5db",.95),this._addCameraShake(.26,.22),this._spawnProjectile({kind:"howitzer",pos:o,targetPos:e.position.clone().add(new L(0,.3,0)),speed:n.projectileSpeed,damage:n.damage,armorPierce:n.armorPierce,splashRadius:n.splashRadius,sourceUnit:t,arcHeight:7.2});else if(n.projectileType==="rocket"){const u=n.burstCount||3;this.vfx.spawnMuzzleFlash(o,c,"#ff7b29",2.4,!0),this.vfx.spawnSmokePuff(o,2,"#e2e8f0",.95);const f=t.position.clone().add(new L(0,1.3,2.2));this.vfx.spawnMuzzleFlash(f,null,"#ff6a00",2,!1),this.vfx.spawnSmokePuff(f,2.6,"#d1d5db",1.15);for(let m=0;m<u;m++){const g=e.position.clone().add(new L((Math.random()-.5)*5.2,.35,(Math.random()-.5)*5.2));this._spawnProjectile({kind:"rocket",pos:o.clone().add(new L((m-(u-1)/2)*.24,.16,0)),targetPos:g,speed:n.projectileSpeed,damage:n.damage,armorPierce:n.armorPierce,splashRadius:n.splashRadius,sourceUnit:t,arcHeight:6.4+Math.random()*2.8,delay:m*.11})}}}_spawnProjectile(t){const e=t.kind==="rocket"||t.kind==="javelin",n=t.kind==="tank_shell",i=new Yt,r=new _t({color:n?"#334155":t.kind==="javelin"?"#4d5d47":"#d6d3cb",roughness:.35,metalness:.72}),o=new _t({color:n?"#f59e0b":t.kind==="javelin"?"#c084fc":"#b91c1c",roughness:.4,metalness:.45}),a=e?1.45:n?1.15:.9,l=e?.11:n?.085:.12,c=new E(new it(l,l,a,8),r);c.rotation.x=Math.PI/2,i.add(c);const h=new E(new Ce(l,.45,8),o);h.rotation.x=-Math.PI/2,h.position.z=-a/2-.22,i.add(h);const u=new _t({color:"#1e293b",roughness:.5,metalness:.6}),f=new E(new k(l*3.8,.03,.34),u);f.position.z=a/2-.12,i.add(f);const m=new E(new k(.03,l*3.8,.34),u);m.position.z=a/2-.12,i.add(m);const g=e?1.35:n?2.2:.75,_=t.kind==="javelin"?"#38bdf8":n?"#ffea8a":"#ff6a00",p=new E(new Ce(l*(n?1.1:1.55),g,8),new $t({color:_,transparent:!0,opacity:.92,blending:be,depthWrite:!1}));p.rotation.x=Math.PI/2,p.position.z=a/2+g/2,i.add(p),i.position.copy(t.pos),this.scene.add(i);const d=t.pos.clone(),x=d.distanceTo(t.targetPos),S=Math.max(.14,x/t.speed);this.projectiles.push({...t,mesh:i,startPos:d,elapsed:-(t.delay||0),totalTime:S,smokeTimer:0})}_updateProjectiles(t){for(let e=this.projectiles.length-1;e>=0;e--){const n=this.projectiles[e];if(n.elapsed+=t,n.elapsed<0){n.mesh.visible=!1;continue}n.mesh.visible=!0;const i=Math.min(1,n.elapsed/n.totalTime),r=new L().lerpVectors(n.startPos,n.targetPos,i);n.arcHeight&&(r.y+=Math.sin(i*Math.PI)*n.arcHeight);const o=n.mesh.position.clone();n.mesh.position.copy(r);const a=r.clone().sub(o);if(a.lengthSq()>1e-4&&n.mesh.lookAt(r.clone().sub(a)),n.smokeTimer-=t,n.smokeTimer<=0&&(n.kind==="rocket"||n.kind==="javelin"?(n.smokeTimer=.025,this.vfx.spawnRocketExhaust(r,n.kind==="javelin"?"#38bdf8":"#ff8c24",.85),this.vfx.spawnSmokePuff(r,1.05,"#e2e8f0",.95)):n.kind==="tank_shell"?(n.smokeTimer=.018,this.vfx.spawnRocketExhaust(r,"#ffe074",.55),this.vfx.spawnSmokePuff(r,.45,"#cbd5e1",.45)):(n.smokeTimer=.045,this.vfx.spawnSmokePuff(r,.65,"#9ca3af",.8))),i>=1){this.scene.remove(n.mesh);const l=n.kind==="javelin"?"#fb923c":n.kind==="rocket"?"#ff4d1a":"#ff8c24";this.vfx.spawnExplosion(n.targetPos,n.splashRadius*.92,l,!0),Bt.playExplosion(!0),this._addCameraShake(n.kind==="rocket"||n.kind==="howitzer"?.38:.3,.3);for(const c of this.enemies){if(c.dead)continue;const h=Math.hypot(c.position.x-n.targetPos.x,c.position.z-n.targetPos.z);if(h<=n.splashRadius+c.radius){const u=1-h/(n.splashRadius+c.radius+.5)*.4;this._damageEnemy(c,n.damage*u,n.armorPierce,n.sourceUnit,!1)}}this.projectiles.splice(e,1)}}}_updateJets(t){for(let e=this.activeJets.length-1;e>=0;e--){const n=this.activeJets[e];if(n.z-=n.speed*t,n.mesh.position.set(n.x,n.y,n.z),n.smokeTimer-=t,n.smokeTimer<=0&&(n.smokeTimer=.045,this.vfx.spawnSmokePuff(new L(n.x-4.1,n.y,n.z+1.2),.7,"#d1d5db",.65),this.vfx.spawnSmokePuff(new L(n.x+4.1,n.y,n.z+1.2),.7,"#d1d5db",.65)),n.strafeTimer-=t,n.z<12&&n.z>-48&&n.strafeTimer<=0){n.strafeTimer=.085;const i=new L(n.x,n.y-.3,n.z-3.2),r=new L(n.x+(Math.random()-.5)*4.5,.15,n.z-14);this.vfx.spawnBulletBolt(i,r,{color:"#ff9636",speed:145,length:4.5,radius:.075}),this.vfx.spawnImpact(r,"#ff9636",!1)}for(;n.droppedIndex<n.dropZs.length&&n.z<=n.dropZs[n.droppedIndex]+15;){const i=n.dropZs[n.droppedIndex];n.droppedIndex+=1;const r=n.x+(Math.random()-.5)*4.5,o=d0();o.position.set(n.x,n.y-.8,n.z),this.scene.add(o),this.fallingBombs.push({mesh:o,startPos:o.position.clone(),targetPos:new L(r,.25,i),age:0,duration:.44})}n.z<-88&&(this.scene.remove(n.mesh),this.activeJets.splice(e,1))}for(let e=this.fallingBombs.length-1;e>=0;e--){const n=this.fallingBombs[e];n.age+=t;const i=Math.min(1,n.age/n.duration),r=ds.lerp(n.startPos.x,n.targetPos.x,i),o=ds.lerp(n.startPos.z,n.targetPos.z,i),a=ds.lerp(n.startPos.y,n.targetPos.y,i*i);if(n.mesh.position.set(r,a,o),n.mesh.rotation.x=.25+i*.35,i>=1){this.scene.remove(n.mesh),this.vfx.spawnExplosion(n.targetPos,5.6,"#ff4500",!0),Bt.playExplosion(!0),this._addCameraShake(.42,.35);const l=340*(1+(this.state.armory.ammo||0)*.15+this.getCommanderRank().bonusDmg);for(const c of this.enemies){if(c.dead)continue;Math.hypot(c.position.x-n.targetPos.x,c.position.z-n.targetPos.z)<=7.8+c.radius&&this._damageEnemy(c,l,.72,null,!1)}this.fallingBombs.splice(e,1)}}}_updateEnemies(t){for(let e=this.enemies.length-1;e>=0;e--){const n=this.enemies[e];if(n.dead){this.enemies.splice(e,1);continue}if(n.burnTimer>0&&(n.burnTimer-=t,this._damageEnemy(n,n.burnDps*t,.35,null,!1),n.dead)){this.enemies.splice(e,1);continue}n.slowTimer>0&&(n.slowTimer-=t),n.empTimer>0&&(n.empTimer-=t);let i=1;n.slowTimer>0&&(i*=n.slowFactor),n.empTimer>0&&(i*=.35);const r=me.barricadeZ-.9-n.radius*.5;if(n.position.z<r){const a=n.position.z<me.engageMinZ?1.55:1;n.position.z+=n.speed*i*a*t,n.position.x+=Math.sin(this.elapsed*1.4+n.walkPhase)*.38*t,n.position.x=ds.clamp(n.position.x,-11.6,me.laneHalfWidth),n.walkPhase+=t*n.speed*i*(n.isCrawler?4.2:2.8);const l=Math.sin(n.walkPhase)*.62;n.model.limbs.leftLeg.rotation.x=l,n.model.limbs.rightLeg.rotation.x=-l,n.model.limbs.leftArm.rotation.x=-Math.PI*.42+l*.35,n.model.limbs.rightArm.rotation.x=-Math.PI*.42-l*.35,n.isCrawler||(n.model.bodyGroup.position.y=Math.abs(Math.sin(n.walkPhase))*.1,n.model.bodyGroup.rotation.z=Math.sin(n.walkPhase)*.06)}else{n.attackCooldown-=t;const a=Math.sin(this.elapsed*8+n.walkPhase)*.35;if(n.model.limbs.leftArm.rotation.x=-Math.PI*.48+a,n.model.limbs.rightArm.rotation.x=-Math.PI*.48-a,n.attackCooldown<=0){if(n.attackCooldown=n.attackInterval,this.state.baseHp=Math.max(0,this.state.baseHp-n.damage),this._addCameraShake(n.isBoss?.45:.15,.18),this.vfx.spawnImpact(new L(n.position.x,1.1,me.barricadeZ-.3),"#ef4444",!1),this._spawnFloatingText(n.position.x,1.8,me.barricadeZ,`-${n.damage}`,"#ef4444"),n.explodesOnBarricade){this.vfx.spawnExplosion(n.position.clone().add(new L(0,1,0)),3.4,"#84cc16",!1),Bt.playExplosion(!1),n.dead=!0,this.scene.remove(n.model.root),this.enemies.splice(e,1);continue}if(this.state.baseHp<=0){this.gameOver=!0,this.paused=!0,Bt.playExplosion(!0),this._emitHud(!0);return}}}n.model.root.position.copy(n.position),n.hitFlash>0?(n.hitFlash-=t,n.model.materials.forEach(a=>a.emissive.setHex(8926003))):n.empTimer>0?n.model.materials.forEach(a=>a.emissive.setHex(805486)):n.burnTimer>0?n.model.materials.forEach(a=>a.emissive.setHex(9055755)):n.model.materials.forEach(a=>a.emissive.setHex(0));const o=Math.max(.001,n.hp/n.maxHp);n.model.hpGroup.lookAt(this.camera.position),n.model.hpFill.scale.x=o,n.model.hpFill.position.x=-(1-o)*n.model.barWidth*.5,!n.isBoss&&n.armor<.55&&n.model.hpFillMat.color.setHex(o>.5?2278750:o>.25?16096779:15680580)}}_updateWaves(t){if(!this.waveActive){this.waveCountdown-=t,this.waveCountdown<=0&&this._startNextWave();return}for(this.waveElapsed+=t;this.spawnQueue.length>0&&this.spawnQueue[0].spawnAt<=this.waveElapsed;){const e=this.spawnQueue.shift();this._spawnEnemy(e.type)}if(this.spawnQueue.length===0&&this.enemies.length===0){this.waveActive=!1;const e=this.currentWaveConfig?this.currentWaveConfig.rewardGold:75;this.state.gold+=e,this.state.score+=this.state.wave*240,Bt.playUI("upgrade"),this._notify(`第 ${this.state.wave} 波防线守卫成功！战区补给 +${e} 金币`,"info"),!this.endlessMode&&this.state.wave>=this.state.totalWaves?(this.victory=!0,this.paused=!0):this.waveCountdown=9,this._emitHud(!0)}}_addCameraShake(t,e){this.shakeIntensity=Math.max(this.shakeIntensity,t),this.shakeTime=Math.max(this.shakeTime,e)}_bindEvents(){const t=this.renderer.domElement,e=n=>{const i=t.getBoundingClientRect();this.pointer.x=(n.clientX-i.left)/i.width*2-1,this.pointer.y=-((n.clientY-i.top)/i.height)*2+1};t.addEventListener("pointermove",n=>{e(n),this.raycaster.setFromCamera(this.pointer,this.camera);const i=this.raycaster.intersectObject(this.envData.deployPlane,!1);if(i.length>0)if(this.hoverPoint=i[0].point.clone(),this.selectedCardId||this.movingUnit)t.style.cursor="crosshair";else{const r=this.raycaster.intersectObjects(this.units.map(o=>o.pickMesh),!1);t.style.cursor=r.length>0?"pointer":"default"}else if(this.hoverPoint=null,!this.selectedCardId&&!this.movingUnit){const r=this.raycaster.intersectObjects(this.units.map(o=>o.pickMesh),!1);t.style.cursor=r.length>0?"pointer":"default"}else t.style.cursor="not-allowed";(this.selectedCardId||this.movingUnit)&&this._updatePlacementVisuals()}),t.addEventListener("pointerdown",n=>{if(n.button===2){this.cancelSelection();return}if(n.button!==0||!this.started||this.gameOver)return;if(e(n),this.raycaster.setFromCamera(this.pointer,this.camera),this.movingUnit){const o=this.raycaster.intersectObject(this.envData.deployPlane,!1);o.length>0&&this.completeReposition(o[0].point.x,o[0].point.z);return}if(this.selectedCardId){const o=this.raycaster.intersectObject(this.envData.deployPlane,!1);o.length>0&&this.deployAtPoint(o[0].point.x,o[0].point.z);return}const i=this.units.map(o=>o.pickMesh),r=this.raycaster.intersectObjects(i,!1);r.length>0?(this.selectedUnit=r[0].object.userData.unitRef,Bt.playUI("click"),this._updatePlacementVisuals(),this._emitHud(!0)):this.selectedUnit&&(this.selectedUnit=null,this._updatePlacementVisuals(),this._emitHud(!0))}),t.addEventListener("contextmenu",n=>{n.preventDefault(),this.cancelSelection()}),window.addEventListener("resize",()=>{const n=this.container.clientWidth||window.innerWidth,i=this.container.clientHeight||window.innerHeight;this.camera.aspect=n/i,this.camera.updateProjectionMatrix(),this.renderer.setSize(n,i)})}_spawnFloatingText(t,e,n,i,r){if(!this.callbacks.onFloatingText)return;const o=new L(t,e,n);if(o.project(this.camera),o.z>1)return;const a=this.container.clientWidth||window.innerWidth,l=this.container.clientHeight||window.innerHeight;this.callbacks.onFloatingText((o.x*.5+.5)*a,(-o.y*.5+.5)*l,i,r)}_notify(t,e="info"){this.callbacks.onToast&&this.callbacks.onToast(t,e)}_emitHud(t=!1){if(!this.callbacks.onHudUpdate)return;const e=performance.now();if(!t&&this._lastHudEmit&&e-this._lastHudEmit<100)return;this._lastHudEmit=e;const n=this.enemies.find(i=>i.isBoss&&!i.dead)||null;this.callbacks.onHudUpdate({state:{...this.state},rank:this.getCommanderRank(),nextRank:this.getNextRank(),started:this.started,paused:this.paused,gameOver:this.gameOver,victory:this.victory,endlessMode:this.endlessMode,speedMultiplier:this.speedMultiplier,waveActive:this.waveActive,waveCountdown:Math.max(0,Math.ceil(this.waveCountdown)),enemiesRemaining:this.enemies.length+this.spawnQueue.length,nextWaveConfig:this.nextWaveConfig,deployMode:this.deployMode,selectedCardId:this.selectedCardId,movingUnit:this.movingUnit?this.movingUnit.id:null,selectedUnit:this.selectedUnit?{...this.selectedUnit,stats:this.getUnitEffectiveStats(this.selectedUnit),nextStats:this.selectedUnit.level<3?this.getUnitEffectiveStats(this.selectedUnit,this.selectedUnit.level+1):null,repairCost:this.getUnitRepairCost(this.selectedUnit),refund:Math.round(this.selectedUnit.totalInvested*.72)}:null,skillCooldowns:{...this.skillCooldowns},overdriveTimer:this.overdriveTimer,empActiveTimer:this.empActiveTimer,deployedCount:this.units.length,maxSlots:me.maxTotalUnits,boss:n?{name:n.name,hp:Math.ceil(n.hp),maxHp:n.maxHp}:null})}_loop(t){this._rafId=requestAnimationFrame(i=>this._loop(i));const e=Math.min(.05,(t-this._lastTime)/1e3);this._lastTime=t;const n=this.paused?0:e*this.speedMultiplier;if(this.elapsed+=e,a0(this.envData,e,this.elapsed),!this.paused&&this.started&&!this.gameOver&&!this.victory){this.state.energy=Math.min(this.state.maxEnergy,this.state.energy+this.state.energyRegen*n);for(const i of Object.keys(this.skillCooldowns))this.skillCooldowns[i]>0&&(this.skillCooldowns[i]=Math.max(0,this.skillCooldowns[i]-n));this.overdriveTimer>0&&(this.overdriveTimer=Math.max(0,this.overdriveTimer-n)),this.empActiveTimer>0&&(this.empActiveTimer=Math.max(0,this.empActiveTimer-n)),this._updateWaves(n),this._updateUnits(n),this._updateProjectiles(n),this._updateJets(n),this._updateEnemies(n),this.vfx.update(n),this._emitHud(!1)}else this.vfx.update(e*.5);if(this.shakeTime>0){this.shakeTime=Math.max(0,this.shakeTime-e);const i=this.shakeIntensity*(this.shakeTime/.35);this.camera.position.set(this.baseCamPos.x+(Math.random()-.5)*i,this.baseCamPos.y+(Math.random()-.5)*i,this.baseCamPos.z),this.shakeTime<=0&&(this.shakeIntensity=0,this.camera.position.copy(this.baseCamPos)),this.camera.lookAt(this.baseCamLook)}this.renderer.render(this.scene,this.camera)}}const m0={rifleman:'<svg viewBox="0 0 64 38" fill="none"><rect x="4" y="16" width="12" height="6" rx="1" fill="#334155"/><rect x="15" y="14" width="17" height="7.5" rx="1.2" fill="#475569"/><rect x="23" y="21" width="5" height="9.5" rx="1" transform="rotate(-12 23 21)" fill="#64748b"/><rect x="32" y="15.5" width="13" height="4.8" rx="1" fill="#b4a382"/><rect x="45" y="16.5" width="15" height="2.6" rx="1" fill="#e2e8f0"/><rect x="20" y="9.5" width="8.5" height="4.5" rx="1" fill="#1e293b"/><circle cx="24" cy="11.7" r="1.2" fill="#60a5fa"/></svg>',shotgunner:'<svg viewBox="0 0 64 38" fill="none"><path d="M5 24L16 17H36V23H20L10 29Z" fill="#334155"/><rect x="24" y="14.5" width="14" height="6.5" rx="1" fill="#475569"/><rect x="38" y="15" width="22" height="3" rx="1" fill="#e2e8f0"/><rect x="38" y="19" width="19" height="2.8" rx="1" fill="#64748b"/><rect x="41" y="18.5" width="10" height="4" rx="1" fill="#b4a382"/><circle cx="61" cy="12" r="1.6" fill="#fbbf24"/><circle cx="62" cy="16.5" r="1.6" fill="#fbbf24"/><circle cx="61" cy="21" r="1.6" fill="#fbbf24"/></svg>',m2hb:'<svg viewBox="0 0 64 38" fill="none"><rect x="3" y="26" width="56" height="7.5" rx="3.5" fill="#9c896a"/><rect x="7" y="21" width="46" height="6" rx="3" fill="#bda884"/><rect x="14" y="11" width="21" height="8.5" rx="1.2" fill="#334155"/><rect x="35" y="13" width="25" height="3.4" rx="1" fill="#e2e8f0"/><rect x="33" y="8" width="4.5" height="14.5" rx="1" fill="#5c6e53"/><rect x="17" y="18.5" width="8.5" height="6" rx="1" fill="#687d5b"/><rect x="23" y="16" width="5" height="2" fill="#fbbf24"/><path d="M21 19.5L16 29M30 19.5L35 29" stroke="#94a3b8" stroke-width="2.2"/></svg>',flamer:'<svg viewBox="0 0 64 38" fill="none"><path d="M10 33L16 18H44L50 33H10Z" fill="#64748b"/><rect x="14" y="12" width="9" height="15" rx="4.5" fill="#dc2626"/><rect x="36" y="12" width="9" height="15" rx="4.5" fill="#dc2626"/><rect x="23" y="13" width="13" height="8" rx="3" fill="#334155"/><path d="M36 16.5H54" stroke="#cbd5e1" stroke-width="3.8" stroke-linecap="round"/><path d="M53 16.5C59 10 63 16.5 58 21.5C61 19.5 59 24.5 53 19.5Z" fill="#fb923c"/></svg>',m82_sniper:'<svg viewBox="0 0 64 38" fill="none"><rect x="3" y="17" width="22" height="6.8" rx="1" fill="#334155"/><rect x="17" y="23.5" width="7.5" height="7.2" rx="1" fill="#475569"/><rect x="25" y="18.8" width="30" height="3.2" rx="1" fill="#e2e8f0"/><polygon points="55,16.5 62,18.8 62,22 55,24.2" fill="#94a3b8"/><rect x="13" y="11" width="16" height="4.2" rx="1.8" fill="#1e293b"/><circle cx="29" cy="13.1" r="2.3" fill="#38bdf8"/><path d="M35 22L39 31.5M30 22L26 31.5" stroke="#94a3b8" stroke-width="2"/></svg>',m134_minigun:'<svg viewBox="0 0 64 38" fill="none"><path d="M13 34L18 24H35L40 34H13Z" fill="#334155"/><rect x="15" y="12" width="18" height="11.5" rx="2" fill="#475569"/><rect x="33" y="12" width="27" height="2.2" rx="1" fill="#e2e8f0"/><rect x="33" y="15.8" width="27" height="2.2" rx="1" fill="#94a3b8"/><rect x="33" y="19.6" width="27" height="2.2" rx="1" fill="#e2e8f0"/><rect x="44" y="11" width="3.2" height="12" fill="#1e293b"/><rect x="54" y="11" width="3.2" height="12" fill="#1e293b"/><rect x="19" y="7" width="10" height="5" rx="1" fill="#2dd4bf"/></svg>',javelin:'<svg viewBox="0 0 64 38" fill="none"><path d="M22 34L30 23L38 34" stroke="#94a3b8" stroke-width="2.5"/><g transform="rotate(-24 32 19)"><rect x="12" y="13" width="38" height="9" rx="2" fill="#5c6e53"/><rect x="9" y="11.5" width="5" height="12" rx="1.5" fill="#1e293b"/><rect x="48" y="11.5" width="5" height="12" rx="1.5" fill="#1e293b"/><rect x="24" y="21" width="11" height="6" rx="1" fill="#334155"/><circle cx="31" cy="24" r="1.8" fill="#c084fc"/></g></svg>',m777_howitzer:'<svg viewBox="0 0 64 38" fill="none"><path d="M7 32L24 26L39 30" stroke="#5c6e53" stroke-width="4.2" stroke-linecap="round"/><circle cx="26" cy="27.5" r="6.5" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><g transform="rotate(-18 28 20)"><rect x="15" y="15.5" width="17" height="7.5" rx="1.5" fill="#5c6e53"/><rect x="30" y="17" width="28" height="4.2" rx="1" fill="#cbd5e1"/><rect x="55" y="15.5" width="6.5" height="7.2" rx="1" fill="#475569"/></g></svg>',himars_mlrs:'<svg viewBox="0 0 64 38" fill="none"><rect x="6" y="23" width="50" height="6" rx="1.5" fill="#334155"/><circle cx="14" cy="30" r="4.5" fill="#111827" stroke="#94a3b8" stroke-width="1.6"/><circle cx="38" cy="30" r="4.5" fill="#111827" stroke="#94a3b8" stroke-width="1.6"/><circle cx="50" cy="30" r="4.5" fill="#111827" stroke="#94a3b8" stroke-width="1.6"/><rect x="7" y="13" width="15" height="11" rx="2" fill="#b4a382"/><rect x="8" y="15" width="6.5" height="4.5" rx="0.8" fill="#1e3a5f"/><g transform="rotate(-24 38 17)"><rect x="25" y="8.5" width="29" height="13" rx="1.5" fill="#9c8d6e"/><circle cx="52" cy="12" r="2" fill="#fbbf24"/><circle cx="52" cy="17.5" r="2" fill="#fbbf24"/></g></svg>',m1a2_tank:'<svg viewBox="0 0 64 38" fill="none"><rect x="6" y="25" width="44" height="8.5" rx="4" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/><path d="M8 25L14 19H46L51 25H8Z" fill="#b8a682"/><path d="M16 19L21 11H41L45 19H16Z" fill="#c7b58f"/><rect x="40" y="13.5" width="22" height="3.2" rx="1" fill="#cbd5e1"/><rect x="48" y="12.5" width="6" height="5" rx="1" fill="#94a3b8"/><rect x="24" y="8" width="6" height="3" rx="0.8" fill="#475569"/></svg>'},g0={airstrike:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7l3-7z"/></svg>',emp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',overdrive:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12h6M12 9v6"/></svg>'},ut={viewport:document.getElementById("viewport"),floatLayer:document.getElementById("floating-layer"),toastContainer:document.getElementById("toast-container"),hpFill:document.getElementById("hp-fill"),hpText:document.getElementById("hp-text"),energyFill:document.getElementById("energy-fill"),energyText:document.getElementById("energy-text"),xpFill:document.getElementById("xp-fill"),rankTitle:document.getElementById("rank-title"),rankBonus:document.getElementById("rank-bonus"),goldVal:document.getElementById("gold-val"),scoreVal:document.getElementById("score-val"),waveVal:document.getElementById("wave-val"),waveStatus:document.getElementById("wave-status"),btnCallWave:document.getElementById("btn-call-wave"),btnSpeed:document.getElementById("btn-speed"),btnPause:document.getElementById("btn-pause"),btnMute:document.getElementById("btn-mute"),slotCounter:document.getElementById("slot-counter"),buffBadges:document.getElementById("buff-badges"),bossBanner:document.getElementById("boss-banner"),bossName:document.getElementById("boss-name"),bossHpFill:document.getElementById("boss-hp-fill"),bossHpText:document.getElementById("boss-hp-text"),cardDeck:document.getElementById("card-deck"),skillDeck:document.getElementById("skill-deck"),btnModeSingle:document.getElementById("btn-mode-single"),btnModeSquad:document.getElementById("btn-mode-squad"),sideInspector:document.getElementById("side-inspector"),sideArmory:document.getElementById("side-armory"),armoryList:document.getElementById("armory-list"),intelList:document.getElementById("intel-list"),startModal:document.getElementById("start-modal"),endModal:document.getElementById("end-modal"),endTitle:document.getElementById("end-title"),endSub:document.getElementById("end-sub"),endStats:document.getElementById("end-stats"),btnContinueEndless:document.getElementById("btn-continue-endless"),btnStart:document.getElementById("btn-start"),btnRestart:document.getElementById("btn-restart"),placementHint:document.getElementById("placement-hint")};let Hs=!0,Oo=null,El=-1,Xr="";function _0(s,t,e,n){const i=document.createElement("div");i.className="float-text",i.textContent=e,i.style.left=`${s}px`,i.style.top=`${t}px`,i.style.color=n||"#fff",ut.floatLayer.appendChild(i),setTimeout(()=>i.remove(),950)}function v0(s,t="info"){const e=document.createElement("div");e.className=`toast toast-${t}`,e.textContent=s,ut.toastContainer.appendChild(e),setTimeout(()=>{e.classList.add("toast-out"),setTimeout(()=>e.remove(),300)},3200)}const se=new p0(ut.viewport,{onHudUpdate:S0,onFloatingText:_0,onToast:v0});function x0(s){return Array.from({length:5},(t,e)=>`<span class="pip ${e<s?"on":""}"></span>`).join("")}function M0(){ut.cardDeck.innerHTML=qr.map(s=>{const t=Fe[s],e=fa[t.quality]||fa.common;return`
      <button class="unit-card quality-${t.quality}" data-unit="${s}" style="--accent:${e.color}" title="${t.name} (${e.label} · ${t.caliber}) - ${t.description}">
        <div class="card-stripe"></div>
        <div class="card-top">
          <span class="card-key">${t.hotkey}</span>
          <span class="card-quality" style="color:${e.color};background:${e.bg}">${e.label}</span>
        </div>
        <div class="card-art-frame">
          <div class="card-art">${m0[s]}</div>
        </div>
        <div class="card-name">${t.shortName}</div>
        <div class="card-pips" aria-label="火力评级">${x0(t.powerRating)}</div>
        <div class="card-cost"><span class="coin-dot"></span><span class="cost-num">${t.cost}</span></div>
      </button>
    `}).join(""),ut.cardDeck.addEventListener("click",s=>{const t=s.target.closest(".unit-card");t&&se.selectCard(t.dataset.unit)}),ut.skillDeck.innerHTML=Object.values(zo).map(s=>`
      <button class="skill-btn" data-skill="${s.id}" style="--skill-color:${s.color}" title="${s.desc}">
        <span class="skill-key">${s.hotkey}</span>
        <div class="skill-icon">${g0[s.id]}</div>
        <div class="skill-info">
          <span class="skill-name">${s.name}</span>
          <span class="skill-cost">⚡ ${s.energyCost}</span>
        </div>
        <div class="skill-cd-overlay" data-cd="${s.id}"></div>
      </button>
    `).join(""),ut.skillDeck.addEventListener("click",s=>{const t=s.target.closest(".skill-btn");t&&se.triggerSkill(t.dataset.skill)}),ut.armoryList.innerHTML=Bo.map(s=>`
      <div class="armory-item" data-armory-row="${s.id}">
        <div class="armory-meta">
          <div class="armory-title">${s.name} <span class="lv-pill" data-armory-lv="${s.id}">Lv.0/${s.maxLevel}</span></div>
          <div class="armory-desc">${s.desc}</div>
        </div>
        <button class="btn-mini" data-armory="${s.id}">💰${s.baseCost}</button>
      </div>
    `).join(""),ut.armoryList.addEventListener("click",s=>{const t=s.target.closest("[data-armory]");t&&!t.disabled&&se.buyArmoryUpgrade(t.dataset.armory)}),ut.sideInspector.innerHTML=`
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
  `,ut.sideInspector.addEventListener("click",s=>{if(s.target.closest("#btn-close-insp"))se.cancelSelection();else if(s.target.closest("#btn-upgrade-unit"))se.upgradeSelectedUnit();else if(s.target.closest("#btn-repair-unit"))se.repairSelectedUnit();else if(s.target.closest("#btn-move-unit"))se.startRepositionSelectedUnit();else if(s.target.closest("#btn-sell-unit"))se.sellSelectedUnit();else{const t=s.target.closest(".prio-btn");t&&se.setSelectedUnitPriority(t.dataset.prio)}})}function y0(s){for(const t of Bo){const e=s.state.armory[t.id]||0,n=e>=t.maxLevel,i=t.baseCost+e*t.costStep,r=!n&&s.state.gold>=i,o=ut.armoryList.querySelector(`[data-armory-lv="${t.id}"]`);o&&(o.textContent=`Lv.${e}/${t.maxLevel}`);const a=ut.armoryList.querySelector(`button[data-armory="${t.id}"]`);a&&(a.textContent=n?"已满级":`💰${i}`,a.disabled=n||!r,a.classList.toggle("can-afford",r))}if(s.nextWaveConfig&&s.nextWaveConfig.wave!==El){El=s.nextWaveConfig.wave;const t={};for(const e of s.nextWaveConfig.groups)t[e.type]=(t[e.type]||0)+e.count;ut.intelList.innerHTML=Object.entries(t).map(([e,n])=>{const i=$r[e];return`<span class="intel-chip ${i.isBoss?"intel-boss":i.armor>=.55?"intel-heavy":""}">${i.name} ×${n}</span>`}).join("")}}function w0(s){const t=s.selectedUnit;if(!t){Xr="",ut.sideInspector.classList.add("hidden"),ut.sideArmory.classList.remove("hidden"),y0(s);return}ut.sideArmory.classList.add("hidden"),ut.sideInspector.classList.remove("hidden");const e=Fe[t.typeId],n=t.stats,i=t.nextStats,r=n.upgradeCost!==null&&s.state.gold>=n.upgradeCost,o=`${t.id}_${t.level}_${t.priority}`;if(o!==Xr){Xr=o;const f=document.getElementById("insp-name");f.textContent=e.name,f.style.color=e.tagColor,document.getElementById("insp-desc").textContent=e.description;const m=document.getElementById("insp-tier-badge"),g="★".repeat(t.level)+"☆".repeat(3-t.level);m.textContent=`${g}  Lv.${t.level} ${n.levelTitle}`,m.className=`insp-tier-badge tier-${t.level}`,ut.sideInspector.querySelectorAll(".prio-btn").forEach(_=>{_.classList.toggle("active",_.dataset.prio===t.priority)})}document.getElementById("insp-sub").textContent=`${e.caliber} · 击杀 ${t.kills} · 伤害 ${Math.round(t.totalDamage)}`;const a=Math.max(0,Math.min(100,t.durability/t.maxDurability*100));document.getElementById("insp-dur-text").textContent=`${Math.ceil(t.durability)} / ${t.maxDurability} (${Math.round(a)}%)`;const l=document.getElementById("insp-dur-fill");l.style.width=`${a}%`,l.className=`bar-fill dur-fill ${a<25?"danger":a<60?"warn":""}`;const c=document.getElementById("btn-repair-unit");if(t.repairCost>0){c.classList.remove("hidden");const f=s.state.gold>=t.repairCost;c.textContent=f?`🔧 战地修复耐久 [R] · 💰 ${t.repairCost}`:`修复需 💰 ${t.repairCost}`,c.disabled=!f,c.classList.toggle("ready",f)}else c.classList.add("hidden");document.getElementById("insp-dmg").innerHTML=i?`${n.damage} <em class="up-val">→${i.damage}</em>`:`${n.damage}`,document.getElementById("insp-rate").innerHTML=i?`${n.fireRate} <em class="up-val">→${i.fireRate}</em>`:`${n.fireRate}`,document.getElementById("insp-range").innerHTML=i?`${n.range}m <em class="up-val">→${i.range}m</em>`:`${n.range}m`,document.getElementById("insp-ap").innerHTML=i?`${Math.round(n.armorPierce*100)}% <em class="up-val">→${Math.round(i.armorPierce*100)}%</em>`:`${Math.round(n.armorPierce*100)}%`;const h=document.getElementById("insp-upg-preview");i?(h.classList.remove("hidden"),h.textContent=`下阶形态进化：${i.levelTitle}`):h.classList.add("hidden");const u=document.getElementById("btn-upgrade-unit");n.upgradeCost!==null?(u.textContent=r?`⬆ 强化至 Lv.${t.level+1} [U] · 💰 ${n.upgradeCost}`:`军费不足 (需 💰 ${n.upgradeCost})`,u.disabled=!r,u.classList.toggle("ready",r)):(u.textContent="★ 已达最高军工形态 (MAX)",u.disabled=!0,u.classList.remove("ready")),document.getElementById("btn-sell-unit").textContent=`拆除 [X] +${t.refund}`}function S0(s){Oo=s;const t=s.state,e=Math.max(0,Math.min(100,t.baseHp/t.maxBaseHp*100));ut.hpFill.style.width=`${e}%`,ut.hpFill.classList.toggle("danger",e<30),ut.hpText.textContent=`${Math.ceil(t.baseHp)}/${t.maxBaseHp}`;const n=Math.max(0,Math.min(100,t.energy/t.maxEnergy*100));if(ut.energyFill.style.width=`${n}%`,ut.energyText.textContent=`${Math.floor(t.energy)}/${t.maxEnergy}`,ut.rankTitle.textContent=`Lv.${s.rank.level} ${s.rank.title}`,ut.rankBonus.textContent=`+${Math.round(s.rank.bonusDmg*100)}% 伤`,s.nextRank){const a=s.nextRank.xpRequired-s.rank.xpRequired,l=(t.xp-s.rank.xpRequired)/a*100;ut.xpFill.style.width=`${Math.max(0,Math.min(100,l))}%`}else ut.xpFill.style.width="100%";ut.goldVal.textContent=Math.floor(t.gold).toLocaleString(),ut.scoreVal.textContent=Math.floor(t.score).toLocaleString(),ut.slotCounter.textContent=`阵地兵力 ${s.deployedCount}/${s.maxSlots}`;const i=s.endlessMode?"∞":t.totalWaves;ut.waveVal.textContent=`第 ${Math.max(1,t.wave||1)}/${i} 波`,s.waveActive?(ut.waveStatus.textContent=`交战中 · 剩余 ${s.enemiesRemaining}`,ut.btnCallWave.classList.add("hidden")):(ut.waveStatus.textContent=`整备 ${s.waveCountdown}s`,ut.btnCallWave.classList.toggle("hidden",!s.started||s.gameOver)),ut.btnSpeed.textContent=`${s.speedMultiplier}x`,ut.btnSpeed.classList.toggle("active",s.speedMultiplier>1),ut.btnPause.textContent=s.paused?"▶":"⏸",ut.btnModeSingle.classList.toggle("active",s.deployMode==="single"),ut.btnModeSquad.classList.toggle("active",s.deployMode==="squad");const r=[];s.overdriveTimer>0&&r.push(`<span class="buff-pill buff-green">射速超频 ${s.overdriveTimer.toFixed(1)}s</span>`),s.empActiveTimer>0&&r.push(`<span class="buff-pill buff-cyan">震撼减速 ${s.empActiveTimer.toFixed(1)}s</span>`),ut.buffBadges.innerHTML=r.join(""),s.boss?(ut.bossBanner.classList.remove("hidden"),ut.bossName.textContent=s.boss.name,ut.bossHpFill.style.width=`${s.boss.hp/s.boss.maxHp*100}%`,ut.bossHpText.textContent=`${s.boss.hp} / ${s.boss.maxHp}`):ut.bossBanner.classList.add("hidden");const o=Nn[s.deployMode];if(ut.cardDeck.querySelectorAll(".unit-card").forEach(a=>{const l=a.dataset.unit,c=Tl(l,s.deployMode),h=a.querySelector(".cost-num");h&&(h.textContent=o.count>1?`${c} (×3)`:`${c}`),a.classList.toggle("selected",s.selectedCardId===l),a.classList.toggle("unaffordable",t.gold<c)}),s.movingUnit)ut.placementHint.textContent="在前方布防区任意空白位置点击即可完成自由移位 · 右键 / ESC 取消",ut.placementHint.classList.remove("hidden");else if(s.selectedCardId){const a=Fe[s.selectedCardId],l=o.count>1?"3单位三角编组":"单个单位";ut.placementHint.textContent=`在前景蓝框布防区任意位置点击摆放【${a.name} · ${l}】· [G]切换单/组 · 右键取消`,ut.placementHint.classList.remove("hidden")}else ut.placementHint.classList.add("hidden");ut.skillDeck.querySelectorAll(".skill-btn").forEach(a=>{const l=a.dataset.skill,c=zo[l],h=s.skillCooldowns[l]||0,u=h<=0&&t.energy>=c.energyCost;a.classList.toggle("ready",u),a.classList.toggle("disabled",!u);const f=a.querySelector(`[data-cd="${l}"]`);h>0?(f.style.display="flex",f.textContent=`${Math.ceil(h)}s`):f.style.display="none"}),w0(s),ut.startModal.classList.toggle("hidden",s.started),s.gameOver||s.victory?(ut.endModal.classList.remove("hidden"),ut.endTitle.textContent=s.victory?"战区守卫胜利！":"防线失守",ut.endTitle.className=s.victory?"modal-title victory":"modal-title defeat",ut.endSub.textContent=s.victory?"你成功击退了全部 15 波末日尸潮，稳固了人类最后防线！":`防线在第 ${t.wave} 波攻势中沦陷——记得及时将主力武器升至 Lv.2 / Lv.3 并研发军械穿甲科技！`,ut.endStats.innerHTML=`
      <div><span>最终得分</span><strong>${t.score.toLocaleString()}</strong></div>
      <div><span>击杀怪物</span><strong>${t.kills}</strong></div>
      <div><span>最高军衔</span><strong>${s.rank.title}</strong></div>
      <div><span>坚守波次</span><strong>第 ${t.wave} 波</strong></div>
    `,ut.btnContinueEndless.classList.toggle("hidden",!s.victory)):ut.endModal.classList.add("hidden")}ut.btnStart.addEventListener("click",()=>se.startGame());ut.btnRestart.addEventListener("click",()=>{se.resetGame(),se.startGame()});ut.btnContinueEndless.addEventListener("click",()=>se.continueEndless());ut.btnCallWave.addEventListener("click",()=>se.callNextWaveEarly());ut.btnSpeed.addEventListener("click",()=>se.toggleSpeed());ut.btnPause.addEventListener("click",()=>se.togglePause());ut.btnModeSingle.addEventListener("click",()=>se.setDeployMode("single"));ut.btnModeSquad.addEventListener("click",()=>se.setDeployMode("squad"));ut.btnMute.addEventListener("click",()=>{Hs=!Hs,Bt.setEnabled(Hs),ut.btnMute.textContent=Hs?"🔊":"🔇"});window.addEventListener("keydown",s=>{if(!Oo||!Oo.started)return;const t=s.key.toLowerCase();if(t>="1"&&t<="9"){const e=qr[Number(t)-1];e&&se.selectCard(e)}else if(t==="0"){const e=qr[9];e&&se.selectCard(e)}else t==="g"?se.toggleDeployMode():t==="m"?se.startRepositionSelectedUnit():t==="q"?se.triggerSkill("airstrike"):t==="w"?se.triggerSkill("emp"):t==="e"?se.triggerSkill("overdrive"):t==="u"?se.upgradeSelectedUnit():t==="r"?se.repairSelectedUnit():t==="x"?se.sellSelectedUnit():t==="escape"?se.cancelSelection():t===" "&&(s.preventDefault(),se.togglePause())});M0();
