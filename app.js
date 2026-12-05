const CLASS_META = [
  {
    id: 0, name: '낚시꾼', badge: '카드운·물원소', rar: 'B',
    desc: '황금 낚시바늘·찌 어뢰 & 삼지창 작살 · 보스 추가카드 행운 +8% · 물 펫 피해 +30%',
    ult: '대물 낚기: 심해 해일',
    awkTag: '眞 각성 · 심해 조련사',
    awkTitle: '極義 · 심해 해일 레비아탄!!',
    awkColor: '#38bdf8',
    slashImg: './assets/hd_vfx_0.png',
  },
  {
    id: 1, name: '음유시인', badge: '3펫 가속·공명', rar: 'A',
    desc: '8분음표 칼날·네온 LP판 & 기타피크 수리검 · 3펫 공속 +35%',
    ult: '피날레: 앰프 과부하',
    awkTag: '眞 각성 · 소닉 마에스트로',
    awkTitle: '極義 · 초음속 앰프 오버드라이브!!',
    awkColor: '#c084fc',
    slashImg: './assets/hd_vfx_7.png',
  },
  {
    id: 2, name: '무도사', badge: '1:1 결투 최강', rar: 'S',
    desc: '황금 기공권·태극 팔괘륜 & 백호 투기파 · 1:1 결투 최종 피해 +45%',
    ult: '오의: 천지파쇄권',
    awkTag: '眞 각성 · 패왕 권성',
    awkTitle: '極義 · 천지파쇄 황룡권!!',
    awkColor: '#fde047',
    slashImg: './assets/hd_vfx_10.png',
  },
  {
    id: 3, name: '요리사', badge: '기름기폭·회복', rar: 'SR',
    desc: '화염 중식도·무쇠 프라이팬 & 홍고추 로켓 · 기름 기폭 & 회복 고기 드랍',
    ult: '지옥의 웍 플람베',
    awkTag: '眞 각성 · 홍련 염제',
    awkTitle: '極義 · 지옥불 화룡 플람베!!',
    awkColor: '#fb923c',
    slashImg: './assets/hd_vfx_9.png',
  },
  {
    id: 4, name: '게이머', badge: '키캡미사일·합성운', rar: 'SSR',
    desc: "기계식 키보드 'W·A·ENTER' 키캡 미사일 & RGB 마우스 로켓 · 치명타 +20%",
    ult: '치트코드: 마우스 광속 컨트롤 & 키캡 폭격',
    awkTag: '眞 각성 · 초월 프로게이머',
    awkTitle: '極義 · APM 999 위성 키캡폭격!!',
    awkColor: '#22d3ee',
    slashImg: './assets/hd_vfx_8.png',
  },
];

const DNA_TREE_NODES = {
  elem: [
    { val: 0, reqLv: 1, icon: 'dna_0.png', xPct: 13,   yPx: 104, name: '순수 원형 유전자', tag: '1단계 · 원소 변이 [기본]', desc: '펫 고유 원소 속성과 기본 상태이상 판정을 그대로 유지합니다.' },
    { val: 1, reqLv: 5, icon: 'dna_1.png', xPct: 31.5, yPx: 104, name: '번개 속성 변이', tag: '1단계 · Lv.5 해금 [번개]', desc: '모든 피해를 [번개]로 개조합니다. [젖음] 적 타격 시 초전도 연쇄 방전이 발생합니다.' },
    { val: 2, reqLv: 5, icon: 'dna_2.png', xPct: 50,   yPx: 104, name: '화염 속성 변이', tag: '1단계 · Lv.5 해금 [화염]', desc: '고열 [화염] 속성으로 개조합니다. 독·기름 장판 위 적 타격 시 분진 대폭발이 터집니다.' },
    { val: 3, reqLv: 5, icon: 'dna_3.png', xPct: 68.5, yPx: 104, name: '극저온 냉기 변이', tag: '1단계 · Lv.5 해금 [냉기]', desc: '[냉기] 속성으로 개조하여 적중 시 적을 얼리는 [빙결] 제어 효과를 부여합니다.' },
    { val: 4, reqLv: 5, icon: 'dna_4.png', xPct: 87,   yPx: 104, name: '맹독 부식 변이', tag: '1단계 · Lv.5 해금 [맹독]', desc: '[맹독] 속성으로 개조하여 지속 중독과 화염 기폭이 가능한 가연성 독기를 남깁니다.' },
  ],
  morph: [
    { val: 0, reqLv: 1,  icon: 'dna_5.png',  xPct: 10, yPx: 192, name: '표준 영점 사격', tag: '2단계 · 발사 기전 [기본]', desc: '패널티 없이 펫 고유의 기본 발사 궤적과 100% 단일 화력을 유지합니다.' },
    { val: 1, reqLv: 25, icon: 'dna_6.png',  xPct: 26, yPx: 192, name: '다중 투사체 분열', tag: '2단계 · Lv.25 해금 [+2발]', desc: '투사체가 +2발 추가 분열되어 부채꼴 탄막을 형성합니다. (단발 피해 78% 보정)' },
    { val: 2, reqLv: 25, icon: 'dna_7.png',  xPct: 42, yPx: 192, name: '초광역 범위 증폭', tag: '2단계 · Lv.25 해금 [범위 +65%]', desc: '장판·폭발·브레스 반경이 +65% 거대화되어 광역 상태이상을 덮습니다.' },
    { val: 3, reqLv: 25, icon: 'dna_8.png',  xPct: 58, yPx: 192, name: '크로노 과속 연사', tag: '2단계 · Lv.25 해금 [쿨 -35%]', desc: '고유 스킬 재사용 대기시간을 35% 단축시켜 쉴 새 없이 스킬을 난사합니다.' },
    { val: 4, reqLv: 25, icon: 'dna_9.png',  xPct: 74, yPx: 192, name: '연쇄 도탄 반동', tag: '2단계 · Lv.25 해금 [연쇄 +3회]', desc: '투사체 적중 시 주변 다른 적에게 최대 +3회 자동 도탄 타격합니다.' },
    { val: 5, reqLv: 25, icon: 'dna_10.png', xPct: 90, yPx: 192, name: '위성 궤도 공전화', tag: '2단계 · Lv.25 해금 [궤도]', desc: '투사체를 영웅 주위를 고속 회전하는 위성 보호막 탄환으로 개조합니다.' },
  ],
  trig: [
    { val: 0, reqLv: 1,  icon: 'dna_11.png', xPct: 10, yPx: 280, name: '키스톤 봉인', tag: '3단계 · 키스톤 [비활성]', desc: '추가 조건부 트리거 없이 기본 원소 반응만 적용합니다.' },
    { val: 1, reqLv: 50, icon: 'dna_12.png', xPct: 26, yPx: 280, name: '초전도 폭주', tag: '3단계 · Lv.50 해금 [젖음×번개]', desc: '[젖음] 적에게 번개 적중 시 전이 반경 240% 확장 및 최대 6체 동시 뇌격이 폭발합니다!' },
    { val: 2, reqLv: 50, icon: 'dna_13.png', xPct: 42, yPx: 280, name: '열압력 분진기폭', tag: '3단계 · Lv.50 해금 [독×화염]', desc: '독·기름 위 적에게 화염 적중 시 반경 135 연쇄 화염구 대폭발을 일으킵니다!' },
    { val: 3, reqLv: 50, icon: 'dna_14.png', xPct: 58, yPx: 280, name: '절대영도 산탄파쇄', tag: '3단계 · Lv.50 해금 [빙결파쇄]', desc: '[빙결] 적 타격 시 얼음을 박살 내며 사방으로 고드름 파편 6발을 2차 사출합니다!' },
    { val: 4, reqLv: 50, icon: 'dna_15.png', xPct: 74, yPx: 280, name: '사건의 지평선', tag: '3단계 · Lv.50 해금 [중력흡입]', desc: '치명타 적중 시 미니 중력 특이점을 열어 주변 적들을 한 점으로 강제 흡입합니다!' },
    { val: 5, reqLv: 50, icon: 'dna_16.png', xPct: 90, yPx: 280, name: '군체 분열', tag: '3단계 · Lv.50 해금 [2연속 발동]', desc: '단일 피해 72% 보정 대신 모든 고유 스킬이 환영 분신과 함께 2연속 발동됩니다!' },
  ],
};

const SKIN_DATA = [
  { id: 0, icon: 'dna_0.png',  name: '기본 외형', cost: '무료' },
  { id: 1, icon: 'dna_17.png', name: '황금 제왕', cost: '180 크리스탈' },
  { id: 2, icon: 'dna_18.png', name: '사이버 네온', cost: '220 크리스탈' },
  { id: 3, icon: 'dna_15.png', name: '심연 군주', cost: '260 크리스탈' },
  { id: 4, icon: 'dna_19.png', name: '성운 프리즘', cost: '320 크리스탈' },
];

const GEAR_SLOTS = [
  { slot: 0, name: '주무기', icon: 'ui_12.png' },
  { slot: 1, name: '전투복', icon: 'ui_13.png' },
  { slot: 2, name: '공명 반지', icon: 'ui_14.png' },
  { slot: 3, name: '고대 유물', icon: 'ui_15.png' },
  { slot: 4, name: '카드 코어', icon: 'ui_9.png' },
];

const ZONE_META = [
  {
    z: 0, code: 'D', rec: 'Lv.1~15', loLv: 1, hiLv: 15, wx: 29, wy: 82,
    shortName: '바람 초원지대', packName: '초원 펫 카드팩', dangerLabel: '입문 · 평화 들판',
    conceptDesc: '풍차가 도는 평화로운 남부 초원. 입문 조련사의 쾌적한 첫 사냥터입니다.',
    title: 'D존 제1장 · 바람 초원지대', pool: [0,1,2,20,21,22,23,24,25,26,27,28,29],
  },
  {
    z: 1, code: 'C', rec: 'Lv.16~40', loLv: 16, hiLv: 40, wx: 72, wy: 80,
    shortName: '황금 사막지대', packName: '사막 펫 카드팩', dangerLabel: '주의 · 열사 협곡',
    conceptDesc: '동남부 고대 피라미드와 전갈 모래언덕. 원거리 탄막과 맹독 개체가 출몰합니다.',
    title: 'C존 제2장 · 황금 사막지대', pool: [3,4,5,30,31,32,33,34,36,37,38,39,40,41,42,35],
  },
  {
    z: 2, code: 'B', rec: 'Lv.41~75', loLv: 41, hiLv: 75, wx: 25, wy: 47,
    shortName: '만년 빙하지대', packName: '빙하 펫 카드팩', dangerLabel: '경계 · 절대영도',
    conceptDesc: '서부 얼음 성채와 빙하 다리. 빙결 제어기와 설원 괴수 군단이 길을 막습니다.',
    title: 'B존 제3장 · 만년 빙하지대', pool: [6,7,8,43,44,45,46,47,48,49,50,52,51],
  },
  {
    z: 3, code: 'A', rec: 'Lv.76~110', loLv: 76, hiLv: 110, wx: 74, wy: 49,
    shortName: '자수정 폭풍협곡', packName: '협곡 펫 카드팩', dangerLabel: '위험 · 낙뢰 단층',
    conceptDesc: '동부 거대 자수정 협곡. 벼락 폭풍과 초전도 연쇄 방전이 몰아치는 위험 지대!',
    title: 'A존 제4장 · 자수정 폭풍협곡', pool: [9,10,11,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67],
  },
  {
    z: 4, code: 'S', rec: 'Lv.111~145', loLv: 111, hiLv: 145, wx: 50, wy: 30,
    shortName: '지옥불 화산지대', packName: '화산 펫 카드팩', dangerLabel: '고위험! 용암화구',
    conceptDesc: '북부 해골 분화구와 용암 폭포! 펄펄 끓는 마그마 화염 군주들이 포효합니다!',
    title: 'S존 제5장 · 지옥불 화산지대', pool: [12,13,14,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83],
  },
  {
    z: 5, code: 'SR', rec: 'Lv.146~175', loLv: 146, hiLv: 175, wx: 26, wy: 14,
    shortName: '천공 신전성채', packName: '천공 펫 카드팩', dangerLabel: '극위험!! 천상결계',
    conceptDesc: '구름 위 황금 부유 신전! 신성 뇌광과 천상 수호룡의 심판이 쏟아집니다!',
    title: 'SR존 제6장 · 천공 신전성채', pool: [15,16,84,85,86,87,88,89,90,91,92,93,17],
  },
  {
    z: 6, code: 'SSR', rec: 'Lv.176~200', loLv: 176, hiLv: 200, wx: 73, wy: 14,
    shortName: '종말 차원균열', packName: '차원신화 카드팩', dangerLabel: '극악 · 후덜덜!!',
    conceptDesc: '대륙 정상 찢어진 심연의 소용돌이! 고대 마룡왕들이 도사리는 종말의 재앙 지대!',
    title: 'SSR존 제7장 · 종말의 차원균열', pool: [94,95,18,19,96,97,98,99],
  },
];

function getStageBossId(z, stage) {
  const pool = ZONE_META[z]?.pool || ZONE_META[0].pool;
  if (stage >= 20) return pool[pool.length - 1];
  const idx = Math.floor(((Math.max(1, stage) - 1) * pool.length) / 20);
  return pool[Math.min(pool.length - 1, idx)];
}

function calcStageRecLv(z, stage) {
  const zm = ZONE_META[z] || ZONE_META[0];
  const ratio = Math.max(0, Math.min(1, (stage - 1) / 19));
  return Math.round(zm.loLv + (zm.hiLv - zm.loLv) * ratio);
}

function calcStageDifficultyInfo(recLv, playerLv, zoneIdx) {
  const diff = recLv - (playerLv || 1);
  if (diff >= 18 || (zoneIdx >= 6 && diff > 4)) {
    return { tag: '극악 · 후덜덜!!', color: '#fb7185', desc: '압도적 위협! 고성급 펫 카드 돌파와 신화 장비 합성이 필수입니다!' };
  }
  if (diff >= 6) {
    return { tag: '고위험 경계!', color: '#f97316', desc: '보스 예고 장판 회피(극한 회피)와 전술 카드 시너지에 집중하세요!' };
  }
  if (diff >= -6) {
    return { tag: '적정 긴장감', color: '#fde047', desc: '현재 전투력에 딱 맞는 박진감 넘치는 핵앤슬래시 구간입니다.' };
  }
  return { tag: '압도적 여유', color: '#4ade80', desc: '쾌속 토벌 구간! 보스를 빠르게 격파해 조닝 펫 카드팩을 쓸어담으세요!' };
}

function getStageKeyMonsters(z, stage) {
  const pool = ZONE_META[z]?.pool || ZONE_META[0].pool;
  const start = Math.floor(((stage - 1) / 20) * Math.max(1, pool.length - 4));
  const out = [];
  for (let i = 0; i < Math.min(5, pool.length); i++) {
    out.push(pool[(start + i) % pool.length]);
  }
  return out;
}

const MILESTONES = [
  { lv: 5,   label: 'Lv.5 필살기·원소DNA' },
  { lv: 10,  label: 'Lv.10 2번 펫 슬롯' },
  { lv: 20,  label: 'Lv.20 3번 펫 완전체' },
  { lv: 25,  label: 'Lv.25 발사기전 DNA' },
  { lv: 30,  label: 'Lv.30 월드보스 레이드' },
  { lv: 50,  label: 'Lv.50 키스톤 DNA' },
  { lv: 80,  label: 'Lv.80 히든 시너지' },
  { lv: 200, label: 'Lv.200 신화 만렙' },
];

const PAGE_HEADERS = {
  classes: { title: '영웅 · 스킬', icon: './assets/dk_ico_hero.png?v=9.1' },
  pets:    { title: '펫 · DNA', icon: './assets/dk_ico_pet.png?v=9.1' },
  map:     { title: '세계지도 · 소환', icon: './assets/dk_ico_map.png?v=9.1' },
  gear:    { title: '장비 · 가방', icon: './assets/dk_ico_bag.png?v=9.1' },
  pokedex: { title: '펫 도감 · 거래', icon: './assets/dk_ico_dex.png?v=9.1' },
  shop:    { title: '상점 · 패스', icon: './assets/dk_ico_shop_gold.png?v=9.1' },
};

// ===== WebAudio 상용 도파민 효과음 & 신스 칩튠 BGM 엔진 (외부 파일 의존성 0) =====
let sfxEnabled = true;
let bgmEnabled = false;
let bgmTimer = null;
let bgmStep = 0;
let audioCtx = null;
let lastHitSfxAt = 0;
let gemStreak = 0;
let lastGemChimeAt = 0;

const GEM_PENTATONIC_HZ = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
const BGM_BASS_NOTES = [130.81, 130.81, 164.81, 196.00, 174.61, 174.61, 146.83, 196.00];
const BGM_LEAD_NOTES = [523.25, 659.25, 783.99, 659.25, 698.46, 880.00, 783.99, 587.33];

function ensureAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playGemChime() {
  if (!sfxEnabled) return;
  try {
    const ac = ensureAudioCtx();
    const nowMs = performance.now();
    if (nowMs - lastGemChimeAt < 42) return;
    if (nowMs - lastGemChimeAt < 650) {
      gemStreak = Math.min(GEM_PENTATONIC_HZ.length - 1, gemStreak + 1);
    } else {
      gemStreak = 0;
    }
    lastGemChimeAt = nowMs;
    const hz = GEM_PENTATONIC_HZ[gemStreak];
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(hz, now);
    osc.frequency.exponentialRampToValueAtTime(hz * 1.12, now + 0.07);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.085);
  } catch (_) {}
}

function playSfx(kind) {
  if (!sfxEnabled) return;
  try {
    const ac = ensureAudioCtx();
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);
    if (kind === 'ult') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.24);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.start(now);
      osc.stop(now + 0.34);
      const subOsc = ac.createOscillator();
      const subGain = ac.createGain();
      subOsc.type = 'triangle';
      subOsc.frequency.setValueAtTime(98, now);
      subOsc.frequency.exponentialRampToValueAtTime(42, now + 0.32);
      subGain.gain.setValueAtTime(0.12, now);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      subOsc.connect(subGain);
      subGain.connect(ac.destination);
      subOsc.start(now);
      subOsc.stop(now + 0.34);
    } else if (kind === 'equip_epic') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.055);
      osc.frequency.setValueAtTime(783.99, now + 0.11);
      osc.frequency.setValueAtTime(1046.5, now + 0.17);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.start(now);
      osc.stop(now + 0.38);
      const anvil = ac.createOscillator();
      const anvilG = ac.createGain();
      anvil.type = 'sine';
      anvil.frequency.setValueAtTime(1318.5, now + 0.17);
      anvilG.gain.setValueAtTime(0.075, now + 0.17);
      anvilG.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      anvil.connect(anvilG);
      anvilG.connect(ac.destination);
      anvil.start(now + 0.17);
      anvil.stop(now + 0.42);
    } else if (kind === 'dodge') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(1180, now + 0.14);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.16);
    } else if (kind === 'boss_siren') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(520, now + 0.26);
      osc.frequency.linearRampToValueAtTime(190, now + 0.44);
      osc.frequency.linearRampToValueAtTime(540, now + 0.70);
      osc.frequency.linearRampToValueAtTime(180, now + 0.86);
      gain.gain.setValueAtTime(0.115, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.88);
      osc.start(now);
      osc.stop(now + 0.88);
      const sub = ac.createOscillator();
      const subG = ac.createGain();
      sub.type = 'square';
      sub.frequency.setValueAtTime(110, now);
      sub.frequency.linearRampToValueAtTime(260, now + 0.26);
      sub.frequency.linearRampToValueAtTime(95, now + 0.44);
      sub.frequency.linearRampToValueAtTime(270, now + 0.70);
      subG.gain.setValueAtTime(0.055, now);
      subG.gain.exponentialRampToValueAtTime(0.001, now + 0.88);
      sub.connect(subG);
      subG.connect(ac.destination);
      sub.start(now);
      sub.stop(now + 0.88);
    } else if (kind === 'boss_warn') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.linearRampToValueAtTime(290, now + 0.16);
      osc.frequency.linearRampToValueAtTime(135, now + 0.34);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.start(now);
      osc.stop(now + 0.36);
    } else if (kind === 'draft' || kind === 'capture_win') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.06);
      osc.frequency.setValueAtTime(783.99, now + 0.12);
      osc.frequency.setValueAtTime(1046.5, now + 0.18);
      gain.gain.setValueAtTime(0.085, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.28);
    } else if (kind === 'hit' || kind === 'crit') {
      const nowMs = performance.now();
      if (nowMs - lastHitSfxAt < 85) return;
      lastHitSfxAt = nowMs;
      osc.type = kind === 'crit' ? 'square' : 'triangle';
      osc.frequency.setValueAtTime(kind === 'crit' ? 280 : 195, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.045);
      gain.gain.setValueAtTime(kind === 'crit' ? 0.045 : 0.028, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (kind === 'heartbeat') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(86, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.13);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.15);
      const thump2 = ac.createOscillator();
      const thumpG = ac.createGain();
      thump2.type = 'sine';
      thump2.frequency.setValueAtTime(104, now + 0.15);
      thump2.frequency.exponentialRampToValueAtTime(48, now + 0.29);
      thumpG.gain.setValueAtTime(0.11, now + 0.15);
      thumpG.gain.exponentialRampToValueAtTime(0.001, now + 0.31);
      thump2.connect(thumpG);
      thumpG.connect(ac.destination);
      thump2.start(now + 0.15);
      thump2.stop(now + 0.31);
    } else if (kind === 'jackpot_fanfare') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.07);
      osc.frequency.setValueAtTime(783.99, now + 0.14);
      osc.frequency.setValueAtTime(1046.5, now + 0.21);
      osc.frequency.setValueAtTime(1318.5, now + 0.30);
      gain.gain.setValueAtTime(0.13, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.56);
      osc.start(now);
      osc.stop(now + 0.56);
    } else if (kind === 'merge' || kind === 'levelup') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.15);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.start(now);
      osc.stop(now + 0.17);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.05);
      gain.gain.setValueAtTime(0.048, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.06);
    }
  } catch (_) {}
}

function updateBgmLoop() {
  if (bgmTimer) {
    clearInterval(bgmTimer);
    bgmTimer = null;
  }
  const lbl = document.getElementById('lbl-bgm');
  const btn = document.getElementById('btn-bgm');
  if (lbl) lbl.textContent = bgmEnabled ? 'BGM ON' : 'BGM OFF';
  if (btn) btn.classList.toggle('active-sys', bgmEnabled);
  if (!bgmEnabled) return;

  bgmTimer = setInterval(() => {
    if (!bgmEnabled || currentTab !== 'battle') return;
    try {
      const ac = ensureAudioCtx();
      const now = ac.currentTime;
      const idx = bgmStep % BGM_LEAD_NOTES.length;
      bgmStep++;
      const bOsc = ac.createOscillator();
      const bGain = ac.createGain();
      bOsc.type = 'triangle';
      bOsc.frequency.setValueAtTime(BGM_BASS_NOTES[idx], now);
      bGain.gain.setValueAtTime(0.032, now);
      bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      bOsc.connect(bGain);
      bGain.connect(ac.destination);
      bOsc.start(now);
      bOsc.stop(now + 0.19);

      const lOsc = ac.createOscillator();
      const lGain = ac.createGain();
      lOsc.type = 'sine';
      lOsc.frequency.setValueAtTime(BGM_LEAD_NOTES[idx], now);
      lGain.gain.setValueAtTime(0.022, now);
      lGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      lOsc.connect(lGain);
      lGain.connect(ac.destination);
      lOsc.start(now);
      lOsc.stop(now + 0.14);
    } catch (_) {}
  }, 220);
}

// ===== 270+종 실제작 2D 스프라이트 & 8종 조닝 바이옴 타일 프리로드 (코딩 도형 0%) =====
function loadImg(src) {
  const im = new Image();
  im.src = src;
  return im;
}

const tileImg = loadImg('./assets/arena_tile.jpg');
let tilePattern = null;
tileImg.onload = () => {
  const off = document.createElement('canvas');
  off.width = 256;
  off.height = 256;
  const octx = off.getContext('2d');
  octx.filter = 'saturate(0.45) brightness(0.76)';
  octx.drawImage(tileImg, 0, 0, 256, 256);
  octx.filter = 'none';
  octx.fillStyle = 'rgba(32, 35, 29, 0.28)';
  octx.fillRect(0, 0, 256, 256);
  tilePattern = off;
};

const biomeCanvases = Array(8).fill(null);
const biomeCtxPatterns = Array(8).fill(null);
const biomeImages = Array.from({ length: 8 }, (_, i) => {
  const im = loadImg(`./assets/biome_${i}.jpg?v=7`);
  im.onload = () => {
    const off = document.createElement('canvas');
    off.width = 256;
    off.height = 256;
    const octx = off.getContext('2d');
    // [v9.0 Layer-1 콘트라스트] 전장 바닥 채도를 동양풍 저채도 황토·청회색 석판 톤으로 차분하게 정제
    octx.filter = 'saturate(0.48) brightness(0.78) contrast(0.94)';
    octx.drawImage(im, 0, 0, 256, 256);
    octx.filter = 'none';
    octx.fillStyle = 'rgba(30, 32, 26, 0.26)';
    octx.fillRect(0, 0, 256, 256);
    biomeCanvases[i] = off;
    biomeCtxPatterns[i] = null;
  };
  return im;
});
const shopImages      = Array.from({ length: 16 }, (_, i) => loadImg(`./assets/shop_${i}.png`));
const classImages     = Array.from({ length: 5 }, (_, i) => loadImg(`./assets/class_${i}.png?v=7`));
const heroAnimImages  = Array.from({ length: 5 }, (_, c) => Array.from({ length: 16 }, (__, f) => loadImg(`./assets/hero_${c}_${f}.png?v=7`)));
const classProjImages = Array.from({ length: 16 }, (_, i) => loadImg(`./assets/cproj_${i}.png`));
const mobFxImages     = Array.from({ length: 16 }, (_, i) => loadImg(`./assets/mobfx_${i}.png`));
const cutinImages     = Array.from({ length: 5 }, (_, i) => loadImg(`./assets/cutin_${i}.jpg?v=7`));
const petImages       = Array.from({ length: 100 }, (_, i) => loadImg(`./assets/pet_${i}.png?v=7`));
const cardPackImages  = Array.from({ length: 7 }, (_, i) => loadImg(`./assets/cardpack_${i}.png?v=7`));
const stoneImages     = Array.from({ length: 5 }, (_, i) => loadImg(`./assets/stone_${i}.png?v=7`));
const roadBgImages    = Array.from({ length: 7 }, (_, i) => loadImg(`./assets/road_bg_${i}.jpg?v=7`));
const worldMapPreload = loadImg('./assets/world_map_v7.jpg?v=7');
const shrinePreload   = loadImg('./assets/gacha_shrine_bg.jpg?v=7');
const fieldImages     = Array.from({ length: 10 }, (_, i) => loadImg(`./assets/field_${i}.png`));
const vfxImages       = Array.from({ length: 12 }, (_, i) => loadImg(`./assets/vfx_${i}.png`));
const hdVfxImages     = Array.from({ length: 16 }, (_, i) => loadImg(`./assets/hd_vfx_${i}.png`));
const zoneImages      = Array.from({ length: 9 }, (_, i) => loadImg(`./assets/zone_${i}.png`));
const dnaImages       = Array.from({ length: 20 }, (_, i) => loadImg(`./assets/dna_${i}.png`));
const uiImages        = Array.from({ length: 16 }, (_, i) => loadImg(`./assets/ui_${i}.png`));
const kitImages       = Array.from({ length: 9 }, (_, i) => loadImg(`./assets/kit_${i}.png`));
// [v9.1] 6프레임 연속 시퀀스 스킬 플립북(도입→발현→확산→소멸) & 핸드페인팅 지면 데칼·단상 프리로드
const vfxSeqFireImg       = loadImg('./assets/vfx_seq_fire.png?v=9.1');
const vfxSeqWaterImg      = loadImg('./assets/vfx_seq_water.png?v=9.1');
const vfxSeqIceImg        = loadImg('./assets/vfx_seq_ice.png?v=9.1');
const vfxSeqThunderImg    = loadImg('./assets/vfx_seq_thunder.png?v=9.1');
const vfxSeqVoidImg       = loadImg('./assets/vfx_seq_void.png?v=9.1');
const vfxSeqChiImg        = loadImg('./assets/vfx_seq_chi.png?v=9.1');
const vfxSeqSlashImg      = loadImg('./assets/vfx_seq_slash.png?v=9.1');
const vfxSeqEmeraldImg    = loadImg('./assets/vfx_seq_emerald.png?v=9.4');
const vfxSeqSkyboltImg    = loadImg('./assets/vfx_seq_skybolt.png?v=9.4');
const dkJadeRimImg        = loadImg('./assets/dk_vfx_jade_rim.png?v=9.1');
const dkTelegraphRimImg   = loadImg('./assets/dk_vfx_telegraph_rim.png?v=9.1');
const dkTelegraphLaneImg  = loadImg('./assets/dk_vfx_telegraph_lane.png?v=9.4');
const dkLotusStageImg     = loadImg('./assets/dk_lotus_stage.png?v=9.1');
const dkSpotlightImg      = loadImg('./assets/dk_spotlight.png?v=9.1');
const dkSilhouetteImg     = loadImg('./assets/dk_silhouette.png?v=9.1');
const actorShadowImg      = loadImg('./assets/actor_shadow.png?v=9.1');
// [v9.4] 4막 생애주기(균열 도입 -> 솟구침 -> 폭발·파편 -> 연기·잔해 소멸) 펫 전용 2.5D 입체 장판 6종
const zoneSeqWaterImg     = loadImg('./assets/zone_seq_water.png?v=9.4');
const zoneSeqPoisonImg    = loadImg('./assets/zone_seq_poison.png?v=9.4');
const zoneSeqOilImg       = loadImg('./assets/zone_seq_oil.png?v=9.4');
const zoneSeqMagmaImg     = loadImg('./assets/zone_seq_magma.png?v=9.4');
const zoneSeqVoidImg      = loadImg('./assets/zone_seq_void.png?v=9.4');
const zoneSeqFrostImg     = loadImg('./assets/zone_seq_frost.png?v=9.4');
const zoneSeqSheets = [
  zoneSeqWaterImg,   // 0: 심해 수류 소용돌이
  zoneSeqPoisonImg,  // 1: 입체 맹독 안개 구름 (독구름)
  zoneSeqOilImg,     // 2: 끓는 가연성 기름 늪
  zoneSeqMagmaImg,   // 3: 균열->분화->파편->검은연기 용암 화구
  zoneSeqVoidImg,    // 4: 중력 심연 왜곡장
  zoneSeqFrostImg,   // 5: 성에균열->빙결정->파편->서리안개 폭풍
];
// [v9.4] 동행 펫 전용 원소 투사체 7종 + 가시탄막 + 무절단 창끝 레이저·번개 아크 (플레이어·보스·몬스터와 100% 분리!)
const projSeqFireImg      = loadImg('./assets/proj_seq_fire.png?v=9.4');
const projSeqWaterImg     = loadImg('./assets/proj_seq_water.png?v=9.4');
const projSeqPoisonImg    = loadImg('./assets/proj_seq_poison.png?v=9.4');
const projSeqThunderImg   = loadImg('./assets/proj_seq_thunder.png?v=9.4');
const projSeqChiImg       = loadImg('./assets/proj_seq_chi.png?v=9.4');
const projSeqIceImg       = loadImg('./assets/proj_seq_ice.png?v=9.4');
const projSeqVoidImg      = loadImg('./assets/proj_seq_void.png?v=9.4');
const projSeqElemMap = [
  projSeqChiImg,      // 0: Physical
  projSeqWaterImg,    // 1: Water
  projSeqThunderImg,  // 2: Lightning
  projSeqPoisonImg,   // 3: Poison
  projSeqFireImg,     // 4: Fire
  projSeqIceImg,      // 5: Cold
  projSeqVoidImg,     // 6: Gravity/Void
];
const beamSeqArcImg       = loadImg('./assets/beam_seq_arc.png?v=9.4');
const beamSeqLaserImg     = loadImg('./assets/beam_seq_laser.png?v=9.4');
const petSeqThornImg      = loadImg('./assets/pet_seq_thorn.png?v=9.4');

// [v9.4] 플레이어 5직업 100% 전용 투사체 5종 & 전용 특수기·필살기 5종 & 성광 보호막 버프 시트!
const heroProjSheets      = Array.from({ length: 5 }, (_, i) => loadImg(`./assets/hero_proj_${i}.png?v=9.4`));
const heroUltSheets       = Array.from({ length: 5 }, (_, i) => loadImg(`./assets/hero_ult_${i}.png?v=9.4`));
const buffSeqAegisImg     = loadImg('./assets/buff_seq_aegis.png?v=9.4');

// [v9.4] 거대 보스 100% 전용 512px 원화 16종 + 보스 전용 재앙탄·파멸브레스·바이옴 대지파열 6종!
const BOSS_HD_IDS = [17, 18, 25, 29, 35, 42, 47, 51, 55, 67, 80, 83, 92, 96, 98, 99];
const BOSS_HD_SET = new Set(BOSS_HD_IDS);
const bossHdImages = {};
for (const bId of BOSS_HD_IDS) {
  bossHdImages[bId] = loadImg(`./assets/boss_hd_${bId}.png?v=9.4`);
}
const bossProjSeqImg      = loadImg('./assets/boss_proj_seq.png?v=9.4');
const bossBeamSeqImg      = loadImg('./assets/boss_beam_seq.png?v=9.4');
const bossSlamSheets = [
  loadImg('./assets/boss_slam_water.png?v=9.4'),   // 0 (kind=30): 심해 수압 분출
  loadImg('./assets/boss_slam_nature.png?v=9.4'),  // 1 (kind=31): 타르·고목 뿌리 파열
  loadImg('./assets/boss_slam_frost.png?v=9.4'),   // 2 (kind=32): 만년 빙산 솟구침
  loadImg('./assets/boss_slam_storm.png?v=9.4'),   // 3 (kind=33): 사막·뇌운 천벌 심판
  loadImg('./assets/boss_slam_inferno.png?v=9.4'), // 4 (kind=34): 화산 흑요 분화
  loadImg('./assets/boss_slam_abyss.png?v=9.4'),   // 5 (kind=35): 일식 차원 균열
];

// [v9.4] 야생 적 몬스터 100% 전용 원화 32종(동행 펫 이미지 공유 0%!) + 전용 원혼독침·저주파열 시트!
const mobWildImages       = Array.from({ length: 32 }, (_, i) => loadImg(`./assets/mob_wild_${i}.png?v=9.4`));
const mobProjSeqImg       = loadImg('./assets/mob_proj_seq.png?v=9.4');
const mobHitSeqImg        = loadImg('./assets/mob_hit_seq.png?v=9.4');
const WILD_MOB_NAMES = [
  '풀숲 단검 고블린', '잿빛 송곳니 늑대', '가시 갑옷 멧돼지', '맹독 말벌 궁수',
  '사막 곡도 해골병', '모래바람 하이에나 도적', '늪지 진흙 구울', '고대 미라 주술사',
  '서리 도끼 오크 전사', '설원 백색 바르그', '얼음 곤봉 설인 트롤', '혹한 해골 빙결궁수',
  '자수정 발톱 가고일', '폭풍 칼날 하피', '유적 태엽 수호병', '협곡 번개 제단 사제',
  '지옥불 삼지창 임프', '용암 사슬 지옥사냥개', '흑철 데몬 집행자', '화산 잿빛 화염술사',
  '타락한 황금 성전사', '천공 날개 심판 창병', '신전 마석 석상병', '타천사 암광 마도사',
  '심연 갈고리 공허귀', '차원 그림자 거미귀신', '종말 파멸 마수', '암흑 사신 망령',
  '붉은망토 현상금 대장', '황금보따리 도주 고블린', '타락한 원혼 기사', '차원 균열 감시자',
];
const gachaAltarChestImg   = loadImg('./assets/gacha_altar_chest.png?v=9.4');
const gachaJackpotCrestImg = loadImg('./assets/gacha_jackpot_crest.png?v=9.4');
const towerEmblemImg       = loadImg('./assets/tower_emblem.png?v=9.5');
const dkIcoTowerImg        = loadImg('./assets/dk_ico_tower.png?v=9.5');

// ===== 전역 UI 상태 (v8.0 정식 출시 버전) =====
const SAVE_KEY = 'pet_rpg_v8_official_save';
const RANDOM_HERO_NAMES = [
  '천마신군', '은빛조련사', '폭풍검성', '성운마스터',
  '심연사냥꾼', '화룡요리왕', '네온게이머', '창공음유객',
];
let wasm = null;
let uiState = null;
let lastUltSeq = 0;
let lastGemSeq = 0;
let lastHitSeq = 0;
let lastDodgeSeq = 0;
let lastCardRevealSeq = 0;
let lastEquipSeq = 0;
let lastBossWarnSeq = 0;
let lastTowerFloorSeq = 0;
let lastBossSpecies = -1;
let lastSimMode = 0;
let lastDraftSig = '';
let autoSaveAcc = 0;
let cutinRemainSec = 0;
let ultAwakeningTimer = 0;
let ultAwakeningClass = 0;
let equipBurstTimer = 0;
let selectedCreateCls = 2;
let recreateModalOpen = false;
let currentTab = 'battle';
let heroSubTab = 'info';     // 'info' (내 정보·스탯) | 'arena' (도술 연무장 실시간 시연)
let arenaSkillIdx = 2;       // 0: 기본 도술 | 1: 원소 연쇄 비기 | 2: 眞 각성 궁극기
let arenaPvpMode = false;    // false: PVE 30인 범위 | true: 1:1 보스 결투 보정
let bagCatOpen = { weapon: true, armor: true, relic: true };
let mapSubView = 'world';    // 'world' (대륙 월드맵) | 'road' (조닝 돌다리 20단계) | 'cards' (로비 한번에 까기 가챠)
let petSubTab = 'tree';      // 'tree' | 'custom'
let pokedexSubTab = 'dex';   // 'dex' | 'market'
let shopSubTab = 'supply';   // 'supply' | 'pass' | 'mission'
let dexGradeFilter = 'ALL';  // 'ALL' | 'D' | 'C' | 'B' | 'A' | 'S' | 'SR' | 'SSR'
let mapZoneSel = 0;
let mapStageSel = 1;
let selectedPetSlot = 0;
let inspectedNode = { tier: 'elem', val: 1 };
let selectedGearSlot = 0;
let selectedBagIdx = -1;
let selectedDexId = 0;
let lastBannerLogged = '';
let lastToastMsg = '';
let toastTimer = null;
let prevLv = 1;
let prevGoldVal = -1;
let prevStonesVal = -1;
let lastLootPillAt = 0;
let smoothHeroShield = 0;    // 플레이어 전용 성광 보호막 버프 4막 생애주기(개화->유지->별무리 소멸) 보간치

function spawnLootSidePill(iconSrc, text) {
  const wrap = document.getElementById('loot-side-pills');
  if (!wrap || currentTab !== 'battle') return;
  const now = performance.now();
  if (now - lastLootPillAt < 260 && wrap.childElementCount >= 2) return;
  lastLootPillAt = now;
  while (wrap.childElementCount >= 2) {
    wrap.firstElementChild?.remove();
  }
  const pill = document.createElement('div');
  pill.className = 'dk-loot-pill';
  pill.innerHTML = `<img src="${iconSrc}" alt="" /><span>${escHtml(text)}</span>`;
  wrap.appendChild(pill);
  setTimeout(() => pill.remove(), 1650);
}

let camX = 1500;
let camY = 1500;
let camInitialized = false;
let shakeMag = 0;

function fmtCompact(n) {
  const v = Number(n || 0);
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(v >= 100_000 ? 0 : 1)}K`;
  return v.toLocaleString();
}

function formatClearTime(sec) {
  const s = Math.max(0.1, Number(sec || 0));
  const mins = Math.floor(s / 60);
  const rem = (s - mins * 60).toFixed(1).padStart(4, '0');
  return `${String(mins).padStart(2, '0')}분 ${rem}초`;
}

function escHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function showToast(msg) {
  if (!msg || msg === lastToastMsg) return;
  lastToastMsg = msg;
  const el = document.getElementById('milestone-toast');
  if (!el) return;
  el.textContent = msg.trim();
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 1500);
}

function pushLog(msg) {
  const clean = (msg || '').trim();
  if (!clean || clean === lastBannerLogged) return;
  lastBannerLogged = clean;
  if (uiState?.charCreated) {
    showToast(clean);
  }
}

function saveProgress() {
  if (!wasm || !uiState?.charCreated) return;
  try {
    let rawSave = '';
    if (wasm.sim_export_save) {
      const len = wasm.sim_export_save();
      if (len > 0) {
        const ptr = wasm.sim_json_ptr();
        rawSave = new TextDecoder('utf-8').decode(new Uint8Array(wasm.memory.buffer, ptr, len));
      }
    }
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      rawSave,
      sfx: sfxEnabled,
      bgm: bgmEnabled,
    }));
  } catch (_) {}
}

function restoreProgress() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw || !wasm) return;
    const data = JSON.parse(raw);
    if (typeof data.sfx === 'boolean') {
      sfxEnabled = data.sfx;
      const lbl = document.getElementById('lbl-sfx');
      if (lbl) lbl.textContent = sfxEnabled ? '효과음 ON' : '효과음 OFF';
    }
    if (typeof data.bgm === 'boolean') {
      bgmEnabled = data.bgm;
      updateBgmLoop();
    }
    if (
      typeof data.rawSave === 'string' &&
      data.rawSave.startsWith('V8_SAVE') &&
      wasm.sim_import_save
    ) {
      const bytes = new TextEncoder().encode(data.rawSave);
      const ptr = wasm.sim_utf8_buf_ptr();
      new Uint8Array(wasm.memory.buffer, ptr, bytes.length).set(bytes);
      wasm.sim_import_save(bytes.length);
    }
  } catch (_) {}
}

let gachaTimers = [];
let gachaCurrentCfg = null;

function clearGachaTimers() {
  for (const t of gachaTimers) clearTimeout(t);
  gachaTimers = [];
}

function setGachaTheaterStage(stageNum) {
  const modal = document.getElementById('card-reveal-overlay');
  if (!modal) return;
  modal.dataset.gachaStage = String(stageNum);
  for (const n of [1, 2, 3]) {
    document.getElementById(`gacha-stage-${n}`)?.classList.toggle('hidden', n !== stageNum);
  }
  modal.querySelectorAll('[data-step-ind]').forEach((el) => {
    el.classList.toggle('active', Number(el.dataset.stepInd) === stageNum);
  });
  const skipBtn = document.getElementById('btn-gacha-skip');
  if (skipBtn) skipBtn.classList.toggle('hidden', stageNum === 3);
  if (stageNum === 2 && gachaCurrentCfg) {
    playSfx(gachaCurrentCfg.isHighTier ? 'jackpot_fanfare' : 'capture_win');
    const fl = document.getElementById('gacha-climax-flash');
    if (fl) {
      fl.style.animation = 'none';
      void fl.offsetWidth;
      fl.style.animation = '';
    }
  }
}

/**
 * [v9.4] 카드 뽑기 · 장비 합성 · 성물함 보급 · 크리스탈 패키지/거래소 영입 통합 『3단계 도파민 연출 극장』
 * 1단계: 두근두근 제단 공명 인트로 -> 2단계: 고등급 잭팟 화려한 이펙트 -> 3단계: 최종 정산 리포트 페이지
 */
function runGachaTheater(cfg) {
  const modal = document.getElementById('card-reveal-overlay');
  const grid = document.getElementById('card-reveal-grid');
  const summary = document.getElementById('card-reveal-summary');
  const kpiStrip = document.getElementById('gacha-kpi-strip');
  const moreBtn = document.getElementById('btn-reveal-more');
  if (!modal || !grid) return;

  clearGachaTimers();
  gachaCurrentCfg = cfg;

  // Stage 1 setup
  const ikEl = document.getElementById('gacha-intro-kicker');
  const itEl = document.getElementById('gacha-intro-title');
  const isEl = document.getElementById('gacha-intro-sub');
  const ivEl = document.getElementById('gacha-intro-vessel');
  const haloEl = document.getElementById('gacha-omen-halo');
  if (ikEl) ikEl.textContent = cfg.introKicker || 'SEALED DESTINY ALTAR';
  if (itEl) itEl.textContent = cfg.introTitle || '고대 봉인이 두근거리며 공명합니다…';
  if (isEl) isEl.textContent = cfg.introSub || '심장 박동과 함께 마력 등급이 결정됩니다!';
  if (ivEl) ivEl.src = cfg.vesselSrc || './assets/gacha_altar_chest.png?v=9.4';
  if (haloEl) {
    haloEl.className = `gacha-omen-halo ${cfg.omenClass || 'tier-gold'}`;
  }

  // Stage 2 setup (climax showcase)
  const ckEl = document.getElementById('gacha-climax-kicker');
  const ctEl = document.getElementById('gacha-climax-title');
  const cdEl = document.getElementById('gacha-climax-desc');
  const hcEl = document.getElementById('gacha-climax-hero-card');
  const hgEl = document.getElementById('gacha-climax-grade');
  const haEl = document.getElementById('gacha-climax-art');
  const hnEl = document.getElementById('gacha-climax-name');
  const hrEl = document.getElementById('gacha-climax-ribbon');
  if (ckEl) ckEl.textContent = cfg.climaxKicker || (cfg.isHighTier ? 'JACKPOT RESONANCE!!' : 'DESTINY REVEALED');
  if (ctEl) ctEl.textContent = cfg.climaxTitle || '찬란한 운명이 개방되었습니다!';
  if (cdEl) cdEl.textContent = cfg.climaxDesc || '최종 정산 리포트를 집계하고 있습니다…';
  if (hcEl) hcEl.className = `gacha-climax-showcase rar-${cfg.bestGrade || 'A'}`;
  if (hgEl) hgEl.textContent = cfg.bestBadge || `${cfg.bestGrade || 'A'}등급`;
  if (haEl) haEl.src = cfg.bestArt || './assets/gacha_altar_chest.png?v=9.4';
  if (hnEl) hnEl.textContent = cfg.bestName || '획득 완료';
  if (hrEl) {
    hrEl.textContent = cfg.bestRibbon || '획득!';
    hrEl.style.background = cfg.bestRibbonBg || 'linear-gradient(90deg,#ca8a04,#dc2626)';
  }

  // Stage 3 setup (final report)
  const rtEl = document.getElementById('gacha-report-title');
  if (rtEl) rtEl.textContent = cfg.reportTitle || '봉인 개봉 · 최종 결과 리포트';
  if (summary) summary.textContent = cfg.summaryText || '';
  if (kpiStrip) {
    kpiStrip.innerHTML = (cfg.kpis || []).map((k) => `
      <div class="gacha-kpi-cell">
        <span class="gacha-kpi-lbl">${escHtml(k.label)}</span>
        <span class="gacha-kpi-val">${escHtml(k.val)}</span>
      </div>
    `).join('');
  }
  grid.classList.toggle('single-item-report', Boolean(cfg.singleWide));
  grid.innerHTML = cfg.gridHtml || '';

  if (moreBtn) {
    if (cfg.moreLabel && cfg.onMore) {
      moreBtn.style.display = 'inline-block';
      moreBtn.textContent = cfg.moreLabel;
      moreBtn.onclick = cfg.onMore;
    } else {
      moreBtn.style.display = 'none';
      moreBtn.onclick = null;
    }
  }

  modal.classList.remove('hidden');
  setGachaTheaterStage(1);
  playSfx('heartbeat');
  gachaTimers.push(setTimeout(() => playSfx('heartbeat'), 320));
  gachaTimers.push(setTimeout(() => setGachaTheaterStage(2), 660));
  gachaTimers.push(setTimeout(() => setGachaTheaterStage(3), 1380));
}

function showCardRevealModal(pulls) {
  if (!pulls || pulls.length === 0) return;
  const gradeRank = { D: 0, C: 1, B: 2, A: 3, S: 4, SR: 5, SSR: 6 };
  const newCnt = pulls.filter((p) => p.isNew).length;
  const upCnt = pulls.filter((p) => p.isUpgrade).length;
  const sealCnt = pulls.filter((p) => p.tradeable).length;

  let best = pulls[0];
  for (const p of pulls) {
    const sc = (gradeRank[p.grade] ?? 0) * 10 + (p.tradeable ? 4 : 0) + (p.isNew ? 2 : 0);
    const bSc = (gradeRank[best.grade] ?? 0) * 10 + (best.tradeable ? 4 : 0) + (best.isNew ? 2 : 0);
    if (sc > bSc) best = p;
  }
  const bestR = gradeRank[best.grade] ?? 0;
  const isHighTier = bestR >= 3 || best.tradeable;
  const omenClass = bestR >= 5 ? 'tier-mythic' : (bestR >= 3 || best.tradeable ? 'tier-gold' : (bestR >= 2 ? 'tier-purple' : 'tier-blue'));

  const gridHtml = pulls.map((p, idx) => {
    let ribbonBg = '#334155';
    let ribbonTxt = `${p.stage}성 합류`;
    if (p.tradeable) {
      ribbonBg = 'linear-gradient(90deg,#db2777,#7e22ce)';
      ribbonTxt = '밀봉 거래가능!';
    } else if (p.isNew) {
      ribbonBg = 'linear-gradient(90deg,#16a34a,#059669)';
      ribbonTxt = 'NEW 도감!';
    } else if (p.isUpgrade) {
      ribbonBg = 'linear-gradient(90deg,#2563eb,#7c3aed)';
      ribbonTxt = `+1성 돌파(${p.stage}성)`;
    } else if (p.stones > 0) {
      ribbonBg = '#b45309';
      ribbonTxt = `진화석 +${p.stones}`;
    }
    return `
      <div class="pulled-pet-card sq-slot rar-${p.grade}" style="width:100%;height:auto;animation-delay:${Math.min(idx * 0.03, 0.35)}s;cursor:default;">
        <span class="slot-tier-tag">${p.grade}등급</span>
        <img class="pulled-art" src="./assets/pet_${p.species}.png?v=7" alt="" />
        <div class="game-stroke" style="font-size:11px;color:#fff;max-width:96%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(p.name)}</div>
        <span class="pulled-tag-ribbon game-stroke" style="background:${ribbonBg};">${ribbonTxt}</span>
      </div>
    `;
  }).join('');

  const rem = uiState?.totalCards || 0;
  runGachaTheater({
    introKicker: `PET CARD SUMMON · ${pulls.length}장`,
    introTitle: '봉인된 펫 카드팩이 두근거리며 공명합니다…',
    introSub: isHighTier ? '강렬한 황금빛 고등급 오라가 감지됩니다!!' : '별빛 봉인이 열리며 새로운 동료가 깨어납니다!',
    vesselSrc: `./assets/cardpack_${Math.min(6, Math.max(0, bestR))}.png?v=7`,
    omenClass,
    isHighTier,
    climaxKicker: best.tradeable ? 'SEALED JACKPOT!!' : (isHighTier ? 'HIGH-GRADE AWAKENING!!' : 'COMPANION SUMMONED!'),
    climaxTitle: isHighTier ? `[${best.grade}등급] ${best.name} 전격 강림!!` : `[${best.grade}등급] ${best.name} 합류!`,
    climaxDesc: `총 ${pulls.length}장 소환 결과를 최종 리포트로 정리합니다…`,
    bestGrade: best.grade,
    bestBadge: `${best.grade}등급 하이라이트`,
    bestArt: `./assets/pet_${best.species}.png?v=7`,
    bestName: `${best.name} (${best.stage}성)`,
    bestRibbon: best.tradeable ? '밀봉 거래가능 대박!' : (best.isNew ? '신규 도감 등록!' : `${best.stage}성 전력 합류!`),
    bestRibbonBg: best.tradeable ? 'linear-gradient(90deg,#db2777,#7e22ce)' : 'linear-gradient(90deg,#ca8a04,#16a34a)',
    reportTitle: `펫 카드 소환 · 최종 리포트 (${pulls.length}장)`,
    summaryText: `신규 도감 +${newCnt}종 · 자동 성급돌파 +${upCnt}회 · 밀봉 거래카드 ${sealCnt}장`,
    kpis: [
      { label: '총 소환 수량', val: `${pulls.length}장` },
      { label: '최고 획득 등급', val: `${best.grade}등급` },
      { label: '신규 · 승급', val: `+${newCnt + upCnt}건` },
    ],
    gridHtml,
    moreLabel: rem > 0 ? `남은 카드팩 마저 까기! (${rem}장)` : null,
    onMore: rem > 0 ? () => {
      wasm?.sim_open_pet_cards?.(255, 30);
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      if (currentTab !== 'battle') renderFullPage();
    } : null,
  });
}

function updateDnfOverlayTransforms() {
  const fxEl = document.getElementById('dnf-awakening-fx');
  if (!fxEl) return;
  if (cutinRemainSec <= 0) {
    fxEl.classList.remove('active');
    fxEl.classList.add('hidden');
    return;
  }
  const p = 1.0 - Math.min(1, Math.max(0, cutinRemainSec / 1.45));
  const env = p < 0.14 ? (p / 0.14) : (p > 0.76 ? Math.max(0, (1.0 - p) / 0.24) : 1.0);
  const slashEl = fxEl.querySelector('.dnf-slash-streak');
  const heroEl = fxEl.querySelector('.dnf-hero-silhouette');
  const calEl = fxEl.querySelector('.dnf-calligraphy-wrap');
  if (slashEl) {
    slashEl.style.opacity = (env * 0.92).toFixed(3);
    slashEl.style.transform = `translateX(${((p - 0.35) * 28).toFixed(1)}%) rotate(-12deg) scaleY(${(0.45 + env * 0.65).toFixed(2)})`;
  }
  if (heroEl) {
    const hx = p < 0.16 ? (-95 * (1 - p / 0.16)) : ((p - 0.16) * 26);
    heroEl.style.opacity = (env * 0.96).toFixed(3);
    heroEl.style.transform = `translateX(${hx.toFixed(1)}px) scale(${(0.94 + p * 0.16).toFixed(3)})`;
  }
  if (calEl) {
    const cx = p < 0.16 ? (75 * (1 - p / 0.16)) : (-(p - 0.16) * 14);
    calEl.style.opacity = env.toFixed(3);
    calEl.style.transform = `translateX(${cx.toFixed(1)}px) rotate(-5deg) scale(${(1.0 + (1 - env) * 0.15).toFixed(3)})`;
  }
}

function triggerDnfAwakening(clsId) {
  const meta = CLASS_META[clsId] || CLASS_META[0];
  ultAwakeningClass = clsId;
  ultAwakeningTimer = 1.45;
  cutinRemainSec = 1.45;
  shakeMag = Math.max(shakeMag, 9.5);
  const fxEl = document.getElementById('dnf-awakening-fx');
  if (!fxEl) return;
  const slashEl = document.getElementById('dnf-slash-beam');
  const poseEl = document.getElementById('dnf-hero-pose');
  const tagEl = document.getElementById('dnf-awk-tag');
  const titleEl = document.getElementById('dnf-awk-title');
  if (slashEl) slashEl.src = meta.slashImg || './assets/hd_vfx_8.png';
  if (poseEl) poseEl.src = `./assets/class_${clsId}.png?v=7`;
  if (tagEl) tagEl.textContent = meta.awkTag;
  if (titleEl) {
    titleEl.textContent = meta.awkTitle;
    titleEl.style.color = meta.awkColor || '#fde047';
  }
  fxEl.classList.remove('hidden');
  fxEl.classList.add('active');
  updateDnfOverlayTransforms();
}

function updateBossWarningOverlay() {
  const ov = document.getElementById('boss-warning-overlay');
  if (!ov) return;
  const wt = uiState?.bossWarnTimer || 0;
  if (wt <= 0.02 || uiState?.mode !== 0) {
    ov.classList.add('hidden');
    return;
  }
  ov.classList.remove('hidden');
  const spId = uiState?.incomingBossSpecies ?? 0;
  const bGrade = uiState?.incomingBossGrade || uiState?.zoneCode || 'D';
  const bName = uiState?.incomingBossName || '수호 군주';

  const sprEl = document.getElementById('boss-warn-sprite');
  if (sprEl) {
    const targetSrc = BOSS_HD_SET.has(spId) ? `./assets/boss_hd_${spId}.png?v=9.4` : `./assets/mob_wild_${spId % 32}.png?v=9.4`;
    if (sprEl.getAttribute('src') !== targetSrc) {
      sprEl.src = targetSrc;
    }
  }
  const nmEl = document.getElementById('boss-warn-name');
  if (nmEl) nmEl.textContent = `[${bGrade}등급 거대 보스] ${bName}`;
  const subEl = document.getElementById('boss-warn-sub');
  if (subEl) subEl.textContent = `전장 강림까지 ${wt.toFixed(1)}초 — 10배 초거대 보스 출현 임박!!`;

  const p = 1.0 - Math.min(1, Math.max(0, wt / 2.30));
  const pulse = Math.abs(Math.sin(p * Math.PI * 5.0));
  const vigEl = ov.querySelector('.boss-warn-vignette');
  if (vigEl) vigEl.style.opacity = (0.62 + pulse * 0.38).toFixed(3);

  const topTape = document.getElementById('boss-warn-tape-top');
  const botTape = document.getElementById('boss-warn-tape-bot');
  if (topTape) topTape.style.transform = `translateX(${(-p * 120).toFixed(1)}px)`;
  if (botTape) botTape.style.transform = `translateX(${(-90 + p * 120).toFixed(1)}px)`;

  const embEl = ov.querySelector('.boss-warn-emblem');
  if (embEl) embEl.style.transform = `scale(${(0.92 + p * 0.24 + pulse * 0.05).toFixed(3)})`;
  if (sprEl) {
    const br = (0.28 + p * 0.82).toFixed(2);
    sprEl.style.filter = `brightness(${br}) drop-shadow(0 0 20px rgba(244, 63, 94, 0.98)) drop-shadow(0 8px 14px rgba(0, 0, 0, 0.85))`;
  }
}

function syncCharCreatePreview() {
  const cMeta = CLASS_META[selectedCreateCls] || CLASS_META[2];
  const prevImg = document.getElementById('cc-hero-preview');
  const badgeEl = document.getElementById('cc-cls-badge');
  const titleEl = document.getElementById('cc-cls-title');
  const descEl = document.getElementById('cc-cls-desc');
  const ultEl = document.getElementById('cc-cls-ult');
  if (prevImg) prevImg.src = `./assets/class_${cMeta.id}.png?v=7`;
  if (badgeEl) badgeEl.textContent = cMeta.badge;
  if (titleEl) titleEl.textContent = cMeta.name;
  if (descEl) descEl.textContent = cMeta.desc;
  if (ultEl) ultEl.textContent = `眞 각성기: ${cMeta.awkTitle}`;
  document.querySelectorAll('#cc-class-grid .cc-cls-btn').forEach((btn) => {
    btn.classList.toggle('selected', Number(btn.dataset.ccCls) === selectedCreateCls);
  });
}

function syncCharCreateUi() {
  const ccModal = document.getElementById('char-create-overlay');
  if (!ccModal || !uiState) return;
  const shouldShow = !uiState.charCreated || recreateModalOpen;
  ccModal.classList.toggle('hidden', !shouldShow);
  const cancelBtn = document.getElementById('btn-cancel-recreate');
  if (cancelBtn) {
    cancelBtn.classList.toggle('hidden', !uiState.charCreated);
  }
}

async function loadWasmEngine() {
  const resp = await fetch('./pet_rpg_rust.wasm?v=9.5');
  const bytes = await resp.arrayBuffer();
  const { instance } = await WebAssembly.instantiate(bytes, {});
  wasm = instance.exports;
  wasm.sim_init(20261203);
  restoreProgress();
  syncUiSnapshot();
  prevLv = uiState?.lv || 1;
  lastUltSeq = uiState?.ultSeq || 0;
  lastGemSeq = uiState?.gemSeq || 0;
  lastHitSeq = uiState?.hitSeq || 0;
  lastDodgeSeq = uiState?.dodgeSeq || 0;
  lastCardRevealSeq = uiState?.cardRevealSeq || 0;
  lastEquipSeq = uiState?.equipSeq || 0;
  lastBossWarnSeq = uiState?.bossWarnSeq || 0;
  lastTowerFloorSeq = uiState?.tower?.floorSeq || 0;
  lastSimMode = uiState?.mode || 0;
  mapZoneSel = uiState?.zone || 0;
  mapStageSel = uiState?.stage || 1;
  selectedCreateCls = uiState?.charCreated ? (uiState?.playerClass ?? 2) : 2;
  syncCharCreatePreview();
  syncCharCreateUi();
}

function syncUiSnapshot() {
  if (!wasm) return;
  const len = wasm.sim_build_ui_json();
  const ptr = wasm.sim_json_ptr();
  const raw = new Uint8Array(wasm.memory.buffer, ptr, len);
  uiState = JSON.parse(new TextDecoder('utf-8').decode(raw));
  if (typeof uiState.ultSeq === 'number') {
    if (uiState.ultSeq > lastUltSeq) {
      triggerDnfAwakening(uiState.playerClass);
    }
    lastUltSeq = uiState.ultSeq;
  }
  if (typeof uiState.equipSeq === 'number') {
    if (uiState.equipSeq > lastEquipSeq) {
      equipBurstTimer = 1.30;
      shakeMag = Math.max(shakeMag, 6.5);
      playSfx('equip_epic');
    }
    lastEquipSeq = uiState.equipSeq;
  }
  if (typeof uiState.bossWarnSeq === 'number') {
    if (uiState.bossWarnSeq > lastBossWarnSeq) {
      playSfx('boss_siren');
      shakeMag = Math.max(shakeMag, 8.5);
    }
    lastBossWarnSeq = uiState.bossWarnSeq;
  }
  if (typeof uiState.gemSeq === 'number') {
    if (uiState.gemSeq > lastGemSeq) {
      playGemChime();
    }
    lastGemSeq = uiState.gemSeq;
  }
  if (typeof uiState.dodgeSeq === 'number') {
    if (uiState.dodgeSeq > lastDodgeSeq) {
      playSfx('dodge');
      shakeMag = Math.max(shakeMag, 3.5);
    }
    lastDodgeSeq = uiState.dodgeSeq;
  }
  if (typeof uiState.hitSeq === 'number') {
    if (uiState.hitSeq > lastHitSeq) {
      const diff = uiState.hitSeq - lastHitSeq;
      playSfx(diff >= 2 ? 'crit' : 'hit');
    }
    lastHitSeq = uiState.hitSeq;
  }
  if (typeof uiState.cardRevealSeq === 'number') {
    if (uiState.cardRevealSeq > lastCardRevealSeq) {
      lastCardRevealSeq = uiState.cardRevealSeq;
      playSfx('capture_win');
      showCardRevealModal(uiState.cardPulls || []);
    }
  }
  if (typeof uiState.tower?.floorSeq === 'number') {
    if (uiState.tower.floorSeq > lastTowerFloorSeq) {
      if (lastTowerFloorSeq > 0 && uiState.mode === 7 && uiState.tower.floor > 1) {
        playSfx(uiState.tower.floor % 5 === 0 ? 'jackpot_fanfare' : 'levelup');
        shakeMag = Math.max(shakeMag, uiState.tower.floor % 10 === 0 ? 7.0 : 3.8);
        saveProgress();
      }
      lastTowerFloorSeq = uiState.tower.floorSeq;
    }
  }
  if (uiState.mode !== lastSimMode) {
    if (uiState.mode === 2 || uiState.mode === 4 || uiState.mode === 5 || uiState.mode === 6 || uiState.mode === 8) {
      cutinRemainSec = 0;
      ultAwakeningTimer = 0;
      const fxEl = document.getElementById('dnf-awakening-fx');
      fxEl?.classList.remove('active');
      fxEl?.classList.add('hidden');
    }
    if (uiState.mode === 1) {
      camInitialized = false;
      shakeMag = Math.max(shakeMag, 9.0);
    }
    if (uiState.mode === 6) playSfx('draft');
    else if (uiState.mode === 2 || uiState.mode === 4 || uiState.mode === 8) {
      playSfx(uiState.mode === 8 && uiState.tower?.newRecord ? 'jackpot_fanfare' : 'capture_win');
      saveProgress();
    }
    lastSimMode = uiState.mode;
  }
  const curBossSid = uiState.bossHud ? uiState.bossHud.species : -1;
  if (curBossSid >= 0 && curBossSid !== lastBossSpecies) {
    playSfx('boss_warn');
  }
  lastBossSpecies = curBossSid;

  if (uiState.lv > prevLv) {
    playSfx('levelup');
    prevLv = uiState.lv;
    saveProgress();
  }
  pushLog(uiState.banner);
}

// ===== 모바일 하단 독/상단 헤더 위로 당김(Rubber-band Overscroll) 하얀 영역 노출 원천 차단 =====
const SCROLLABLE_UI_SEL = '#page-body, .world-map-viewport, .stone-road-viewport, .dex-grid-4, .card-reveal-grid, .habby-modal-card, .char-create-card, #hud-drawer-menu, #autohunt-drawer, .dk-drawer-scroll, .storage-scroll-box';
document.getElementById('habby-bottom-dock')?.addEventListener('touchmove', (e) => {
  e.preventDefault();
}, { passive: false });
document.getElementById('habby-top-hud')?.addEventListener('touchmove', (e) => {
  e.preventDefault();
}, { passive: false });
document.querySelector('.page-top-bar')?.addEventListener('touchmove', (e) => {
  e.preventDefault();
}, { passive: false });
document.addEventListener('touchmove', (e) => {
  if (!e.target.closest(SCROLLABLE_UI_SEL)) {
    e.preventDefault();
  }
}, { passive: false });
window.addEventListener('scroll', () => {
  if (window.scrollY !== 0 || window.scrollX !== 0) {
    window.scrollTo(0, 0);
  }
}, { passive: true });

// ===== 다이나믹 스프라이트 조이스틱 (kit_7.png + kit_8.png) & WASD =====
const keys = new Set();
const battlePageEl = document.getElementById('battle-page');
const dynJoy = document.getElementById('dynamic-joy');
const dynKnob = document.getElementById('dynamic-joy-knob');
let pointerOrigin = null;
let joyVec = { x: 0, y: 0 };

battlePageEl.addEventListener('pointerdown', (e) => {
  if (!uiState?.charCreated || recreateModalOpen) return;
  if (
    e.target.closest('button') ||
    e.target.closest('input') ||
    e.target.closest('.clickable-pill') ||
    e.target.closest('#hud-drawer-menu') ||
    e.target.closest('#autohunt-drawer') ||
    e.target.closest('#capture-overlay') ||
    e.target.closest('#stage-clear-overlay') ||
    e.target.closest('#tactic-draft-overlay') ||
    e.target.closest('#defeat-overlay') ||
    e.target.closest('#tower-result-overlay') ||
    e.target.closest('#tower-hud-strip')
  ) return;
  document.getElementById('hud-drawer-menu')?.classList.add('hidden');
  document.getElementById('autohunt-drawer')?.classList.add('hidden');
  const rect = battlePageEl.getBoundingClientRect();
  pointerOrigin = { id: e.pointerId, x: e.clientX - rect.left, y: e.clientY - rect.top, rect };
  dynJoy.style.left = `${pointerOrigin.x}px`;
  dynJoy.style.top = `${pointerOrigin.y}px`;
  dynKnob.style.transform = 'translate(0px, 0px)';
  dynJoy.classList.remove('hidden');
  battlePageEl.setPointerCapture(e.pointerId);
});

battlePageEl.addEventListener('pointermove', (e) => {
  if (!pointerOrigin || e.pointerId !== pointerOrigin.id) return;
  const cx = e.clientX - pointerOrigin.rect.left;
  const cy = e.clientY - pointerOrigin.rect.top;
  let dx = cx - pointerOrigin.x;
  let dy = cy - pointerOrigin.y;
  const maxR = 34;
  const dist = Math.hypot(dx, dy);
  if (dist > maxR) {
    dx = (dx / dist) * maxR;
    dy = (dy / dist) * maxR;
  }
  dynKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  joyVec.x = dx / maxR;
  joyVec.y = dy / maxR;
});

const releaseJoy = () => {
  pointerOrigin = null;
  joyVec.x = 0;
  joyVec.y = 0;
  dynJoy.classList.add('hidden');
};
battlePageEl.addEventListener('pointerup', releaseJoy);
battlePageEl.addEventListener('pointercancel', releaseJoy);

window.addEventListener('keydown', (e) => {
  if (document.activeElement?.tagName === 'INPUT') return;
  if (!uiState?.charCreated || recreateModalOpen) return;
  keys.add(e.code);
  if (e.code === 'Space' && currentTab === 'battle') {
    wasm?.sim_trigger_ult();
    playSfx('ult');
    shakeMag = uiState?.zone >= 2 ? 7 : 2;
    syncUiSnapshot();
    updateHudAndMonitor(curFps, avgStepMs);
  } else if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight') && currentTab === 'battle') {
    wasm?.sim_trigger_dodge?.();
    playSfx('click');
    syncUiSnapshot();
    updateHudAndMonitor(curFps, avgStepMs);
  }
});
window.addEventListener('keyup', (e) => keys.delete(e.code));

function applyInputToRust() {
  if (!wasm) return;
  let kx = joyVec.x;
  let ky = joyVec.y;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) kx -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) kx += 1;
  if (keys.has('KeyW') || keys.has('ArrowUp')) ky -= 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) ky += 1;
  wasm.sim_set_joystick(kx, ky);
}

// ===== 정식 버전 캐릭터 생성 & 직업 변경용 초기화/재생성 바인딩 =====
document.querySelectorAll('#cc-class-grid .cc-cls-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedCreateCls = Number(btn.dataset.ccCls || 0);
    syncCharCreatePreview();
    playSfx('click');
  });
});

document.getElementById('btn-random-name')?.addEventListener('click', () => {
  const inp = document.getElementById('inp-char-name');
  const msgEl = document.getElementById('cc-name-msg');
  if (inp) {
    const pick = RANDOM_HERO_NAMES[Math.floor(Math.random() * RANDOM_HERO_NAMES.length)];
    const suffix = String(Math.floor(10 + Math.random() * 89));
    inp.value = `${pick}${suffix}`.slice(0, 10);
  }
  if (msgEl) {
    msgEl.classList.remove('warn-error');
    msgEl.textContent = '[안내] 생성 후 직업 중도 변경은 불가하며, 변경 시 처음부터 새 캐릭터를 만들어 육성해야 합니다.';
  }
  playSfx('click');
});

function submitCreateCharacter() {
  if (!wasm) return;
  const inp = document.getElementById('inp-char-name');
  const msgEl = document.getElementById('cc-name-msg');
  const rawName = (inp?.value || '').trim();
  const charLen = Array.from(rawName).length;
  if (charLen < 2 || charLen > 10) {
    if (msgEl) {
      msgEl.classList.add('warn-error');
      msgEl.textContent = '[필수] 캐릭터 이름을 2글자 이상 10자 이내로 입력해 주세요!';
    }
    inp?.focus();
    playSfx('click');
    return;
  }
  if (msgEl) {
    msgEl.classList.remove('warn-error');
    msgEl.textContent = '[안내] 생성 후 직업 중도 변경은 불가하며, 변경 시 처음부터 새 캐릭터를 만들어 육성해야 합니다.';
  }

  const bytes = new TextEncoder().encode(rawName);
  const ptr = wasm.sim_utf8_buf_ptr();
  new Uint8Array(wasm.memory.buffer, ptr, bytes.length).set(bytes);
  wasm.sim_create_character(selectedCreateCls, bytes.length);

  recreateModalOpen = false;
  prevLv = 1;
  lastUltSeq = 0;
  lastGemSeq = 0;
  lastHitSeq = 0;
  lastDodgeSeq = 0;
  lastCardRevealSeq = 0;
  lastEquipSeq = 0;
  lastBossWarnSeq = 0;
  lastTowerFloorSeq = 0;
  lastBossSpecies = -1;
  lastSimMode = 0;
  lastDraftSig = '';
  cutinRemainSec = 0;
  ultAwakeningTimer = 0;
  equipBurstTimer = 0;
  mapSubView = 'world';
  mapZoneSel = 0;
  mapStageSel = 1;
  selectedPetSlot = 0;
  selectedGearSlot = 0;
  selectedBagIdx = -1;
  camInitialized = false;
  document.getElementById('dnf-awakening-fx')?.classList.remove('active');
  document.getElementById('dnf-awakening-fx')?.classList.add('hidden');
  document.getElementById('boss-warning-overlay')?.classList.add('hidden');
  document.getElementById('card-reveal-overlay')?.classList.add('hidden');
  document.getElementById('tower-result-overlay')?.classList.add('hidden');
  document.getElementById('recreate-confirm-overlay')?.classList.add('hidden');

  playSfx('ult');
  syncUiSnapshot();
  saveProgress();
  switchTab('battle');
  updateHudAndMonitor(curFps, avgStepMs);
}

document.getElementById('btn-confirm-create-char')?.addEventListener('click', submitCreateCharacter);
document.getElementById('inp-char-name')?.addEventListener('input', (e) => {
  const clean = (e.target.value || '').trim();
  const msgEl = document.getElementById('cc-name-msg');
  if (msgEl && Array.from(clean).length >= 2) {
    msgEl.classList.remove('warn-error');
    msgEl.textContent = '[안내] 생성 후 직업 중도 변경은 불가하며, 변경 시 처음부터 새 캐릭터를 만들어 육성해야 합니다.';
  }
});
document.getElementById('inp-char-name')?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    submitCreateCharacter();
  }
});

document.getElementById('btn-cancel-recreate')?.addEventListener('click', () => {
  if (!uiState?.charCreated) return;
  recreateModalOpen = false;
  syncCharCreateUi();
  playSfx('click');
});

document.getElementById('btn-recreate-cancel')?.addEventListener('click', () => {
  document.getElementById('recreate-confirm-overlay')?.classList.add('hidden');
  playSfx('click');
});

document.getElementById('btn-recreate-proceed')?.addEventListener('click', () => {
  document.getElementById('recreate-confirm-overlay')?.classList.add('hidden');
  recreateModalOpen = true;
  selectedCreateCls = ((uiState?.playerClass ?? 0) + 1) % 5;
  const inp = document.getElementById('inp-char-name');
  if (inp) inp.value = '';
  const msgEl = document.getElementById('cc-name-msg');
  if (msgEl) {
    msgEl.classList.remove('warn-error');
    msgEl.textContent = '[안내] 새 캐릭터 이름과 직업을 선택해 생성하면 Lv.1부터 새롭게 출발합니다.';
  }
  syncCharCreatePreview();
  syncCharCreateUi();
  playSfx('click');
});

// ===== 독립 풀사이즈 페이지 전환 (#battle-page <-> #full-page-container) =====
function switchTab(tab) {
  if (!uiState?.charCreated) return;
  currentTab = tab;
  playSfx('click');
  releaseJoy();
  document.querySelectorAll('#habby-bottom-dock .dock-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });
  const fullContainer = document.getElementById('full-page-container');
  if (tab === 'battle') {
    battlePageEl.classList.remove('hidden');
    fullContainer.classList.add('hidden');
  } else {
    battlePageEl.classList.add('hidden');
    fullContainer.classList.remove('hidden');
    syncUiSnapshot();
    updateHudAndMonitor(curFps, avgStepMs);
    renderFullPage();
  }
}

document.querySelectorAll('#habby-bottom-dock .dock-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!uiState?.charCreated) return;
    if (btn.dataset.tab === 'map' && currentTab !== 'map') {
      mapSubView = 'world';
    }
    switchTab(btn.dataset.tab);
  });
});

// ===== 인게임 전술 컨트롤 & 카드소환/상점/모달 바인딩 =====
const speeds = [1.0, 2.0, 3.0];
let speedIdx = 0;

const zoomPresets = [
  { w: 780, label: '광각시야' },
  { w: 930, label: '초광각' },
  { w: 620, label: '근접시야' },
];
let zoomIdx = 0;
let targetViewW = 780;
let smoothViewW = 780;
let cleanHudMode = false;

document.getElementById('btn-hud-drawer')?.addEventListener('click', () => {
  document.getElementById('autohunt-drawer')?.classList.add('hidden');
  document.getElementById('hud-drawer-menu')?.classList.toggle('hidden');
  playSfx('click');
});
document.getElementById('btn-close-all-menu')?.addEventListener('click', () => {
  document.getElementById('hud-drawer-menu')?.classList.add('hidden');
  playSfx('click');
});

// [v9.0] 《도깨비의 세계》 우측 슬라이드 『자율 수행 설정』 드로어 연동
function applyAutohuntConfig(nextPrio, nextRangeM, nextAutoUlt) {
  if (!wasm || !uiState) return;
  const prio = nextPrio ?? (uiState.autoPriority ?? 0);
  const rangeM = Math.min(10, Math.max(4, nextRangeM ?? (uiState.autoRangeM ?? 7)));
  const autoUlt = nextAutoUlt ?? (uiState.autoUlt !== false);
  wasm.sim_set_autohunt_config?.(prio, rangeM, autoUlt ? 1 : 0);
  syncUiSnapshot();
  saveProgress();
  updateHudAndMonitor(curFps, avgStepMs);
}

document.getElementById('btn-autohunt-cfg')?.addEventListener('click', () => {
  document.getElementById('hud-drawer-menu')?.classList.add('hidden');
  document.getElementById('autohunt-drawer')?.classList.toggle('hidden');
  playSfx('click');
  updateHudAndMonitor(curFps, avgStepMs);
});
document.getElementById('btn-close-autohunt')?.addEventListener('click', () => {
  document.getElementById('autohunt-drawer')?.classList.add('hidden');
  playSfx('click');
});
document.getElementById('btn-confirm-autohunt')?.addEventListener('click', () => {
  document.getElementById('autohunt-drawer')?.classList.add('hidden');
  playSfx('merge');
});
document.getElementById('ah-state-off')?.addEventListener('click', () => {
  wasm?.sim_set_auto_hunt(0);
  playSfx('click');
  syncUiSnapshot();
  updateHudAndMonitor(curFps, avgStepMs);
});
document.getElementById('ah-state-on')?.addEventListener('click', () => {
  wasm?.sim_set_auto_hunt(1);
  playSfx('click');
  syncUiSnapshot();
  updateHudAndMonitor(curFps, avgStepMs);
});
document.querySelectorAll('[data-ah-prio]').forEach((btn) => {
  btn.addEventListener('click', () => {
    playSfx('click');
    applyAutohuntConfig(Number(btn.dataset.ahPrio), undefined, undefined);
  });
});
document.getElementById('ah-range-slider')?.addEventListener('input', (e) => {
  applyAutohuntConfig(undefined, Number(e.target.value), undefined);
});
document.getElementById('ah-range-minus')?.addEventListener('click', () => {
  playSfx('click');
  applyAutohuntConfig(undefined, (uiState?.autoRangeM ?? 7) - 1, undefined);
});
document.getElementById('ah-range-plus')?.addEventListener('click', () => {
  playSfx('click');
  applyAutohuntConfig(undefined, (uiState?.autoRangeM ?? 7) + 1, undefined);
});
document.getElementById('ah-toggle-ult')?.addEventListener('click', () => {
  playSfx('click');
  applyAutohuntConfig(undefined, undefined, !(uiState?.autoUlt !== false));
});
document.getElementById('ah-toggle-draft')?.addEventListener('click', () => {
  if (!wasm || !uiState) return;
  wasm.sim_set_auto_draft?.(uiState.autoDraft ? 0 : 1);
  playSfx('click');
  syncUiSnapshot();
  saveProgress();
  updateHudAndMonitor(curFps, avgStepMs);
});

// [v9.0] 《도깨비의 세계》 우측 『전체 메뉴』 단색 픽토그램 타일 네비게이션
document.querySelectorAll('[data-menu-nav]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const dest = btn.dataset.menuNav;
    document.getElementById('hud-drawer-menu')?.classList.add('hidden');
    if (dest === 'autohunt') {
      document.getElementById('autohunt-drawer')?.classList.remove('hidden');
      playSfx('click');
      updateHudAndMonitor(curFps, avgStepMs);
      return;
    }
    if (dest === 'hero_info') {
      switchTab('classes');
    } else if (dest === 'hero_skills') {
      switchTab('classes');
      setTimeout(() => {
        document.getElementById('hero-skill-sec')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else if (dest === 'pet_dna') {
      petSubTab = 'tree';
      switchTab('pets');
    } else if (dest === 'pet_skin') {
      petSubTab = 'custom';
      switchTab('pets');
    } else if (dest === 'gear_bag') {
      switchTab('gear');
    } else if (dest === 'pokedex') {
      pokedexSubTab = 'dex';
      switchTab('pokedex');
    } else if (dest === 'market') {
      pokedexSubTab = 'market';
      switchTab('pokedex');
    } else if (dest === 'cards') {
      mapSubView = 'cards';
      switchTab('map');
    } else if (dest === 'stone_road') {
      if (uiState) {
        mapZoneSel = uiState.zone;
        mapStageSel = uiState.stage;
      }
      mapSubView = 'road';
      switchTab('map');
    } else if (dest === 'shop') {
      shopSubTab = 'supply';
      switchTab('shop');
    } else if (dest === 'pass') {
      shopSubTab = 'pass';
      switchTab('shop');
    } else if (dest === 'mission') {
      shopSubTab = 'mission';
      switchTab('shop');
    } else if (dest === 'world_boss') {
      pokedexSubTab = 'market';
      switchTab('pokedex');
    } else if (dest === 'tower') {
      mapSubView = 'tower';
      switchTab('map');
    }
  });
});

document.getElementById('btn-clean-hud')?.addEventListener('click', () => {
  cleanHudMode = !cleanHudMode;
  battlePageEl?.classList.toggle('clean-hud-mode', cleanHudMode);
  const b = document.getElementById('btn-clean-hud');
  if (b) {
    b.textContent = cleanHudMode ? '클린뷰 ON' : '클린뷰 OFF';
    b.classList.toggle('active-sys', cleanHudMode);
  }
  document.getElementById('hud-drawer-menu')?.classList.add('hidden');
  playSfx('click');
});

document.getElementById('btn-open-cards')?.addEventListener('click', () => {
  mapSubView = 'cards';
  switchTab('map');
});
document.getElementById('btn-gacha-open-now')?.addEventListener('click', () => {
  clearGachaTimers();
  setGachaTheaterStage(2);
  gachaTimers.push(setTimeout(() => setGachaTheaterStage(3), 720));
});
document.getElementById('btn-gacha-skip')?.addEventListener('click', () => {
  clearGachaTimers();
  setGachaTheaterStage(3);
  playSfx('click');
});
document.getElementById('btn-reveal-close')?.addEventListener('click', () => {
  clearGachaTimers();
  document.getElementById('card-reveal-overlay')?.classList.add('hidden');
  playSfx('click');
  if (currentTab !== 'battle') renderFullPage();
});

document.getElementById('btn-open-shop')?.addEventListener('click', () => {
  shopSubTab = 'supply';
  switchTab('shop');
});
document.getElementById('btn-open-missions')?.addEventListener('click', () => {
  shopSubTab = 'mission';
  switchTab('shop');
});
document.getElementById('btn-open-tower')?.addEventListener('click', () => {
  mapSubView = 'tower';
  switchTab('map');
});
document.getElementById('btn-tower-settle-hud')?.addEventListener('click', () => {
  if (!wasm) return;
  wasm.sim_finish_tower?.();
  playSfx('capture_win');
  syncUiSnapshot();
  saveProgress();
  updateHudAndMonitor(curFps, avgStepMs);
});
document.getElementById('btn-tower-go-hall')?.addEventListener('click', () => {
  if (!wasm) return;
  wasm.sim_exit_tower?.();
  mapSubView = 'tower';
  syncUiSnapshot();
  saveProgress();
  switchTab('map');
});
document.getElementById('btn-tower-retry')?.addEventListener('click', () => {
  if (!wasm) return;
  wasm.sim_start_infinite_tower?.();
  camInitialized = false;
  playSfx('ult');
  syncUiSnapshot();
  saveProgress();
  updateHudAndMonitor(curFps, avgStepMs);
});
document.getElementById('pill-open-shop-gold')?.addEventListener('click', () => {
  shopSubTab = 'supply';
  switchTab('shop');
});
document.getElementById('pill-open-shop-gem')?.addEventListener('click', () => {
  shopSubTab = 'supply';
  switchTab('shop');
});
document.getElementById('pg-pill-shop')?.addEventListener('click', () => {
  shopSubTab = 'supply';
  switchTab('shop');
});

document.getElementById('btn-bgm')?.addEventListener('click', () => {
  bgmEnabled = !bgmEnabled;
  updateBgmLoop();
  if (bgmEnabled) playSfx('merge');
  saveProgress();
});

document.getElementById('btn-auto-draft')?.addEventListener('click', () => {
  if (!wasm || !uiState) return;
  wasm.sim_set_auto_draft?.(uiState.autoDraft ? 0 : 1);
  playSfx('click');
  syncUiSnapshot();
  saveProgress();
  updateHudAndMonitor(curFps, avgStepMs);
});

document.getElementById('btn-revive-now')?.addEventListener('click', () => {
  if (!wasm) return;
  wasm.sim_revive_player?.();
  playSfx('ult');
  shakeMag = 6;
  syncUiSnapshot();
  saveProgress();
  updateHudAndMonitor(curFps, avgStepMs);
});
document.getElementById('btn-defeat-gear')?.addEventListener('click', () => {
  if (!wasm) return;
  if (uiState?.tower?.inRun) {
    wasm.sim_finish_tower?.();
    wasm.sim_exit_tower?.();
  } else {
    wasm.sim_retreat_defeat?.();
  }
  syncUiSnapshot();
  saveProgress();
  switchTab('gear');
});
document.getElementById('btn-defeat-retreat')?.addEventListener('click', () => {
  if (!wasm) return;
  const wasTower = Boolean(uiState?.tower?.inRun);
  wasm.sim_retreat_defeat?.();
  syncUiSnapshot();
  saveProgress();
  if (wasTower || uiState?.mode === 8) {
    updateHudAndMonitor(curFps, avgStepMs);
  } else {
    switchTab('map');
  }
});

document.getElementById('btn-zoom')?.addEventListener('click', () => {
  zoomIdx = (zoomIdx + 1) % zoomPresets.length;
  targetViewW = zoomPresets[zoomIdx].w;
  document.getElementById('btn-zoom').textContent = zoomPresets[zoomIdx].label;
  playSfx('click');
});

battlePageEl.addEventListener('wheel', (e) => {
  e.preventDefault();
  targetViewW = Math.min(980, Math.max(460, targetViewW + (e.deltaY > 0 ? 55 : -55)));
}, { passive: false });

document.getElementById('btn-auto-hunt')?.addEventListener('click', () => {
  if (!wasm || !uiState) return;
  wasm.sim_set_auto_hunt(uiState.autoHunt ? 0 : 1);
  playSfx('click');
  syncUiSnapshot();
  updateHudAndMonitor(curFps, avgStepMs);
});

document.getElementById('btn-speed')?.addEventListener('click', () => {
  if (!wasm) return;
  speedIdx = (speedIdx + 1) % speeds.length;
  wasm.sim_set_speed(speeds[speedIdx]);
  document.getElementById('btn-speed').textContent = `${speeds[speedIdx]}x`;
  playSfx('click');
  syncUiSnapshot();
});

document.getElementById('btn-sfx')?.addEventListener('click', () => {
  sfxEnabled = !sfxEnabled;
  document.getElementById('lbl-sfx').textContent = sfxEnabled ? '효과음 ON' : '효과음 OFF';
  if (sfxEnabled) playSfx('click');
  saveProgress();
});

document.getElementById('btn-go-lobby')?.addEventListener('click', () => {
  document.getElementById('hud-drawer-menu')?.classList.add('hidden');
  if (uiState) {
    mapZoneSel = uiState.zone;
    mapStageSel = uiState.stage;
  }
  mapSubView = 'world';
  switchTab('map');
});

// 보스 도전 시 반드시 2.3초 WARNING 어텐션 경고 후 10배 거대 보스 출현!
document.getElementById('btn-quick-boss')?.addEventListener('click', () => {
  document.getElementById('hud-drawer-menu')?.classList.add('hidden');
  switchTab('battle');
  if (wasm?.sim_trigger_boss_warning) {
    wasm.sim_trigger_boss_warning();
  } else {
    wasm?.sim_start_duel(1);
  }
  syncUiSnapshot();
  updateHudAndMonitor(curFps, avgStepMs);
});

document.getElementById('dodge-circle-btn')?.addEventListener('click', () => {
  wasm?.sim_trigger_dodge?.();
  playSfx('click');
  syncUiSnapshot();
  updateHudAndMonitor(curFps, avgStepMs);
});

document.getElementById('ult-circle-btn')?.addEventListener('click', () => {
  wasm?.sim_trigger_ult();
  playSfx('ult');
  shakeMag = uiState?.zone >= 2 ? 8 : 2.5;
  syncUiSnapshot();
  updateHudAndMonitor(curFps, avgStepMs);
});

document.querySelectorAll('.cap-ball-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    wasm?.sim_throw_capture(Number(btn.dataset.ball));
    playSfx('merge');
    syncUiSnapshot();
    saveProgress();
    updateHudAndMonitor(curFps, avgStepMs);
  });
});

document.getElementById('btn-skip-capture')?.addEventListener('click', () => {
  if (!wasm) return;
  wasm.sim_skip_capture();
  playSfx('click');
  syncUiSnapshot();
  saveProgress();
  updateHudAndMonitor(curFps, avgStepMs);
});

// [v8.0] 맵 클리어 후 오직 2가지 선택지: '로비로 가기' / '다음 스테이지'
document.getElementById('btn-clear-lobby')?.addEventListener('click', () => {
  if (!uiState || !wasm) return;
  const nextSerial = Math.min(140, (uiState.clearedSerial || 0) + 1);
  const nz = Math.floor((nextSerial - 1) / 20);
  const ns = ((nextSerial - 1) % 20) + 1;
  mapZoneSel = nz;
  mapStageSel = ns;
  mapSubView = 'road';
  wasm.sim_set_zone_stage(nz, ns);
  camInitialized = false;
  document.getElementById('stage-clear-overlay')?.classList.add('hidden');
  syncUiSnapshot();
  saveProgress();
  switchTab('map');
});

document.getElementById('btn-clear-next-stage')?.addEventListener('click', () => {
  if (!uiState || !wasm) return;
  const curSerial = (uiState.zone || 0) * 20 + (uiState.stage || 1);
  const maxOpenSerial = Math.min(140, (uiState.clearedSerial || 0) + 1);
  const targetSerial = Math.min(maxOpenSerial, Math.min(140, curSerial + 1));
  const nz = Math.floor((targetSerial - 1) / 20);
  const ns = ((targetSerial - 1) % 20) + 1;
  mapZoneSel = nz;
  mapStageSel = ns;
  wasm.sim_set_zone_stage(nz, ns);
  camInitialized = false;
  document.getElementById('stage-clear-overlay')?.classList.add('hidden');
  playSfx('levelup');
  syncUiSnapshot();
  saveProgress();
  switchTab('battle');
  updateHudAndMonitor(curFps, avgStepMs);
});

// ===== 독립 풀사이즈 6대 메뉴 페이지 렌더러 (영웅 · 펫DNA · 맵로비 · 장비 · 도감거래 · 상점패스미션) =====
function renderFullPage() {
  if (!uiState || currentTab === 'battle') return;
  const hdr = PAGE_HEADERS[currentTab] || PAGE_HEADERS.classes;
  document.getElementById('page-top-ico').src = hdr.icon;
  document.getElementById('page-title').textContent = hdr.title;
  document.getElementById('pg-gold').textContent = fmtCompact(uiState.gold);
  document.getElementById('pg-gems').textContent = fmtCompact(uiState.gems);
  document.getElementById('pg-stones').textContent = fmtCompact(uiState.evoStones);

  const body = document.getElementById('page-body');
  if (currentTab === 'classes') renderHeroPage(body);
  else if (currentTab === 'pets') renderPetsDnaPage(body);
  else if (currentTab === 'map') renderCampaignMapPage(body);
  else if (currentTab === 'gear') renderPaperDollGearPage(body);
  else if (currentTab === 'pokedex') renderPokedexWorldPage(body);
  else if (currentTab === 'shop') renderShopPage(body);
}

// [v9.1] 고유 직업별 보유 스킬 명세 (수련장 삭제 · PVE / 1:1 보스 결투 스펙 카드)
const CLASS_SKILLS_SPEC = [
  [
    { name: '황금 낚시찌 연사', tag: '기본 스킬 · 원거리', cd: '0.4초', range: '6m', pve: '단일 145% · 3연발 관통 탄막', pvp: '1:1 보스 결투 피해 +18%', proj: 0 },
    { name: '심해 삼지창 파열', tag: '특수 스킬 · 수속성 제어', cd: '4.5초', range: '7m', pve: '광역 해일 파동 320% + [젖음] 부여', pvp: '보스 이동 둔화 및 연쇄 피해 +35%', proj: 2 },
    { name: '심해 해일 레비아탄', tag: '각성 필살기 · 광역', cd: '14.0초', range: '전역', pve: '거대 심해 해일 다단 폭발 540%', pvp: '1:1 보스 결투 피해 집중 증폭', proj: 2 },
  ],
  [
    { name: '8분음표 음파 칼날', tag: '기본 스킬 · 연타', cd: '0.35초', range: '6.5m', pve: '부채꼴 130% · 동행 펫 공속 +35%', pvp: '1:1 보스 음파 중첩 +22%', proj: 4 },
    { name: '초음속 네온 화음진', tag: '특수 스킬 · 버프/증폭', cd: '5.0초', range: '8m', pve: '동행 펫 가속 성역 생성', pvp: '결투 시 치명타 피해 +40%', proj: 5 },
    { name: '초음속 앰프 오버드라이브', tag: '각성 필살기 · 전격', cd: '14.0초', range: '전역', pve: '광역 음파 폭풍 530% + 천공 낙뢰', pvp: '1:1 보스 기절 및 집중 증폭', proj: 4 },
  ],
  [
    { name: '태극 팔괘 기공권', tag: '기본 스킬 · 근거리 강타', cd: '0.38초', range: '4.5m', pve: '전방 충격파 165% 관통 타격', pvp: '1:1 보스 결투 최종 피해 +45%', proj: 8 },
    { name: '백호 대지 분쇄진', tag: '특수 스킬 · 강인/파쇄', cd: '4.8초', range: '5.5m', pve: '황금 투기 대지 폭발 360% + 기절', pvp: '보스 패턴 방어막 + 피해 감쇄 25%', proj: 7 },
    { name: '천지파쇄 황룡권', tag: '각성 필살기 · 절명', cd: '14.0초', range: '전역', pve: '대지 균열 파쇄파 560% 연쇄 폭발', pvp: '1:1 보스 결투 단죄 890% 극대화', proj: 8 },
  ],
  [
    { name: '열화 중식도 투척', tag: '기본 스킬 · 화염', cd: '0.4초', range: '6m', pve: '회전 참격 150% + 화상 도트', pvp: '1:1 보스 화상 증폭 +30%', proj: 9 },
    { name: '홍고추 기름 분진폭발', tag: '특수 스킬 · 기폭', cd: '5.2초', range: '7m', pve: '화염 폭풍 기폭 390% + 용암 화구', pvp: '결투 체력 회복 스테이크 드랍', proj: 11 },
    { name: '지옥불 화룡 플람베', tag: '각성 필살기 · 화염', cd: '14.0초', range: '전역', pve: '거대 화염 폭풍 580% + 체력 30% 회복', pvp: '1:1 보스 지옥불 소각 증폭', proj: 11 },
  ],
  [
    { name: '기계식 키캡 고속탄', tag: '기본 스킬 · 저격', cd: '0.32초', range: '7.5m', pve: '고속 탄막 140% · 기본 치명타 +25%', pvp: '1:1 보스 약점 조준 치명 +35%', proj: 12 },
    { name: '사건의 지평선 중력구', tag: '특수 스킬 · 특이점', cd: '5.5초', range: '7.5m', pve: '중력 응축 후 초신성 폭풍 해방', pvp: '보스 이동 둔화 및 연쇄 감전', proj: 14 },
    { name: 'APM 999 위성 폭격', tag: '각성 필살기 · 폭격', cd: '14.0초', range: '전역', pve: '차원 특이점 4연속 초신성 대폭격', pvp: '1:1 보스 결투 코어 과부하 집중', proj: 14 },
  ],
];

// 1) [영웅 · 스킬] 풀사이즈 페이지 (수련장 삭제 · 영웅 정보 + 보유 스킬 스펙 + 성장 마일스톤 + 스탯 투자 + 초기화)
function renderHeroPage(body) {
  const curCls = CLASS_META[uiState.playerClass] || CLASS_META[0];
  const heroName = uiState.playerName || '모험가';
  const skList = CLASS_SKILLS_SPEC[curCls.id] || CLASS_SKILLS_SPEC[2];

  body.innerHTML = `
    <div class="paperdoll-stage" style="grid-template-columns: 1fr 132px; padding: 11px 12px;">
      <div style="display:flex;flex-direction:column;gap:5px;min-width:0;">
        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
          <span class="habby-pill stage" style="font-size:10px;padding:2px 8px;">Lv.${uiState.lv} · ${escHtml(curCls.name)}</span>
          <span class="habby-pill" style="font-size:9.5px;color:#fca5a5;border-color:rgba(244,63,94,0.45);">직업 변경 불가</span>
        </div>
        <div style="font-size:18.5px;font-weight:800;color:#f3ead8;word-break:keep-all;">${escHtml(heroName)}</div>
        <div style="font-size:11px;font-weight:700;color:#8ec5c9;">${escHtml(uiState.classTitle)} · ${escHtml(curCls.badge)}</div>
        <div style="font-size:10.5px;color:#c8c4bc;line-height:1.34;word-break:keep-all;">${escHtml(curCls.desc)}</div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:2px;">
          <span class="habby-pill" style="font-size:10px;">전투력 ${Number(uiState.combatPower || 0).toLocaleString()}</span>
          <span class="habby-pill" style="font-size:10px;">ATK ${Number(uiState.atk).toLocaleString()}</span>
          <span class="habby-pill" style="font-size:10px;">HP ${Number(uiState.maxHp).toLocaleString()}</span>
          <span class="habby-pill" style="font-size:10px;">결투 x${uiState.duelMult.toFixed(2)}</span>
        </div>
      </div>
      <div class="pd-center-hero" style="height:142px;">
        <img class="pd-pedestal-img" src="./assets/dk_lotus_stage.png?v=9.1" style="width:132px;height:66px;" alt="" />
        <img class="pd-hero-img" src="./assets/class_${curCls.id}.png?v=7" style="width:94px;height:94px;bottom:26px;" alt="" />
      </div>
    </div>

    <div id="hero-skill-sec" style="background:rgba(24,26,21,0.88);border:1px solid var(--dk-border);border-radius:12px;padding:9px 11px;display:flex;flex-direction:column;gap:6px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
        <span style="font-size:12.5px;font-weight:700;color:#eae6df;">· 고유 직업 스킬 명세</span>
        <button type="button" id="btn-toggle-arena-pve" class="dk-pve-toggle">
          ● ${arenaPvpMode ? '1:1 보스 결투 기준' : '일반 사냥(PVE) 기준'}
        </button>
      </div>
      ${skList.map((s, idx) => `
        <div class="stat-up-row" style="padding:7px 9px;border-color:${idx === 2 ? 'rgba(242,196,90,0.42)' : 'rgba(255,255,255,0.10)'};">
          <div style="display:flex;align-items:center;gap:9px;min-width:0;flex:1;">
            <div class="sq-slot ${idx === 2 ? 'rar-SSR' : (idx === 1 ? 'rar-A' : 'rar-B')}" style="width:40px;height:40px;flex-shrink:0;">
              <img class="slot-art" src="./assets/${idx === 2 ? 'ui_11.png' : `cproj_${s.proj}.png`}" style="width:27px;height:27px;" alt="" />
            </div>
            <div style="min-width:0;flex:1;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                <span style="font-size:12px;font-weight:700;color:#f3ead8;">${escHtml(s.name)}</span>
                <span style="font-size:9.5px;color:#8ec5c9;flex-shrink:0;">사거리 ${escHtml(s.range)} · 쿨 ${escHtml(s.cd)}</span>
              </div>
              <div style="font-size:10px;color:#c8c4bc;margin-top:1px;word-break:keep-all;">${escHtml(arenaPvpMode ? s.pvp : s.pve)}</div>
            </div>
          </div>
        </div>
      `).join('')}
    </div>

    <div style="background:rgba(24,26,21,0.86);border:1px solid var(--dk-border);border-radius:12px;padding:9px 11px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <span style="font-size:12.5px;font-weight:700;color:#f3ead8;">${escHtml(uiState.phaseTitle)}</span>
        <span style="font-size:10.5px;color:#8ec5c9;">Lv.1 ~ Lv.200 정규 성장</span>
      </div>
      <div style="font-size:11px;color:#d4d0c8;margin-bottom:7px;">${escHtml(uiState.nextUnlockHint)}</div>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;">
        ${MILESTONES.map((m) => {
          const unlocked = uiState.lv >= m.lv;
          return `
            <div style="display:flex;align-items:center;gap:6px;background:rgba(16,18,14,0.8);border:1px solid ${unlocked ? 'rgba(94,178,128,0.55)' : 'rgba(255,255,255,0.09)'};border-radius:8px;padding:4px 7px;font-size:10.5px;color:${unlocked ? '#eae6df' : '#8c8880'};">
              <img src="./assets/${unlocked ? 'kit_2.png' : 'kit_1.png'}" style="width:14px;height:14px;object-fit:contain;flex-shrink:0;" alt="" />
              <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m.label}</span>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:6px;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:13px;font-weight:700;color:#eae6df;">· 레벨업 스탯 투자</span>
        <span class="habby-pill stage" style="font-size:10.5px;">보유 포인트: ${uiState.statPts} PT</span>
      </div>
      ${[
        { kind: 0, icon: 'ui_12.png', name: '힘 (STR)', val: uiState.statStr, desc: '본체 공격력 +3.5% · 1:1 결투 +1.5%' },
        { kind: 1, icon: 'dk_ico_pet.png?v=9.1', name: '교감 (BND)', val: uiState.statBnd, desc: '동행 펫 3기 스킬 피해 +3.8%' },
        { kind: 2, icon: 'ui_9.png', name: '통찰 (INS)', val: uiState.statIns, desc: '치명타 +0.25% · 고성급 카드운 +0.15%' },
      ].map((st) => `
        <div class="stat-up-row">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            <img src="./assets/${st.icon}" style="width:26px;height:26px;object-fit:contain;flex-shrink:0;" alt="" />
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:700;">${st.name} <span style="color:#f2c45a;">+${st.val}</span></div>
              <div style="font-size:10px;color:#a8a49c;">${st.desc}</div>
            </div>
          </div>
          <div style="display:flex;gap:4px;flex-shrink:0;">
            <button class="juicy-btn ${uiState.statPts >= 1 ? 'green' : 'slate'} sm stat-alloc-btn" data-kind="${st.kind}" data-amt="1">+1</button>
            <button class="juicy-btn ${uiState.statPts >= 5 ? 'gold' : 'slate'} sm stat-alloc-btn" data-kind="${st.kind}" data-amt="5">+5</button>
          </div>
        </div>
      `).join('')}
    </div>

    <div style="background:rgba(28,20,20,0.82);border:1px solid rgba(224,99,99,0.45);border-radius:12px;padding:9px 11px;display:flex;flex-direction:column;gap:6px;">
      <div style="font-size:12px;font-weight:700;color:#fca5a5;">직업 변경 안내 (처음부터 새 캐릭터 육성)</div>
      <div style="font-size:10.5px;color:#c8c4bc;line-height:1.35;word-break:keep-all;">
        정식 버전에서는 캐릭터의 직업을 중도에 변경할 수 없습니다. 다른 직업을 키우려면 현재 캐릭터를 초기화하고 Lv.1부터 새 캐릭터를 생성하세요.
      </div>
      <button id="btn-open-recreate" class="juicy-btn red sm" style="width:100%;">
        다른 직업으로 새 캐릭터 만들기 (초기화)
      </button>
    </div>
  `;

  body.querySelector('#btn-toggle-arena-pve')?.addEventListener('click', () => {
    arenaPvpMode = !arenaPvpMode;
    playSfx('click');
    renderFullPage();
  });

  body.querySelectorAll('.stat-alloc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      wasm.sim_allocate_stat(Number(btn.dataset.kind), Number(btn.dataset.amt));
      playSfx('merge');
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
  });

  body.querySelector('#btn-open-recreate')?.addEventListener('click', () => {
    const infoEl = document.getElementById('recreate-cur-info');
    if (infoEl) {
      infoEl.textContent = `현재 캐릭터: Lv.${uiState.lv} ${uiState.playerName || '모험가'} (${curCls.name})`;
    }
    document.getElementById('recreate-confirm-overlay')?.classList.remove('hidden');
    playSfx('click');
  });
}

// 2) [펫·DNA] 풀사이즈 페이지: 상단 3펫 편성 + DNA 아이콘 트리 + 하단 노드 상세 인스펙터
function renderPetsDnaPage(body) {
  if (!uiState.slotUnlocked[selectedPetSlot]) selectedPetSlot = 0;
  const activePet = uiState.activePets[selectedPetSlot];

  const topSlotsHtml = `
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;">
      ${[0, 1, 2].map((idx) => {
        const unlocked = uiState.slotUnlocked[idx];
        const p = uiState.activePets[idx];
        const reqLv = idx === 1 ? 10 : 20;
        if (!unlocked) {
          return `
            <div class="sq-slot empty" style="width:100%;min-width:0;overflow:hidden;height:70px;flex-direction:column;gap:3px;opacity:0.85;">
              <img src="./assets/kit_1.png" style="width:24px;height:24px;object-fit:contain;" alt="" />
              <span class="game-stroke" style="font-size:11px;color:#94a3b8;">Lv.${reqLv} 해금</span>
            </div>
          `;
        }
        const sel = idx === selectedPetSlot;
        return `
          <div class="sq-slot ${p ? `rar-${p.grade}` : 'empty'} ${sel ? 'selected' : ''}" data-pet-slot="${idx}" style="width:100%;min-width:0;overflow:hidden;height:70px;flex-direction:column;gap:2px;">
            ${p ? `
              <span class="slot-tier-tag">${p.grade} · ${p.stage}성</span>
              <img class="slot-art" src="./assets/pet_${p.species}.png?v=7" style="width:42px;height:42px;" alt="" />
              <span class="game-stroke" style="font-size:11px;max-width:92%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(p.name)}</span>
            ` : `<span style="font-size:11px;color:#94a3b8;">슬롯 ${idx + 1} 비어있음</span>`}
          </div>
        `;
      }).join('')}
    </div>
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px 8px;background:#121b31;border:2px solid var(--ink);border-radius:12px;padding:6px 10px;font-size:11px;line-height:1.3;">
      <span style="color:#93c5fd;min-width:0;word-break:keep-all;">${escHtml(uiState.synergyNormal.split(' · ')[0])}</span>
      <span style="color:#fde047;flex-shrink:0;" class="game-stroke">${escHtml(uiState.synergyHiddenName || '히든 조합 대기')}</span>
    </div>
    <div class="seg-bar" style="grid-template-columns:repeat(2,minmax(0,1fr));">
      <button class="juicy-btn ${petSubTab === 'tree' ? 'gold' : 'slate'} sm" data-pet-sub="tree">DNA 아이콘 트리</button>
      <button class="juicy-btn ${petSubTab === 'custom' ? 'gold' : 'slate'} sm" data-pet-sub="custom">진화 · 스킨 · 작명</button>
    </div>
  `;

  if (!activePet) {
    body.innerHTML = `${topSlotsHtml}<div class="bottom-inspector" style="text-align:center;padding:24px;">선택한 슬롯에 장착된 펫이 없습니다. 도감·보관함에서 펫을 배치하세요.</div>`;
    bindPetTopBar(body);
    return;
  }

  if (petSubTab === 'tree') {
    const eqMap = { elem: activePet.dnaElem, morph: activePet.dnaMorph, trig: activePet.dnaTrig };
    const boardH = window.innerHeight < 740 ? 248 : 308;
    const yScale = boardH / 332;
    const boardW = Math.max(280, Math.min(390, (body.clientWidth || 356) - 24));
    const rootX = 50, rootY = Math.round(32 * yScale);
    const eqElemNode = DNA_TREE_NODES.elem[eqMap.elem] || DNA_TREE_NODES.elem[0];
    const eqMorphNode = DNA_TREE_NODES.morph[eqMap.morph] || DNA_TREE_NODES.morph[0];

    const makeBeam = (x1Pct, y1Px, x2Pct, y2Px, active, beamAsset) => {
      const dx = ((x2Pct - x1Pct) / 100) * boardW;
      const dy = y2Px - y1Px;
      const len = Math.hypot(dx, dy);
      const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
      return `<img class="tree-beam-img ${active ? 'active-link' : 'dormant'}" src="./assets/${beamAsset}" style="left:${x1Pct}%;top:${y1Px}px;width:${len}px;transform:rotate(${ang}deg);" alt="" />`;
    };

    const beams = [
      ...DNA_TREE_NODES.elem.map((n) => makeBeam(rootX, rootY, n.xPct, Math.round(n.yPx * yScale), n.val === eqMap.elem, 'vfx_8.png')),
      ...DNA_TREE_NODES.morph.map((n) => makeBeam(eqElemNode.xPct, Math.round(eqElemNode.yPx * yScale), n.xPct, Math.round(n.yPx * yScale), n.val === eqMap.morph, 'vfx_10.png')),
      ...DNA_TREE_NODES.trig.map((n) => makeBeam(eqMorphNode.xPct, Math.round(eqMorphNode.yPx * yScale), n.xPct, Math.round(n.yPx * yScale), n.val === eqMap.trig, 'vfx_8.png')),
    ].join('');

    const renderTierNodes = (tierKey) => DNA_TREE_NODES[tierKey].map((n) => {
      const isEquipped = eqMap[tierKey] === n.val;
      const isInspected = inspectedNode.tier === tierKey && inspectedNode.val === n.val;
      const locked = !uiState.sandboxUnlock && uiState.lv < n.reqLv;
      const cls = [
        'dna-node-btn',
        isEquipped ? 'equipped-node' : 'inactive-node',
        isInspected ? 'inspected-node' : '',
      ].join(' ');
      const badge = isEquipped
        ? '<img class="node-badge" src="./assets/kit_2.png" alt="" />'
        : (locked ? '<img class="node-badge" src="./assets/kit_1.png" alt="" />' : '');
      return `
        <button class="${cls}" data-dna-tier="${tierKey}" data-dna-val="${n.val}" style="left:${n.xPct}%;top:${Math.round(n.yPx * yScale)}px;">
          <img class="node-main" src="./assets/${n.icon}" alt="" />
          ${badge}
        </button>
      `;
    }).join('');

    const selNode = (DNA_TREE_NODES[inspectedNode.tier] || DNA_TREE_NODES.elem).find((n) => n.val === inspectedNode.val) || DNA_TREE_NODES.elem[0];
    const selLocked = !uiState.sandboxUnlock && uiState.lv < selNode.reqLv;
    const selEquipped = eqMap[inspectedNode.tier] === selNode.val;
    const resetCostLabel = activePet.resetIsGem ? `${activePet.resetAmt} 크리스탈` : `${activePet.resetAmt.toLocaleString()} 골드`;

    body.innerHTML = `
      ${topSlotsHtml}
      <div class="dna-tree-board" style="height:${boardH}px;">
        <span class="tier-side-tag game-stroke" style="top:${Math.round(60 * yScale)}px;">1단계 원소</span>
        <span class="tier-side-tag game-stroke" style="top:${Math.round(148 * yScale)}px;">2단계 기전</span>
        <span class="tier-side-tag game-stroke" style="top:${Math.round(236 * yScale)}px;">3단계 키스톤</span>
        ${beams}
        <button class="dna-node-btn root-pet" style="left:${rootX}%;top:${rootY}px;">
          <img class="node-main" src="./assets/pet_${activePet.species}.png?v=7" alt="" />
        </button>
        ${renderTierNodes('elem')}
        ${renderTierNodes('morph')}
        ${renderTierNodes('trig')}
      </div>

      <div class="bottom-inspector">
        <div style="display:flex;gap:10px;align-items:center;">
          <div class="sq-slot rar-SSR" style="width:56px;height:56px;flex-shrink:0;cursor:default;">
            <img class="slot-art" src="./assets/${selNode.icon}" alt="" />
          </div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:10.5px;color:#67e8f9;font-family:'Pretendard',sans-serif;">${escHtml(selNode.tag)}</div>
            <div class="game-stroke" style="font-size:15.5px;color:#fde047;">${escHtml(selNode.name)}</div>
            <div style="font-size:11.5px;color:#e2e8f0;font-family:'Pretendard',sans-serif;line-height:1.32;margin-top:2px;">${escHtml(selNode.desc)}</div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr auto;gap:7px;margin-top:9px;">
          <button id="btn-imprint-dna" class="juicy-btn ${selLocked ? 'slate' : (selEquipped ? 'blue' : 'green')} sm">
            ${selLocked ? `Lv.${selNode.reqLv} 달성 시 각인 해금` : (selEquipped ? '현재 각인 중인 유전자' : '선택 노드 유전자 각인하기')}
          </button>
          <button id="btn-reset-dna" class="juicy-btn ${activePet.resetIsGem ? 'gem' : 'gold'} sm">
            초기화 (${resetCostLabel})
          </button>
        </div>
      </div>
    `;

    bindPetTopBar(body);
    body.querySelectorAll('[data-dna-tier]').forEach((btn) => {
      btn.addEventListener('click', () => {
        inspectedNode = { tier: btn.dataset.dnaTier, val: Number(btn.dataset.dnaVal) };
        playSfx('click');
        renderFullPage();
      });
    });

    body.querySelector('#btn-imprint-dna')?.addEventListener('click', () => {
      const next = { elem: activePet.dnaElem, morph: activePet.dnaMorph, trig: activePet.dnaTrig };
      next[inspectedNode.tier] = inspectedNode.val;
      wasm.sim_set_pet_dna(selectedPetSlot, next.elem, next.morph, next.trig);
      playSfx('merge');
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });

    body.querySelector('#btn-reset-dna')?.addEventListener('click', () => {
      wasm.sim_reset_pet_dna(selectedPetSlot);
      playSfx('click');
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
  } else {
    // [v9.0] 《도깨비의 세계》 신수 제단 단상 쇼케이스 & 스킨 청백색 스포트라이트 연출
    const gradeOrder = { D: 0, C: 1, B: 2, A: 3, S: 4, SR: 5, SSR: 6 };
    const actG = gradeOrder[activePet.grade] ?? 0;
    const fuseCandidates = (uiState.storagePets || []).filter(
      (sp) => activePet.stage < 5 && (sp.species === activePet.species || (gradeOrder[sp.grade] ?? 0) >= actG)
    );
    const curSkinObj = SKIN_DATA.find((s) => s.id === activePet.skin) || SKIN_DATA[0];
    const skinHueFilter = [
      'drop-shadow(0 8px 14px rgba(0,0,0,0.8))',
      'drop-shadow(0 0 16px rgba(242,196,90,0.92)) brightness(1.08)',
      'drop-shadow(0 0 18px rgba(56,189,248,0.95)) saturate(1.25)',
      'drop-shadow(0 0 18px rgba(192,132,252,0.95)) contrast(1.08)',
      'drop-shadow(0 0 20px rgba(244,114,182,0.95)) saturate(1.3)',
    ][activePet.skin || 0];

    body.innerHTML = `
      ${topSlotsHtml}
      <div class="dk-shinsu-stage">
        <img class="dk-shinsu-spotlight" src="./assets/dk_spotlight.png?v=9.1" alt="" />
        <img class="dk-shinsu-altar-img" src="./assets/dk_lotus_stage.png?v=9.1" alt="" />
        <img class="dk-shinsu-pet-actor" src="./assets/pet_${activePet.species}.png?v=7" style="filter:${skinHueFilter};" alt="" />
        <div class="dk-shinsu-hdr-pill">
          <span class="habby-pill stage">[${activePet.grade}] ${escHtml(activePet.name)} · ${activePet.stage}/5성</span>
          <span class="habby-pill" style="color:#f2c45a;">외형: ${escHtml(curSkinObj.name)}</span>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:${fuseCandidates.length > 0 ? '1fr 1fr' : '1fr'};gap:6px;">
        <button id="btn-evo-pet" class="juicy-btn ${activePet.stage >= 5 ? 'slate' : 'green'} sm">
          <img class="ico-inline" src="./assets/ui_7.png" alt="" />
          ${activePet.stage >= 5 ? '최종 5성 신화 각성 완료' : `${activePet.stage + 1}성 단계 진화 (진화석 ${activePet.evoCost}개)`}
        </button>
        ${fuseCandidates.length > 0 ? `
          <button id="btn-fuse-first" class="juicy-btn blue sm" data-st-idx="${fuseCandidates[0].idx}" style="font-size:10.5px;padding:5.5px 7px;">
            <img class="ico-inline" src="./assets/pet_${fuseCandidates[0].species}.png?v=7" alt="" />
            영혼 교배 +1성 (${escHtml(fuseCandidates[0].name)})
          </button>
        ` : ''}
      </div>

      <div style="background:var(--dk-card);border:1px solid var(--dk-border);border-radius:12px;padding:9px 10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span style="font-size:12px;font-weight:700;color:#eae6df;">· 펫 스킨 선택</span>
          <span style="font-size:10px;color:#8ec5c9;">선택 시 조명 연출 전환</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;">
          ${SKIN_DATA.map((sk) => {
            const eq = activePet.skin === sk.id;
            return `
              <div class="sq-slot ${eq ? 'rar-SSR selected' : 'rar-B'}" data-skin="${sk.id}" style="width:100%;min-width:0;overflow:hidden;height:68px;flex-direction:column;gap:2px;">
                <img class="slot-art" src="./assets/${sk.icon}" style="width:28px;height:28px;" alt="" />
                <span style="font-size:9px;font-weight:700;white-space:nowrap;">${sk.name}</span>
                <span style="font-size:7.5px;color:#f2c45a;white-space:nowrap;">${sk.cost}</span>
                ${eq ? '<img src="./assets/kit_2.png" style="position:absolute;top:2px;right:2px;width:13px;height:13px;" alt="" />' : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="bottom-inspector">
        <div style="font-size:12px;font-weight:700;color:#f3ead8;margin-bottom:6px;">· 펫 이름 변경 (전장 상시 표시)</div>
        <div style="display:flex;gap:7px;">
          <input id="inp-pet-rename" class="game-input" maxlength="12" placeholder="새 이름 입력 (최대 12자)" value="${escHtml(activePet.name)}" />
          <button id="btn-rename-pet" class="juicy-btn gem sm">
            <img class="ico-inline" src="./assets/ui_6.png" alt="" /> 100 변경
          </button>
        </div>
      </div>
    `;

    bindPetTopBar(body);
    body.querySelector('#btn-evo-pet')?.addEventListener('click', () => {
      wasm.sim_evolve_pet(selectedPetSlot);
      playSfx('levelup');
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
    body.querySelector('#btn-fuse-first')?.addEventListener('click', (e) => {
      const sIdx = Number(e.currentTarget.dataset.stIdx);
      wasm.sim_fuse_pet?.(sIdx, selectedPetSlot);
      playSfx('levelup');
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
    body.querySelectorAll('[data-skin]').forEach((el) => {
      el.addEventListener('click', () => {
        wasm.sim_apply_pet_skin(selectedPetSlot, Number(el.dataset.skin));
        playSfx('merge');
        syncUiSnapshot();
        saveProgress();
        updateHudAndMonitor(curFps, avgStepMs);
        renderFullPage();
      });
    });
    body.querySelector('#btn-rename-pet')?.addEventListener('click', () => {
      const val = (body.querySelector('#inp-pet-rename')?.value || '').trim();
      if (!val) return;
      const bytes = new TextEncoder().encode(val);
      const ptr = wasm.sim_utf8_buf_ptr();
      new Uint8Array(wasm.memory.buffer, ptr, bytes.length).set(bytes);
      wasm.sim_rename_pet(selectedPetSlot, bytes.length);
      playSfx('merge');
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
  }
}

function bindPetTopBar(body) {
  body.querySelectorAll('[data-pet-slot]').forEach((el) => {
    el.addEventListener('click', () => {
      selectedPetSlot = Number(el.dataset.petSlot);
      playSfx('click');
      renderFullPage();
    });
  });
  body.querySelectorAll('[data-pet-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      petSubTab = btn.dataset.petSub;
      playSfx('click');
      renderFullPage();
    });
  });
}

// 3) [장비 v9.0] 《도깨비의 세계》 미니멀 인체 실루엣 1px 지시선 도식 + 빈 칸 없는 카테고리 아코디언 가방 + 양방향(장착 vs 선택) 스탯 비교 카드!
function renderPaperDollGearPage(body) {
  const bagList = uiState.bagItems || [];
  if (selectedBagIdx >= bagList.length) selectedBagIdx = bagList.length > 0 ? 0 : -1;

  const renderEquipSlot = (sIdx, sideCls) => {
    const meta = GEAR_SLOTS[sIdx];
    const g = uiState.gears[sIdx];
    const sel = selectedBagIdx < 0 && selectedGearSlot === sIdx;
    return `
      <div class="dk-pd-slot-row ${sideCls}">
        <div class="sq-slot ${g ? `rar-${g.tier}` : 'empty'} ${sel ? 'selected' : ''}" data-eq-slot="${sIdx}">
          <span class="slot-tier-tag">${g ? (g.mythic ? `${g.tier}신화` : g.tier) : meta.name}</span>
          <img class="slot-art" src="./assets/${meta.icon}" alt="" />
          ${g ? `<span class="slot-bot-lvl">CP ${fmtCompact(g.cp)}</span>` : ''}
        </div>
      </div>
    `;
  };

  // 빈 격자 슬롯 0개! 보유 아이템만 부위 카테고리별 접이식 아코디언으로 자동 분류
  const catDefs = [
    { key: 'weapon', label: '무기 · 공명 반지', slots: [0, 2] },
    { key: 'armor',  label: '방어구 · 전투복',   slots: [1] },
    { key: 'relic',  label: '고대 유물 · 카드 코어', slots: [3, 4] },
  ];
  const indexedBag = bagList.map((item, i) => ({ item, i }));
  const renderBagCell = ({ item, i }) => {
    const meta = GEAR_SLOTS[item.slot] || GEAR_SLOTS[0];
    const isSel = selectedBagIdx === i;
    const curEq = uiState.gears[item.slot];
    const isUpgrade = !curEq || item.cp > curEq.cp;
    return `
      <div class="sq-slot rar-${item.tier} ${isSel ? 'selected' : ''}" data-bag-idx="${i}">
        <span class="slot-tier-tag">${item.mythic ? `${item.tier}!` : item.tier}</span>
        <img class="slot-art" src="./assets/${meta.icon}" alt="" />
        <span class="slot-bot-lvl" style="color:${isUpgrade ? '#6ee7b7' : '#eae6df'};">${isUpgrade ? 'UP' : fmtCompact(item.cp)}</span>
      </div>
    `;
  };

  const accordionHtml = bagList.length === 0
    ? `
      <div class="dk-bag-accordion" style="text-align:center;padding:14px 10px;color:#9e9a91;font-size:11px;">
        보유 중인 미장착 전리품이 없습니다. 스테이지 보스를 토벌해 4단 장비를 획득하세요.
      </div>
    `
    : `
      <div class="dk-bag-accordion">
        ${catDefs.map((cd) => {
          const entries = indexedBag.filter((eb) => cd.slots.includes(eb.item.slot));
          if (entries.length === 0) return '';
          const isOpen = bagCatOpen[cd.key] !== false;
          return `
            <div class="dk-bag-cat-block">
              <button type="button" class="dk-bag-cat-hdr" data-bag-cat="${cd.key}">
                <span>· ${cd.label} (${entries.length})</span>
                <span>${isOpen ? '▾' : '▸'}</span>
              </button>
              ${isOpen ? `<div class="dk-bag-cat-grid">${entries.map(renderBagCell).join('')}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

  const pickedBag = selectedBagIdx >= 0 ? bagList[selectedBagIdx] : null;
  const activeSlotIdx = pickedBag ? pickedBag.slot : selectedGearSlot;
  const selMeta = GEAR_SLOTS[activeSlotIdx] || GEAR_SLOTS[0];
  const selGear = uiState.gears[activeSlotIdx];
  const targetItem = pickedBag || selGear;
  const activeSets = uiState.activeSets || [];

  const fmtDelta = (newVal, oldVal, suffix = '') => {
    const d = Number(newVal || 0) - Number(oldVal || 0);
    if (Math.abs(d) < 0.05) return '';
    const absStr = Number.isInteger(d) ? Math.abs(d).toLocaleString() : Math.abs(d).toFixed(1);
    return d > 0
      ? `<span class="dk-delta-up">${absStr}${suffix} ▲</span>`
      : `<span class="dk-delta-down">${absStr}${suffix} ▼</span>`;
  };

  const dualCompareHtml = pickedBag ? `
    <div class="dk-dual-compare-wrap">
      <div class="dk-compare-vs-badge">비교</div>
      <div class="dk-compare-card">
        <div class="dk-compare-hdr ${selGear ? `rar-hdr-${selGear.tier}` : ''}">
          <div style="font-size:9px;color:#9e9a91;">현재 장착 · ${escHtml(selMeta.name)}</div>
          <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${selGear ? escHtml(selGear.title) : '장착 없음 (빈 슬롯)'}</div>
        </div>
        <div class="dk-compare-body">
          <div class="dk-stat-cmp-line"><span>전투력</span><b>${selGear ? Number(selGear.cp).toLocaleString() : '0'}</b></div>
          <div class="dk-stat-cmp-line"><span>공격력</span><span>+${selGear ? Number(selGear.atk).toLocaleString() : '0'}</span></div>
          <div class="dk-stat-cmp-line"><span>체력</span><span>+${selGear ? Number(selGear.hp).toLocaleString() : '0'}</span></div>
          <div class="dk-stat-cmp-line"><span>결투피해</span><span>+${selGear ? selGear.duelPct : 0}%</span></div>
        </div>
      </div>

      <div class="dk-compare-card selected-side">
        <div class="dk-compare-hdr rar-hdr-${pickedBag.tier}">
          <div style="font-size:9px;color:#8ec5c9;">선택 전리품 · ${pickedBag.tier}등급</div>
          <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(pickedBag.title)}</div>
        </div>
        <div class="dk-compare-body">
          <div class="dk-stat-cmp-line"><span>전투력</span><span><b>${Number(pickedBag.cp).toLocaleString()}</b> ${fmtDelta(pickedBag.cp, selGear?.cp)}</span></div>
          <div class="dk-stat-cmp-line"><span>공격력</span><span>+${Number(pickedBag.atk).toLocaleString()} ${fmtDelta(pickedBag.atk, selGear?.atk)}</span></div>
          <div class="dk-stat-cmp-line"><span>체력</span><span>+${Number(pickedBag.hp).toLocaleString()} ${fmtDelta(pickedBag.hp, selGear?.hp)}</span></div>
          <div class="dk-stat-cmp-line"><span>결투피해</span><span>+${pickedBag.duelPct}% ${fmtDelta(pickedBag.duelPct, selGear?.duelPct, '%')}</span></div>
        </div>
      </div>
    </div>
  ` : '';

  const render4LayerSpec = (item, compareEquipped) => {
    if (!item) {
      return `
        <div class="gear-sec-box" style="text-align:center;padding:10px 8px;">
          <div style="font-size:12.5px;font-weight:700;color:#f3ead8;margin-bottom:4px;">[${selMeta.name}] 슬롯이 비어 있습니다</div>
          <div style="font-size:10.5px;color:#b8b4ab;line-height:1.38;word-break:keep-all;">
            장비는 일반 사냥 중 드랍되지 않으며, <b>[스테이지 보스]</b> 또는 <b>[월드 보스]</b> 격파 시에만 확정 획득됩니다.
          </div>
          <button id="btn-gear-go-boss" class="juicy-btn red sm" style="width:100%;margin-top:8px;">
            <img class="ico-inline" src="./assets/dk_ico_boss.png?v=9" alt="" /> 스테이지 보스 즉시 토벌하러 출격
          </button>
        </div>
      `;
    }
    const eqCnt = item.setCnt || 0;
    const previewCnt = pickedBag
      ? eqCnt + (compareEquipped && compareEquipped.setId === item.setId ? 0 : 1)
      : eqCnt;
    return `
      ${dualCompareHtml}
      <div class="gear-4layer-card">
        ${!pickedBag ? `
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;">
            <span style="font-size:13px;font-weight:800;color:#f3ead8;word-break:keep-all;">
              [장착 중 · ${selMeta.name}] ${escHtml(item.title)}
            </span>
            <span class="habby-pill stage" style="font-size:10px;">장비 CP ${Number(item.cp).toLocaleString()}</span>
          </div>
        ` : ''}

        <div class="gear-sec-box">
          <div style="font-size:10.5px;font-weight:700;color:#f2c45a;">[1] 기본옵션 (${item.tier}등급${item.mythic ? ' · 신화변이 x1.58' : ''})</div>
          <div style="font-size:11px;color:#eae6df;margin-top:2px;word-break:keep-all;">${escHtml(item.baseOpt)}</div>
        </div>

        <div class="gear-sec-box">
          <div style="font-size:10.5px;font-weight:700;color:#8ec5c9;">[2] 추가옵션 (${(item.subOpts || []).length}줄 부여)</div>
          <div class="gear-sub-grid">
            ${(item.subOpts || []).map((so) => `<div class="gear-sub-chip">+ ${escHtml(so)}</div>`).join('')}
          </div>
        </div>

        <div class="gear-sec-box eff-box">
          <div style="font-size:10.5px;font-weight:700;color:#e9d5ff;">[3] 고유 장비효과 — &lt;${escHtml(item.effName)}&gt;</div>
          <div style="font-size:10.5px;color:#dcd8d0;line-height:1.32;margin-top:2px;word-break:keep-all;">${escHtml(item.effDesc)}</div>
        </div>

        <div class="gear-sec-box set-box">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:10.5px;font-weight:700;color:#99e2e7;">[4] ${escHtml(item.setName)}</span>
            <span style="font-size:10px;font-weight:700;color:${previewCnt >= 2 ? '#6ee7b7' : '#9e9a91'};">장착 ${eqCnt}/5${pickedBag && previewCnt > eqCnt ? ` (장착 시 ${previewCnt}/5)` : ''}</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:2px;margin-top:3px;font-size:10px;line-height:1.3;">
            <div style="color:${previewCnt >= 2 ? '#6ee7b7' : '#9e9a91'};">• (2세트) ${escHtml(item.set2)}</div>
            <div style="color:${previewCnt >= 4 ? '#6ee7b7' : '#9e9a91'};">• (4세트) ${escHtml(item.set4)}</div>
            <div style="color:${previewCnt >= 5 ? '#f2c45a' : '#9e9a91'};">• (5세트) ${escHtml(item.set5)}</div>
          </div>
        </div>
      </div>
    `;
  };

  body.innerHTML = `
    ${uiState.equipFeedback ? `
      <div class="equip-shockwave-banner">
        <img class="ico-inline" src="./assets/ui_11.png" alt="" /> ${escHtml(uiState.equipFeedback)}
      </div>
    ` : ''}

    <div class="dk-paperdoll-wrap ${equipBurstTimer > 0.05 ? 'equip-burst' : ''}">
      <div class="pd-side-col">
        ${renderEquipSlot(0, 'left-side')}
        ${renderEquipSlot(2, 'left-side')}
        ${renderEquipSlot(3, 'left-side')}
      </div>
      <div class="dk-mannequin-center">
        <div class="habby-pill stage" style="position:absolute;top:0;font-size:10.5px;">
          전투력 ${Number(uiState.combatPower || 0).toLocaleString()}
        </div>
        <div style="position:absolute;top:22px;font-size:9.5px;color:#b8b4ab;">
          ATK ${Number(uiState.atk).toLocaleString()} · 결투 x${uiState.duelMult.toFixed(2)}
        </div>
        <img class="dk-silhouette-img" src="./assets/dk_silhouette.png?v=9.1" alt="" />
      </div>
      <div class="pd-side-col">
        ${renderEquipSlot(1, 'right-side')}
        ${renderEquipSlot(4, 'right-side')}
        <div class="dk-pd-slot-row right-side">
          <div id="slot-go-shop-chest" class="sq-slot rar-SSR" title="장비 보급 상점">
            <span class="slot-tier-tag">보급함</span>
            <img class="slot-art" src="./assets/dk_ico_shop_gold.png?v=9.1" alt="" />
            <span class="slot-bot-lvl">${uiState.shop?.pity || 0}/10</span>
          </div>
        </div>
      </div>
    </div>

    <div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;background:rgba(20,22,18,0.82);border:1px solid var(--dk-border);border-radius:9px;padding:5px 9px;font-size:10px;">
      <span style="color:#f2c45a;font-weight:700;">활성 세트:</span>
      ${activeSets.length === 0
        ? '<span style="color:#9e9a91;">보스 장비를 장착해 2/4/5세트 효과를 발동하세요</span>'
        : activeSets.map((as) => `
            <span class="habby-pill ${as.cnt >= 2 ? 'stage' : ''}" style="font-size:9.5px;padding:1px 6px;">
              ${escHtml(as.name)} (${as.cnt}/5)
            </span>
          `).join('')}
    </div>

    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;padding:0 2px;">
      <span style="font-size:12px;font-weight:700;">· 가방 카테고리 (${uiState.bagCount}점 보유 · 빈 슬롯 자동 압축)</span>
      <span style="font-size:10px;color:#8ec5c9;">보스 전리품 전용</span>
    </div>

    ${accordionHtml}

    <div class="bottom-inspector">
      ${render4LayerSpec(targetItem, selGear)}
      ${pickedBag ? `
        <div style="display:grid;grid-template-columns:1.25fr 0.85fr;gap:6px;margin-top:8px;">
          <button id="btn-equip-bag" class="juicy-btn green sm" style="font-size:12px;">장착</button>
          <button id="btn-dismantle-bag" class="juicy-btn slate sm" style="font-size:11.5px;">분해 (+골드/돌)</button>
        </div>
      ` : ''}
      <button id="btn-merge-gear" class="juicy-btn ${uiState.bagCount >= 2 ? 'gold' : 'slate'} sm" style="width:100%;margin-top:6px;">
        <img class="ico-inline" src="./assets/dk_ico_bag.png?v=9" alt="" />
        ${uiState.bagCount >= 2 ? `보스 장비 2개 상위 합성 (보유 ${uiState.bagCount}개)` : `상위 합성 (${uiState.bagCount}/2개 — 보스 처치 시 획득)`}
      </button>
    </div>
  `;

  body.querySelectorAll('[data-bag-cat]').forEach((hdrBtn) => {
    hdrBtn.addEventListener('click', () => {
      const k = hdrBtn.dataset.bagCat;
      bagCatOpen[k] = !(bagCatOpen[k] !== false);
      playSfx('click');
      renderFullPage();
    });
  });

  body.querySelector('#btn-gear-go-boss')?.addEventListener('click', () => {
    switchTab('battle');
    if (wasm?.sim_trigger_boss_warning) {
      wasm.sim_trigger_boss_warning();
    } else {
      wasm?.sim_start_duel(1);
    }
    syncUiSnapshot();
    updateHudAndMonitor(curFps, avgStepMs);
  });

  body.querySelector('#slot-go-shop-chest')?.addEventListener('click', () => {
    shopSubTab = 'supply';
    switchTab('shop');
  });

  body.querySelectorAll('[data-eq-slot]').forEach((el) => {
    el.addEventListener('click', () => {
      selectedBagIdx = -1;
      selectedGearSlot = Number(el.dataset.eqSlot);
      playSfx('click');
      renderFullPage();
    });
  });

  body.querySelectorAll('[data-bag-idx]').forEach((el) => {
    el.addEventListener('click', () => {
      selectedBagIdx = Number(el.dataset.bagIdx);
      playSfx('click');
      renderFullPage();
    });
  });

  body.querySelector('#btn-equip-bag')?.addEventListener('click', () => {
    if (!pickedBag) return;
    wasm.sim_equip_bag_gear?.(pickedBag.idx);
    selectedGearSlot = pickedBag.slot;
    selectedBagIdx = -1;
    syncUiSnapshot();
    saveProgress();
    updateHudAndMonitor(curFps, avgStepMs);
    renderFullPage();
    body.scrollTop = 0;
  });

  body.querySelector('#btn-dismantle-bag')?.addEventListener('click', () => {
    if (!pickedBag) return;
    wasm.sim_dismantle_bag_gear?.(pickedBag.idx);
    playSfx('click');
    syncUiSnapshot();
    saveProgress();
    updateHudAndMonitor(curFps, avgStepMs);
    renderFullPage();
  });

  const triggerGearMergeCeremony = () => {
    const prevBagLen = (uiState.bagItems || []).length;
    wasm.sim_gamble_gear();
    playSfx('equip_epic');
    syncUiSnapshot();
    saveProgress();
    updateHudAndMonitor(curFps, avgStepMs);
    renderFullPage();
    const nextBag = uiState.bagItems || [];
    if (prevBagLen >= 2 && nextBag.length > 0) {
      const forged = nextBag[nextBag.length - 1];
      const gMeta = GEAR_SLOTS[forged.slot] || GEAR_SLOTS[0];
      const gradeRank = { D: 0, C: 1, B: 2, A: 3, S: 4, SR: 5, SSR: 6 };
      const r = gradeRank[forged.tier] ?? 0;
      const isHighTier = r >= 3 || Boolean(forged.mythic);
      const omenClass = forged.mythic || r >= 5 ? 'tier-mythic' : (r >= 3 ? 'tier-gold' : (r >= 2 ? 'tier-purple' : 'tier-blue'));
      const remainCnt = uiState.bagCount || 0;
      runGachaTheater({
        introKicker: 'GEAR ALCHEMY FORGE · 상위 합성',
        introTitle: '고대 용광로에서 보스 장비 2점이 공명합니다…',
        introSub: isHighTier ? '강렬한 신화 변이 열기가 용광로를 뒤흔듭니다!!' : '마력 결정이 융합되어 상위 등급 전리품으로 재탄생합니다!',
        vesselSrc: './assets/gacha_altar_chest.png?v=9.4',
        omenClass,
        isHighTier,
        climaxKicker: forged.mythic ? 'MYTHIC MUTATION FORGED!!' : (isHighTier ? 'EPIC RELIC FORGED!!' : 'ALCHEMY COMPLETE!'),
        climaxTitle: `${forged.title} 연성!!`,
        climaxDesc: `고유 효과 <${forged.effName}> 및 ${forged.setName} 부여 완료!`,
        bestGrade: forged.tier,
        bestBadge: `${forged.tier}등급${forged.mythic ? ' · 신화변이' : ''} 연성`,
        bestArt: `./assets/${gMeta.icon}`,
        bestName: forged.title,
        bestRibbon: forged.mythic ? '신화변이 x1.58 대성공!!' : `전투력 CP ${Number(forged.cp).toLocaleString()}`,
        bestRibbonBg: forged.mythic ? 'linear-gradient(90deg,#db2777,#ca8a04)' : 'linear-gradient(90deg,#2563eb,#16a34a)',
        reportTitle: '장비 상위 합성 · 최종 연성 리포트',
        summaryText: `부위: ${gMeta.name} · 전투력 CP ${Number(forged.cp).toLocaleString()} · 세트: ${forged.setName}`,
        kpis: [
          { label: '연성 등급', val: `${forged.tier}${forged.mythic ? ' (신화)' : ''}` },
          { label: '장비 전투력', val: `CP ${Number(forged.cp).toLocaleString()}` },
          { label: '부여 옵션', val: `${(forged.subOpts || []).length}줄 + 고유효과` },
        ],
        singleWide: true,
        gridHtml: `
          <div class="pulled-pet-card sq-slot rar-${forged.tier}" style="width:100%;height:auto;padding:12px 10px;gap:5px;cursor:default;">
            <span class="slot-tier-tag">${forged.tier}등급 · ${escHtml(gMeta.name)}</span>
            <img class="pulled-art" src="./assets/${gMeta.icon}" style="width:56px;height:56px;" alt="" />
            <div class="game-stroke" style="font-size:13.5px;color:#fde047;text-align:center;">${escHtml(forged.title)}</div>
            <div style="font-size:11px;color:#e2e8f0;text-align:center;">${escHtml(forged.baseOpt)}</div>
            <div style="font-size:10.5px;color:#c084fc;text-align:center;">고유효과: &lt;${escHtml(forged.effName)}&gt; — ${escHtml(forged.effDesc)}</div>
            <span class="pulled-tag-ribbon game-stroke" style="background:${forged.mythic ? 'linear-gradient(90deg,#db2777,#ca8a04)' : '#059669'};">
              ${forged.mythic ? '신화 변이 x1.58 발현!' : `${escHtml(forged.setName)} 전리품 획득`}
            </span>
          </div>
        `,
        moreLabel: remainCnt >= 2 ? `연속 상위 합성 진행! (보유 ${remainCnt}개)` : null,
        onMore: remainCnt >= 2 ? triggerGearMergeCeremony : null,
      });
    }
  };

  body.querySelector('#btn-merge-gear')?.addEventListener('click', triggerGearMergeCeremony);
}

// 3.5) [맵·로비 v9.5] 그래픽 대륙 월드맵 + 돌다리 20단계 + 로비 펫 카드팩 한번에 까기 + 『무한의 탑』 명예 기록실!
function renderCampaignMapPage(body) {
  const cleared = uiState.clearedSerial || 0;
  const totalCards = uiState.totalCards || 0;
  const petCards = uiState.petCards || [0, 0, 0, 0, 0, 0, 0];
  const zm = ZONE_META[mapZoneSel] || ZONE_META[0];
  const tw = uiState.tower || {
    inRun: false, floor: 1, bestFloor: 0, bestTime: 0, bestKills: 0, runs: 0, claimableCnt: 0, milestones: [], history: [],
  };

  const modeSegHtml = `
    <div class="seg-bar" style="grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;">
      <button class="juicy-btn ${mapSubView === 'world' ? 'gold' : 'slate'} sm" data-map-view="world" style="padding:5px 2px;font-size:10.5px;min-width:0;white-space:nowrap;">
        <img class="ico-inline" src="./assets/zone_0.png" alt="" /> 월드맵
      </button>
      <button class="juicy-btn ${mapSubView === 'road' ? 'gold' : 'slate'} sm" data-map-view="road" style="padding:5px 2px;font-size:10.5px;min-width:0;white-space:nowrap;">
        <img class="ico-inline" src="./assets/stone_2.png?v=7" alt="" /> ${zm.code}존 돌다리
      </button>
      <button class="juicy-btn ${mapSubView === 'cards' ? 'gold' : (totalCards > 0 ? 'gem' : 'slate')} sm" data-map-view="cards" style="padding:5px 2px;font-size:10.5px;min-width:0;white-space:nowrap;position:relative;">
        <img class="ico-inline" src="./assets/cardpack_6.png?v=7" alt="" /> 카드(${totalCards})
      </button>
      <button class="juicy-btn ${mapSubView === 'tower' ? 'gold' : (tw.claimableCnt > 0 ? 'gem' : 'slate')} sm" data-map-view="tower" style="padding:5px 2px;font-size:10.5px;min-width:0;white-space:nowrap;position:relative;">
        <img class="ico-inline" src="./assets/tower_emblem.png?v=9.5" alt="" /> 무한의탑
      </button>
    </div>
  `;

  if (mapSubView === 'tower') {
    const msList = tw.milestones || [];
    const histList = tw.history || [];
    const isClimbingNow = Boolean(tw.inRun && uiState.mode === 7);

    body.innerHTML = `
      ${modeSegHtml}
      <div class="tower-hall-hero">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <span class="habby-pill stage game-stroke" style="font-size:10px;">INFINITE SURVIVAL TOWER</span>
          <span style="font-size:10.5px;color:#fde68a;font-weight:700;">
            ${tw.bestFloor > 0 ? `내 최고 도달 기록: ${tw.bestFloor}층` : '첫 등반 신기록에 도전하세요!'}
          </span>
        </div>

        <div class="tower-hall-top">
          <div class="tower-emblem-stage">
            <img src="./assets/tower_emblem.png?v=9.5" alt="무한의 탑" />
          </div>
          <div style="min-width:0;display:flex;flex-direction:column;gap:4px;">
            <div class="game-stroke" style="font-size:16px;color:#fde047;line-height:1.2;">무한의 탑 · 끝없는 시련</div>
            <div style="font-size:10.5px;color:#dbeafe;line-height:1.34;word-break:keep-all;">
              <b>1층</b>에서 출발해 <b>${(tw.floorMax || 12).toFixed(0)}초 생존</b>할 때마다 전투 중단 없이 자동으로 층수가 올라갑니다!
              층이 높아질수록 마물 물량과 공격력·체력이 기하급수로 강해집니다.
            </div>
          </div>
        </div>

        <div class="tower-hall-kpi-row">
          <div class="tower-hall-kpi">
            <span class="k">최고 도달</span>
            <span class="v">${tw.bestFloor > 0 ? `${tw.bestFloor}층` : '미기록'}</span>
          </div>
          <div class="tower-hall-kpi">
            <span class="k">최장 생존</span>
            <span class="v">${tw.bestTime > 0 ? `${tw.bestTime.toFixed(1)}s` : '0.0s'}</span>
          </div>
          <div class="tower-hall-kpi">
            <span class="k">최다 처치</span>
            <span class="v">${Number(tw.bestKills || 0).toLocaleString()}체</span>
          </div>
          <div class="tower-hall-kpi">
            <span class="k">누적 등반</span>
            <span class="v">${tw.runs || 0}회</span>
          </div>
        </div>

        ${isClimbingNow ? `
          <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:6px;">
            <button type="button" id="btn-resume-tower" class="juicy-btn green" style="font-size:12.5px;padding:8px 6px;">
              <img class="ico-inline" src="./assets/dk_ico_battle.png?v=9.1" alt="" /> 등반 중(${tw.floor}층) 복귀
            </button>
            <button type="button" id="btn-start-infinite-tower" class="juicy-btn gold" style="font-size:12.5px;padding:8px 6px;">
              <img class="ico-inline" src="./assets/dk_ico_tower.png?v=9.5" alt="" /> 1층 새로 출발
            </button>
          </div>
        ` : `
          <button type="button" id="btn-start-infinite-tower" class="juicy-btn gold" style="width:100%;font-size:14px;padding:9px 12px;">
            <img class="ico-md" src="./assets/dk_ico_tower.png?v=9.5" alt="" /> 1층부터 무한의 탑 등반 시작!
          </button>
        `}
      </div>

      <div class="tower-rule-strip">
        <div class="game-stroke" style="font-size:11.5px;color:#8ec5c9;margin-bottom:2px;">· 층별 자동 난이도 증폭 &amp; 수호보스 규칙</div>
        <div>• 매 층 승급: 생존 체력 회복 + 방벽 충전 + 골드 즉시 지급 (짝수 층 진화의 돌 보너스)</div>
        <div>• <b>5층마다</b> 봉인 펫 카드팩 + 수호장교 출현 · <b>10층마다</b> 초거대 층계 수호보스 강림 및 보스장비 드랍!</div>
      </div>

      <div class="tower-history-box">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="game-stroke" style="font-size:12px;color:#f3ead8;">· 최근 등반 기록 전당 (최대 8회 보존)</span>
          <span style="font-size:9.5px;color:#9ea099;">자동 영구 기록</span>
        </div>
        ${histList.length === 0 ? `
          <div style="padding:8px 6px;text-align:center;font-size:10.5px;color:#94a3b8;">
            아직 완료된 등반 기록이 없습니다. 1층부터 출격해 첫 최고 층수를 세워보세요!
          </div>
        ` : histList.map((h, i) => `
          <div class="tower-hist-row">
            <span style="color:${h.floor >= tw.bestFloor ? '#fde047' : '#e2e8f0'};font-weight:700;">
              #${i + 1} · ${h.floor}층 도달${h.floor >= tw.bestFloor ? ' (최고)' : ''}
            </span>
            <span style="color:#93c5fd;">생존 ${h.time.toFixed(1)}s · ${h.kills}처치</span>
            <span style="color:#a8a49c;font-size:9.5px;">Lv.${h.lv} ${escHtml(h.cls)}</span>
          </div>
        `).join('')}
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;padding:0 2px;">
        <span class="game-stroke" style="font-size:12.5px;color:#fde047;">· 최초 도달 층수 영구 업적 보상</span>
        <span style="font-size:10px;color:#93c5fd;">달성 즉시 크리스탈·진화석·카드팩 수령</span>
      </div>
      <div class="tower-ms-list">
        ${msList.map((m) => `
          <div class="tower-ms-card ${m.ready ? 'ms-ready' : ''} ${m.claimed ? 'ms-claimed' : ''}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
              <span class="game-stroke" style="font-size:12px;color:#fde047;">${m.floor}층 최초 돌파</span>
              <span style="font-size:9.5px;color:${m.claimed ? '#86efac' : (m.ready ? '#fef08a' : '#94a3b8')};font-weight:700;">
                ${m.claimed ? '달성완료' : `${Math.min(tw.bestFloor || 0, m.floor)}/${m.floor}층`}
              </span>
            </div>
            <div style="font-size:10px;color:#cbd5e1;line-height:1.28;">
              +${m.gems} 크리스탈 · 돌+${m.stones} · ${m.packZone}팩+2
            </div>
            <button type="button" class="juicy-btn ${m.ready ? 'green' : 'slate'} sm claim-tower-ms-btn" data-tmidx="${m.idx}" style="width:100%;padding:4px 6px;font-size:10.5px;">
              ${m.claimed ? '<img class="ico-inline" src="./assets/kit_2.png" alt="" /> 수령 완료' : (m.ready ? '업적 보상 수령!' : `${m.floor}층 도달 필요`)}
            </button>
          </div>
        `).join('')}
      </div>
    `;

    bindMapSegBar(body);
    body.querySelector('#btn-resume-tower')?.addEventListener('click', () => {
      switchTab('battle');
    });
    body.querySelector('#btn-start-infinite-tower')?.addEventListener('click', () => {
      wasm.sim_start_infinite_tower?.();
      camInitialized = false;
      playSfx('ult');
      syncUiSnapshot();
      saveProgress();
      switchTab('battle');
    });
    body.querySelectorAll('.claim-tower-ms-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        wasm.sim_claim_tower_milestone?.(Number(btn.dataset.tmidx));
        playSfx('jackpot_fanfare');
        syncUiSnapshot();
        saveProgress();
        updateHudAndMonitor(curFps, avgStepMs);
        renderFullPage();
      });
    });
    return;
  }

  if (mapSubView === 'world') {
    // 대륙 경로 연결 돌다리 징검점 (100% kit_0.png 스프라이트, SVG 0%)
    const routeDots = [];
    for (let i = 0; i < ZONE_META.length - 1; i++) {
      const a = ZONE_META[i];
      const b = ZONE_META[i + 1];
      const nextOpen = uiState.sandboxUnlock || (b.z * 20 + 1) <= cleared + 1;
      for (let s = 1; s <= 4; s++) {
        const t = s / 5;
        const px = a.wx + (b.wx - a.wx) * t;
        const py = a.wy + (b.wy - a.wy) * t;
        routeDots.push(
          `<img class="world-route-dot ${nextOpen ? '' : 'locked-dot'}" src="./assets/kit_0.png" style="left:${px.toFixed(1)}%;top:${py.toFixed(1)}%;" alt="" />`
        );
      }
    }

    const pinsHtml = ZONE_META.map((z) => {
      const zStart = z.z * 20 + 1;
      const zUnlocked = uiState.sandboxUnlock || zStart <= cleared + 1;
      const zDone = Math.max(0, Math.min(20, cleared - z.z * 20));
      const isCur = z.z === mapZoneSel;
      const boss20 = getStageBossId(z.z, 20);
      const pinArt = z.z >= 6 ? `./assets/boss_hd_${boss20}.png?v=9.4` : `./assets/cardpack_${z.z}.png?v=7`;
      return `
        <button class="world-zone-pin danger-${z.z} ${isCur ? 'current-zone' : ''} ${zUnlocked ? '' : 'locked-zone'}" data-world-zone="${z.z}" style="left:${z.wx}%;top:${z.wy}%;">
          <img class="pin-pack-ico" src="${pinArt}" alt="" />
          ${z.z >= 5 ? '<img src="./assets/shop_3.png" style="position:absolute;top:-6px;right:2px;width:15px;height:15px;object-fit:contain;" alt="" />' : ''}
          <div class="game-stroke" style="font-size:10.5px;color:#fff;white-space:nowrap;">${z.code}존 · ${z.shortName}</div>
          <span class="pin-danger-tag game-stroke">${z.dangerLabel}</span>
          <div style="font-size:8.5px;color:${zUnlocked ? '#fde68a' : '#94a3b8'};display:flex;align-items:center;gap:2px;">
            <img src="./assets/${!zUnlocked ? 'kit_1.png' : (zDone >= 20 ? 'kit_2.png' : 'stone_2.png?v=7')}" style="width:10px;height:10px;object-fit:contain;" alt="" />
            <span>${zUnlocked ? `${zDone}/20 · ${z.rec}` : `${z.rec}`}</span>
          </div>
        </button>
      `;
    }).join('');

    body.innerHTML = `
      ${modeSegHtml}
      <div id="world-map-vp" class="world-map-viewport">
        <div class="world-map-canvas">
          <div class="world-map-floating-hint game-stroke">
            <img src="./assets/kit_8.png" style="width:12px;height:12px;object-fit:contain;" alt="" />
            드래그 이동 · 조닝 터치 시 돌다리 열림 (${cleared}/140)
          </div>
          ${routeDots.join('')}
          ${pinsHtml}
        </div>
      </div>

      <div class="bottom-inspector" style="padding:7px 10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div style="display:flex;align-items:center;gap:7px;min-width:0;flex:1;">
            <img src="./assets/cardpack_${zm.z}.png?v=7" style="width:34px;height:34px;object-fit:contain;flex-shrink:0;" alt="" />
            <div style="min-width:0;flex:1;">
              <div class="game-stroke" style="font-size:12px;color:#fde047;line-height:1.25;word-break:keep-all;">${zm.title} (${zm.dangerLabel})</div>
              <div style="font-size:10px;color:#cbd5e1;font-family:'Pretendard',sans-serif;line-height:1.3;word-break:keep-all;">${escHtml(zm.conceptDesc)}</div>
            </div>
          </div>
          <div style="display:flex;gap:4px;flex-shrink:0;">
            ${totalCards > 0 ? `
              <button id="btn-world-open-cards" class="juicy-btn gem sm" style="padding:5px 7px;font-size:10.5px;white-space:nowrap;">
                까기(${totalCards})
              </button>
            ` : ''}
            <button id="btn-enter-zone-road" class="juicy-btn green sm" style="padding:5px 8px;font-size:11px;white-space:nowrap;">
              돌다리
            </button>
          </div>
        </div>
      </div>
    `;

    bindMapSegBar(body);
    body.querySelector('#btn-world-open-cards')?.addEventListener('click', () => {
      mapSubView = 'cards';
      playSfx('click');
      renderFullPage();
    });
    body.querySelector('#btn-enter-zone-road')?.addEventListener('click', () => {
      mapSubView = 'road';
      playSfx('click');
      renderFullPage();
    });

    const vp = body.querySelector('#world-map-vp');
    if (vp) {
      // 기본 스크롤을 현재 선택된 조닝 근처로 자연스럽게 맞춤 (초원/사막 남부 -> 북부 화산/균열 이동 체감!)
      const focusZ = ZONE_META[mapZoneSel] || ZONE_META[0];
      vp.scrollLeft = Math.max(0, (focusZ.wx / 100) * 460 - vp.clientWidth * 0.5);
      vp.scrollTop = Math.max(0, (focusZ.wy / 100) * 660 - vp.clientHeight * 0.55);

      let dragState = null;
      let movedDist = 0;
      vp.addEventListener('pointerdown', (e) => {
        dragState = { id: e.pointerId, sx: e.clientX, sy: e.clientY, sl: vp.scrollLeft, st: vp.scrollTop };
        movedDist = 0;
      });
      vp.addEventListener('pointermove', (e) => {
        if (!dragState || e.pointerId !== dragState.id) return;
        const dx = e.clientX - dragState.sx;
        const dy = e.clientY - dragState.sy;
        movedDist = Math.max(movedDist, Math.hypot(dx, dy));
        if (movedDist > 4) {
          vp.scrollLeft = dragState.sl - dx;
          vp.scrollTop = dragState.st - dy;
        }
      });
      const endDrag = () => { dragState = null; };
      vp.addEventListener('pointerup', endDrag);
      vp.addEventListener('pointercancel', endDrag);

      body.querySelectorAll('[data-world-zone]').forEach((pin) => {
        pin.addEventListener('click', (e) => {
          if (movedDist > 10) {
            e.preventDefault();
            return;
          }
          const zIdx = Number(pin.dataset.worldZone);
          mapZoneSel = zIdx;
          const frontierInZone = Math.max(1, Math.min(20, cleared - zIdx * 20 + 1));
          mapStageSel = frontierInZone;
          mapSubView = 'road';
          playSfx('click');
          renderFullPage();
        });
      });
    }
    return;
  }

  if (mapSubView === 'cards') {
    const pity = uiState.cardPity || 0;
    const pityPct = Math.min(100, Math.round((pity / 20) * 100));
    body.innerHTML = `
      ${modeSegHtml}
      <div class="card-shrine-banner">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;">
          <span class="game-stroke" style="font-size:15px;color:#fde047;">봉인 펫 카드팩 소환 제단</span>
          <span class="habby-pill stage game-stroke" style="font-size:10.5px;">보스·밀봉 천장 ${pity} / 20장</span>
        </div>
        <div style="font-size:11px;color:#e2e8f0;font-family:'Pretendard',sans-serif;line-height:1.35;word-break:keep-all;">
          스테이지 보스를 클리어해 모은 조닝별 펫 카드를 한 번에 개봉하세요! 중복 카드는 자동으로 1~5성 승급됩니다.
        </div>
        <div class="exp-bar-shell" style="height:22px;flex-shrink:0;">
          <div style="height:100%;width:${Math.max(8, pityPct)}%;background:linear-gradient(90deg,#38bdf8,#a855f7,#ec4899,#fde047);border-radius:999px;"></div>
          <div class="game-stroke" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:10px;color:#fff;padding:0 6px;">
            20장마다 상위 보스 & 밀봉 카드 100% 확정!
          </div>
        </div>
        <button id="btn-bulk-open-all" class="juicy-btn ${totalCards > 0 ? 'gem' : 'slate'}" style="width:100%;font-size:14px;padding:9px 10px;line-height:1.25;">
          <img class="ico-md" src="./assets/cardpack_6.png?v=7" alt="" />
          ${totalCards > 0 ? `모아둔 전 조닝 카드팩 한번에 다 까기!! (총 ${totalCards}장)` : '보유 카드팩 0장 — 보스를 클리어해 카드를 모아오세요!'}
        </button>
      </div>

      <div class="pack-grid-7">
        ${ZONE_META.map((z) => {
          const cnt = petCards[z.z] || 0;
          return `
            <div class="pack-card-box ${cnt > 0 ? 'has-cards' : ''}">
              <div style="display:flex;align-items:center;gap:9px;min-width:0;flex:1;">
                <img class="pack-art" src="./assets/cardpack_${z.z}.png?v=7" alt="" />
                <div style="min-width:0;flex:1;display:flex;flex-direction:column;gap:2px;">
                  <div class="game-stroke" style="font-size:12.5px;color:#fde047;line-height:1.25;word-break:keep-all;">[${z.code}존] ${z.packName}</div>
                  <div style="font-size:10.5px;color:${cnt > 0 ? '#4ade80' : '#94a3b8'};line-height:1.25;">보유 수량: <b>${cnt}장</b> · ${z.shortName}</div>
                </div>
              </div>
              <button class="juicy-btn ${cnt > 0 ? 'green' : 'slate'} sm open-zone-pack-btn" data-pz="${z.z}" style="padding:6px 10px;font-size:11px;flex-shrink:0;white-space:nowrap;">
                ${cnt > 0 ? `${cnt}장 전부 까기` : `${z.code}존 보스 드랍`}
              </button>
            </div>
          `;
        }).join('')}
      </div>

      <div class="bottom-inspector" style="padding:9px 11px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span class="game-stroke" style="font-size:13px;color:#f472b6;">크리스탈 신화 펫 카드 즉시 소환</span>
          <span style="font-size:10.5px;color:#fde68a;">최고 해금 [${uiState.highZone}존+] 상위 등급 확률업!</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1.35fr;gap:6px;">
          <button id="btn-prem-card-1" class="juicy-btn blue sm">
            <img class="ico-inline" src="./assets/ui_6.png" alt="" /> 1장 소환 (150젬)
          </button>
          <button id="btn-prem-card-10" class="juicy-btn gold sm">
            <img class="ico-inline" src="./assets/ui_6.png" alt="" /> 10연차 한번에 까기 (1,350젬)
          </button>
        </div>
      </div>
    `;

    bindMapSegBar(body);
    body.querySelector('#btn-bulk-open-all')?.addEventListener('click', () => {
      wasm.sim_open_pet_cards?.(255, 30);
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
    body.querySelectorAll('.open-zone-pack-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pz = Number(btn.dataset.pz);
        if ((petCards[pz] || 0) <= 0) {
          mapZoneSel = pz;
          mapStageSel = Math.max(1, Math.min(20, cleared - pz * 20 + 1));
          mapSubView = 'road';
          playSfx('click');
          renderFullPage();
          return;
        }
        wasm.sim_open_pet_cards?.(pz, 30);
        syncUiSnapshot();
        saveProgress();
        updateHudAndMonitor(curFps, avgStepMs);
        renderFullPage();
      });
    });
    body.querySelector('#btn-prem-card-1')?.addEventListener('click', () => {
      wasm.sim_open_premium_cards?.(0);
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
    body.querySelector('#btn-prem-card-10')?.addEventListener('click', () => {
      wasm.sim_open_premium_cards?.(1);
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
    return;
  }

  // ===== mapSubView === 'road': 조닝별 컨셉 배경 위 그래픽 '돌다리(Stepping-Stone)' 20단계 길 & 몬스터/난이도 상세 인스펙터 =====
  const selSerial = mapZoneSel * 20 + mapStageSel;
  const selUnlocked = uiState.sandboxUnlock || selSerial <= cleared + 1;
  const selCleared = selSerial <= cleared;
  const bossId = getStageBossId(mapZoneSel, mapStageSel);
  const bossSpec = uiState.catalog[bossId] || uiState.catalog[0];
  const recLv = calcStageRecLv(mapZoneSel, mapStageSel);
  const diffInfo = calcStageDifficultyInfo(recLv, uiState.lv || 1, mapZoneSel);
  const keyMobIds = getStageKeyMonsters(mapZoneSel, mapStageSel);
  const cardMin = 1 + (mapStageSel % 5 === 0 ? 1 : 0) + (mapStageSel === 20 ? 1 : 0);
  const cardMax = cardMin + 2;

  const stoneCoord = (st) => ({
    xPct: Math.round(50 + Math.sin((st - 1) * 0.72) * 28),
    yPx: 1048 - (st - 1) * 51,
  });

  const bridgePebbles = [];
  for (let st = 1; st < 20; st++) {
    const p1 = stoneCoord(st);
    const p2 = stoneCoord(st + 1);
    const nextOpen = uiState.sandboxUnlock || (mapZoneSel * 20 + st + 1) <= cleared + 1;
    for (const t of [0.35, 0.68]) {
      const bx = p1.xPct + (p2.xPct - p1.xPct) * t;
      const by = p1.yPx + (p2.yPx - p1.yPx) * t;
      bridgePebbles.push(
        `<img class="stone-bridge-pebble ${nextOpen ? '' : 'locked-pebble'}" src="./assets/stone_1.png?v=7" style="left:${bx.toFixed(1)}%;top:${Math.round(by)}px;" alt="" />`
      );
    }
  }

  const stonesHtml = Array.from({ length: 20 }, (_, i) => {
    const st = i + 1;
    const ser = mapZoneSel * 20 + st;
    const isCleared = ser <= cleared;
    const isFrontier = !isCleared && ser === cleared + 1;
    const isUnlocked = uiState.sandboxUnlock || isCleared || isFrontier;
    const isBoss = st % 5 === 0;
    const isSelected = st === mapStageSel;
    const pos = stoneCoord(st);

    let stoneIdx = 0;
    if (st === 20) stoneIdx = 4;
    else if (st % 5 === 0) stoneIdx = 3;
    else if (!isUnlocked) stoneIdx = 0;
    else if (isFrontier) stoneIdx = 2;
    else if (isCleared) stoneIdx = 1;
    else stoneIdx = 2;

    const stBossId = getStageBossId(mapZoneSel, st);
    const stBossArt = BOSS_HD_SET.has(stBossId) ? `./assets/boss_hd_${stBossId}.png?v=9.4` : `./assets/pet_${stBossId}.png?v=7`;
    const topActorHtml = isSelected
      ? `<img class="stone-top-actor" src="./assets/class_${uiState.playerClass}.png?v=7" alt="" />`
      : (isBoss ? `<img class="stone-top-actor" src="${stBossArt}" style="${isUnlocked ? '' : 'filter:brightness(0.55);'}" alt="" />` : '');
    const cornerBadge = isCleared
      ? '<img class="stone-corner-ico" src="./assets/kit_2.png" alt="" />'
      : (!isUnlocked ? '<img class="stone-corner-ico" src="./assets/kit_1.png" alt="" />' : '');

    return `
      <button class="stepping-stone-node ${isBoss ? 'boss-stone' : ''} ${isSelected ? 'selected-stone' : ''}" data-mst="${st}" style="left:${pos.xPct}%;top:${pos.yPx}px;">
        ${topActorHtml}
        <img class="stone-plat-img" src="./assets/stone_${stoneIdx}.png?v=7" style="${!isUnlocked && isBoss ? 'filter:grayscale(0.65) brightness(0.75);' : ''}" alt="" />
        ${cornerBadge}
        <span class="stone-num-pill game-stroke">${zm.code}-${st}${st === 20 ? ' 군주' : (isBoss ? ' 보스' : '')}</span>
      </button>
    `;
  }).join('');

  body.innerHTML = `
    ${modeSegHtml}
    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
      <button id="btn-back-worldmap" class="juicy-btn blue sm" style="padding:4px 9px;font-size:11.5px;">
        <img class="ico-inline" src="./assets/zone_0.png" alt="" /> 대륙 월드맵
      </button>
      <div class="game-stroke" style="font-size:13.5px;color:#fde047;text-align:right;">
        ${zm.title} <span style="font-size:11px;color:#fda4af;">(${zm.dangerLabel})</span>
      </div>
    </div>

    <div id="stone-road-vp" class="stone-road-viewport" style="background-image:url('./assets/road_bg_${zm.z}.jpg?v=7');">
      <div class="stone-road-canvas">
        <div class="stone-road-shade"></div>
        ${bridgePebbles.join('')}
        ${stonesHtml}
      </div>
    </div>

    <div class="bottom-inspector" style="padding:7px 9px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:5px;">
        <div class="game-stroke" style="font-size:12.5px;color:#fde047;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
          [${zm.code}-${mapStageSel}] ${mapStageSel === 20 ? '조닝 최종 군주 제단' : (mapStageSel % 5 === 0 ? '중간 보스 수호석' : '돌다리 돌파 전장')}
          <span style="font-size:10.5px;color:#93c5fd;">(권장 Lv.${recLv})</span>
        </div>
        <span class="habby-pill game-stroke" style="font-size:10px;padding:1px 6px;border-color:${diffInfo.color};color:${diffInfo.color};">
          ${diffInfo.tag}
        </span>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(13,19,34,0.88);border:1.5px solid var(--ink);border-radius:11px;padding:4px 7px;margin-bottom:5px;">
        <div style="display:flex;align-items:center;gap:6px;min-width:0;flex:1;">
          <div class="sq-slot rar-${bossSpec.grade}" style="width:34px;height:34px;flex-shrink:0;cursor:default;">
            <img class="slot-art" src="./assets/${BOSS_HD_SET.has(bossId) ? `boss_hd_${bossId}.png?v=9.4` : `pet_${bossId}.png?v=7`}" style="width:27px;height:27px;" alt="" />
          </div>
          <div style="min-width:0;flex:1;">
            <div style="font-size:10px;color:#f472b6;line-height:1.25;word-break:keep-all;">수호 보스 · ${escHtml(bossSpec.name)} (${escHtml(bossSpec.skill)})</div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-top:2px;">
              <span style="font-size:9px;color:#93c5fd;white-space:nowrap;">야생 출몰 몬스터:</span>
              <div style="display:flex;gap:3px;align-items:center;">
                ${[0, 1, 2, 3].map((k) => {
                  const mid = (mapZoneSel * 4 + k) % 32;
                  return `<img src="./assets/mob_wild_${mid}.png?v=9.4" title="${escHtml(WILD_MOB_NAMES[mid] || '야생 몬스터')}" style="width:21px;height:21px;object-fit:contain;background:rgba(30,41,59,0.85);border:1px solid #475569;border-radius:5px;padding:1px;" alt="" />`;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;gap:2px;background:rgba(88,28,135,0.48);border:1.5px solid #fde047;border-radius:9px;padding:3px 6px;flex-shrink:0;">
          <div style="display:flex;align-items:center;gap:2px;">
            <img src="./assets/ui_12.png" style="width:16px;height:16px;object-fit:contain;" alt="" />
            <img src="./assets/cardpack_${zm.z}.png?v=7" style="width:18px;height:18px;object-fit:contain;" alt="" />
          </div>
          <span class="game-stroke" style="font-size:8.5px;color:#fde047;">보스장비+${cardMin}~${cardMax}팩</span>
        </div>
      </div>

      <button id="btn-launch-stage" class="juicy-btn ${selUnlocked ? 'green' : 'slate'}" style="width:100%;font-size:13px;padding:6px 10px;">
        <img class="ico-inline" src="./assets/${selUnlocked ? 'ui_2.png' : 'kit_1.png'}" alt="" />
        ${selUnlocked ? `[${zm.code}-${mapStageSel}] 돌다리 출격! (${selCleared ? '카드 파밍' : '첫 클리어 +1장'})` : `선행 돌다리 클리어 시 [${zm.code}-${mapStageSel}] 해금`}
      </button>
    </div>
  `;

  bindMapSegBar(body);
  const roadVp = body.querySelector('#stone-road-vp');
  if (roadVp) {
    const selPos = stoneCoord(mapStageSel);
    roadVp.scrollTop = Math.max(0, selPos.yPx - roadVp.clientHeight * 0.52);
  }

  body.querySelector('#btn-back-worldmap')?.addEventListener('click', () => {
    mapSubView = 'world';
    playSfx('click');
    renderFullPage();
  });

  body.querySelectorAll('[data-mst]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mapStageSel = Number(btn.dataset.mst);
      playSfx('click');
      renderFullPage();
    });
  });

  body.querySelector('#btn-launch-stage')?.addEventListener('click', () => {
    if (!selUnlocked) {
      playSfx('click');
      showToast('이전 돌다리 스테이지 보스를 먼저 클리어해 해금하세요!');
      return;
    }
    wasm.sim_set_zone_stage(mapZoneSel, mapStageSel);
    camInitialized = false;
    syncUiSnapshot();
    saveProgress();
    switchTab('battle');
  });
}

function bindMapSegBar(body) {
  body.querySelectorAll('[data-map-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mapSubView = btn.dataset.mapView;
      playSfx('click');
      renderFullPage();
    });
  });
}

// 4) [도감100·유저거래] 풀사이즈 페이지: 컬렉션 업적 + 100종 도감(치트 제거·서식지 안내) + 유저 거래소·월드보스
function renderPokedexWorldPage(body) {
  if (pokedexSubTab === 'zones') pokedexSubTab = 'dex';
  const segHtml = `
    <div class="seg-bar" style="grid-template-columns:repeat(2,minmax(0,1fr));">
      <button class="juicy-btn ${pokedexSubTab === 'dex' ? 'gold' : 'slate'} sm" data-dex-sub="dex" style="min-width:0;padding:6px 6px;">100종 도감·업적 (${uiState.pokedexCount}/100)</button>
      <button class="juicy-btn ${pokedexSubTab === 'market' ? 'gold' : 'slate'} sm" data-dex-sub="market" style="min-width:0;padding:6px 6px;">거래소 · 보관함 · 보스</button>
    </div>
  `;

  if (pokedexSubTab === 'dex') {
    const grades = ['ALL', 'D', 'C', 'B', 'A', 'S', 'SR', 'SSR'];
    const filtered = dexGradeFilter === 'ALL'
      ? uiState.catalog
      : uiState.catalog.filter((c) => c.grade === dexGradeFilter);
    const sp = uiState.catalog[selectedDexId] || filtered[0] || uiState.catalog[0];

    const colls = uiState.shop?.collections || [];
    const nextColl = colls.find((c) => !c.claimed) || colls[colls.length - 1];
    const collReady = nextColl && !nextColl.claimed && nextColl.cur >= nextColl.req;

    const isBossEntry = BOSS_HD_SET.has(sp.id);
    const spArtSrc = isBossEntry ? `./assets/boss_hd_${sp.id}.png?v=9.4` : `./assets/pet_${sp.id}.png?v=7`;
    const habitatZoneIdx = Math.max(0, ZONE_META.findIndex((zm) => zm.pool.includes(sp.id)));
    const habitatMeta = ZONE_META[habitatZoneIdx] || ZONE_META[0];
    const activePetsNow = uiState.activePets || [];
    const slotUnlockedNow = uiState.slotUnlocked || [true, false, false];

    body.innerHTML = `
      ${segHtml}
      ${nextColl ? `
        <div class="stat-up-row" style="padding:6px 10px;background:rgba(30,41,72,0.9);">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            <img src="./assets/shop_13.png" style="width:28px;height:28px;object-fit:contain;" alt="" />
            <div style="min-width:0;">
              <div class="game-stroke" style="font-size:12px;color:#fde047;">${escHtml(nextColl.title)} (${nextColl.cur}/${nextColl.req}종)</div>
              <div style="font-size:10px;color:#93c5fd;font-family:'Pretendard',sans-serif;">영구 공+${nextColl.atkPct}% · 카드운+${nextColl.capPct}% · +${nextColl.gems} 크리스탈</div>
            </div>
          </div>
          <button id="btn-claim-coll" class="juicy-btn ${collReady ? 'green' : 'slate'} sm" data-cidx="${nextColl.idx}" style="white-space:nowrap;">
            ${nextColl.claimed ? '전구간 달성' : (collReady ? '보상 수령!' : '수집 중')}
          </button>
        </div>
      ` : ''}
      <div style="display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:3px;flex-shrink:0;">
        ${grades.map((g) => `
          <button class="juicy-btn ${dexGradeFilter === g ? 'blue' : 'slate'} sm dex-flt-btn" data-g="${g}" style="min-width:0;padding:4px 1px;font-size:10.5px;">
            ${g === 'ALL' ? '전체' : g}
          </button>
        `).join('')}
      </div>
      <div class="dex-grid-4" style="flex:1;min-height:0;overflow-y:auto;align-content:start;padding:4px 2px;">
        ${filtered.map((c) => {
          const cIsBoss = BOSS_HD_SET.has(c.id);
          const cArt = cIsBoss ? `./assets/boss_hd_${c.id}.png?v=9.4` : `./assets/pet_${c.id}.png?v=7`;
          return `
            <div class="dex-tile sq-slot rar-${c.grade} ${c.id === selectedDexId ? 'selected' : ''}" data-dex-id="${c.id}" style="width:100%;height:auto;">
              <span class="slot-tier-tag">${cIsBoss ? `${c.grade}보스` : `#${c.id + 1}`}</span>
              <img class="pet-art" src="${cArt}" style="${c.caught ? '' : 'filter:brightness(0.45) grayscale(0.55);'}" alt="" />
              ${c.caught ? '<img src="./assets/kit_2.png" style="position:absolute;bottom:3px;right:3px;width:17px;height:17px;" alt="" />' : ''}
            </div>
          `;
        }).join('')}
      </div>
      <div class="bottom-inspector">
        <div style="display:flex;gap:10px;align-items:center;">
          <div class="sq-slot rar-${sp.grade}" style="width:54px;height:54px;flex-shrink:0;cursor:default;">
            <img class="slot-art" src="${spArtSrc}" alt="" />
          </div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:10.5px;color:${isBossEntry ? '#fda4af' : '#67e8f9'};font-family:'Pretendard',sans-serif;">
              [${sp.grade}등급${isBossEntry ? ' · 거대 보스 전용' : ' · 동행 펫'}] ${escHtml(sp.role)} · ${escHtml(sp.elem)} · 출현: ${habitatMeta.code}존
            </div>
            <div class="game-stroke" style="font-size:14.5px;color:#fde047;">#${String(sp.id + 1).padStart(3, '0')} ${escHtml(sp.name)} — ${escHtml(sp.skill)}</div>
            <div style="font-size:11px;color:#e2e8f0;font-family:'Pretendard',sans-serif;line-height:1.3;">${escHtml(sp.desc)}</div>
          </div>
        </div>
        ${isBossEntry ? `
          <button id="btn-dex-go-habitat" class="juicy-btn red sm" data-hz="${habitatZoneIdx}" style="width:100%;margin-top:8px;">
            <img class="ico-inline" src="./assets/dk_ico_boss.png?v=9" alt="" />
            보스전 전용 군주 — [${habitatMeta.title}] 토벌 전장 이동
          </button>
        ` : (sp.caught ? `
          <div style="margin-top:8px;display:flex;flex-direction:column;gap:4px;">
            <div style="font-size:10px;color:#86efac;display:flex;justify-content:space-between;align-items:center;">
              <span style="display:inline-flex;align-items:center;gap:4px;"><img class="ico-inline" src="./assets/kit_2.png" alt="" /> 도감 등록 완료 — 원하는 출전 슬롯에 1클릭 즉시 배치</span>
              <span style="color:#fde68a;">최고 성급 개체 우선 출전</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;">
              ${[0, 1, 2].map((sIdx) => {
                const isEqHere = activePetsNow[sIdx] && activePetsNow[sIdx].species === sp.id;
                const isOpen = Boolean(slotUnlockedNow[sIdx]);
                const reqLv = sIdx === 1 ? 10 : 20;
                const btnCls = isEqHere ? 'gold' : (isOpen ? 'green' : 'slate');
                const lbl = isEqHere
                  ? `<img class="ico-inline" src="./assets/kit_2.png" alt="" /> 슬롯 ${sIdx + 1} 출전중`
                  : (isOpen ? `슬롯 ${sIdx + 1} 배치` : `슬롯 ${sIdx + 1} (Lv.${reqLv})`);
                return `<button type="button" class="juicy-btn ${btnCls} sm" data-dex-deploy-slot="${sIdx}" data-slot-open="${isOpen ? '1' : '0'}" data-req-lv="${reqLv}" style="min-width:0;padding:5px 4px;font-size:10.5px;">${lbl}</button>`;
              }).join('')}
            </div>
          </div>
        ` : `
          <button id="btn-dex-go-habitat" class="juicy-btn blue sm" data-hz="${habitatZoneIdx}" style="width:100%;margin-top:8px;">
            <img class="ico-inline" src="./assets/cardpack_${habitatZoneIdx}.png?v=7" alt="" />
            서식지 [${habitatMeta.title}] 돌다리 보스 카드팩 파밍 이동
          </button>
        `)}
      </div>
    `;

    bindDexSubBar(body);
    body.querySelector('#btn-claim-coll')?.addEventListener('click', (e) => {
      wasm.sim_claim_collection?.(Number(e.currentTarget.dataset.cidx));
      playSfx('levelup');
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
    body.querySelectorAll('.dex-flt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        dexGradeFilter = btn.dataset.g;
        const nextFirst = dexGradeFilter === 'ALL' ? uiState.catalog[0] : uiState.catalog.find((c) => c.grade === dexGradeFilter);
        if (nextFirst) selectedDexId = nextFirst.id;
        playSfx('click');
        renderFullPage();
      });
    });
    body.querySelectorAll('[data-dex-id]').forEach((el) => {
      el.addEventListener('click', () => {
        selectedDexId = Number(el.dataset.dexId);
        playSfx('click');
        renderFullPage();
      });
    });
    body.querySelectorAll('[data-dex-deploy-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sIdx = Number(btn.dataset.dexDeploySlot);
        if (btn.dataset.slotOpen !== '1') {
          playSfx('click');
          showToast(`Lv.${btn.dataset.reqLv} 달성 시 슬롯 ${sIdx + 1}이 해금됩니다!`);
          return;
        }
        selectedPetSlot = sIdx;
        if (wasm.sim_equip_species_from_dex) {
          wasm.sim_equip_species_from_dex(sp.id, sIdx);
        }
        playSfx('merge');
        syncUiSnapshot();
        saveProgress();
        updateHudAndMonitor(curFps, avgStepMs);
        renderFullPage();
      });
    });
    body.querySelector('#btn-dex-go-habitat')?.addEventListener('click', (e) => {
      mapZoneSel = Number(e.currentTarget.dataset.hz);
      mapStageSel = 1;
      mapSubView = 'road';
      switchTab('map');
    });
  } else {
    const wbUnlocked = uiState.lv >= 30;
    const list = uiState.storagePets || [];
    const marketList = uiState.shop?.market || [];
    body.innerHTML = `
      ${segHtml}
      <div style="background:rgba(15,23,42,0.84);border:2.5px solid var(--ink);border-radius:16px;padding:8px 10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span class="game-stroke" style="font-size:13px;color:#fde047;">
            <img class="ico-inline" src="./assets/shop_14.png" alt="" /> 실시간 조련사 밀봉 펫 카드 거래소
          </span>
          <span style="font-size:10.5px;color:#93c5fd;">카드팩 밀봉 개체 직거래</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">
          ${marketList.map((m) => `
            <div style="min-width:0;background:#11192d;border:2px solid var(--ink);border-radius:12px;padding:7px 7px;display:flex;flex-direction:column;justify-content:space-between;gap:5px;">
              <div style="display:flex;align-items:center;gap:6px;min-width:0;">
                <img src="./assets/pet_${m.species}.png?v=7" style="width:30px;height:30px;object-fit:contain;flex-shrink:0;" alt="" />
                <div style="min-width:0;flex:1;">
                  <div class="game-stroke" style="font-size:11px;color:#fff;line-height:1.25;word-break:keep-all;">[${m.grade}] ${escHtml(m.name)} ${m.stage}성</div>
                  <div style="font-size:9.5px;color:#94a3b8;line-height:1.25;word-break:keep-all;">판매자: ${escHtml(m.seller)}</div>
                </div>
              </div>
              <button class="juicy-btn ${m.sold ? 'slate' : 'gem'} sm mkt-buy-btn" data-midx="${m.idx}" style="width:100%;min-width:0;padding:4px 4px;font-size:10.5px;">
                ${m.sold ? '판매 완료' : `<img class="ico-inline" src="./assets/ui_6.png" alt="" /> ${m.price} 낙찰구입`}
              </button>
            </div>
          `).join('')}
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="game-stroke" style="font-size:13px;">내 펫 보관함 (${list.length}마리 · 수수료 10% 정산)</span>
      </div>
      <div class="storage-scroll-box" style="display:flex;flex-direction:column;gap:6px;max-height:190px;overflow-y:auto;">
        ${list.length === 0 ? `
          <div class="stat-up-row" style="justify-content:center;padding:14px;color:#94a3b8;font-size:11.5px;">
            보관 중인 펫이 없습니다. 로비 [카드까기]에서 펫 카드팩을 한번에 개봉해 보세요!
          </div>
        ` : list.map((p) => `
          <div class="stat-up-row" style="padding:6px 9px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <div class="sq-slot rar-${p.grade}" style="width:44px;height:44px;cursor:default;">
                <img class="slot-art" src="./assets/pet_${p.species}.png?v=7" style="width:34px;height:34px;" alt="" />
              </div>
              <div>
                <div class="game-stroke" style="font-size:12.5px;">[${p.grade}] ${escHtml(p.name)} ${p.stage}성</div>
                <div style="font-size:10px;color:${p.tradeable ? '#4ade80' : '#94a3b8'};font-family:'Pretendard',sans-serif;">
                  ${p.tradeable ? '카드팩 밀봉 [거래가능]' : '일반 개봉 [귀속]'}
                </div>
              </div>
            </div>
            <div style="display:flex;gap:4px;">
              <button class="juicy-btn blue sm st-equip-btn" data-idx="${p.idx}">슬롯${selectedPetSlot + 1} 장착</button>
              ${p.tradeable ? `<button class="juicy-btn gem sm st-sell-btn" data-idx="${p.idx}">+${Math.round(p.marketGems * 0.9)} 매각</button>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="bottom-inspector">
        <div style="display:flex;align-items:center;gap:10px;">
          <img src="./assets/boss_hd_98.png?v=9.4" style="width:48px;height:48px;object-fit:contain;" alt="" />
          <div style="flex:1;">
            <div class="game-stroke" style="font-size:14px;color:#fde047;">월드 보스 레이드: 일식의 마룡왕 바하무트</div>
            <div style="font-size:11px;color:#cbd5e1;font-family:'Pretendard',sans-serif;">최고 누적 피해: ${Number(uiState.bestWbDmg).toLocaleString()} · 5성 진화의 돌 대량 획득</div>
          </div>
        </div>
        <button id="btn-go-wb" class="juicy-btn ${wbUnlocked ? 'red' : 'slate'} sm" style="width:100%;margin-top:7px;">
          <img class="ico-inline" src="./assets/${wbUnlocked ? 'zone_8.png' : 'kit_1.png'}" alt="" />
          ${wbUnlocked ? '월드 보스 콜로세움 즉시 출격!' : 'Lv.30 달성 시 월드 보스 해금'}
        </button>
        <button id="btn-dex-go-tower" class="juicy-btn gold sm" style="width:100%;margin-top:6px;">
          <img class="ico-inline" src="./assets/dk_ico_tower.png?v=9.5" alt="" />
          무한의 탑 최고 층수 도전 (최고 ${uiState.tower?.bestFloor || 0}층)
        </button>
      </div>
    `;

    bindDexSubBar(body);
    body.querySelectorAll('.mkt-buy-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const midx = Number(btn.dataset.midx);
        const offer = (uiState.shop?.market || []).find((m) => m.idx === midx);
        const prevGems = uiState.gems || 0;
        wasm.sim_buy_market?.(midx);
        playSfx('merge');
        syncUiSnapshot();
        saveProgress();
        updateHudAndMonitor(curFps, avgStepMs);
        renderFullPage();
        if (offer && !offer.sold && (uiState.gems || 0) < prevGems) {
          const gradeRank = { D: 0, C: 1, B: 2, A: 3, S: 4, SR: 5, SSR: 6 };
          const r = gradeRank[offer.grade] ?? 0;
          const isHighTier = r >= 3;
          runGachaTheater({
            introKicker: 'CRYSTAL SEALED CONTRACT · 젬 펫 영입',
            introTitle: '크리스탈 계약 인장이 두근거리며 개봉됩니다…',
            introSub: `[${offer.grade}등급] 밀봉 펫 계약서가 눈부신 빛을 뿜어냅니다!`,
            vesselSrc: './assets/gacha_altar_chest.png?v=9.4',
            omenClass: r >= 5 ? 'tier-mythic' : (r >= 3 ? 'tier-gold' : 'tier-purple'),
            isHighTier,
            climaxKicker: isHighTier ? 'HIGH-GRADE CONTRACT SEALED!!' : 'COMPANION ACQUIRED!',
            climaxTitle: `[${offer.grade}등급] ${offer.name} (${offer.stage}성) 계약 성사!!`,
            climaxDesc: '보관함 및 도감에 즉시 등록되었습니다!',
            bestGrade: offer.grade,
            bestBadge: `${offer.grade}등급 · ${offer.stage}성 영입`,
            bestArt: `./assets/pet_${offer.species}.png?v=7`,
            bestName: `${offer.name} (${offer.stage}성)`,
            bestRibbon: `${offer.price} 크리스탈 낙찰 성공!`,
            bestRibbonBg: 'linear-gradient(90deg,#db2777,#7e22ce)',
            reportTitle: '크리스탈 펫 영입 · 최종 계약 리포트',
            summaryText: `판매자 ${offer.seller} · 소모 크리스탈 ${offer.price}개 · 내 펫 보관함 즉시 합류`,
            kpis: [
              { label: '영입 등급', val: `${offer.grade}등급` },
              { label: '초기 성급', val: `${offer.stage}성` },
              { label: '계약 비용', val: `${offer.price} 젬` },
            ],
            singleWide: true,
            gridHtml: `
              <div class="pulled-pet-card sq-slot rar-${offer.grade}" style="width:100%;height:auto;padding:12px 10px;gap:5px;cursor:default;">
                <span class="slot-tier-tag">${offer.grade}등급 · ${offer.stage}성</span>
                <img class="pulled-art" src="./assets/pet_${offer.species}.png?v=7" style="width:64px;height:64px;" alt="" />
                <div class="game-stroke" style="font-size:14px;color:#fde047;">${escHtml(offer.name)}</div>
                <span class="pulled-tag-ribbon game-stroke" style="background:linear-gradient(90deg,#16a34a,#059669);">슬롯 1 즉시 출전 가능!</span>
              </div>
            `,
            moreLabel: '슬롯 1에 즉시 배치하기!',
            onMore: () => {
              wasm?.sim_equip_species_from_dex?.(offer.species, 0);
              clearGachaTimers();
              document.getElementById('card-reveal-overlay')?.classList.add('hidden');
              syncUiSnapshot();
              saveProgress();
              updateHudAndMonitor(curFps, avgStepMs);
              renderFullPage();
            },
          });
        }
      });
    });
    body.querySelectorAll('.st-equip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        wasm.sim_equip_storage_pet(Number(btn.dataset.idx), selectedPetSlot);
        playSfx('click');
        syncUiSnapshot();
        saveProgress();
        updateHudAndMonitor(curFps, avgStepMs);
        renderFullPage();
      });
    });
    body.querySelectorAll('.st-sell-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        wasm.sim_sell_tradeable_pet(Number(btn.dataset.idx));
        playSfx('merge');
        syncUiSnapshot();
        saveProgress();
        updateHudAndMonitor(curFps, avgStepMs);
        renderFullPage();
      });
    });
    body.querySelector('#btn-go-wb')?.addEventListener('click', () => {
      wasm.sim_start_world_boss();
      syncUiSnapshot();
      if (uiState.mode === 3) {
        camInitialized = false;
        switchTab('battle');
      } else {
        renderFullPage();
      }
    });
    body.querySelector('#btn-dex-go-tower')?.addEventListener('click', () => {
      mapSubView = 'tower';
      switchTab('map');
    });
  }
}

// 5) [상점 · 시즌패스 · 일일미션] 전용 상용화 BM & 리텐션 풀페이지
function renderShopPage(body) {
  const sh = uiState.shop || { pity: 0, dailyFree: false, passExp: 0, passTier: 1, passPrem: false, passClaimable: false, missions: [] };
  const segHtml = `
    <div class="seg-bar" style="grid-template-columns:repeat(3,minmax(0,1fr));">
      <button class="juicy-btn ${shopSubTab === 'supply' ? 'gold' : 'slate'} sm" data-shop-sub="supply" style="min-width:0;padding:6px 4px;">보급 · 천장상자</button>
      <button class="juicy-btn ${shopSubTab === 'pass' ? 'gold' : 'slate'} sm" data-shop-sub="pass" style="min-width:0;padding:6px 4px;">서바이버 패스</button>
      <button class="juicy-btn ${shopSubTab === 'mission' ? 'gold' : 'slate'} sm" data-shop-sub="mission" style="min-width:0;padding:6px 4px;">일일미션 5종</button>
    </div>
  `;

  if (shopSubTab === 'supply') {
    const pityPct = Math.min(100, Math.round((sh.pity / 10) * 100));
    body.innerHTML = `
      ${segHtml}
      <div class="stat-up-row" style="background:linear-gradient(90deg,rgba(190,24,93,0.45),rgba(30,41,72,0.9));border-color:#fde047;">
        <div style="display:flex;align-items:center;gap:10px;">
          <img src="./assets/shop_6.png" style="width:44px;height:44px;object-fit:contain;" alt="" />
          <div>
            <div class="game-stroke" style="font-size:14.5px;color:#fde047;">오늘의 무료 조련사 보급품</div>
            <div style="font-size:11px;color:#e2e8f0;font-family:'Pretendard',sans-serif;">+150 크리스탈 · +5,000 골드 · 조닝 펫 카드팩 +3장</div>
          </div>
        </div>
        <button id="btn-daily-free" class="juicy-btn ${sh.dailyFree ? 'green' : 'slate'} sm">
          ${sh.dailyFree ? '무료 수령!' : '수령 완료'}
        </button>
      </div>

      <div style="background:rgba(15,23,42,0.88);border:2.5px solid var(--ink);border-radius:18px;padding:10px 11px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
          <span class="game-stroke" style="font-size:13.5px;color:#f472b6;">신화 변이 장비 & 상위존 카드팩 천장 보급</span>
          <span class="habby-pill stage game-stroke" style="font-size:11px;">확정 천장 ${sh.pity} / 10회</span>
        </div>
        <div class="exp-bar-shell" style="height:20px;margin-bottom:9px;">
          <div style="height:100%;width:${Math.max(8, pityPct)}%;background:linear-gradient(90deg,#2563eb,#9333ea,#db2777);border-radius:999px;"></div>
          <div class="game-stroke" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:11px;color:#fde047;">
            10회마다 [신화 변이 장비 + 상위존 카드팩] 확정!
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
          <div style="min-width:0;background:#131d35;border:2px solid #64748b;border-radius:15px;padding:8px 5px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:4px;">
            <img src="./assets/shop_4.png" style="width:46px;height:46px;object-fit:contain;" alt="" />
            <div class="game-stroke" style="font-size:11.5px;">골드 성장 상자</div>
            <div style="font-size:9.5px;color:#cbd5e1;line-height:1.25;">진화의돌+3 · 팩+2</div>
            <button class="juicy-btn gold sm open-chest-btn" data-ck="0" style="width:100%;font-size:10.5px;padding:5px 4px;">3,500 G</button>
          </div>
          <div style="min-width:0;background:#1e1b4b;border:2px solid #c084fc;border-radius:15px;padding:8px 5px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:4px;">
            <img src="./assets/shop_5.png" style="width:46px;height:46px;object-fit:contain;" alt="" />
            <div class="game-stroke" style="font-size:11.5px;color:#e9d5ff;">보스 성물함 1회</div>
            <div style="font-size:9.5px;color:#cbd5e1;line-height:1.25;">상위 보스유물 · 천장+1</div>
            <button class="juicy-btn blue sm open-chest-btn" data-ck="1" style="width:100%;font-size:10.5px;padding:5px 4px;">120 크리스탈</button>
          </div>
          <div style="min-width:0;background:linear-gradient(180deg,#581c87,#1e1b4b);border:2.5px solid #fde047;border-radius:15px;padding:8px 5px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:4px;">
            <img src="./assets/shop_5.png" style="width:46px;height:46px;object-fit:contain;filter:drop-shadow(0 0 8px rgba(250,204,21,0.7));" alt="" />
            <div class="game-stroke" style="font-size:11.5px;color:#fde047;">성물함 10연차</div>
            <div style="font-size:9.5px;color:#fde68a;line-height:1.25;">10%할인 · 신화 확정!</div>
            <button class="juicy-btn gem sm open-chest-btn" data-ck="2" style="width:100%;font-size:10.5px;padding:5px 4px;">1,080 크리스탈</button>
          </div>
        </div>
      </div>

      <div class="bottom-inspector">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;gap:4px;">
          <span class="game-stroke" style="font-size:13px;color:#67e8f9;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">조닝별 봉인 펫 카드팩 직영 패키지</span>
          <button id="btn-shop-go-cards" class="juicy-btn gem sm" style="flex-shrink:0;padding:3px 7px;font-size:10px;">
            카드소환소 (${uiState.totalCards || 0}장)
          </button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
          <button class="juicy-btn slate sm buy-ball-btn" data-bt="0" style="min-width:0;padding:6px 4px;display:flex;flex-direction:column;align-items:center;gap:3px;">
            <img src="./assets/cardpack_${uiState.zone || 0}.png?v=7" style="width:28px;height:28px;object-fit:contain;" alt="" />
            <span>현재존 팩 x3</span>
            <span style="color:#fde047;font-size:10px;">1,800 G</span>
          </button>
          <button class="juicy-btn blue sm buy-ball-btn" data-bt="1" style="min-width:0;padding:6px 4px;display:flex;flex-direction:column;align-items:center;gap:3px;">
            <img src="./assets/cardpack_3.png?v=7" style="width:28px;height:28px;object-fit:contain;" alt="" />
            <span>해금존 팩 x5</span>
            <span style="color:#fde047;font-size:10px;">4,800 G</span>
          </button>
          <button class="juicy-btn gem sm buy-ball-btn" data-bt="2" style="min-width:0;padding:6px 4px;display:flex;flex-direction:column;align-items:center;gap:3px;">
            <img src="./assets/cardpack_6.png?v=7" style="width:28px;height:28px;object-fit:contain;" alt="" />
            <span>상위존 팩 x4</span>
            <span style="color:#fde047;font-size:10px;">260 크리스탈</span>
          </button>
        </div>
      </div>
    `;

    bindShopSubBar(body);
    body.querySelector('#btn-shop-go-cards')?.addEventListener('click', () => {
      mapSubView = 'cards';
      switchTab('map');
    });
    body.querySelector('#btn-daily-free')?.addEventListener('click', () => {
      wasm.sim_claim_daily_free?.();
      playSfx('capture_win');
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
    body.querySelectorAll('.open-chest-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ck = Number(btn.dataset.ck);
        const prevGold = uiState.gold || 0;
        const prevGems = uiState.gems || 0;
        const prevStones = uiState.evoStones || 0;
        const prevCards = uiState.totalCards || 0;
        const prevBagLen = (uiState.bagItems || []).length;
        wasm.sim_open_chest?.(ck);
        playSfx('draft');
        syncUiSnapshot();
        saveProgress();
        updateHudAndMonitor(curFps, avgStepMs);
        renderFullPage();
        if ((uiState.gold || 0) < prevGold || (uiState.gems || 0) < prevGems) {
          const newGears = (uiState.bagItems || []).slice(prevBagLen);
          const dStones = Math.max(0, (uiState.evoStones || 0) - prevStones);
          const dCards = Math.max(0, (uiState.totalCards || 0) - prevCards);
          const gradeRank = { D: 0, C: 1, B: 2, A: 3, S: 4, SR: 5, SSR: 6 };
          let bestGear = newGears[0] || null;
          for (const g of newGears) {
            const sc = (gradeRank[g.tier] ?? 0) * 10 + (g.mythic ? 6 : 0);
            const bSc = bestGear ? ((gradeRank[bestGear.tier] ?? 0) * 10 + (bestGear.mythic ? 6 : 0)) : -1;
            if (sc > bSc) bestGear = g;
          }
          const bestR = bestGear ? (gradeRank[bestGear.tier] ?? 2) : 2;
          const isHighTier = ck === 2 || bestR >= 3 || Boolean(bestGear?.mythic);
          const cardsHtml = [];
          for (const g of newGears) {
            const gm = GEAR_SLOTS[g.slot] || GEAR_SLOTS[0];
            cardsHtml.push(`
              <div class="pulled-pet-card sq-slot rar-${g.tier}" style="width:100%;height:auto;cursor:default;">
                <span class="slot-tier-tag">${g.tier}${g.mythic ? '·신화' : ''}</span>
                <img class="pulled-art" src="./assets/${gm.icon}" alt="" />
                <div class="game-stroke" style="font-size:10.5px;color:#fff;max-width:96%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(g.title)}</div>
                <span class="pulled-tag-ribbon game-stroke" style="background:${g.mythic ? 'linear-gradient(90deg,#db2777,#ca8a04)' : '#2563eb'};">CP ${fmtCompact(g.cp)}</span>
              </div>
            `);
          }
          if (dCards > 0) {
            const hz = Math.min(6, Math.max(0, uiState.highZone || 0));
            cardsHtml.push(`
              <div class="pulled-pet-card sq-slot rar-S" style="width:100%;height:auto;cursor:default;">
                <span class="slot-tier-tag">카드팩</span>
                <img class="pulled-art" src="./assets/cardpack_${hz}.png?v=7" alt="" />
                <div class="game-stroke" style="font-size:10.5px;color:#fde047;">봉인 카드팩</div>
                <span class="pulled-tag-ribbon game-stroke" style="background:#16a34a;">+${dCards}장 획득</span>
              </div>
            `);
          }
          if (dStones > 0) {
            cardsHtml.push(`
              <div class="pulled-pet-card sq-slot rar-A" style="width:100%;height:auto;cursor:default;">
                <span class="slot-tier-tag">성장재화</span>
                <img class="pulled-art" src="./assets/ui_7.png" alt="" />
                <div class="game-stroke" style="font-size:10.5px;color:#93c5fd;">진화의 돌</div>
                <span class="pulled-tag-ribbon game-stroke" style="background:#7c3aed;">+${dStones}개 획득</span>
              </div>
            `);
          }
          const bestMeta = bestGear ? (GEAR_SLOTS[bestGear.slot] || GEAR_SLOTS[0]) : null;
          runGachaTheater({
            introKicker: ck === 2 ? 'RELIC CHEST x10 · 성물함 10연차' : (ck === 1 ? 'BOSS RELIC CHEST · 보스 성물함' : 'SUPPLY CHEST · 골드 성장 상자'),
            introTitle: '고대 보스 성물함의 자물쇠가 두근거리며 열립니다…',
            introSub: isHighTier ? '찬란한 신화 유물 파동이 성물함 틈새로 터져 나옵니다!!' : '보스 장비와 봉인 카드팩 보급품을 개봉합니다!',
            vesselSrc: './assets/gacha_altar_chest.png?v=9.4',
            omenClass: bestGear?.mythic || bestR >= 5 ? 'tier-mythic' : (isHighTier ? 'tier-gold' : 'tier-blue'),
            isHighTier,
            climaxKicker: bestGear?.mythic ? 'MYTHIC RELIC JACKPOT!!' : 'TREASURE UNSEALED!',
            climaxTitle: bestGear ? `${bestGear.title} 출현!!` : `진화의 돌 +${dStones} · 카드팩 +${dCards}장 획득!`,
            climaxDesc: '성물함 개봉 전리품 목록을 정산합니다…',
            bestGrade: bestGear ? bestGear.tier : 'A',
            bestBadge: bestGear ? `${bestGear.tier}등급 하이라이트` : '성장 보급 완료',
            bestArt: bestMeta ? `./assets/${bestMeta.icon}` : './assets/gacha_jackpot_crest.png?v=9.4',
            bestName: bestGear ? bestGear.title : `봉인 카드팩 +${dCards}장`,
            bestRibbon: bestGear?.mythic ? '신화 변이 성물 당첨!!' : `장비 +${newGears.length}점 · 팩 +${dCards}장`,
            bestRibbonBg: bestGear?.mythic ? 'linear-gradient(90deg,#db2777,#ca8a04)' : 'linear-gradient(90deg,#2563eb,#059669)',
            reportTitle: '성물함 보급 · 최종 정산 리포트',
            summaryText: `신규 장비 +${newGears.length}점 · 봉인 카드팩 +${dCards}장 · 진화의 돌 +${dStones}개`,
            kpis: [
              { label: '획득 장비', val: `+${newGears.length}점` },
              { label: '추가 카드팩', val: `+${dCards}장` },
              { label: '진화의 돌', val: `+${dStones}개` },
            ],
            gridHtml: cardsHtml.join(''),
            moreLabel: (uiState.totalCards || 0) > 0 ? `획득 카드팩 즉시 개봉! (${uiState.totalCards}장)` : null,
            onMore: (uiState.totalCards || 0) > 0 ? () => {
              wasm?.sim_open_pet_cards?.(255, 30);
              syncUiSnapshot();
              saveProgress();
              updateHudAndMonitor(curFps, avgStepMs);
              renderFullPage();
            } : null,
          });
        }
      });
    });
    body.querySelectorAll('.buy-ball-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const bt = Number(btn.dataset.bt);
        const prevCards = uiState.totalCards || 0;
        wasm.sim_buy_balls?.(bt);
        playSfx('merge');
        syncUiSnapshot();
        saveProgress();
        updateHudAndMonitor(curFps, avgStepMs);
        renderFullPage();
        const gained = Math.max(0, (uiState.totalCards || 0) - prevCards);
        if (gained > 0) {
          const pZone = bt === 2 ? Math.min(6, (uiState.highZone || 0) + 1) : (bt === 1 ? (uiState.highZone || 0) : (uiState.zone || 0));
          const zm = ZONE_META[pZone] || ZONE_META[0];
          const isHighTier = bt === 2 || pZone >= 3;
          runGachaTheater({
            introKicker: 'SEALED PACK SUPPLY · 카드팩 직영 영입',
            introTitle: '봉인된 조닝 펫 카드팩이 제단에 소환됩니다…',
            introSub: `[${zm.code}존] ${zm.packName} +${gained}장이 인벤토리에 충전됩니다!`,
            vesselSrc: `./assets/cardpack_${pZone}.png?v=7`,
            omenClass: pZone >= 5 ? 'tier-mythic' : (isHighTier ? 'tier-gold' : 'tier-blue'),
            isHighTier,
            climaxKicker: bt === 2 ? 'PREMIUM PACK ACQUIRED!!' : 'CARD PACKS READY!',
            climaxTitle: `[${zm.code}존] ${zm.packName} +${gained}장 확보!`,
            climaxDesc: '지금 바로 봉인을 뜯어 동행 펫을 소환할 수 있습니다!',
            bestGrade: zm.code,
            bestBadge: `${zm.code}존 직영 패키지`,
            bestArt: `./assets/cardpack_${pZone}.png?v=7`,
            bestName: `${zm.packName} x${gained}`,
            bestRibbon: `총 보유 카드팩 ${uiState.totalCards}장`,
            bestRibbonBg: 'linear-gradient(90deg,#2563eb,#db2777)',
            reportTitle: '카드팩 패키지 구매 · 최종 리포트',
            summaryText: `[${zm.code}존] ${zm.packName} +${gained}장 지급 완료 (누적 ${uiState.totalCards}장)`,
            kpis: [
              { label: '대상 조닝', val: `${zm.code}존` },
              { label: '획득 팩 수량', val: `+${gained}장` },
              { label: '보유 총합', val: `${uiState.totalCards}장` },
            ],
            singleWide: true,
            gridHtml: `
              <div class="pulled-pet-card sq-slot rar-${zm.code}" style="width:100%;height:auto;padding:12px 10px;gap:5px;cursor:default;">
                <span class="slot-tier-tag">${zm.code}존 패키지</span>
                <img class="pulled-art" src="./assets/cardpack_${pZone}.png?v=7" style="width:62px;height:62px;" alt="" />
                <div class="game-stroke" style="font-size:14px;color:#fde047;">${escHtml(zm.packName)} +${gained}장</div>
                <span class="pulled-tag-ribbon game-stroke" style="background:linear-gradient(90deg,#16a34a,#059669);">하단 버튼으로 즉시 개봉 가능!</span>
              </div>
            `,
            moreLabel: `방금 산 카드팩 즉시 까기! (${uiState.totalCards}장)`,
            onMore: () => {
              wasm?.sim_open_pet_cards?.(255, 30);
              syncUiSnapshot();
              saveProgress();
              updateHudAndMonitor(curFps, avgStepMs);
              renderFullPage();
            },
          });
        }
      });
    });
  } else if (shopSubTab === 'pass') {
    const expInTier = sh.passExp % 100;
    const freeMask = sh.freeMask || 0;
    const premMask = sh.premMask || 0;
    body.innerHTML = `
      ${segHtml}
      <div class="paperdoll-stage" style="grid-template-columns:82px 1fr;padding:10px 12px;">
        <img src="./assets/shop_7.png" style="width:74px;height:74px;object-fit:contain;" alt="" />
        <div style="display:flex;flex-direction:column;gap:5px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="game-stroke" style="font-size:16px;color:#fde047;">서바이버 시즌 패스 Lv.${sh.passTier}/20</span>
            <span class="habby-pill stage game-stroke" style="font-size:10.5px;">EXP ${expInTier}/100</span>
          </div>
          <div style="font-size:11px;color:#cbd5e1;font-family:'Pretendard',sans-serif;">
            몬스터 처치·보스 클리어마다 패스 경험치가 자동 누적됩니다!
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            <button id="btn-unlock-pass" class="juicy-btn ${sh.passPrem ? 'slate' : 'gem'} sm" style="font-size:11px;">
              ${sh.passPrem ? '프리미엄 활성화됨' : '프리미엄 개방 (980젬)'}
            </button>
            <button id="btn-claim-pass" class="juicy-btn ${sh.passClaimable ? 'green' : 'slate'} sm" style="font-size:11px;">
              ${sh.passClaimable ? '달성 보상 일괄수령!' : '수령 완료'}
            </button>
          </div>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:6px;">
        ${Array.from({ length: 12 }, (_, i) => {
          const t = i + 1;
          const reached = sh.passTier >= t;
          const fDone = (freeMask & (1 << (t - 1))) !== 0;
          const pDone = (premMask & (1 << (t - 1))) !== 0;
          return `
            <div class="stat-up-row" style="padding:7px 10px;border-color:${reached ? '#fde047' : 'var(--ink)'};">
              <span class="habby-pill ${reached ? 'stage' : ''} game-stroke" style="font-size:11px;">Tier ${t}</span>
              <div style="font-size:11px;color:${fDone ? '#4ade80' : '#e2e8f0'};">
                무료: ${(t * 1200).toLocaleString()}G + 돌${2 + Math.floor(t / 3)} ${fDone ? '(수령됨)' : ''}
              </div>
              <div style="font-size:11px;color:${pDone ? '#4ade80' : '#f472b6'};">
                프리미엄: +${t % 5 === 0 ? 180 : 65}젬${t % 4 === 0 ? '+카드팩' : ''} ${pDone ? '(수령됨)' : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    bindShopSubBar(body);
    body.querySelector('#btn-unlock-pass')?.addEventListener('click', () => {
      wasm.sim_unlock_pass?.();
      playSfx('draft');
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
    body.querySelector('#btn-claim-pass')?.addEventListener('click', () => {
      wasm.sim_claim_pass?.();
      playSfx('capture_win');
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
  } else {
    const missions = sh.missions || [];
    body.innerHTML = `
      ${segHtml}
      <div style="display:flex;align-items:center;gap:8px;padding:2px 4px;">
        <img src="./assets/shop_12.png" style="width:28px;height:28px;object-fit:contain;" alt="" />
        <span class="game-stroke" style="font-size:14px;color:#fde047;">일일 조련사 작전 지령 (크리스탈 & 진화의 돌 수급)</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${missions.map((m) => {
          const done = m.prog >= m.target;
          return `
            <div class="stat-up-row" style="padding:9px 11px;">
              <div style="flex:1;min-width:0;">
                <div class="game-stroke" style="font-size:13px;color:#fff;">${escHtml(m.title)} (${Math.min(m.prog, m.target)}/${m.target})</div>
                <div style="font-size:11px;color:#93c5fd;font-family:'Pretendard',sans-serif;margin-top:2px;">
                  보상: +${m.gems} 크리스탈 · 진화의 돌 +${m.stones}개 · 카드팩 보너스
                </div>
              </div>
              <button class="juicy-btn ${m.claimed ? 'slate' : (done ? 'green' : 'slate')} sm claim-msn-btn" data-midx="${m.idx}">
                ${m.claimed ? '수령됨' : (done ? '보상 수령!' : '진행 중')}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;

    bindShopSubBar(body);
    body.querySelectorAll('.claim-msn-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        wasm.sim_claim_mission?.(Number(btn.dataset.midx));
        playSfx('capture_win');
        syncUiSnapshot();
        saveProgress();
        updateHudAndMonitor(curFps, avgStepMs);
        renderFullPage();
      });
    });
  }
}

function bindShopSubBar(body) {
  body.querySelectorAll('[data-shop-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      shopSubTab = btn.dataset.shopSub;
      playSfx('click');
      renderFullPage();
    });
  });
}

function bindDexSubBar(body) {
  body.querySelectorAll('[data-dex-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      pokedexSubTab = btn.dataset.dexSub;
      playSfx('click');
      renderFullPage();
    });
  });
}

// ===== 인게임 상단 미니멀 HUD & 클리어 리포트/보스 경보 갱신 =====
function updateHudAndMonitor(fps, stepMs) {
  if (!uiState) return;
  syncCharCreateUi();
  updateBossWarningOverlay();

  document.getElementById('exp-bar-fill').style.width = `${Math.max(4, Math.round(uiState.expRatio * 100))}%`;
  const hName = (uiState.playerName || '').trim();
  document.getElementById('exp-lv-label').textContent = hName ? `Lv.${uiState.lv} ${hName}` : `Lv.${uiState.lv}`;
  const tw = uiState.tower;
  const inTowerHud = Boolean(tw?.inRun && (uiState.mode === 7 || uiState.mode === 5 || uiState.mode === 6 || uiState.mode === 8));
  document.getElementById('txt-zone').textContent = inTowerHud
    ? `무한의탑 ${tw.floor}층`
    : `${uiState.zoneCode}-${uiState.stage}`;

  // 인런 1~5단계 도파민 각성 게이지 & 페이즈/보스 타이머
  const rTier = uiState.runTier || 1;
  const rGauge = uiState.runGauge || 0;
  const surgePct = rTier >= 5 ? 100 : Math.max(8, Math.round(((rTier - 1 + rGauge) / 4) * 100));
  const surgeFill = document.getElementById('surge-bar-fill');
  if (surgeFill) surgeFill.style.width = `${surgePct}%`;
  const surgeLbl = document.getElementById('txt-surge-label');
  if (surgeLbl) surgeLbl.textContent = rTier >= 5 ? '5단 MAX' : `${rTier}/5단`;
  document.querySelectorAll('#inrun-surge-strip .surge-pip').forEach((pip) => {
    pip.classList.toggle('active', Number(pip.dataset.step) <= rTier);
  });

  const killEl = document.getElementById('txt-kills');
  if (inTowerHud) {
    killEl.textContent = `승급 ${Number(tw.floorTimer || 0).toFixed(1)}s · 최고${tw.bestFloor || 1}층`;
  } else if (uiState.mode === 1) {
    killEl.textContent = `보스전 ${uiState.duelTimer.toFixed(1)}s`;
  } else if (uiState.mode === 3) {
    killEl.textContent = `레이드 ${uiState.wbTimer.toFixed(1)}s`;
  } else if ((uiState.bossWarnTimer || 0) > 0.02) {
    killEl.textContent = `보스경보 ${uiState.bossWarnTimer.toFixed(1)}s`;
  } else {
    const remSec = Math.max(0, Math.ceil(75 - (uiState.stageElapsed || 0)));
    killEl.textContent = `${uiState.wavePhase || 1}/5 · ${remSec}s`;
  }

  const towerStrip = document.getElementById('tower-hud-strip');
  if (towerStrip) {
    if (uiState.mode === 7 && tw) {
      towerStrip.classList.remove('hidden');
      battlePageEl?.classList.add('has-tower-hud');
      const fMax = Math.max(1, Number(tw.floorMax || 12));
      const fRem = Math.max(0, Math.min(fMax, Number(tw.floorTimer || 0)));
      const fPct = Math.max(4, Math.min(100, Math.round(((fMax - fRem) / fMax) * 100)));
      const flEl = document.getElementById('tower-hud-floor');
      if (flEl) flEl.textContent = `${tw.floor}층`;
      const fbEl = document.getElementById('tower-floor-bar-fill');
      if (fbEl) fbEl.style.width = `${fPct}%`;
      const ftEl = document.getElementById('tower-floor-timer-txt');
      if (ftEl) {
        ftEl.textContent = `다음 층 ${fRem.toFixed(1)}s · 상한 ${tw.mobCap} · 위협 x${Number(tw.powerMult || 1).toFixed(2)}`;
      }
    } else {
      towerStrip.classList.add('hidden');
      battlePageEl?.classList.remove('has-tower-hud');
    }
  }

  document.getElementById('txt-gold').textContent = fmtCompact(uiState.gold);
  document.getElementById('txt-gems').textContent = fmtCompact(uiState.gems);
  document.getElementById('txt-stones').textContent = fmtCompact(uiState.evoStones);

  const autoBtn = document.getElementById('btn-auto-hunt');
  autoBtn.textContent = uiState.autoHunt ? 'AUTO' : '수동';
  autoBtn.className = `hud-mini-pill ${uiState.autoHunt ? 'active-green' : ''} game-stroke`;

  // [v9.0] 자율 수행 드로어 실시간 상태 동기화
  document.getElementById('ah-state-on')?.classList.toggle('active', !!uiState.autoHunt);
  document.getElementById('ah-state-off')?.classList.toggle('active', !uiState.autoHunt);
  const curPrio = uiState.autoPriority ?? 0;
  document.querySelectorAll('[data-ah-prio]').forEach((b) => {
    b.classList.toggle('active', Number(b.dataset.ahPrio) === curPrio);
  });
  const curRangeM = uiState.autoRangeM ?? 7;
  const rngLbl = document.getElementById('ah-range-val');
  if (rngLbl) {
    const tag = curRangeM <= 5 ? '밀착' : (curRangeM >= 9 ? '광역' : '표준');
    rngLbl.textContent = `${curRangeM}m (${tag})`;
  }
  const rngInp = document.getElementById('ah-range-slider');
  if (rngInp && Number(rngInp.value) !== curRangeM) rngInp.value = String(curRangeM);
  const ultAutoOn = uiState.autoUlt !== false;
  const ahUltBtn = document.getElementById('ah-toggle-ult');
  if (ahUltBtn) {
    ahUltBtn.textContent = ultAutoOn ? '사용' : '사용 안 함';
    ahUltBtn.classList.toggle('active', ultAutoOn);
  }
  const ahDraftBtn = document.getElementById('ah-toggle-draft');
  if (ahDraftBtn) {
    ahDraftBtn.textContent = uiState.autoDraft ? '사용' : '사용 안 함';
    ahDraftBtn.classList.toggle('active', !!uiState.autoDraft);
  }

  // [v9.0] 하단 중앙 스탠스/직업 연동 코어 영옥 게이지 & 초슬림 생명력 바 갱신
  const stanceHud = document.getElementById('stance-core-orb');
  if (stanceHud) {
    stanceHud.className = `stance-core-hud stance-${uiState.playerClass || 0}`;
  }
  const stTierEl = document.getElementById('stance-tier-tag');
  if (stTierEl) stTierEl.textContent = `${rTier}단`;
  const hpPct = Math.max(0, Math.min(100, Math.round(((uiState.hp || 0) / Math.max(1, uiState.maxHp || 1)) * 100)));
  const slimHpFill = document.getElementById('hud-slim-hp-fill');
  if (slimHpFill) slimHpFill.style.width = `${hpPct}%`;
  const slimHpTxt = document.getElementById('hud-slim-hp-txt');
  if (slimHpTxt) slimHpTxt.textContent = `${Number(uiState.hp || 0).toLocaleString()} / ${Number(uiState.maxHp || 1).toLocaleString()}`;

  // [v9.0] 캐릭터 우측 근접 전리품 캡슐 알림 (골드·진화석 획득 시 은은하게 표시)
  if (uiState.charCreated) {
    if (prevGoldVal >= 0 && uiState.gold > prevGoldVal) {
      const diffG = uiState.gold - prevGoldVal;
      if (diffG >= 15) spawnLootSidePill('./assets/ui_5.png', `골드 +${diffG.toLocaleString()}`);
    }
    if (prevStonesVal >= 0 && uiState.evoStones > prevStonesVal) {
      spawnLootSidePill('./assets/ui_7.png', `진화의 돌 +${uiState.evoStones - prevStonesVal}`);
    }
    prevGoldVal = uiState.gold;
    prevStonesVal = uiState.evoStones;
  }

  const ultBtnEl = document.getElementById('ult-circle-btn');
  const dodgeBtnEl = document.getElementById('dodge-circle-btn');
  const ultOnCd = (uiState.ultCd || 0) > 0.05;
  const dodgeOnCd = (uiState.dodgeCd || 0) > 0.05;
  ultBtnEl?.classList.toggle('on-cd', ultOnCd);
  dodgeBtnEl?.classList.toggle('on-cd', dodgeOnCd);
  const autoCBadge = document.getElementById('ult-auto-c');
  if (autoCBadge) autoCBadge.classList.toggle('off', !(uiState.autoHunt && ultAutoOn));

  document.getElementById('ult-ico').src = './assets/ui_11.png';
  document.getElementById('ult-lbl').textContent = ultOnCd ? `${uiState.ultCd.toFixed(1)}` : '필살기';
  const dodgeLbl = document.getElementById('dodge-lbl');
  if (dodgeLbl) {
    dodgeLbl.textContent = dodgeOnCd ? `${uiState.dodgeCd.toFixed(1)}` : '회피';
  }

  // 상점·패스·미션·카드팩 레드닷 & 인게임 콤보/극한회피/보스체력바 HUD
  const curSerial = uiState.zone * 20 + uiState.stage;
  const totalCardsNow = uiState.totalCards || 0;
  document.getElementById('dot-hero').style.display = uiState.statPts > 0 ? 'block' : 'none';
  document.getElementById('dot-pets').style.display = uiState.evoStones >= 5 ? 'block' : 'none';
  document.getElementById('dot-gear').style.display = uiState.bagCount >= 2 ? 'block' : 'none';
  const dotMap = document.getElementById('dot-map');
  const twClaimCnt = uiState.tower?.claimableCnt || 0;
  if (dotMap) dotMap.style.display = ((uiState.clearedSerial || 0) >= curSerial || totalCardsNow > 0 || twClaimCnt > 0) ? 'block' : 'none';
  const quickCardsLbl = document.getElementById('lbl-quick-cards');
  if (quickCardsLbl) {
    quickCardsLbl.textContent = `${totalCardsNow}`;
    quickCardsLbl.style.display = totalCardsNow > 0 ? 'block' : 'none';
  }
  const dotCards = document.getElementById('dot-cards');
  if (dotCards) dotCards.style.display = totalCardsNow > 0 ? 'block' : 'none';
  const quickTwLbl = document.getElementById('lbl-quick-tower');
  if (quickTwLbl) {
    const bf = uiState.tower?.bestFloor || 0;
    quickTwLbl.textContent = `${bf}F`;
    quickTwLbl.style.display = bf > 0 ? 'block' : 'none';
  }
  const dotTower = document.getElementById('dot-tower');
  if (dotTower) dotTower.style.display = twClaimCnt > 0 ? 'block' : 'none';

  const sh = uiState.shop;
  const anyMissionReady = (sh?.missions || []).some((m) => !m.claimed && m.prog >= m.target);
  const dotShop = document.getElementById('dot-shop');
  if (dotShop) dotShop.style.display = (sh?.dailyFree || sh?.passClaimable) ? 'block' : 'none';
  const dotMsn = document.getElementById('dot-mission');
  if (dotMsn) dotMsn.style.display = anyMissionReady ? 'block' : 'none';

  // 실시간 콤보 카운터 & 극한 회피 버프 배지
  const comboEl = document.getElementById('combo-badge');
  if (comboEl) {
    if ((uiState.combo || 0) >= 3) {
      comboEl.classList.remove('hidden');
      const bonusPct = Math.min(50, uiState.combo);
      document.getElementById('txt-combo').textContent = `${uiState.combo} COMBO · 골드+${bonusPct}%`;
    } else {
      comboEl.classList.add('hidden');
    }
  }
  const pdEl = document.getElementById('perfect-dodge-badge');
  if (pdEl) {
    pdEl.classList.toggle('hidden', (uiState.perfectDodge || 0) <= 0.05);
  }

  // 상단 보스 / 현상금 엘리트 / 무한의탑 수호장교·수호보스 네임드 체력바 HUD
  const bossHudEl = document.getElementById('boss-hud-bar');
  if (bossHudEl) {
    const bh = uiState.bossHud;
    if (bh && (uiState.mode === 0 || uiState.mode === 1 || uiState.mode === 3 || uiState.mode === 7)) {
      bossHudEl.classList.remove('hidden');
      battlePageEl?.classList.add('has-boss-hud');
      document.getElementById('boss-hud-ico').src = (bh.isBoss && BOSS_HD_SET.has(bh.species))
        ? `./assets/boss_hd_${bh.species}.png?v=9.4`
        : `./assets/mob_wild_${bh.species % 32}.png?v=9.4`;
      const crownEl = bossHudEl.querySelector('.boss-crown-tag');
      if (crownEl) crownEl.src = `./assets/shop_${bh.elite === 2 ? 4 : 3}.png`;
      const prefix = bh.isBoss ? `[${bh.grade}보스]` : (bh.elite === 2 ? '[보물 고블린]' : '[현상금 엘리트]');
      document.getElementById('boss-hud-name').textContent = `${prefix} ${bh.name}`;
      const hpRatio = Math.max(0, Math.min(1, bh.hp / Math.max(1, bh.maxHp)));
      document.getElementById('boss-hud-fill-clip').style.width = `${Math.max(2, Math.round(hpRatio * 94))}%`;
      document.getElementById('boss-hud-hp').textContent = `${fmtCompact(bh.hp)} / ${fmtCompact(bh.maxHp)}`;
    } else {
      bossHudEl.classList.add('hidden');
      battlePageEl?.classList.remove('has-boss-hud');
    }
  }

  // 인런 3택 1 로그라이트 전술 카드 드래프트 모달 (mode === 6)
  const draftModal = document.getElementById('tactic-draft-overlay');
  if (draftModal) {
    const autoDraftBtn = document.getElementById('btn-auto-draft');
    if (autoDraftBtn) {
      autoDraftBtn.textContent = uiState.autoDraft ? '자동선택 ON' : '자동선택 OFF';
      autoDraftBtn.className = `juicy-btn ${uiState.autoDraft ? 'green' : 'slate'} sm`;
    }
    if (uiState.mode === 6) {
      draftModal.classList.remove('hidden');
      document.getElementById('draft-tier-badge').textContent = `인런 ${uiState.runTier}/5단계 각성 돌파!`;
      const cards = uiState.draftCards || [];
      const sig = `${uiState.runTier}:${cards.map((c) => c.id).join(',')}:${(uiState.pickedCards || []).length}`;
      if (sig !== lastDraftSig) {
        lastDraftSig = sig;
        const tray = document.getElementById('draft-picked-tray');
        if (tray) {
          const picked = uiState.pickedCards || [];
          tray.innerHTML = picked.length === 0
            ? '<span style="font-size:10.5px;color:#94a3b8;">첫 전술 각인을 선택해 빌드를 완성하세요!</span>'
            : picked.map((pc) => `
                <span class="picked-mini-chip">
                  <img src="./assets/shop_${pc.ico}.png" style="width:13px;height:13px;object-fit:contain;" alt="" />
                  ${escHtml(pc.name)}
                </span>
              `).join('');
        }
        const rarNames = ['일반 전술', '희귀 전술', '전설 전술', '초월 돌파'];
        const box = document.getElementById('draft-cards-box');
        if (box) {
          box.innerHTML = cards.map((c, cIdx) => `
            <button class="tactic-card-btn rar-${c.rar}" data-draft-slot="${cIdx}">
              <div class="tactic-ico-box">
                <img src="./assets/shop_${c.ico}.png" alt="" />
              </div>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;">
                  <span style="font-size:10.5px;color:#fde047;">[${rarNames[c.rar] || '전술'} · ${escHtml(c.badge)}]</span>
                </div>
                <div class="game-stroke" style="font-size:15px;color:#fff;">${escHtml(c.name)}</div>
                <div style="font-size:11px;color:#e2e8f0;font-family:'Pretendard',sans-serif;line-height:1.3;margin-top:2px;">${escHtml(c.desc)}</div>
              </div>
            </button>
          `).join('');
          box.querySelectorAll('[data-draft-slot]').forEach((b) => {
            b.addEventListener('click', () => {
              wasm.sim_pick_tactic?.(Number(b.dataset.draftSlot));
              lastDraftSig = '';
              playSfx('ult');
              shakeMag = 4.5;
              syncUiSnapshot();
              saveProgress();
              updateHudAndMonitor(curFps, avgStepMs);
            });
          });
        }
      }
    } else {
      draftModal.classList.add('hidden');
    }
  }

  // 전투 불능 -> 판당 1회 무료 부활 / 패배 정산 모달 (mode === 5)
  const defeatModal = document.getElementById('defeat-overlay');
  if (defeatModal) {
    if (uiState.mode === 5) {
      defeatModal.classList.remove('hidden');
      const revBtn = document.getElementById('btn-revive-now');
      const revLbl = document.getElementById('lbl-revive-btn');
      if (revBtn && revLbl) {
        revBtn.className = `juicy-btn ${uiState.reviveUsed ? 'gem' : 'green'}`;
        revLbl.textContent = uiState.reviveUsed
          ? '크리스탈 긴급 부활 (50 크리스탈 · 체력 100%)'
          : '무료 긴급 부활 (판당 1회 · 체력 100% + 방벽)';
      }
      const defRetLbl = document.getElementById('lbl-defeat-retreat');
      if (defRetLbl) {
        defRetLbl.textContent = uiState.tower?.inRun
          ? '등반 종료 · 최종 층수 기록 리포트 확인'
          : '보상 챙기고 캠페인 로비로 귀환';
      }
    } else {
      defeatModal.classList.add('hidden');
    }
  }

  // [v9.5] 무한의 탑 등반 최종 기록 리포트 모달 (mode === 8)
  const towerResModal = document.getElementById('tower-result-overlay');
  if (towerResModal) {
    if (uiState.mode === 8 && tw) {
      towerResModal.classList.remove('hidden');
      document.getElementById('tower-res-new-badge')?.classList.toggle('hidden', !tw.newRecord);
      const flEl = document.getElementById('tower-res-floor');
      if (flEl) flEl.textContent = `${tw.floor}층`;
      const bstEl = document.getElementById('tower-res-best');
      if (bstEl) bstEl.textContent = `역대 최고 기록: ${tw.bestFloor}층 (누적 ${tw.runs}회 도전)`;
      const tmEl = document.getElementById('tower-res-time');
      if (tmEl) tmEl.textContent = formatClearTime(tw.totalTime);
      const klEl = document.getElementById('tower-res-kills');
      if (klEl) klEl.textContent = `${Number(tw.kills || 0).toLocaleString()}마리`;
      const gEl = document.getElementById('tower-res-gold');
      if (gEl) gEl.textContent = `+${Number(tw.goldEarned || 0).toLocaleString()} G`;
      const stEl = document.getElementById('tower-res-stones');
      if (stEl) stEl.textContent = `+${tw.stonesEarned || 0}개`;
      const cdEl = document.getElementById('tower-res-cards');
      if (cdEl) cdEl.textContent = `+${tw.cardsEarned || 0}장`;
      const grEl = document.getElementById('tower-res-gears');
      if (grEl) grEl.textContent = `+${tw.gearsEarned || 0}점`;
    } else {
      towerResModal.classList.add('hidden');
    }
  }

  const capModal = document.getElementById('capture-overlay');
  if (uiState.mode === 2) {
    capModal.classList.remove('hidden');
    const sp = uiState.catalog[uiState.wildSpecies];
    document.getElementById('cap-wild-sprite').src = BOSS_HD_SET.has(uiState.wildSpecies)
      ? `./assets/boss_hd_${uiState.wildSpecies}.png?v=9.4`
      : `./assets/pet_${uiState.wildSpecies}.png?v=7`;
    document.getElementById('cap-wild-title').textContent = `${uiState.wildBoss ? '[스테이지 보스] ' : ''}[${sp?.grade}등급] ${sp?.name}`;
    document.getElementById('cap-bonus-desc').textContent = `포획 확률 보너스 +${uiState.capBonus.toFixed(1)}% · ${uiState.unlockedLabel || ''}`;
    document.getElementById('ball-cnt-0').textContent = `${uiState.balls[0]}개`;
    document.getElementById('ball-cnt-1').textContent = `${uiState.balls[1]}개`;
    document.getElementById('ball-cnt-2').textContent = `${uiState.balls[2]}개`;
  } else {
    capModal.classList.add('hidden');
  }

  const clearModal = document.getElementById('stage-clear-overlay');
  if (clearModal) {
    if (uiState.mode === 4) {
      clearModal.classList.remove('hidden');
      const stgTitleEl = document.getElementById('clear-stage-title');
      if (stgTitleEl) stgTitleEl.textContent = `[${uiState.zoneCode}-${uiState.stage}] 클리어 리포트`;
      document.getElementById('clear-unlock-banner').textContent = uiState.unlockedLabel || '다음 스테이지 해금 완료!';
      const timeValEl = document.getElementById('clear-time-val');
      if (timeValEl) timeValEl.textContent = formatClearTime(uiState.lastClearTimeSec);

      document.getElementById('clear-cap-result').textContent = uiState.captureMsg || '';
      const packImg = document.getElementById('clear-cardpack-img');
      if (packImg) packImg.src = `./assets/cardpack_${uiState.lastClearCardZone || 0}.png?v=7`;
      const rwCardsEl = document.getElementById('clear-rw-cards');
      if (rwCardsEl) rwCardsEl.textContent = `[${uiState.lastClearCardCode || 'D'}존 팩] +${uiState.lastClearCards || 1}장`;
      const totCardsEl = document.getElementById('clear-total-cards');
      if (totCardsEl) totCardsEl.textContent = `누적 보유 ${uiState.totalCards || 0}장`;
      const gTier = uiState.lastClearGearTier || uiState.zoneCode || 'D';
      const gTitle = uiState.lastClearGearTitle || `[${gTier}] 보스 전리품 장비`;
      const gSlotBox = document.getElementById('clear-gear-slot-box');
      if (gSlotBox) gSlotBox.className = `sq-slot rar-${gTier}`;
      const gTierTag = document.getElementById('clear-gear-tier-tag');
      if (gTierTag) gTierTag.textContent = `${gTier}보스`;
      const rwGearEl = document.getElementById('clear-rw-gear');
      if (rwGearEl) rwGearEl.textContent = gTitle;
      const latestBag = (uiState.bagItems && uiState.bagItems.length > 0) ? uiState.bagItems[uiState.bagItems.length - 1] : null;
      const gIcoEl = document.getElementById('clear-gear-ico');
      if (gIcoEl && latestBag) {
        const meta = GEAR_SLOTS[latestBag.slot] || GEAR_SLOTS[0];
        gIcoEl.src = `./assets/${meta.icon}`;
      }
      document.getElementById('clear-rw-gold').textContent = `+${Number(uiState.lastClearGold || 0).toLocaleString()} G`;
      document.getElementById('clear-rw-stones').textContent = `+${uiState.lastClearStones || 1}개`;
    } else {
      clearModal.classList.add('hidden');
    }
  }
}

// ===== 100% 실제작 스프라이트 기반 전장 렌더러 (체력바까지 kit_4~6.png 스프라이트 사용 · 코딩 도형 0%) =====
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
let cachedCtxPattern = null;

function drawSpriteHpBar(cx, y, w, h, ratio, isHero) {
  const frameImg = kitImages[4];
  const fillImg = isHero ? kitImages[5] : kitImages[6];
  const x = cx - w * 0.5;
  if (frameImg?.complete && frameImg.naturalWidth > 0) {
    ctx.drawImage(frameImg, x, y, w, h);
  }
  const clamped = Math.max(0, Math.min(1, ratio));
  if (clamped > 0.01 && fillImg?.complete && fillImg.naturalWidth > 0) {
    const padX = w * 0.06;
    const padY = h * 0.17;
    const innerW = (w - padX * 2) * clamped;
    const innerH = h - padY * 2;
    const srcW = Math.max(1, Math.round(fillImg.naturalWidth * clamped));
    ctx.drawImage(fillImg, 0, 0, srcW, fillImg.naturalHeight, x + padX, y + padY, innerW, innerH);
  }
}

function renderBattlefield(tSec, dt) {
  if (!wasm) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = canvas.clientWidth || 420;
  const ch = canvas.clientHeight || 760;
  if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    cachedCtxPattern = null;
    biomeCtxPatterns.fill(null);
  }
  if (!cachedCtxPattern && tilePattern) {
    cachedCtxPattern = ctx.createPattern(tilePattern, 'repeat');
  }

  const ptr = wasm.sim_render_buf_ptr();
  const len = wasm.sim_render_buf_len();
  if (len < 8) return;
  const buf = new Float32Array(wasm.memory.buffer, ptr, len);

  const arenaW = buf[0], arenaH = buf[1];
  const modeRaw = Math.round(buf[2]);
  const mode = modeRaw % 10;
  const curZone = Math.floor(modeRaw / 10) % 10;
  const runTier = Math.max(1, Math.floor(modeRaw / 100));
  const isHumbleZone = curZone === 0;
  const isHighSpectacleZone = curZone >= 3;

  const px = buf[3], py = buf[4];
  const pRaw = Math.round(buf[5]);
  const pClass = pRaw % 10;
  const pTens = Math.floor(pRaw / 10) % 10;
  const pFace = (pTens % 2) === 1 ? -1 : 1;
  const pMoving = pTens >= 2;
  const pAnimCode = Math.floor(pRaw / 100);
  const pAnimState = Math.floor(pAnimCode / 10);
  const pAnimFrame = Math.min(2, pAnimCode % 10);

  const pHpRatio = buf[6];
  const rawSh = buf[7];
  const pUltActive = rawSh >= 10.0;
  const pShieldRatio = rawSh % 10.0;

  const warnActive = (uiState?.bossWarnTimer || 0) > 0.02;
  const desiredW = (mode === 1 || mode === 3) ? 880 : (warnActive ? 840 : targetViewW);
  smoothViewW += (desiredW - smoothViewW) * Math.min(1, dt * 7.5);
  const viewW = smoothViewW;
  const viewH = viewW * (ch / Math.max(1, cw));

  const targetCamX = mode === 1 || mode === 3 ? arenaW * 0.5 : px;
  const targetCamY = mode === 1 || mode === 3 ? arenaH * 0.5 - 20 : py;
  if (!camInitialized) {
    camX = targetCamX;
    camY = targetCamY;
    camInitialized = true;
  } else {
    camX += (targetCamX - camX) * Math.min(1, dt * 8.5);
    camY += (targetCamY - camY) * Math.min(1, dt * 8.5);
  }

  shakeMag = Math.max(0, shakeMag - dt * 24);
  const leftW = camX - viewW * 0.5 + (Math.random() - 0.5) * shakeMag;
  const topW = camY - viewH * 0.5 + (Math.random() - 0.5) * shakeMag;

  ctx.save();
  ctx.scale(canvas.width / viewW, canvas.height / viewH);
  ctx.translate(-leftW, -topW);

  // 7대 조닝 + 월드보스·심층 무한의탑 콜로세움 전용 심리스 바닥 바이옴 렌더링!
  const bIdx = mode === 3 ? 7 : Math.min(7, Math.max(0, curZone));
  if (!biomeCtxPatterns[bIdx] && biomeCanvases[bIdx]) {
    biomeCtxPatterns[bIdx] = ctx.createPattern(biomeCanvases[bIdx], 'repeat');
  }
  const activeFloorPattern = biomeCtxPatterns[bIdx] || cachedCtxPattern;
  if (activeFloorPattern) {
    ctx.fillStyle = activeFloorPattern;
    ctx.fillRect(leftW, topW, viewW, viewH);
  }

  // [v7.3] 던전앤파이터 스타일 진 각성기 발동 순간 바닥 암전(Contrast Darkening): 배경만 어두워지고 캐릭터·보스·각성 이펙트가 강렬하게 빛남!
  if (ultAwakeningTimer > 0) {
    const dimAlpha = Math.min(0.64, ultAwakeningTimer * 0.62);
    ctx.fillStyle = `rgba(5, 8, 22, ${dimAlpha.toFixed(3)})`;
    ctx.fillRect(leftW, topW, viewW, viewH);
  }

  const zones = [], telegraphs = [], gems = [], actors = [], projs = [], vfxs = [], popups = [];
  let idx = 8;
  while (idx < len) {
    const rt = buf[idx];
    if (rt === 1.0) {
      const kmRaw = Math.round(buf[idx + 4]);
      const zKind = kmRaw % 10;
      const zMaxTtl = Math.max(0.3, Math.floor(kmRaw / 10) * 0.1);
      zones.push({ x: buf[idx + 1], y: buf[idx + 2], r: buf[idx + 3], kind: zKind, ttl: buf[idx + 5], maxTtl: zMaxTtl });
      idx += 6;
    } else if (rt === 8.0) {
      telegraphs.push({
        kind: buf[idx + 1] | 0,
        x: buf[idx + 2],
        y: buf[idx + 3],
        dx: buf[idx + 4],
        dy: buf[idx + 5],
        r: buf[idx + 6],
        len: buf[idx + 7],
        prog: buf[idx + 8],
      });
      idx += 9;
    } else if (rt === 7.0) {
      gems.push({ x: buf[idx + 1], y: buf[idx + 2], kind: buf[idx + 3] | 0 });
      idx += 4;
    } else if (rt === 2.0) {
      actors.push({ kind: 'enemy', x: buf[idx + 1], y: buf[idx + 2], r: buf[idx + 3], sid: buf[idx + 4] | 0, hpR: buf[idx + 5], smask: buf[idx + 6] | 0, bf: Math.round(buf[idx + 7]) });
      idx += 8;
    } else if (rt === 3.0) {
      const esRaw = buf[idx + 7];
      const esInt = Math.floor(esRaw + 0.0001);
      const elem = esInt % 10;
      const syncTier = Math.max(1, Math.floor(esInt / 10));
      const syncGauge = Math.min(1, Math.max(0, (esRaw - esInt) / 0.98));
      const smRaw = Math.round(buf[idx + 6]);
      const skin = smRaw % 10;
      const tens = Math.floor(smRaw / 10) % 10;
      const faceLeft = (tens & 1) !== 0;
      const petMoving = (tens & 2) !== 0;
      const pAnim = Math.floor(smRaw / 100);
      const petState = Math.floor(pAnim / 10);
      const petFrame = Math.min(2, pAnim % 10);
      actors.push({
        kind: 'pet',
        slot: buf[idx + 1] | 0,
        x: buf[idx + 2],
        y: buf[idx + 3],
        sid: buf[idx + 4] | 0,
        stage: buf[idx + 5] | 0,
        skin,
        elem,
        faceLeft,
        petMoving,
        petState,
        petFrame,
        syncTier,
        syncGauge,
      });
      idx += 8;
    } else if (rt === 4.0) {
      const peRaw = buf[idx + 4];
      const peInt = Math.floor(peRaw + 0.0001);
      const ttlRem = Math.max(0, peRaw - peInt);
      projs.push({
        x: buf[idx + 1],
        y: buf[idx + 2],
        r: buf[idx + 3],
        elem: peInt % 10,
        spriteId: Math.floor(peInt / 10),
        ttlRem,
        ang: buf[idx + 5],
      });
      idx += 6;
    } else if (rt === 5.0) {
      vfxs.push({ kind: buf[idx + 1] | 0, x1: buf[idx + 2], y1: buf[idx + 3], x2: buf[idx + 4], y2: buf[idx + 5], r: buf[idx + 6], ea: buf[idx + 7] });
      idx += 8;
    } else if (rt === 6.0) {
      popups.push({ x: buf[idx + 1], y: buf[idx + 2], val: buf[idx + 3], kind: buf[idx + 4] | 0, ttl: buf[idx + 5] });
      idx += 6;
    } else break;
  }

  actors.push({ kind: 'hero', x: px, y: py });
  actors.sort((a, b) => a.y - b.y);

  // [v9.4] 1) 동행 펫 전용 2.5D 입체 장판 6종 — 4막 자연 생애주기(균열 전조 -> 솟구침 -> 폭발·파편 -> 연기·잔해 여운 소멸)
  // 프레임 5에서 0으로 툭 끊기던 루프를 완전 폐기하고, 도입 균열부터 식어가는 검은 연기 잔해 소멸까지 연속 전이합니다!
  const drawZoneStripCrossfade = (stripImg, fPos, wrapLoop, cx, cy, w, h, alpha, compositeOp = 'source-over', flipX = false) => {
    if (!stripImg?.complete || !stripImg.naturalWidth || alpha <= 0.01) return;
    const f0 = wrapLoop ? (((Math.floor(fPos) % 6) + 6) % 6) : Math.min(5, Math.max(0, Math.floor(fPos)));
    const f1 = wrapLoop ? ((f0 + 1) % 6) : Math.min(5, f0 + 1);
    const frac = fPos - Math.floor(fPos);
    ctx.save();
    ctx.globalCompositeOperation = compositeOp;
    ctx.translate(cx, cy);
    if (flipX) ctx.scale(-1, 1);
    if (f0 === f1 || frac < 0.02) {
      ctx.globalAlpha = alpha;
      ctx.drawImage(stripImg, f0 * 256, 0, 256, 256, -w * 0.5, -h * 0.54, w, h);
    } else {
      ctx.globalAlpha = alpha * (1.0 - frac);
      ctx.drawImage(stripImg, f0 * 256, 0, 256, 256, -w * 0.5, -h * 0.54, w, h);
      ctx.globalAlpha = alpha * frac;
      ctx.drawImage(stripImg, f1 * 256, 0, 256, 256, -w * 0.5, -h * 0.54, w, h);
    }
    ctx.restore();
  };

  for (const z of zones) {
    if (Math.abs(z.x - camX) > viewW && Math.abs(z.y - camY) > viewH) continue;
    if (z.kind === 6) {
      const meatImg = fieldImages[9];
      if (meatImg?.complete) {
        drawActorShadow(z.x, z.y + 15, 34, 14, 0, 0.42);
        ctx.drawImage(meatImg, z.x - 22, z.y - 22 + Math.sin(tSec * 6 + z.x) * 3, 44, 44);
      }
    } else {
      const zSheet = zoneSeqSheets[z.kind] || zoneSeqWaterImg;
      const maxDur = Math.max(1.4, z.maxTtl || 3.5);
      const age = Math.max(0, maxDur - z.ttl);
      const seed = Math.abs(z.x * 0.031 + z.y * 0.047) % 6.283;
      const introDur = Math.min(0.72, maxDur * 0.24);
      const decayDur = Math.min(1.05, maxDur * 0.32);

      let fPos = 2.4;
      let sc = 1.0;
      let lifeAlpha = 0.88;

      if (age < introDur) {
        // 1막 도입부: 바닥에 실금/균열이 생기고 마력·용암이 서서히 솟구침 (Frame 0.0 -> 1.85)
        const u = age / introDur;
        const ease = 1.0 - Math.pow(1.0 - u, 2.1);
        fPos = ease * 1.85;
        sc = 0.54 + ease * 0.46;
        lifeAlpha = 0.14 + Math.sin(u * Math.PI * 0.5) * 0.74;
      } else if (z.ttl < decayDur) {
        // 4막 쇠퇴기: 폭발 후 식어가는 흑요석 잔해와 검은 연기가 여운을 남기며 서서히 소멸 (Frame 3.55 -> 5.00)
        const v = 1.0 - Math.max(0, z.ttl / decayDur);
        const easeDecay = 1.0 - Math.pow(1.0 - v, 1.65);
        fPos = 3.55 + easeDecay * 1.45;
        sc = 1.02 + easeDecay * 0.14;
        lifeAlpha = 0.5 * (1.0 + Math.cos(v * Math.PI)) * 0.88;
      } else {
        // 2~3막 활성·절정기: 균열 확장 -> 분출·파편 비산 구간(Frame 1.80 <-> 3.55)을 끊김 없이 왕복 일렁임!
        const wave = 0.5 + 0.5 * Math.sin((age - introDur) * 4.4 + seed);
        fPos = 1.80 + wave * 1.75;
        sc = 1.0 + Math.sin(tSec * 3.6 + seed * 1.7) * 0.045;
        lifeAlpha = z.kind === 1 || z.kind === 3 ? 0.90 : 0.85;
      }

      const baseD = z.r * (z.kind === 1 ? 2.38 : 2.30) * sc;
      const baseH = z.kind === 1 || z.kind === 5 ? baseD * 0.94 : baseD * 0.86;
      drawZoneStripCrossfade(zSheet, fPos, false, z.x, z.y, baseD, baseH, lifeAlpha, 'source-over', false);

      // 독구름(1) · 용암화구(3) · 서리폭풍(5): 다중 입체 연기/열기 덩어리가 비대칭 위상으로 피어오름!
      if ((z.kind === 1 || z.kind === 3 || z.kind === 5) && z.ttl > 0.12) {
        const subWave = 0.5 + 0.5 * Math.cos(tSec * 3.5 + seed * 2.3);
        const subF = z.ttl < decayDur ? Math.min(5.0, fPos + 0.45) : (2.15 + subWave * 1.65);
        const driftX = Math.cos(tSec * 1.7 + seed) * (z.r * 0.18);
        const driftY = Math.sin(tSec * 2.1 + seed) * (z.r * 0.12) - (z.ttl < decayDur ? 12 : 6);
        drawZoneStripCrossfade(
          zSheet,
          subF,
          false,
          z.x + driftX,
          z.y + driftY,
          baseD * 0.78,
          baseH * 0.80,
          lifeAlpha * (z.kind === 3 ? 0.46 : 0.56),
          'source-over',
          true,
        );
      }
    }
  }

  // [v9.4] 2) 보스 & 현상금 엘리트 패턴 예고(Telegraph): 수직 클리핑(칼절단) 0% — 양끝 테이퍼 페더링 보존!
  for (const tg of telegraphs) {
    const pFill = Math.max(0.08, Math.min(1.0, tg.prog));
    const introEnv = tg.prog < 0.15 ? (tg.prog / 0.15) : 1.0;
    if (tg.kind === 0) {
      const dOuter = tg.r * 2.08;
      if (dkTelegraphRimImg?.complete && dkTelegraphRimImg.naturalWidth > 0) {
        ctx.save();
        ctx.translate(tg.x, tg.y);
        const dInner = dOuter * (0.18 + pFill * 0.82);
        ctx.globalAlpha = (0.20 + pFill * 0.46) * introEnv;
        ctx.drawImage(dkTelegraphRimImg, -dInner * 0.5, -dInner * 0.5, dInner, dInner);
        ctx.globalAlpha = 0.90 * introEnv;
        ctx.drawImage(dkTelegraphRimImg, -dOuter * 0.5, -dOuter * 0.5, dOuter, dOuter);
        if (shopImages[0]?.complete && shopImages[0].naturalWidth > 0) {
          const coreSz = Math.min(64, dOuter * 0.32);
          ctx.globalAlpha = (0.30 + pFill * 0.48) * introEnv;
          ctx.drawImage(shopImages[0], -coreSz * 0.5, -coreSz * 0.5, coreSz, coreSz);
        }
        ctx.restore();
      }
    } else {
      const ang = Math.atan2(tg.dy, tg.dx);
      const h = tg.r * 2.05;
      if (dkTelegraphLaneImg?.complete && dkTelegraphLaneImg.naturalWidth > 0) {
        ctx.save();
        ctx.translate(tg.x, tg.y);
        ctx.rotate(ang);
        // 바깥 방향성 예고 레인 (양끝 0-alpha 페더링 원본 전체 사용 — 직각 절단 0%!)
        ctx.globalAlpha = 0.52 * introEnv;
        ctx.drawImage(dkTelegraphLaneImg, 0, -h * 0.5, tg.len, h);
        // 진행 방향으로 뻗어나가는 테이퍼형 마력 충전 파동 (srcW 중간 절단 없이 전체 테이퍼 비율 확장!)
        const fillLen = tg.len * (0.20 + pFill * 0.80);
        const fillH = h * (0.56 + pFill * 0.42);
        ctx.globalAlpha = (0.52 + pFill * 0.42) * introEnv;
        ctx.drawImage(dkTelegraphLaneImg, 0, -fillH * 0.5, fillLen, fillH);
        if (shopImages[1]?.complete && shopImages[1].naturalWidth > 0) {
          const chSz = Math.min(h * 0.70, 52);
          ctx.globalAlpha = (0.58 + Math.sin(tSec * 14) * 0.2) * introEnv;
          ctx.drawImage(shopImages[1], Math.min(tg.len - chSz, tg.len * pFill * 0.65), -chSz * 0.5, chSz, chSz);
        }
        ctx.restore();
      }
    }
  }

  for (const gm of gems) {
    const gImg = fieldImages[6 + (gm.kind % 3)];
    if (gImg?.complete) {
      const sz = gm.kind === 2 ? 28 : gm.kind === 1 ? 23 : 19;
      ctx.drawImage(gImg, gm.x - sz * 0.5, gm.y - sz * 0.5 + Math.sin(tSec * 6 + gm.x) * 2, sz, sz);
    }
  }

  const statusIconMap = [
    [1, dnaImages[12]],
    [2, dnaImages[3]],
    [4, dnaImages[4]],
    [8, dnaImages[2]],
    [16, uiImages[11]],
  ];

  const drawActorShadow = (sx, sy, sw, sh, hopPx, baseA = 0.52) => {
    if (!actorShadowImg?.complete || !actorShadowImg.naturalWidth) return;
    const sc = Math.max(0.62, 1.0 - Math.max(0, hopPx) * 0.022);
    ctx.save();
    ctx.globalAlpha = Math.max(0.18, baseA - Math.max(0, hopPx) * 0.014);
    ctx.drawImage(actorShadowImg, sx - sw * sc * 0.5, sy - sh * sc * 0.5, sw * sc, sh * sc);
    ctx.restore();
  };

  for (const act of actors) {
    if (act.kind === 'enemy') {
      const hitFlash = (act.bf % 10) >= 1;
      const isBoss = (Math.floor(act.bf / 10) % 10) >= 1;
      if (!isBoss && (Math.abs(act.x - camX) > viewW * 0.78 || Math.abs(act.y - camY) > viewH * 0.78)) continue;
      const faceLeft = (Math.floor(act.bf / 100) % 10) >= 1;
      const eliteKind = Math.floor(act.bf / 100000);
      const eAnimCode = Math.floor((act.bf % 100000) / 1000);
      const eState = Math.floor(eAnimCode / 10); // 0:보행, 1:공격3f, 2:크리티컬3f, 3:회피3f, 4:피격3f, 5:사망3f
      const eFrame = Math.min(2, eAnimCode % 10);
      const dir = faceLeft ? -1 : 1;
      // [v9.3] 전용 512x512 네이티브 고해상도(HD) 거대 보스 (2배율 레티나에서도 1:1 무손실 선명도, 픽셀 깨짐 0%!)
      const sz = isBoss ? (mode === 3 ? 316 : 288) : (eliteKind === 1 ? 84 : (eliteKind === 2 ? 74 : 52));

      if (eState !== 5) {
        drawActorShadow(act.x, act.y + sz * 0.38, sz * 0.80, sz * 0.29, 0, isBoss ? 0.64 : 0.48);
      }

      if ((isBoss || eliteKind > 0) && dkTelegraphRimImg?.complete && dkTelegraphRimImg.naturalWidth > 0 && eState !== 5) {
        ctx.save();
        ctx.globalAlpha = isBoss ? 0.42 : 0.28;
        const ringW = isBoss ? 258 : 72;
        const ringH = isBoss ? 96 : 28;
        const ringY = isBoss ? act.y + sz * 0.36 - ringH * 0.5 : act.y + 8;
        ctx.drawImage(dkTelegraphRimImg, act.x - ringW * 0.5, ringY, ringW, ringH);
        ctx.restore();
      }

      // 몬스터 3프레임 이산(Discrete) 액션 변환 계산!
      let offX = 0, offY = 0, rot = 0, scX = 1, scY = 1, alpha = 1, fxIdx = -1;
      if (eState === 0) {
        // 3프레임 보행 모션
        const wStep = Math.floor(tSec * 7.5 + act.sid) % 3;
        offY = [0, -5.5, -2][wStep] * (isBoss ? 1.25 : 1.0);
        rot = [-0.08, 0.0, 0.08][wStep];
        scX = [1.04, 0.96, 1.02][wStep];
        scY = [0.96, 1.05, 0.98][wStep];
      } else if (eState === 1) {
        // 3프레임 기본 공격 (준비 -> 발톱 돌진 -> 이빨 물어뜯기)
        offX = [-7, 13, 5][eFrame] * dir;
        offY = [-2, -6, 0][eFrame];
        rot = [-0.16, 0.18, 0.06][eFrame] * dir;
        scX = [0.92, 1.18, 1.06][eFrame];
        scY = [1.08, 0.92, 0.96][eFrame];
        fxIdx = [0, 1, 2][eFrame];
      } else if (eState === 2) {
        // 3프레임 크리티컬 강타!
        offX = [-9, 17, 7][eFrame] * dir;
        offY = [-10, -4, 0][eFrame];
        rot = [-0.24, 0.25, 0.08][eFrame] * dir;
        scX = [1.08, 1.28, 1.10][eFrame];
        scY = [1.12, 0.88, 0.95][eFrame];
        fxIdx = [0, 3, 1][eFrame];
      } else if (eState === 3) {
        // 3프레임 민첩 회피 (웅크림 -> 연기 잔상 대시 -> 착지)
        offX = [0, -10, -4][eFrame] * dir;
        offY = [3, -8, 0][eFrame];
        rot = [0.0, -0.22, -0.06][eFrame] * dir;
        scX = [1.14, 0.90, 1.02][eFrame];
        scY = [0.84, 1.12, 0.98][eFrame];
        alpha = [0.92, 0.56, 0.88][eFrame];
        fxIdx = [8, 9, 11][eFrame];
      } else if (eState === 4) {
        // 3프레임 피격 경직 (뒤로 젖혀짐 -> 찌그러짐 -> 부들거림)
        offX = [-9, -5, -2][eFrame] * dir;
        offY = [-3, 3, 0][eFrame];
        rot = [-0.22, 0.14, -0.06][eFrame] * dir;
        scX = [0.90, 1.18, 1.04][eFrame];
        scY = [1.12, 0.80, 0.96][eFrame];
        fxIdx = [4, 5, 6][eFrame];
      } else if (eState === 5) {
        // 3프레임 사망 모션 (기절 별 -> 90도 전도 & 해골연기 -> 영혼 승천!)
        offX = [-6, -12, -14][eFrame] * dir;
        offY = [-2, 8, 14][eFrame];
        rot = [-0.35, -1.32, -1.55][eFrame] * dir;
        scX = [1.05, 1.0, 1.12][eFrame];
        scY = [0.95, 0.85, 0.58][eFrame];
        alpha = [0.95, 0.78, 0.38][eFrame];
        fxIdx = [12, 13, 14][eFrame];
      }

      if (eState === 3 && eFrame === 1 && mobFxImages[10]?.complete) {
        ctx.save();
        ctx.globalAlpha = 0.55;
        ctx.drawImage(mobFxImages[10], act.x + 12 * dir - sz * 0.45, act.y - sz * 0.45, sz * 0.9, sz * 0.9);
        ctx.restore();
      }

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(act.x + offX, act.y + offY);
      ctx.rotate(rot);
      ctx.scale(dir * scX, scY);
      // [v9.4] 보스(boss_hd_*)와 야생 몬스터(mob_wild_0..31) 모두 동행 펫(pet_*)과 100% 완전 분리!
      const spImg = isBoss
        ? (bossHdImages[act.sid] || mobWildImages[31])
        : mobWildImages[((act.sid % 32) + 32) % 32];
      if (spImg?.complete && spImg.naturalWidth > 0) {
        if (hitFlash || (eState === 4 && eFrame === 0)) {
          ctx.filter = isBoss
            ? 'brightness(1.24) contrast(1.06) drop-shadow(0 12px 18px rgba(0,0,0,0.68))'
            : 'brightness(2.25) contrast(1.2)';
        } else {
          ctx.filter = isBoss
            ? 'drop-shadow(0 12px 18px rgba(0,0,0,0.68))'
            : 'drop-shadow(0 6px 4px rgba(0,0,0,0.48))';
        }
        ctx.drawImage(spImg, -sz * 0.5, -sz * 0.5, sz, sz);
        ctx.filter = 'none';
      }
      ctx.restore();

      // 몬스터 3프레임 전투 오버레이 스프라이트 (발톱/크리티컬/회피연기/피격별/승천영혼!)
      if (fxIdx >= 0 && mobFxImages[fxIdx]?.complete) {
        const fxSz = isBoss ? 128 : 44;
        const fxY = eState === 5 && eFrame === 2 ? act.y - sz * 0.58 : act.y - sz * 0.18;
        const fxX = (eState === 1 || eState === 2) ? act.x + (isBoss ? 78 : 18) * dir : act.x;
        ctx.drawImage(mobFxImages[fxIdx], fxX - fxSz * 0.5, fxY - fxSz * 0.5, fxSz, fxSz);
        if (isBoss && eState === 5 && mobFxImages[15]?.complete) {
          ctx.drawImage(mobFxImages[15], act.x - 64, act.y - sz * 0.58, 128, 128);
        }
      }

      if (eState !== 5 && (isBoss || eliteKind > 0 || act.hpR < 0.99)) {
        const barW = isBoss ? 240 : (eliteKind > 0 ? 64 : 44);
        const barH = isBoss ? 20 : (eliteKind > 0 ? 11 : 9);
        drawSpriteHpBar(act.x, act.y - sz * 0.49, barW, barH, act.hpR, false);
      }
      if (eState !== 5 && eliteKind > 0) {
        const badgeImg = shopImages[eliteKind === 2 ? 4 : 3];
        if (badgeImg?.complete && badgeImg.naturalWidth > 0) {
          ctx.drawImage(badgeImg, act.x - 13, act.y - sz * 0.52 - 26, 26, 26);
        }
      }

      if (eState !== 5 && act.smask !== 0) {
        let sxOff = act.x - 9;
        for (const [bit, sImg] of statusIconMap) {
          if ((act.smask & bit) && sImg?.complete) {
            ctx.drawImage(sImg, sxOff, act.y - sz * 0.72, 18, 18);
            sxOff += 16;
          }
        }
      }
    } else if (act.kind === 'pet') {
      const rx = Math.max(leftW + 40, Math.min(leftW + viewW - 40, act.x));
      const ry = Math.max(topW + 96, Math.min(topW + viewH - 58, act.y));
      const sz = 48 + act.stage * 2.2 + (act.syncTier - 1) * (isHumbleZone ? 1.2 : 2.5);
      const pDir = act.faceLeft ? -1 : 1;

      // [v9.1] 동행 펫 지면 착지 그림자 + 4상태(보행·공격돌진·스킬시전·피격움찔·대기호흡) 자연 모션!
      let offX = 0, hopY = 0, rot = 0, scX = 1, scY = 1, petFxIdx = -1, hitGlow = false;
      if (act.petState === 1) {
        // 3프레임 전방 돌진 공격 모션 (준비 웅크림 -> 날카로운 돌진 타격 -> 착지)
        offX = [-5, 15, 5][act.petFrame] * pDir;
        hopY = [0, 5.5, 1.5][act.petFrame];
        rot = [-0.14, 0.22, 0.06][act.petFrame] * pDir;
        scX = [0.92, 1.20, 1.05][act.petFrame];
        scY = [1.08, 0.88, 0.97][act.petFrame];
        petFxIdx = [0, 1, -1][act.petFrame];
      } else if (act.petState === 2) {
        // 3프레임 광역 스킬 발현 모션 (기운 응축 -> 점프 파동 방출 -> 안착)
        hopY = [0, 9.5, 3.0][act.petFrame];
        rot = [0.0, -0.08, 0.0][act.petFrame] * pDir;
        scX = [1.14, 1.16, 1.03][act.petFrame];
        scY = [0.86, 1.16, 0.97][act.petFrame];
        if (act.petFrame === 1) petFxIdx = 3;
      } else if (act.petState === 3) {
        // 3프레임 피격 리액션 모션 (뒤로 밀림 + 경직 흔들림 + 피격 플래시)
        offX = [-9, -5, -2][act.petFrame] * pDir;
        hopY = [2, 0, 0][act.petFrame];
        rot = [-0.24, 0.14, -0.05][act.petFrame] * pDir;
        scX = [0.88, 1.16, 1.03][act.petFrame];
        scY = [1.14, 0.82, 0.97][act.petFrame];
        petFxIdx = 4 + act.petFrame;
        hitGlow = act.petFrame === 0;
      } else if (act.petMoving) {
        // 지면을 실제로 딛고 달리는 좌·우 교차 보행 스텝 (발이 매 스텝 땅에 착지!)
        const stride = Math.sin(tSec * 12.8 + act.slot * 2.1);
        const absS = Math.abs(stride);
        hopY = absS * 5.2;
        rot = stride * 0.11;
        scX = 1.05 - absS * 0.07;
        scY = 0.95 + absS * 0.08;
      } else {
        // 정지 상태: 공중에 뜨지 않고 지면에 발을 붙인 채 차분한 호흡만 수행!
        const breath = Math.sin(tSec * 3.8 + act.slot * 1.4);
        hopY = 0;
        scX = 1.0 + breath * 0.028;
        scY = 1.0 - breath * 0.028;
      }

      // 1) 발밑 지면 접촉 그림자 (점프/스텝 높이에 반비례하여 자연스럽게 축소·연해짐!)
      drawActorShadow(rx + offX * 0.6, ry + sz * 0.34, sz * 0.78, sz * 0.30, hopY, 0.54);

      if ((act.skin > 0 || (!isHumbleZone && act.syncTier >= 4)) && dkJadeRimImg?.complete && dkJadeRimImg.naturalWidth > 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = isHumbleZone ? 0.20 : 0.30;
        ctx.drawImage(dkJadeRimImg, rx + offX * 0.5 - 26, ry + 10, 52, 20);
        ctx.restore();
      }

      // 보행 시 발밑 잔먼지 모션
      if (act.petMoving && act.petState === 0 && Math.floor(tSec * 8 + act.slot) % 3 === 0 && mobFxImages[8]?.complete) {
        ctx.save();
        ctx.globalAlpha = 0.36;
        ctx.drawImage(mobFxImages[8], rx - pDir * 18 - 12, ry + sz * 0.16, 24, 24);
        ctx.restore();
      }

      ctx.save();
      ctx.translate(rx + offX, ry - hopY);
      ctx.rotate(rot);
      ctx.scale(-pDir * scX, scY); // pet_*.png 기본 시선 좌측 기준: pDir=+1(우측 이동/조준)일 때 좌우 반전!
      const pImg = petImages[act.sid];
      if (pImg?.complete) {
        ctx.filter = hitGlow ? 'brightness(2.1) contrast(1.15)' : 'none';
        ctx.drawImage(pImg, -sz * 0.5, -sz * 0.5, sz, sz);
        ctx.filter = 'none';
      }
      ctx.restore();

      // 공격 타격 발톱 / 스킬 발광 / 피격 별 오버레이 스프라이트!
      if (petFxIdx >= 0 && mobFxImages[petFxIdx]?.complete) {
        const fxX = act.petState === 1 ? rx + offX + pDir * (sz * 0.36) : rx + offX;
        const fxY = ry - hopY - sz * 0.12;
        ctx.drawImage(mobFxImages[petFxIdx], fxX - 19, fxY - 19, 38, 38);
      }

      if (act.skin === 1 && dnaImages[17]?.complete) {
        ctx.drawImage(dnaImages[17], rx + offX - 11, ry - sz * 0.5 - hopY - 10, 22, 22);
      }

      // 동행 펫 인런 각성 게이지 바 (지면 고정 위치)
      const gaugeFill = act.syncTier >= 5 ? 1.0 : act.syncGauge;
      drawSpriteHpBar(rx, ry + 23, 38, 7, gaugeFill, true);

      const petObj = uiState?.activePets?.[act.slot];
      const specName = uiState?.catalog?.[act.sid]?.name;
      if (petObj) {
        ctx.save();
        ctx.font = "10.5px 'Jua', sans-serif";
        ctx.textAlign = 'center';
        ctx.lineWidth = 3.0;
        ctx.strokeStyle = '#111522';
        const isRenamed = specName && petObj.name !== specName;
        ctx.fillStyle = act.syncTier >= 5 ? '#fde047' : (isRenamed ? '#f472b6' : '#bae6fd');
        const lbl = isRenamed ? `${petObj.name}·${act.syncTier}단` : `각성${act.syncTier}단`;
        ctx.strokeText(lbl, rx, ry + 38);
        ctx.fillText(lbl, rx, ry + 38);
        ctx.restore();
      }
    } else if (act.kind === 'hero') {
      const hSize = 84;
      let poseImg = classImages[pClass];
      let hHop = 0;
      let hRot = 0;
      let hOverlayFx = -1;

      if (pAnimState === 1) {
        // 3프레임 기본 공격 (1, 2, 3)
        poseImg = heroAnimImages[pClass]?.[1 + pAnimFrame] || poseImg;
        hHop = [0, 3, 1][pAnimFrame];
      } else if (pAnimState === 2) {
        // 3프레임 크리티컬 / 필살기 공격 (4, 5, 6)
        poseImg = heroAnimImages[pClass]?.[4 + pAnimFrame] || poseImg;
        hHop = [3, 8, 2][pAnimFrame];
        if (pAnimFrame === 1) hOverlayFx = 3;
      } else if (pAnimState === 3) {
        // 3프레임 회피 (7, 8, 9)
        poseImg = heroAnimImages[pClass]?.[7 + pAnimFrame] || poseImg;
        hHop = [1, 7, 2][pAnimFrame];
        hOverlayFx = 8 + pAnimFrame;
      } else if (pAnimState === 4) {
        // 3프레임 피격 (10, 11, 12)
        poseImg = heroAnimImages[pClass]?.[10 + pAnimFrame] || poseImg;
        hOverlayFx = 4 + pAnimFrame;
      } else if (pAnimState === 5) {
        // 3프레임 사망/다운 (13, 14, 15)
        poseImg = heroAnimImages[pClass]?.[13 + pAnimFrame] || poseImg;
        hOverlayFx = 12 + pAnimFrame;
      } else if (pMoving) {
        // 3프레임 질주 스텝
        const runStep = Math.floor(tSec * 9.0) % 3;
        poseImg = runStep === 1 ? classImages[pClass] : (heroAnimImages[pClass]?.[0] || classImages[pClass]);
        hHop = [1, 6, 2][runStep];
        hRot = [-0.06, 0.0, 0.06][runStep] * pFace;
      } else {
        // 대기 호흡 (발은 지면에 고정!)
        hHop = 0;
      }

      drawActorShadow(px, py + 29, 64, 24, hHop, 0.58);

      const eqGrade = uiState?.equipAuraGrade || 0;
      const fullSet = (uiState?.fullSetId ?? -1) >= 0;
      if ((eqGrade > 0 || equipBurstTimer > 0) && hdVfxImages[14]?.complete) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const ringW = 68 + eqGrade * 7 + Math.sin(tSec * 7.5) * 5;
        const ringH = ringW * 0.44;
        ctx.globalAlpha = fullSet ? 0.72 : Math.min(0.58, 0.24 + eqGrade * 0.05);
        ctx.drawImage(hdVfxImages[14], px - ringW * 0.5, py + 10 - ringH * 0.5, ringW, ringH);
        if (fullSet && hdVfxImages[7]?.complete) {
          ctx.save();
          ctx.translate(px, py + 10);
          ctx.scale(1, 0.46);
          ctx.rotate(tSec * 2.4);
          ctx.globalAlpha = 0.55;
          ctx.drawImage(hdVfxImages[7], -54, -54, 108, 108);
          ctx.restore();
        }
        if (equipBurstTimer > 0 && buffSeqAegisImg?.complete) {
          const bp = 1.0 - Math.min(1, equipBurstTimer / 1.3);
          const fPos = bp < 0.25 ? (bp / 0.25) * 1.6 : (bp < 0.70 ? 1.6 + ((bp - 0.25) / 0.45) * 1.9 : 3.5 + ((bp - 0.70) / 0.30) * 1.5);
          const dSz = 118 + bp * 44;
          drawZoneStripCrossfade(buffSeqAegisImg, fPos, false, px, py - 4, dSz, dSz, Math.min(0.92, equipBurstTimer * 0.86), 'source-over', false);
        }
        ctx.restore();
      }

      if (pUltActive) {
        const auraSheet = heroUltSheets[pClass] || heroUltSheets[2];
        const auraSz = isHumbleZone ? 104 : 134;
        const auraWave = 1.15 + (0.5 + 0.5 * Math.sin(tSec * 7.2)) * 2.55;
        drawZoneStripCrossfade(auraSheet, auraWave, false, px, py - 6, auraSz, auraSz, isHumbleZone ? 0.44 : 0.58, 'source-over', false);
      }

      // [v9.4] 플레이어 전용 성광 보호막 버프(buff_seq_aegis) 4막 생애주기: 연꽃 문양 개화 -> 방벽 유지 -> 별빛 입자 승천 소멸!
      if (pShieldRatio > 0.025) {
        const prevSh = smoothHeroShield;
        smoothHeroShield = Math.min(1.0, smoothHeroShield + dt * 3.8);
        const shF = prevSh < 0.85
          ? smoothHeroShield * 2.2
          : (1.95 + (0.5 + 0.5 * Math.sin(tSec * 5.2)) * 1.55);
        const shSc = 0.82 + smoothHeroShield * 0.18;
        drawZoneStripCrossfade(buffSeqAegisImg, shF, false, px, py - 2, 108 * shSc, 102 * shSc, (0.28 + Math.min(0.65, pShieldRatio * 0.45)) * smoothHeroShield, 'source-over', false);
      } else if (smoothHeroShield > 0.015) {
        smoothHeroShield = Math.max(0, smoothHeroShield - dt * 1.9);
        const decayP = 1.0 - smoothHeroShield;
        const shF = 3.55 + decayP * 1.45;
        drawZoneStripCrossfade(buffSeqAegisImg, shF, false, px, py - 4 - decayP * 14, 112 + decayP * 18, 106 + decayP * 16, smoothHeroShield * 0.68, 'source-over', false);
      }

      if (pAnimState === 3 && mobFxImages[10]?.complete) {
        ctx.save();
        ctx.globalAlpha = 0.52;
        ctx.drawImage(mobFxImages[10], px - pFace * 22 - 34, py - 38, 68, 68);
        ctx.restore();
      }

      ctx.save();
      ctx.translate(px, py - hHop);
      ctx.rotate(hRot);
      ctx.scale(pFace, 1);
      if (poseImg?.complete && poseImg.naturalWidth > 0) {
        ctx.filter = (pAnimState === 4 && pAnimFrame === 0)
          ? 'brightness(1.85) drop-shadow(0 7px 5px rgba(0,0,0,0.55))'
          : 'drop-shadow(0 7px 5px rgba(0,0,0,0.55))';
        ctx.drawImage(poseImg, -hSize * 0.5, -hSize * 0.5, hSize, hSize);
        ctx.filter = 'none';
      } else if (classImages[pClass]?.complete) {
        ctx.drawImage(classImages[pClass], -hSize * 0.5, -hSize * 0.5, hSize, hSize);
      }
      ctx.restore();

      if (hOverlayFx >= 0 && mobFxImages[hOverlayFx]?.complete) {
        ctx.drawImage(mobFxImages[hOverlayFx], px - 24, py - hSize * 0.56, 48, 48);
      }

      drawSpriteHpBar(px, py + 34, 58, 12, pHpRatio, true);
      const customHeroName = (uiState?.playerName || '').trim();
      if (customHeroName) {
        ctx.save();
        ctx.font = "12px 'Jua', sans-serif";
        ctx.textAlign = 'center';
        ctx.lineWidth = 3.4;
        ctx.strokeStyle = '#090d16';
        ctx.fillStyle = '#fde047';
        ctx.strokeText(customHeroName, px, py + 58);
        ctx.fillText(customHeroName, px, py + 58);
        ctx.restore();
      }
    }
  }

  // [v9.4] 1-B) 지속 장판 상단 볼류메트릭 연기·화산재·독안개 피어오름 패스 (4막 소멸기까지 검은 연기 잔해가 자연스럽게 상승하며 여운 소멸!)
  for (const z of zones) {
    if (z.kind === 6 || z.ttl <= 0.06) continue;
    if (Math.abs(z.x - camX) > viewW && Math.abs(z.y - camY) > viewH) continue;
    const zSheet = zoneSeqSheets[z.kind] || zoneSeqWaterImg;
    const maxDur = Math.max(1.4, z.maxTtl || 3.5);
    const age = Math.max(0, maxDur - z.ttl);
    if (age < 0.24) continue;
    const seed = Math.abs(z.x * 0.031 + z.y * 0.047) % 6.283;
    const puffCnt = z.kind === 1 || z.kind === 3 ? 2 : 1;
    const introIn = Math.min(1, (age - 0.24) / 0.45);
    const fadeEnd = Math.min(1, z.ttl / 0.65);
    for (let pIdx = 0; pIdx < puffCnt; pIdx++) {
      const cyc = (tSec * (z.kind === 1 ? 0.92 : 0.78) + seed * 0.35 + pIdx * 0.5) % 1.0;
      const bell = Math.sin(cyc * Math.PI);
      const riseY = cyc * (z.kind === 1 || z.kind === 3 ? 32 : 20);
      const swayX = Math.sin(tSec * 2.4 + seed + pIdx * 2.2) * (z.r * 0.26);
      const topF = z.ttl < 0.95 ? (4.0 + cyc * 1.0) : (2.7 + cyc * 2.25);
      const wispSz = z.r * (z.kind === 1 ? 1.42 : 1.18) * (0.84 + cyc * 0.28);
      const topAlpha = bell * introIn * fadeEnd * (z.kind === 1 ? 0.42 : (z.kind === 3 ? 0.36 : 0.28));
      drawZoneStripCrossfade(
        zSheet,
        topF,
        false,
        z.x + swayX,
        z.y + z.r * 0.08 - riseY,
        wispSz,
        wispSz * 0.92,
        topAlpha,
        'source-over',
        pIdx === 1,
      );
    }
  }

  // ===== [v9.4] 4진영(보스 · 플레이어 · 펫 · 야생몬스터) 100% 고유 투사체 + 비행·소멸 생애주기 플립북 렌더링 =====
  const drawAnimatedProjStrip = (stripImg, fPos, x, y, angRad, w, h, alpha = 0.94, wrap = true) => {
    if (!stripImg?.complete || !stripImg.naturalWidth || alpha <= 0.01) return;
    const f0 = wrap ? (((Math.floor(fPos) % 6) + 6) % 6) : Math.min(5, Math.max(0, Math.floor(fPos)));
    const f1 = wrap ? ((f0 + 1) % 6) : Math.min(5, f0 + 1);
    const frac = fPos - Math.floor(fPos);
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.translate(x, y);
    ctx.rotate(angRad);
    if (f0 === f1 || frac < 0.02) {
      ctx.globalAlpha = alpha;
      ctx.drawImage(stripImg, f0 * 256, 0, 256, 256, -w * 0.56, -h * 0.5, w, h);
    } else {
      ctx.globalAlpha = alpha * (1.0 - frac);
      ctx.drawImage(stripImg, f0 * 256, 0, 256, 256, -w * 0.56, -h * 0.5, w, h);
      ctx.globalAlpha = alpha * frac;
      ctx.drawImage(stripImg, f1 * 256, 0, 256, 256, -w * 0.56, -h * 0.5, w, h);
    }
    ctx.restore();
  };

  for (const pr of projs) {
    if (Math.abs(pr.x - camX) > viewW * 0.74 || Math.abs(pr.y - camY) > viewH * 0.74) continue;
    const pSeed = Math.abs(pr.x * 0.019 + pr.y * 0.023);
    // 투사체 잔여 수명 기반 자연 소멸기(사거리 끝 소멸 시 툭 사라지지 않고 4~5프레임 잔불로 흩어지며 페이드아웃!)
    const isFizzling = pr.ttlRem > 0.001 && pr.ttlRem < 0.22;
    const fizzleP = isFizzling ? (1.0 - pr.ttlRem / 0.22) : 0.0;
    const animF = isFizzling ? (3.8 + fizzleP * 1.2) : ((tSec * 16.5 + pSeed) % 6.0);
    const lifeScale = isFizzling ? (1.0 + fizzleP * 0.20) : 1.0;
    const lifeAlpha = isFizzling ? (0.5 * (1.0 + Math.cos(fizzleP * Math.PI))) : 1.0;

    if (pr.spriteId === 200) {
      // [보스 전용] 심연 재앙 해골 화염탄 (boss_proj_seq.png — 플레이어·펫·일반몬스터와 공유 0%!)
      const sz = Math.max(52, pr.r * 4.35) * lifeScale;
      drawAnimatedProjStrip(bossProjSeqImg, animF, pr.x, pr.y, pr.ang, sz * 1.28, sz * 0.96, 0.95 * lifeAlpha, !isFizzling);
      continue;
    }

    if (pr.spriteId === 210) {
      // [야생 몬스터 전용] 야생 주술 독침·원혼 뼈화살 (mob_proj_seq.png — 보스·플레이어·펫과 공유 0%!)
      const sz = Math.max(40, pr.r * 3.9) * lifeScale;
      drawAnimatedProjStrip(mobProjSeqImg, animF, pr.x, pr.y, pr.ang, sz * 1.22, sz * 0.92, 0.93 * lifeAlpha, !isFizzling);
      continue;
    }

    if (pr.spriteId >= 100 && pr.spriteId <= 115) {
      // [플레이어 5직업 전용] 직업 고유 투사체 시트 5종 (hero_proj_0..4.png — 동행 펫 투사체와 공유 0%!)
      const cIdx = pr.spriteId - 100;
      const clsIdx = cIdx <= 2 ? 0 : (cIdx <= 5 ? 1 : (cIdx <= 8 ? 2 : (cIdx <= 11 ? 3 : 4)));
      const clsProjSheet = heroProjSheets[clsIdx] || heroProjSheets[2];
      const waveW = Math.max(isHumbleZone ? 58 : 72, pr.r * 5.0) * lifeScale;
      const waveH = waveW * 0.82;
      drawAnimatedProjStrip(clsProjSheet, animF, pr.x, pr.y, pr.ang, waveW, waveH, 0.95 * lifeAlpha, !isFizzling);
      continue;
    }

    // [동행 펫 전용] 7대 원소 고유 스킬 투사체 (proj_seq_* 7종 — 플레이어·보스·몬스터와 공유 0%!)
    const pSheet = projSeqElemMap[pr.elem % 7] || projSeqWaterImg;
    const pW = Math.max(isHumbleZone ? 46 : 58, pr.r * 4.5) * lifeScale;
    const pH = pW * 0.80;
    drawAnimatedProjStrip(pSheet, animF, pr.x, pr.y, pr.ang, pW, pH, 0.92 * lifeAlpha, !isFizzling);
  }

  // ===== [v9.4] 전 스킬·타격·버프·보스기 통합 『4막 자연 생애주기(전조 도입 -> 솟구침 -> 폭발·파편 -> 연기·잔해 여운 소멸)』 플립북 엔진 =====
  const drawLivingFlipbook = (
    stripImg,
    rawProg,
    cx,
    cy,
    baseW,
    baseH,
    rotRad = 0,
    opacity = 1.0,
    cellW = 256,
    cellH = 256,
    anchorY = 0.5,
  ) => {
    if (!stripImg?.complete || !stripImg.naturalWidth) return;
    const p = Math.max(0, Math.min(0.999, rawProg));
    let fPos;
    let dynScale;
    let envAlpha = 1.0;
    let smokeDriftY = 0;

    if (p < 0.16) {
      // 1막 도입부(전조·균열): 갑작스러운 팝인 없이 작은 균열/불꽃 씨앗에서 부드럽게 피어오름
      const u = p / 0.16;
      const easeIn = Math.sin(u * Math.PI * 0.5);
      fPos = easeIn * 1.15;
      dynScale = 0.60 + easeIn * 0.28;
      envAlpha = 0.20 + easeIn * 0.80;
    } else if (p < 0.46) {
      // 2막 상승기(확장·분출): 에너지·용암·검기가 솟구치며 팽창
      const u = (p - 0.16) / 0.30;
      const easeMid = 1.0 - Math.pow(1.0 - u, 1.8);
      fPos = 1.15 + easeMid * 1.70;
      dynScale = 0.88 + easeMid * 0.20;
    } else if (p < 0.72) {
      // 3막 절정기(폭발·파편 비산): 사방으로 파편과 충격파가 튀며 최고 밀도 발현
      const u = (p - 0.46) / 0.26;
      fPos = 2.85 + u * 1.25;
      dynScale = 1.08 + u * 0.10;
    } else {
      // 4막 쇠퇴기(연기·잔해 여운 소멸): 잔불과 연기가 위로 살짝 피어오르며 코사인 곡선으로 서서히 사라짐
      const u = (p - 0.72) / 0.28;
      fPos = 4.10 + u * 0.90;
      dynScale = 1.18 + u * 0.10;
      smokeDriftY = -u * (baseH * 0.085);
      envAlpha = 0.5 * (1.0 + Math.cos(u * Math.PI));
    }

    const f0 = Math.min(5, Math.floor(fPos));
    const f1 = Math.min(5, f0 + 1);
    const frac = fPos - f0;
    const w = baseW * dynScale;
    const h = baseH * dynScale;
    const finalAlpha = Math.max(0, Math.min(1, opacity * envAlpha));
    if (finalAlpha <= 0.01) return;

    ctx.save();
    ctx.translate(cx, cy + smokeDriftY);
    if (rotRad !== 0) ctx.rotate(rotRad);
    ctx.globalCompositeOperation = 'source-over';
    if (f0 === f1 || frac < 0.02) {
      ctx.globalAlpha = finalAlpha;
      ctx.drawImage(stripImg, f0 * cellW, 0, cellW, cellH, -w * 0.5, -h * anchorY, w, h);
    } else {
      ctx.globalAlpha = finalAlpha * (1.0 - frac);
      ctx.drawImage(stripImg, f0 * cellW, 0, cellW, cellH, -w * 0.5, -h * anchorY, w, h);
      ctx.globalAlpha = finalAlpha * frac;
      ctx.drawImage(stripImg, f1 * cellW, 0, cellW, cellH, -w * 0.5, -h * anchorY, w, h);
    }
    ctx.restore();
  };

  const elemFlipbookMap = [
    vfxSeqChiImg,      // 0: Physical (Pet Exclusive)
    vfxSeqWaterImg,    // 1: Water (Pet Exclusive)
    vfxSeqThunderImg,  // 2: Lightning (Pet Exclusive)
    zoneSeqPoisonImg,  // 3: Poison (Pet Exclusive)
    vfxSeqFireImg,     // 4: Fire (Pet Exclusive)
    vfxSeqIceImg,      // 5: Cold (Pet Exclusive)
    vfxSeqVoidImg,     // 6: Gravity/Void (Pet Exclusive)
  ];

  // 무절단 창끝 테이퍼 빔 렌더러: 양끝 0-alpha 페더링 + 4막 두께/투명도 생애주기(예열 실선 -> 최대 방출 -> 플라즈마 실연기 소멸)
  const drawHorizontalBeamFlipbook = (beamImg, rawProg, fPos, x1, y1, x2, y2, baseBh, maxAlpha) => {
    if (!beamImg?.complete || !beamImg.naturalWidth || maxAlpha <= 0.01) return;
    const p = Math.max(0, Math.min(0.999, rawProg));
    let thickMult = 1.0;
    let lifeEnv = 1.0;
    if (p < 0.16) {
      const u = p / 0.16;
      thickMult = 0.36 + Math.sin(u * Math.PI * 0.5) * 0.64;
      lifeEnv = 0.30 + u * 0.70;
    } else if (p > 0.66) {
      const u = (p - 0.66) / 0.34;
      thickMult = Math.max(0.24, 1.0 - u * 0.68);
      lifeEnv = 0.5 * (1.0 + Math.cos(u * Math.PI));
    }
    const alpha = maxAlpha * lifeEnv;
    if (alpha <= 0.01) return;
    const bh = baseBh * thickMult;
    const dx = x2 - x1, dy = y2 - y1;
    const dist = Math.max(40, Math.hypot(dx, dy));
    const f0 = Math.min(5, Math.max(0, Math.floor(fPos)));
    const f1 = Math.min(5, f0 + 1);
    const frac = fPos - f0;
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.translate(x1, y1);
    ctx.rotate(Math.atan2(dy, dx));
    // 양끝 창끝 플룸이 (x1,y1)~(x2,y2) 바깥으로 자연스럽게 번지도록 여유 패딩 부여 (칼로 자른 직각 절단 0%!)
    const startX = -bh * 0.22;
    const drawLen = dist + bh * 0.48;
    if (f0 === f1 || frac < 0.02) {
      ctx.globalAlpha = alpha;
      ctx.drawImage(beamImg, 0, f0 * 128, 512, 128, startX, -bh * 0.5, drawLen, bh);
    } else {
      ctx.globalAlpha = alpha * (1.0 - frac);
      ctx.drawImage(beamImg, 0, f0 * 128, 512, 128, startX, -bh * 0.5, drawLen, bh);
      ctx.globalAlpha = alpha * frac;
      ctx.drawImage(beamImg, 0, f1 * 128, 512, 128, startX, -bh * 0.5, drawLen, bh);
    }
    ctx.restore();
  };

  for (const fx of vfxs) {
    const elemId = Math.floor(fx.ea / 10) % 7;
    const prog = 1.0 - Math.min(1, fx.ea % 10);
    const baseOp = isHumbleZone ? 0.86 : 0.94;

    if (fx.kind === 0) {
      // [동행 펫 전용] 연쇄 전격 아크 + 피격 전격 파열
      const arcFrame = ((prog * 10.5 + Math.abs(fx.x1 * 0.03)) % 5.99);
      const bh = isHumbleZone ? 44 : 64;
      drawHorizontalBeamFlipbook(beamSeqArcImg, prog, arcFrame, fx.x1, fx.y1, fx.x2, fx.y2, bh, 0.95);
      drawLivingFlipbook(vfxSeqThunderImg, prog, fx.x2, fx.y2, isHumbleZone ? 72 : 98, isHumbleZone ? 72 : 98, 0, baseOp);
    } else if (fx.kind === 1) {
      // [동행 펫 전용] 7원소 폭발 플립북
      if (!isHumbleZone && prog < 0.25) shakeMag = Math.max(shakeMag, 4.0);
      const d = Math.max(88, fx.r * 2.05);
      const sheet = elemFlipbookMap[elemId] || vfxSeqFireImg;
      drawLivingFlipbook(sheet, prog, fx.x1, fx.y1, d, d, 0, baseOp);
    } else if (fx.kind === 2) {
      // [동행 펫 전용] 무절단 창끝 나선 브레스(beam_seq_laser) + 포구(x1) & 탄착 끝점(x2) 양단 파열!
      const bh = Math.max(isHumbleZone ? 48 : 70, fx.r * 2.95);
      drawHorizontalBeamFlipbook(beamSeqLaserImg, prog, prog * 5.0, fx.x1, fx.y1, fx.x2, fx.y2, bh, 0.94);
      const capSheet = elemFlipbookMap[elemId] || vfxSeqFireImg;
      drawLivingFlipbook(capSheet, prog, fx.x1, fx.y1, 88, 88, 0, baseOp * 0.86);
      drawLivingFlipbook(capSheet, prog, fx.x2, fx.y2, 84, 84, 0, baseOp * 0.84);
    } else if (fx.kind === 3) {
      // [동행 펫 전용] 검기 교차 참격
      const d = Math.max(96, fx.r * 2.15);
      drawLivingFlipbook(vfxSeqSlashImg, prog, fx.x1, fx.y1, d, d, 0, baseOp);
    } else if (fx.kind === 4) {
      // [동행 펫 전용] 천공 포털 낙뢰 강타
      if (!isHumbleZone && prog > 0.18 && prog < 0.45) shakeMag = Math.max(shakeMag, 5.0);
      const pw = Math.max(isHumbleZone ? 114 : 160, fx.r * 1.95);
      const ph = pw * 1.5;
      drawLivingFlipbook(vfxSeqSkyboltImg, prog, fx.x1, fx.y1, pw, ph, 0, baseOp, 256, 384, 0.84);
    } else if (fx.kind === 5) {
      // [동행 펫 전용] 에메랄드 질풍 / 서리 소용돌이
      const d = Math.max(96, fx.r * 2.1);
      const sheet = elemId === 5 ? vfxSeqIceImg : (elemId === 3 ? zoneSeqPoisonImg : vfxSeqEmeraldImg);
      drawLivingFlipbook(sheet, prog, fx.x1, fx.y1, d, d, 0, baseOp);
    } else if (fx.kind === 6) {
      // [동행 펫 전용] 빙하 결정 파열 / 맹독 포자 구름 기폭
      const d = Math.max(98, fx.r * 2.15);
      if (elemId === 3) {
        drawLivingFlipbook(zoneSeqPoisonImg, prog, fx.x1, fx.y1, d * 1.12, d * 1.0, 0, baseOp);
      } else {
        drawLivingFlipbook(vfxSeqIceImg, prog, fx.x1, fx.y1, d, d, 0, baseOp);
      }
    } else if (fx.kind === 7) {
      // [동행 펫 전용] 중력 특이점
      const d = Math.max(116, fx.r * 2.2);
      drawLivingFlipbook(vfxSeqVoidImg, prog, fx.x1, fx.y1, d, d, 0, baseOp);
    } else if (fx.kind === 8) {
      // [동행 펫 전용] 수호 투기 파열 / 음파 공명
      const d = Math.max(108, fx.r * 2.1);
      const sheet = fx.x2 > 0.5 ? vfxSeqEmeraldImg : vfxSeqChiImg;
      drawLivingFlipbook(sheet, prog, fx.x1, fx.y1, d, d, 0, baseOp);
    } else if (fx.kind === 9) {
      // [동행 펫 전용] 심해 해일 소용돌이
      const d = Math.max(115, fx.r * 2.15);
      drawLivingFlipbook(vfxSeqWaterImg, prog, fx.x1, fx.y1, d, d, 0, baseOp);
    } else if (fx.kind === 10) {
      // [동행 펫 전용] 혜성 강하 -> 지면 파열
      const d = Math.max(118, fx.r * 2.2);
      const impSheet = elemId === 6 ? vfxSeqVoidImg : vfxSeqFireImg;
      const cometSheet = elemId === 6 ? projSeqVoidImg : projSeqFireImg;
      if (prog < 0.34) {
        const u = prog / 0.34;
        drawLivingFlipbook(impSheet, u * 0.22, fx.x1, fx.y1, d * 0.72, d * 0.52, 0, baseOp * 0.80);
        const fall = (1.0 - u) * (isHumbleZone ? 130 : 185);
        const mSz = d * 0.72;
        drawAnimatedProjStrip(cometSheet, (tSec * 18.0) % 6.0, fx.x1 + fall * 0.55, fx.y1 - fall, 2.08, mSz * 1.25, mSz * 0.92, 0.96);
      } else {
        const burstP = 0.18 + ((prog - 0.34) / 0.66) * 0.82;
        drawLivingFlipbook(impSheet, burstP, fx.x1, fx.y1, d, d, 0, baseOp);
      }
    } else if (fx.kind === 11) {
      // [동행 펫 전용] 초승달 참격
      const d = Math.max(92, fx.r * 1.95);
      drawLivingFlipbook(vfxSeqSlashImg, prog, fx.x1, fx.y1, d, d, fx.x2, baseOp);
    } else if (fx.kind === 12) {
      // [동행 펫 전용] 비취 가시·깃털 바람개비 충격파 (pet_seq_thorn.png)
      const d = Math.max(84, fx.r * 2.05);
      drawLivingFlipbook(petSeqThornImg, prog, fx.x1, fx.y1, d, d, 0, baseOp);
    } else if (fx.kind >= 20 && fx.kind <= 24) {
      // [플레이어 5직업 100% 전용] 고유 특수기·타격·각성 폭발 (hero_ult_0..4.png — 펫/보스/몬스터 공유 0%!)
      if (!isHumbleZone && prog > 0.14 && prog < 0.40 && fx.r >= 120) shakeMag = Math.max(shakeMag, 4.5);
      const clsSheet = heroUltSheets[fx.kind - 20] || heroUltSheets[2];
      const d = Math.max(90, fx.r * 2.12);
      drawLivingFlipbook(clsSheet, prog, fx.x1, fx.y1, d, d, 0, 0.96);
    } else if (fx.kind >= 30 && fx.kind <= 35) {
      // [거대 보스 100% 전용] 6대 바이옴 대지 파열 슬램 (boss_slam_* — 균열->분출->파편->연기 4막 생애주기!)
      if (prog > 0.16 && prog < 0.44) shakeMag = Math.max(shakeMag, 6.2);
      const bSheet = bossSlamSheets[fx.kind - 30] || bossSlamSheets[5];
      const d = Math.max(154, fx.r * 2.25);
      drawLivingFlipbook(bSheet, prog, fx.x1, fx.y1, d, d, 0, 0.96);
    } else if (fx.kind === 36) {
      // [거대 보스 100% 전용] 무절단 창끝 심연 파멸 레이저 브레스 (boss_beam_seq.png + 포구/끝점 양단 차원 파열!)
      if (prog > 0.12 && prog < 0.46) shakeMag = Math.max(shakeMag, 5.8);
      const bh = Math.max(78, fx.r * 3.15);
      drawHorizontalBeamFlipbook(bossBeamSeqImg, prog, prog * 5.0, fx.x1, fx.y1, fx.x2, fx.y2, bh, 0.96);
      drawLivingFlipbook(bossSlamSheets[5], prog, fx.x1, fx.y1, 124, 124, 0, 0.90);
      drawLivingFlipbook(bossSlamSheets[5], prog, fx.x2, fx.y2, 118, 118, 0, 0.88);
    } else if (fx.kind === 40) {
      // [야생 몬스터 · 현상금 엘리트 100% 전용] 암흑 저주 충격파 (mob_hit_seq.png)
      const d = Math.max(108, fx.r * 2.15);
      drawLivingFlipbook(mobHitSeqImg, prog, fx.x1, fx.y1, d, d, 0, 0.94);
    }
  }

  // [v9.4] 플레이어 5직업 100% 전용 眞 각성 필살기 연쇄 파동 (hero_ult_0..4.png 단독 사용 · 펫 이펙트 공유 0%!)
  if (ultAwakeningTimer > 0) {
    const awkProg = 1.0 - Math.min(1, ultAwakeningTimer / 1.38);
    const heroSheet = heroUltSheets[ultAwakeningClass] || heroUltSheets[2];
    const subBursts = [
      { dx: -118, dy: -46, delay: 0.12, sc: 0.68 },
      { dx: 122,  dy: -38, delay: 0.22, sc: 0.72 },
      { dx: -74,  dy: 78,  delay: 0.30, sc: 0.66 },
      { dx: 86,   dy: 72,  delay: 0.38, sc: 0.70 },
    ];
    drawLivingFlipbook(heroSheet, awkProg, px, py, 368, 368, 0, 0.96);
    for (const sb of subBursts) {
      if (awkProg > sb.delay) {
        const lp = Math.min(0.999, (awkProg - sb.delay) / (1.0 - sb.delay));
        drawLivingFlipbook(heroSheet, lp, px + sb.dx, py + sb.dy, 244 * sb.sc, 244 * sb.sc, 0, 0.92);
      }
    }
  }

  for (const pop of popups) {
    ctx.save();
    const sc = pop.kind === 3 ? 1.28 : (pop.ttl > 0.4 ? 1.22 : 1.0);
    ctx.translate(pop.x, pop.y);
    ctx.scale(sc, sc);
    ctx.globalAlpha = Math.min(1, pop.ttl * 2.4);
    ctx.font = pop.kind === 3
      ? "italic 800 16px 'Pretendard', sans-serif"
      : pop.kind === 2
      ? "italic 800 15.5px 'Pretendard', sans-serif"
      : pop.kind === 1
      ? "italic 800 14.5px 'Pretendard', sans-serif"
      : "italic 700 12.5px 'Pretendard', sans-serif";
    ctx.textAlign = 'center';
    ctx.lineWidth = 3.2;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#12130f';
    ctx.fillStyle = pop.kind === 3 ? '#86efac' : pop.kind === 2 ? '#f87171' : pop.kind === 1 ? '#fde047' : '#f4f1ea';
    const txt = pop.kind === 3 ? '극한 회피' : pop.kind === 2 ? `${Math.round(pop.val)}!` : pop.kind === 1 ? `${Math.round(pop.val)}` : `${Math.round(pop.val)}`;
    ctx.strokeText(txt, 0, 0);
    ctx.fillText(txt, 0, 0);
    ctx.restore();
  }

  ctx.restore();
}

// ===== 메인 루프 (풀페이지 메뉴 활동 중에는 전투 시뮬 자동 일시정지 & 도술 연무장은 실시간 60fps 렌더링!) =====
let lastTs = performance.now();
let frameCnt = 0;
let fpsTimer = 0;
let curFps = 60;
let avgStepMs = 0.05;
let uiSyncAcc = 0;

function mainLoop(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
  lastTs = now;

  if (wasm && currentTab === 'battle') {
    applyInputToRust();
    const t0 = performance.now();
    wasm.sim_step(dt);
    const stepElapsed = performance.now() - t0;
    avgStepMs = avgStepMs * 0.9 + stepElapsed * 0.1;

    if (ultAwakeningTimer > 0) {
      ultAwakeningTimer = Math.max(0, ultAwakeningTimer - dt);
    }
    if (equipBurstTimer > 0) {
      equipBurstTimer = Math.max(0, equipBurstTimer - dt);
    }
    renderBattlefield(now * 0.001, dt);
    if (cutinRemainSec > 0) {
      cutinRemainSec = Math.max(0, cutinRemainSec - dt);
      updateDnfOverlayTransforms();
    }

    frameCnt++;
    fpsTimer += dt;
    if (fpsTimer >= 0.5) {
      curFps = Math.round(frameCnt / fpsTimer);
      frameCnt = 0;
      fpsTimer = 0;
    }

    uiSyncAcc += dt;
    if ((uiState?.bossWarnTimer || 0) > 0.01) {
      syncUiSnapshot();
      updateBossWarningOverlay();
    }
    if (uiSyncAcc >= 0.2) {
      uiSyncAcc = 0;
      syncUiSnapshot();
      updateHudAndMonitor(curFps, avgStepMs);
    }

    autoSaveAcc += dt;
    if (autoSaveAcc >= 4.0) {
      autoSaveAcc = 0;
      saveProgress();
    }
  }
  requestAnimationFrame(mainLoop);
}

await loadWasmEngine();
updateHudAndMonitor(60, 0.05);
window.__petRpgDebug = {
  getUi: () => uiState,
  wasm: () => wasm,
  getGachaStage: () => Number(document.getElementById('card-reveal-overlay')?.dataset.gachaStage || 0),
  getRenderBuf: () => {
    if (!wasm) return [];
    const ptr = wasm.sim_render_buf_ptr();
    const len = wasm.sim_render_buf_len();
    return Array.from(new Float32Array(wasm.memory.buffer, ptr, len));
  },
  sync: () => {
    syncUiSnapshot();
    updateHudAndMonitor(curFps, avgStepMs);
  },
  renderNow: () => {
    renderBattlefield(performance.now() * 0.001, 0.016);
  },
};
requestAnimationFrame(mainLoop);
