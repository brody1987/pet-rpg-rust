const CLASS_META = [
  { id: 0, name: '낚시꾼', badge: '포획·물원소', rar: 'B', desc: '거대 낚시바늘 견인 & [젖음] 부여 · 포획률 +8% · 물 펫 피해 +30%', ult: '대물 낚기: 심해 해일' },
  { id: 1, name: '음유시인', badge: '3펫 가속·공명', rar: 'A', desc: '3회 도탄 음표 탄환 · 동행 3펫 공속 +35% & 상태이상 지속 +40%', ult: '피날레: 앰프 과부하' },
  { id: 2, name: '무도사', badge: '1:1 결투 최강', rar: 'S', desc: '초고속 기공권 연타 & 충격파 · 1:1 포획 결투 최종 피해 +45%', ult: '오의: 천지파쇄권' },
  { id: 3, name: '요리사', badge: '기름기폭·회복', rar: 'SR', desc: '식칼 부메랑 & 가연성 기름 장판 · 회복 고기 드랍 · 화염·독 +30%', ult: '지옥의 웍 플람베' },
  { id: 4, name: '게이머', badge: '치명타·합성운', rar: 'SSR', desc: '8비트 유도 레이저 2연발 · 치명타 +20% & 장비 합성 대성공 보너스', ult: '치트코드: 탄막 지옥' },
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
  { slot: 4, name: '포획 코어', icon: 'ui_9.png' },
];

const ZONE_META = [
  { z: 0, code: 'D',   rec: 'Lv.1~15',    title: 'D존 제1장 · 초원 기슭',   pool: [0,1,2,20,21,22,23,24,25,26,27,28,29] },
  { z: 1, code: 'C',   rec: 'Lv.16~40',   title: 'C존 제2장 · 안개 늪지',   pool: [3,4,5,30,31,32,33,34,36,37,38,39,40,41,42,35] },
  { z: 2, code: 'B',   rec: 'Lv.41~75',   title: 'B존 제3장 · 만년 빙하',   pool: [6,7,8,43,44,45,46,47,48,49,50,52,51] },
  { z: 3, code: 'A',   rec: 'Lv.76~110',  title: 'A존 제4장 · 자수정 협곡', pool: [9,10,11,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67] },
  { z: 4, code: 'S',   rec: 'Lv.111~145', title: 'S존 제5장 · 용암 화구',   pool: [12,13,14,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83] },
  { z: 5, code: 'SR',  rec: 'Lv.146~175', title: 'SR존 제6장 · 천공 성채',  pool: [15,16,84,85,86,87,88,89,90,91,92,93,17] },
  { z: 6, code: 'SSR', rec: 'Lv.176~200', title: 'SSR존 제7장 · 차원 균열', pool: [94,95,18,19,96,97,98,99] },
];

function getStageBossId(z, stage) {
  const pool = ZONE_META[z]?.pool || ZONE_META[0].pool;
  if (stage >= 20) return pool[pool.length - 1];
  const idx = Math.floor(((Math.max(1, stage) - 1) * pool.length) / 20);
  return pool[Math.min(pool.length - 1, idx)];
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
  classes: { title: '영웅 · 스탯 성장', icon: './assets/ui_0.png' },
  pets:    { title: '3펫 · DNA 트리', icon: './assets/ui_1.png' },
  map:     { title: '캠페인 · 맵 해금', icon: './assets/zone_0.png' },
  gear:    { title: '장비 · 합성소', icon: './assets/ui_3.png' },
  pokedex: { title: '100종 도감 · 거래', icon: './assets/ui_4.png' },
};

// ===== WebAudio 경량 효과음 합성기 (외부 파일 의존성 0) =====
let sfxEnabled = true;
let audioCtx = null;

function playSfx(kind) {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    if (kind === 'ult') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.18);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (kind === 'merge' || kind === 'levelup') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(840, now + 0.14);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.16);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.05);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.06);
    }
  } catch (_) {}
}

// ===== 93종 실제작 2D 스프라이트 프리로드 (코딩 도형 0%) =====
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
  off.getContext('2d').drawImage(tileImg, 0, 0, 256, 256);
  tilePattern = off;
};

const classImages = Array.from({ length: 5 }, (_, i) => loadImg(`./assets/class_${i}.png`));
const petImages   = Array.from({ length: 100 }, (_, i) => loadImg(`./assets/pet_${i}.png`));
const fieldImages = Array.from({ length: 10 }, (_, i) => loadImg(`./assets/field_${i}.png`));
const vfxImages   = Array.from({ length: 12 }, (_, i) => loadImg(`./assets/vfx_${i}.png`));
const hdVfxImages = Array.from({ length: 16 }, (_, i) => loadImg(`./assets/hd_vfx_${i}.png`));
const zoneImages  = Array.from({ length: 9 }, (_, i) => loadImg(`./assets/zone_${i}.png`));
const dnaImages   = Array.from({ length: 20 }, (_, i) => loadImg(`./assets/dna_${i}.png`));
const uiImages    = Array.from({ length: 16 }, (_, i) => loadImg(`./assets/ui_${i}.png`));
const kitImages   = Array.from({ length: 9 }, (_, i) => loadImg(`./assets/kit_${i}.png`));

// ===== 전역 UI 상태 =====
const SAVE_KEY = 'pet_rpg_v4_save';
let wasm = null;
let uiState = null;
let currentTab = 'battle';
let petSubTab = 'tree';      // 'tree' | 'custom'
let pokedexSubTab = 'dex';   // 'dex' | 'market'
let dexGradeFilter = 'ALL';  // 'ALL' | 'D' | 'C' | 'B' | 'A' | 'S' | 'SR' | 'SSR'
let mapZoneSel = 0;
let mapStageSel = 1;
let selectedPetSlot = 0;
let inspectedNode = { tier: 'elem', val: 1 };
let selectedGearSlot = 0;
let selectedDexId = 0;
let lastBannerLogged = '';
let lastToastMsg = '';
let toastTimer = null;
let prevLv = 1;
const eventLogs = [];

let camX = 1500;
let camY = 1500;
let camInitialized = false;
let shakeMag = 0;

function fmtCompact(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 10_000) return `${(n / 1_000).toFixed(1)}K`;
  return Number(n || 0).toLocaleString();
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
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
}

function pushLog(msg) {
  const clean = (msg || '').trim();
  if (!clean || clean === lastBannerLogged) return;
  lastBannerLogged = clean;
  showToast(clean);
  const now = new Date();
  const ts = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
  eventLogs.unshift(`[${ts}] ${clean}`);
  if (eventLogs.length > 35) eventLogs.pop();
  const el = document.getElementById('event-log');
  if (el) el.innerHTML = eventLogs.map((l) => `<div>${escHtml(l)}</div>`).join('');
}

function saveProgress() {
  if (!uiState) return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      lv: uiState.lv,
      cls: uiState.playerClass,
      zone: uiState.zone,
      stage: uiState.stage,
      sfx: sfxEnabled,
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
    if (typeof data.cls === 'number') wasm.sim_set_class(data.cls);
    if (typeof data.lv === 'number' && data.lv > 1) wasm.sim_dev_jump_level(data.lv);
    if (typeof data.zone === 'number' && typeof data.stage === 'number') {
      wasm.sim_set_zone_stage(data.zone, data.stage);
    }
  } catch (_) {}
}

async function loadWasmEngine() {
  const resp = await fetch('./pet_rpg_rust.wasm?v=4');
  const bytes = await resp.arrayBuffer();
  const { instance } = await WebAssembly.instantiate(bytes, {});
  wasm = instance.exports;
  wasm.sim_init(20261203);
  restoreProgress();
  syncUiSnapshot();
  prevLv = uiState?.lv || 1;
}

function syncUiSnapshot() {
  if (!wasm) return;
  const len = wasm.sim_build_ui_json();
  const ptr = wasm.sim_json_ptr();
  const raw = new Uint8Array(wasm.memory.buffer, ptr, len);
  uiState = JSON.parse(new TextDecoder('utf-8').decode(raw));
  if (uiState.lv > prevLv) {
    playSfx('levelup');
    prevLv = uiState.lv;
    saveProgress();
  }
  pushLog(uiState.banner);
}

// ===== 다이나믹 스프라이트 조이스틱 (kit_7.png + kit_8.png) & WASD =====
const keys = new Set();
const battlePageEl = document.getElementById('battle-page');
const dynJoy = document.getElementById('dynamic-joy');
const dynKnob = document.getElementById('dynamic-joy-knob');
let pointerOrigin = null;
let joyVec = { x: 0, y: 0 };

battlePageEl.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button') || e.target.closest('#capture-overlay')) return;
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
  keys.add(e.code);
  if (e.code === 'Space' && currentTab === 'battle') {
    wasm?.sim_trigger_ult();
    playSfx('ult');
    shakeMag = 7;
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

// ===== 독립 풀사이즈 페이지 전환 (#battle-page <-> #full-page-container) =====
function switchTab(tab) {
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
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// ===== 인게임 전술 컨트롤 & 스튜디오 바인딩 =====
const speeds = [1.0, 2.0, 3.0];
let speedIdx = 0;

const zoomPresets = [
  { w: 680, label: '광각시야' },
  { w: 850, label: '초광각' },
  { w: 520, label: '근접시야' },
];
let zoomIdx = 0;
let targetViewW = 680;
let smoothViewW = 680;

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
  document.getElementById('btn-speed').textContent = `${speeds[speedIdx]}x 배속`;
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
  if (uiState) {
    mapZoneSel = uiState.zone;
    mapStageSel = uiState.stage;
  }
  switchTab('map');
});

document.getElementById('btn-quick-boss')?.addEventListener('click', () => {
  switchTab('battle');
  wasm?.sim_start_duel(1);
  camInitialized = false;
  syncUiSnapshot();
  updateHudAndMonitor(curFps, avgStepMs);
});

document.getElementById('ult-circle-btn')?.addEventListener('click', () => {
  wasm?.sim_trigger_ult();
  playSfx('ult');
  shakeMag = 8;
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

document.getElementById('btn-exit-to-map')?.addEventListener('click', () => {
  if (!uiState) return;
  const nextSerial = Math.min(140, (uiState.clearedSerial || 0) + 1);
  mapZoneSel = Math.floor((nextSerial - 1) / 20);
  mapStageSel = ((nextSerial - 1) % 20) + 1;
  document.getElementById('stage-clear-overlay')?.classList.add('hidden');
  switchTab('map');
});

// Lv.1 ~ Lv.200 스튜디오 원클릭 레벨링 점프
document.querySelectorAll('.lv-jump-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!wasm) return;
    const lv = Number(btn.dataset.lv);
    wasm.sim_dev_jump_level(lv);
    prevLv = lv;
    camInitialized = false;
    playSfx('levelup');
    syncUiSnapshot();
    mapZoneSel = uiState.zone;
    mapStageSel = uiState.stage;
    saveProgress();
    updateHudAndMonitor(curFps, avgStepMs);
    if (currentTab !== 'battle') renderFullPage();
  });
});

document.getElementById('dev-sandbox-unlock')?.addEventListener('click', () => {
  if (!wasm || !uiState) return;
  wasm.sim_set_sandbox_unlock(uiState.sandboxUnlock ? 0 : 1);
  playSfx('click');
  syncUiSnapshot();
  updateHudAndMonitor(curFps, avgStepMs);
  if (currentTab !== 'battle') renderFullPage();
});

document.querySelectorAll('.preset-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!wasm || !uiState) return;
    if (!uiState.sandboxUnlock) {
      wasm.sim_set_sandbox_unlock(1);
    }
    const p = btn.dataset.preset;
    if (p === 'storm') {
      wasm.sim_dev_grant_pet(17, 0, 0);
      wasm.sim_set_pet_dna(0, 0, 2, 0);
      wasm.sim_dev_grant_pet(97, 0, 1);
      wasm.sim_set_pet_dna(1, 1, 4, 1);
      wasm.sim_dev_grant_pet(18, 0, 2);
      wasm.sim_set_pet_dna(2, 1, 2, 1);
    } else if (p === 'gas') {
      wasm.sim_dev_grant_pet(79, 0, 0);
      wasm.sim_set_pet_dna(0, 4, 2, 0);
      wasm.sim_dev_grant_pet(83, 0, 1);
      wasm.sim_set_pet_dna(1, 2, 2, 2);
      wasm.sim_dev_grant_pet(91, 0, 2);
      wasm.sim_set_pet_dna(2, 2, 1, 2);
    } else if (p === 'cryo') {
      wasm.sim_dev_grant_pet(90, 0, 0);
      wasm.sim_set_pet_dna(0, 3, 2, 3);
      wasm.sim_dev_grant_pet(51, 0, 1);
      wasm.sim_set_pet_dna(1, 3, 3, 3);
      wasm.sim_dev_grant_pet(92, 0, 2);
      wasm.sim_set_pet_dna(2, 0, 1, 3);
    } else if (p === 'boss3') {
      wasm.sim_dev_grant_pet(96, 1, 0);
      wasm.sim_set_pet_dna(0, 0, 2, 2);
      wasm.sim_dev_grant_pet(98, 1, 1);
      wasm.sim_set_pet_dna(1, 0, 2, 4);
      wasm.sim_dev_grant_pet(99, 1, 2);
      wasm.sim_set_pet_dna(2, 0, 1, 5);
    }
    syncUiSnapshot();
    if (uiState.zone < 4) {
      wasm.sim_set_zone_stage(5, 10);
      camInitialized = false;
      syncUiSnapshot();
    }
    switchTab('battle');
    playSfx('ult');
    shakeMag = 7;
    updateHudAndMonitor(curFps, avgStepMs);
  });
});

document.getElementById('dev-spawn-40')?.addEventListener('click', () => {
  switchTab('battle');
  wasm?.sim_spawn_stress_wave(40);
  syncUiSnapshot();
});
document.getElementById('dev-spawn-100')?.addEventListener('click', () => {
  switchTab('battle');
  wasm?.sim_spawn_stress_wave(100);
  syncUiSnapshot();
});
document.getElementById('dev-force-duel')?.addEventListener('click', () => {
  switchTab('battle');
  wasm?.sim_start_duel(1);
  camInitialized = false;
  syncUiSnapshot();
});
document.getElementById('dev-force-wb')?.addEventListener('click', () => {
  if (!wasm || !uiState) return;
  if (!uiState.sandboxUnlock && uiState.lv < 30) wasm.sim_set_sandbox_unlock(1);
  switchTab('battle');
  wasm.sim_start_world_boss();
  camInitialized = false;
  syncUiSnapshot();
});
document.getElementById('dev-add-res')?.addEventListener('click', () => {
  wasm?.sim_dev_add_resources();
  playSfx('merge');
  syncUiSnapshot();
  updateHudAndMonitor(curFps, avgStepMs);
  if (currentTab !== 'battle') renderFullPage();
});
document.getElementById('dev-reset-save')?.addEventListener('click', () => {
  try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
  wasm?.sim_init(20261203);
  prevLv = 1;
  mapZoneSel = 0;
  mapStageSel = 1;
  selectedPetSlot = 0;
  camInitialized = false;
  playSfx('click');
  syncUiSnapshot();
  updateHudAndMonitor(curFps, avgStepMs);
  if (currentTab !== 'battle') renderFullPage();
});

// ===== 독립 풀사이즈 5대 메뉴 페이지 렌더러 =====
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
}

// 1) [영웅] 풀사이즈 페이지: 단상 무대 + 5직업 타일 + Lv.1~200 마일스톤 + 3대 스탯 성장
function renderHeroPage(body) {
  const curCls = CLASS_META[uiState.playerClass] || CLASS_META[0];
  body.innerHTML = `
    <div class="paperdoll-stage" style="grid-template-columns: 1fr 138px; padding: 12px 14px;">
      <div style="display:flex;flex-direction:column;gap:5px;">
        <div style="display:flex;align-items:center;gap:6px;">
          <span class="habby-pill stage game-stroke" style="font-size:11px;padding:2px 8px;">${escHtml(curCls.badge)}</span>
          <span style="font-size:12px;color:#fde047;" class="game-stroke">Lv.${uiState.lv}</span>
        </div>
        <div class="game-stroke" style="font-size:20px;color:#fff;">${escHtml(curCls.name)} · ${escHtml(uiState.classTitle)}</div>
        <div style="font-size:11.5px;color:#cbd5e1;font-family:'Pretendard',sans-serif;line-height:1.35;">${escHtml(curCls.desc)}</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:3px;">
          <span class="habby-pill game-stroke" style="font-size:11px;">ATK ${Number(uiState.atk).toLocaleString()}</span>
          <span class="habby-pill game-stroke" style="font-size:11px;">HP ${Number(uiState.maxHp).toLocaleString()}</span>
          <span class="habby-pill game-stroke" style="font-size:11px;">결투 x${uiState.duelMult.toFixed(2)}</span>
          <span class="habby-pill game-stroke" style="font-size:11px;">포획 +${uiState.capBonus.toFixed(1)}%</span>
        </div>
      </div>
      <div class="pd-center-hero" style="height:152px;">
        <img class="pd-pedestal-img" src="./assets/kit_0.png" style="width:132px;height:64px;" alt="" />
        <img class="pd-hero-img" src="./assets/class_${curCls.id}.png" style="width:104px;height:104px;bottom:28px;" alt="" />
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:7px;">
      ${CLASS_META.map((c) => {
        const active = c.id === uiState.playerClass;
        return `
          <div class="sq-slot rar-${c.rar} ${active ? 'selected' : ''}" data-cls="${c.id}" style="width:100%;height:68px;flex-direction:column;gap:2px;">
            <img class="slot-art" src="./assets/class_${c.id}.png" style="width:40px;height:40px;" alt="" />
            <span class="game-stroke" style="font-size:11px;">${c.name}</span>
            ${active ? '<img src="./assets/kit_2.png" style="position:absolute;top:-5px;right:-5px;width:19px;height:19px;" alt="" />' : ''}
          </div>
        `;
      }).join('')}
    </div>

    <div style="background:rgba(15,23,42,0.82);border:2.5px solid var(--ink);border-radius:16px;padding:9px 11px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
        <span class="game-stroke" style="font-size:13px;color:#fde047;">${escHtml(uiState.phaseTitle)}</span>
        <span style="font-size:11px;color:#67e8f9;font-family:'Pretendard',sans-serif;">Lv.1 ~ Lv.200 로드맵</span>
      </div>
      <div style="font-size:11.5px;color:#fde68a;font-family:'Pretendard',sans-serif;margin-bottom:7px;">${escHtml(uiState.nextUnlockHint)}</div>
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:5px;">
        ${MILESTONES.map((m) => {
          const unlocked = uiState.sandboxUnlock || uiState.lv >= m.lv;
          return `
            <div style="display:flex;align-items:center;gap:6px;background:#11192d;border:1.5px solid ${unlocked ? '#22c55e' : '#334155'};border-radius:10px;padding:4px 7px;font-size:11px;color:${unlocked ? '#fff' : '#94a3b8'};">
              <img src="./assets/${unlocked ? 'kit_2.png' : 'kit_1.png'}" style="width:15px;height:15px;object-fit:contain;" alt="" />
              <span>${m.label}</span>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:6px;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="game-stroke" style="font-size:14px;color:#fff;">레벨업 스탯 투자</span>
        <span class="habby-pill stage game-stroke" style="font-size:11.5px;">보유 포인트: ${uiState.statPts} PT</span>
      </div>
      ${[
        { kind: 0, icon: 'ui_12.png', name: '무력 (STR)', val: uiState.statStr, desc: '본체 공격력 +3.5% · 1:1 결투 +1.5%' },
        { kind: 1, icon: 'ui_1.png',  name: '교감 (BND)', val: uiState.statBnd, desc: '동행 3펫 최종 스킬 피해 +3.8%' },
        { kind: 2, icon: 'ui_9.png',  name: '통찰 (INS)', val: uiState.statIns, desc: '치명타 +0.25% · 포획 확률 +0.15%' },
      ].map((st) => `
        <div class="stat-up-row">
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="./assets/${st.icon}" style="width:30px;height:30px;object-fit:contain;" alt="" />
            <div>
              <div class="game-stroke" style="font-size:13px;">${st.name} <span style="color:#fde047;">+${st.val}</span></div>
              <div style="font-size:10.5px;color:#94a3b8;font-family:'Pretendard',sans-serif;">${st.desc}</div>
            </div>
          </div>
          <div style="display:flex;gap:4px;">
            <button class="juicy-btn ${uiState.statPts >= 1 ? 'green' : 'slate'} sm stat-alloc-btn" data-kind="${st.kind}" data-amt="1">+1</button>
            <button class="juicy-btn ${uiState.statPts >= 5 ? 'gold' : 'slate'} sm stat-alloc-btn" data-kind="${st.kind}" data-amt="5">+5</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  body.querySelectorAll('[data-cls]').forEach((el) => {
    el.addEventListener('click', () => {
      wasm.sim_set_class(Number(el.dataset.cls));
      playSfx('click');
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
  });

  body.querySelectorAll('.stat-alloc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      wasm.sim_allocate_stat(Number(btn.dataset.kind), Number(btn.dataset.amt));
      playSfx('merge');
      syncUiSnapshot();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
  });
}

// 2) [펫·DNA] 풀사이즈 페이지: 상단 3펫 편성 + DNA 아이콘 트리 + 하단 노드 상세 인스펙터
function renderPetsDnaPage(body) {
  if (!uiState.slotUnlocked[selectedPetSlot]) selectedPetSlot = 0;
  const activePet = uiState.activePets[selectedPetSlot];

  const topSlotsHtml = `
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
      ${[0, 1, 2].map((idx) => {
        const unlocked = uiState.slotUnlocked[idx];
        const p = uiState.activePets[idx];
        const reqLv = idx === 1 ? 10 : 20;
        if (!unlocked) {
          return `
            <div class="sq-slot empty" style="width:100%;height:70px;flex-direction:column;gap:3px;opacity:0.85;">
              <img src="./assets/kit_1.png" style="width:24px;height:24px;object-fit:contain;" alt="" />
              <span class="game-stroke" style="font-size:11px;color:#94a3b8;">Lv.${reqLv} 해금</span>
            </div>
          `;
        }
        const sel = idx === selectedPetSlot;
        return `
          <div class="sq-slot ${p ? `rar-${p.grade}` : 'empty'} ${sel ? 'selected' : ''}" data-pet-slot="${idx}" style="width:100%;height:70px;flex-direction:column;gap:2px;">
            ${p ? `
              <span class="slot-tier-tag">${p.grade} · ${p.stage}성</span>
              <img class="slot-art" src="./assets/pet_${p.species}.png" style="width:42px;height:42px;" alt="" />
              <span class="game-stroke" style="font-size:11px;max-width:92%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(p.name)}</span>
            ` : `<span style="font-size:11px;color:#94a3b8;">슬롯 ${idx + 1} 비어있음</span>`}
          </div>
        `;
      }).join('')}
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;background:#121b31;border:2px solid var(--ink);border-radius:12px;padding:5px 10px;font-size:11.5px;">
      <span style="color:#93c5fd;">${escHtml(uiState.synergyNormal.split(' · ')[0])}</span>
      <span style="color:#fde047;" class="game-stroke">${escHtml(uiState.synergyHiddenName || '히든 조합 대기')}</span>
    </div>
    <div class="seg-bar" style="grid-template-columns:1fr 1fr;">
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
    const rootX = 50, rootY = 32;
    const eqElemNode = DNA_TREE_NODES.elem[eqMap.elem] || DNA_TREE_NODES.elem[0];
    const eqMorphNode = DNA_TREE_NODES.morph[eqMap.morph] || DNA_TREE_NODES.morph[0];

    const makeBeam = (x1Pct, y1Px, x2Pct, y2Px, active, beamAsset) => {
      const boardW = 368;
      const dx = ((x2Pct - x1Pct) / 100) * boardW;
      const dy = y2Px - y1Px;
      const len = Math.hypot(dx, dy);
      const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
      return `<img class="tree-beam-img ${active ? 'active-link' : 'dormant'}" src="./assets/${beamAsset}" style="left:${x1Pct}%;top:${y1Px}px;width:${len}px;transform:rotate(${ang}deg);" alt="" />`;
    };

    const beams = [
      ...DNA_TREE_NODES.elem.map((n) => makeBeam(rootX, rootY, n.xPct, n.yPx, n.val === eqMap.elem, 'vfx_8.png')),
      ...DNA_TREE_NODES.morph.map((n) => makeBeam(eqElemNode.xPct, eqElemNode.yPx, n.xPct, n.yPx, n.val === eqMap.morph, 'vfx_10.png')),
      ...DNA_TREE_NODES.trig.map((n) => makeBeam(eqMorphNode.xPct, eqMorphNode.yPx, n.xPct, n.yPx, n.val === eqMap.trig, 'vfx_8.png')),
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
        <button class="${cls}" data-dna-tier="${tierKey}" data-dna-val="${n.val}" style="left:${n.xPct}%;top:${n.yPx}px;">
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
      <div class="dna-tree-board">
        <span class="tier-side-tag game-stroke" style="top:60px;">1단계 원소</span>
        <span class="tier-side-tag game-stroke" style="top:148px;">2단계 기전</span>
        <span class="tier-side-tag game-stroke" style="top:236px;">3단계 키스톤</span>
        ${beams}
        <button class="dna-node-btn root-pet" style="left:${rootX}%;top:${rootY}px;">
          <img class="node-main" src="./assets/pet_${activePet.species}.png" alt="" />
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
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });

    body.querySelector('#btn-reset-dna')?.addEventListener('click', () => {
      wasm.sim_reset_pet_dna(selectedPetSlot);
      playSfx('click');
      syncUiSnapshot();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
  } else {
    // 진화 · 전용 스킨(BM #2) · 커스텀 작명(BM #3)
    body.innerHTML = `
      ${topSlotsHtml}
      <div class="paperdoll-stage" style="grid-template-columns:118px 1fr;padding:12px;">
        <div class="pd-center-hero" style="height:142px;">
          <img class="pd-pedestal-img" src="./assets/kit_0.png" style="width:118px;height:56px;" alt="" />
          <img class="pd-hero-img" src="./assets/pet_${activePet.species}.png" style="width:92px;height:92px;bottom:24px;" alt="" />
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <div class="game-stroke" style="font-size:17px;color:#fde047;">[${activePet.grade}] ${escHtml(activePet.name)} (${activePet.stage}성)</div>
          <div style="font-size:11.5px;color:#cbd5e1;font-family:'Pretendard',sans-serif;">역할: ${escHtml(activePet.role)} · 고유기: ${escHtml(activePet.skillName)}</div>
          <button id="btn-evo-pet" class="juicy-btn ${activePet.stage >= 3 ? 'slate' : 'green'} sm">
            <img class="ico-inline" src="./assets/ui_7.png" alt="" />
            ${activePet.stage >= 3 ? '최종 3단계 진화 완료' : `단계 진화 (진화의 돌 ${activePet.evoCost}개)`}
          </button>
        </div>
      </div>

      <div style="background:rgba(15,23,42,0.82);border:2.5px solid var(--ink);border-radius:16px;padding:10px;">
        <div class="game-stroke" style="font-size:13.5px;margin-bottom:7px;color:#f472b6;">펫 전용 외형 스킨 장착 (BM #2)</div>
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;">
          ${SKIN_DATA.map((sk) => {
            const eq = activePet.skin === sk.id;
            return `
              <div class="sq-slot ${eq ? 'rar-SSR selected' : 'rar-B'}" data-skin="${sk.id}" style="width:100%;height:74px;flex-direction:column;gap:2px;">
                <img class="slot-art" src="./assets/${sk.icon}" style="width:34px;height:34px;" alt="" />
                <span class="game-stroke" style="font-size:10px;">${sk.name}</span>
                <span style="font-size:8.5px;color:#fde047;">${sk.cost}</span>
                ${eq ? '<img src="./assets/kit_2.png" style="position:absolute;top:-5px;right:-5px;width:18px;height:18px;" alt="" />' : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="bottom-inspector">
        <div class="game-stroke" style="font-size:13.5px;color:#fde047;margin-bottom:6px;">펫 커스텀 이름 각인권 (BM #3 · 전장 머리 위 상시 노출)</div>
        <div style="display:flex;gap:7px;">
          <input id="inp-pet-rename" class="game-input" maxlength="12" placeholder="새 이름 입력 (최대 12자)" value="${escHtml(activePet.name)}" />
          <button id="btn-rename-pet" class="juicy-btn gem sm">
            <img class="ico-inline" src="./assets/ui_6.png" alt="" /> 100 작명
          </button>
        </div>
      </div>
    `;

    bindPetTopBar(body);
    body.querySelector('#btn-evo-pet')?.addEventListener('click', () => {
      wasm.sim_evolve_pet(selectedPetSlot);
      playSfx('levelup');
      syncUiSnapshot();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
    body.querySelectorAll('[data-skin]').forEach((el) => {
      el.addEventListener('click', () => {
        wasm.sim_apply_pet_skin(selectedPetSlot, Number(el.dataset.skin));
        playSfx('merge');
        syncUiSnapshot();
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

// 3) [장비] 풀사이즈 페이지: 탕탕특공대 Paper-Doll 무대 + 6열 정사각 가방 그리드 + 일괄 합성
function renderPaperDollGearPage(body) {
  const renderEquipSlot = (sIdx) => {
    const meta = GEAR_SLOTS[sIdx];
    const g = uiState.gears[sIdx];
    const sel = selectedGearSlot === sIdx;
    return `
      <div class="sq-slot ${g ? `rar-${g.tier}` : 'empty'} ${sel ? 'selected' : ''}" data-eq-slot="${sIdx}">
        <span class="slot-tier-tag">${g ? (g.mythic ? `${g.tier}+` : g.tier) : meta.name}</span>
        <img class="slot-art" src="./assets/${meta.icon}" alt="" />
        ${g ? `<span class="slot-bot-lvl game-stroke">+${Math.round(g.atk)}</span>` : ''}
      </div>
    `;
  };

  const bagCells = Array.from({ length: 18 }, (_, i) => {
    const item = uiState.bagItems?.[i];
    if (!item) return '<div class="sq-slot empty"></div>';
    const meta = GEAR_SLOTS[item.slot] || GEAR_SLOTS[0];
    return `
      <div class="sq-slot rar-${item.tier}">
        <span class="slot-tier-tag">${item.mythic ? `${item.tier}!` : item.tier}</span>
        <img class="slot-art" src="./assets/${meta.icon}" alt="" />
        <span class="slot-bot-lvl game-stroke">+${Math.round(item.atk)}</span>
      </div>
    `;
  }).join('');

  const selMeta = GEAR_SLOTS[selectedGearSlot] || GEAR_SLOTS[0];
  const selGear = uiState.gears[selectedGearSlot];

  body.innerHTML = `
    <div class="paperdoll-stage">
      <div class="pd-side-col">
        ${renderEquipSlot(0)}
        ${renderEquipSlot(2)}
        ${renderEquipSlot(3)}
      </div>
      <div class="pd-center-hero">
        <div class="habby-pill game-stroke" style="position:absolute;top:0;font-size:11.5px;">
          총 공격력 ${Number(uiState.atk).toLocaleString()} · 결투 x${uiState.duelMult.toFixed(2)}
        </div>
        <img class="pd-pedestal-img" src="./assets/kit_0.png" alt="" />
        <img class="pd-hero-img" src="./assets/class_${uiState.playerClass}.png" alt="" />
      </div>
      <div class="pd-side-col">
        ${renderEquipSlot(1)}
        ${renderEquipSlot(4)}
        <div class="sq-slot rar-SSR" style="cursor:default;">
          <span class="slot-tier-tag">봉인구</span>
          <img class="slot-art" src="./assets/ui_10.png" alt="" />
          <span class="slot-bot-lvl game-stroke">x${uiState.balls[2]}</span>
        </div>
      </div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;padding:0 2px;">
      <span class="game-stroke" style="font-size:13.5px;">전리품 보관 가방 (${uiState.bagCount}개 보유)</span>
      <span style="font-size:11px;color:#93c5fd;font-family:'Pretendard',sans-serif;">2개 합성 시 상위등급 · 대성공 +2등급</span>
    </div>

    <div class="bag-grid-6">${bagCells}</div>

    <div class="bottom-inspector">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
        <span class="game-stroke" style="font-size:14px;color:#fde047;">
          [${selMeta.name}] ${selGear ? escHtml(selGear.title) : '장착 장비 없음'}
        </span>
        ${selGear ? `<span style="font-size:11.5px;color:#4ade80;">ATK +${Math.round(selGear.atk)} · 펫 +${Math.round(selGear.petPct)}%</span>` : ''}
      </div>
      <div style="font-size:11.5px;color:#cbd5e1;font-family:'Pretendard',sans-serif;margin-bottom:8px;">
        ${escHtml(uiState.gambleMsg)}
      </div>
      <button id="btn-merge-gear" class="juicy-btn gold" style="width:100%;">
        <img class="ico-md" src="./assets/ui_3.png" alt="" /> 장비 일괄 합성 (+2등급 대성공 · 신화 변이 도전!)
      </button>
    </div>
  `;

  body.querySelectorAll('[data-eq-slot]').forEach((el) => {
    el.addEventListener('click', () => {
      selectedGearSlot = Number(el.dataset.eqSlot);
      playSfx('click');
      renderFullPage();
    });
  });

  body.querySelector('#btn-merge-gear')?.addEventListener('click', () => {
    wasm.sim_gamble_gear();
    playSfx('merge');
    syncUiSnapshot();
    updateHudAndMonitor(curFps, avgStepMs);
    renderFullPage();
  });
}

// 3.5) [맵·로비] 전용 캠페인 풀페이지: 7대 조닝 부유섬 + 20스테이지 단계별 해금 맵!
function renderCampaignMapPage(body) {
  const cleared = uiState.clearedSerial || 0;
  const zm = ZONE_META[mapZoneSel] || ZONE_META[0];
  const selSerial = mapZoneSel * 20 + mapStageSel;
  const selUnlocked = uiState.sandboxUnlock || selSerial <= cleared + 1;
  const selCleared = selSerial <= cleared;
  const bossId = getStageBossId(mapZoneSel, mapStageSel);
  const bossSpec = uiState.catalog[bossId] || uiState.catalog[0];

  const zoneTabsHtml = `
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;">
      ${ZONE_META.map((z) => {
        const zStart = z.z * 20 + 1;
        const zEnd = (z.z + 1) * 20;
        const zUnlocked = uiState.sandboxUnlock || zStart <= cleared + 1;
        const zCleared = cleared >= zEnd;
        const active = z.z === mapZoneSel;
        return `
          <button class="juicy-btn ${active ? 'gold' : (zUnlocked ? 'blue' : 'slate')} sm map-zone-btn" data-mz="${z.z}" style="padding:5px 2px;font-size:11.5px;position:relative;">
            ${z.code}존
            ${!zUnlocked ? '<img src="./assets/kit_1.png" style="width:12px;height:12px;vertical-align:-2px;" alt="" />' : (zCleared ? '<img src="./assets/kit_2.png" style="width:12px;height:12px;vertical-align:-2px;" alt="" />' : '')}
          </button>
        `;
      }).join('')}
    </div>
  `;

  const stageNodesHtml = Array.from({ length: 20 }, (_, i) => {
    const st = i + 1;
    const ser = mapZoneSel * 20 + st;
    const isCleared = ser <= cleared;
    const isFrontier = !isCleared && ser === cleared + 1;
    const isUnlocked = uiState.sandboxUnlock || isCleared || isFrontier;
    const isBoss = st % 5 === 0;
    const cls = [
      'stage-node-btn',
      isCleared ? 'cleared' : (isFrontier ? 'frontier' : (isUnlocked ? '' : 'locked')),
      st === mapStageSel ? 'selected' : '',
    ].join(' ');
    return `
      <button class="${cls}" data-mst="${st}">
        <span class="game-stroke" style="font-size:13px;">${zm.code}-${st}</span>
        ${isBoss ? '<img src="./assets/zone_8.png" style="width:15px;height:15px;object-fit:contain;" alt="" />' : `<span style="font-size:9px;color:${isUnlocked ? '#bae6fd' : '#64748b'};">${isFrontier ? '도전!' : (isCleared ? '클리어' : '잠금')}</span>`}
        ${isCleared ? '<img src="./assets/kit_2.png" style="position:absolute;top:-4px;right:-4px;width:15px;height:15px;" alt="" />' : (!isUnlocked ? '<img src="./assets/kit_1.png" style="position:absolute;top:-4px;right:-4px;width:14px;height:14px;" alt="" />' : '')}
      </button>
    `;
  }).join('');

  body.innerHTML = `
    ${zoneTabsHtml}

    <div class="campaign-island-banner">
      <div style="display:flex;flex-direction:column;align-items:center;">
        <img src="./assets/zone_${zm.z}.png" style="width:116px;height:116px;object-fit:contain;filter:drop-shadow(0 8px 10px rgba(0,0,0,0.55));animation:heroFloat 2.8s ease-in-out infinite;" alt="" />
        <span class="habby-pill stage game-stroke" style="font-size:10.5px;margin-top:-6px;">권장 ${zm.rec}</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:5px;min-width:0;">
        <div class="game-stroke" style="font-size:16.5px;color:#fde047;">${zm.title}</div>
        <div class="game-stroke" style="font-size:14px;color:#fff;">
          선택 단계: [${zm.code}-${mapStageSel}] ${mapStageSel === 20 ? '(조닝 군주 결전)' : (mapStageSel % 5 === 0 ? '(중간 보스전)' : '(일반 웨이브 + 보스)')}
        </div>
        <div style="display:flex;align-items:center;gap:7px;background:rgba(15,23,42,0.85);border:2px solid var(--ink);border-radius:12px;padding:4px 8px;">
          <img src="./assets/pet_${bossId}.png" style="width:34px;height:34px;object-fit:contain;" alt="" />
          <div style="min-width:0;">
            <div style="font-size:10px;color:#f472b6;">스테이지 수호 보스 (격파 시 포획 기회!)</div>
            <div class="game-stroke" style="font-size:12.5px;color:#fde047;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(bossSpec.name)}</div>
          </div>
        </div>
      </div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;padding:0 2px;">
      <span class="game-stroke" style="font-size:13px;">단계별 캠페인 해금 맵 (보스 격파 시 다음 단계 오픈)</span>
      <span style="font-size:11px;color:#4ade80;font-family:'Pretendard',sans-serif;">총 진행도: ${cleared}/140 단계</span>
    </div>

    <div class="stage-grid-20">${stageNodesHtml}</div>

    <div class="bottom-inspector">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <span style="font-size:11.5px;color:#93c5fd;font-family:'Pretendard',sans-serif;">서식 몬스터 (${zm.pool.length}종 출현 · 전종 포획 가능)</span>
        <span style="font-size:11px;color:#fde047;" class="game-stroke">${selCleared ? '반복 파밍 가능' : (selUnlocked ? '신규 돌파 가능!' : '선행 클리어 필요')}</span>
      </div>
      <div style="display:flex;gap:5px;overflow-x:auto;padding-bottom:6px;margin-bottom:6px;">
        ${zm.pool.slice(0, 8).map((pid) => `
          <div class="sq-slot rar-${zm.code}" style="width:40px;height:40px;flex-shrink:0;cursor:default;">
            <img class="slot-art" src="./assets/pet_${pid}.png" style="width:30px;height:30px;" alt="" />
          </div>
        `).join('')}
      </div>
      <button id="btn-launch-stage" class="juicy-btn ${selUnlocked ? 'green' : 'slate'}" style="width:100%;font-size:15px;">
        <img class="ico-md" src="./assets/${selUnlocked ? 'ui_2.png' : 'kit_1.png'}" alt="" />
        ${selUnlocked ? `[${zm.code}-${mapStageSel}] 스테이지 전투 출격!` : `이전 단계 클리어 시 [${zm.code}-${mapStageSel}] 해금`}
      </button>
    </div>
  `;

  body.querySelectorAll('.map-zone-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      mapZoneSel = Number(btn.dataset.mz);
      mapStageSel = 1;
      playSfx('click');
      renderFullPage();
    });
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
      showToast('이전 스테이지 보스를 먼저 격파해 해금하세요!');
      return;
    }
    wasm.sim_set_zone_stage(mapZoneSel, mapStageSel);
    camInitialized = false;
    syncUiSnapshot();
    saveProgress();
    switchTab('battle');
  });
}

// 4) [도감100·거래] 풀사이즈 페이지: 100종 마스터 도감(등급 필터) + 보관함·거래소·월드보스
function renderPokedexWorldPage(body) {
  if (pokedexSubTab === 'zones') pokedexSubTab = 'dex';
  const segHtml = `
    <div class="seg-bar" style="grid-template-columns:1fr 1fr;">
      <button class="juicy-btn ${pokedexSubTab === 'dex' ? 'gold' : 'slate'} sm" data-dex-sub="dex">100종 마스터 도감 (${uiState.pokedexCount}/100)</button>
      <button class="juicy-btn ${pokedexSubTab === 'market' ? 'gold' : 'slate'} sm" data-dex-sub="market">보관함 · 거래소 · 월드보스</button>
    </div>
  `;

  if (pokedexSubTab === 'dex') {
    const grades = ['ALL', 'D', 'C', 'B', 'A', 'S', 'SR', 'SSR'];
    const filtered = dexGradeFilter === 'ALL'
      ? uiState.catalog
      : uiState.catalog.filter((c) => c.grade === dexGradeFilter);
    const sp = uiState.catalog[selectedDexId] || filtered[0] || uiState.catalog[0];

    body.innerHTML = `
      ${segHtml}
      <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:4px;flex-shrink:0;">
        ${grades.map((g) => `
          <button class="juicy-btn ${dexGradeFilter === g ? 'blue' : 'slate'} sm dex-flt-btn" data-g="${g}" style="padding:4px 2px;font-size:11px;">
            ${g === 'ALL' ? '전체' : g}
          </button>
        `).join('')}
      </div>
      <div class="dex-grid-4" style="flex:1;min-height:0;overflow-y:auto;align-content:start;padding:4px 2px;">
        ${filtered.map((c) => `
          <div class="dex-tile sq-slot rar-${c.grade} ${c.id === selectedDexId ? 'selected' : ''}" data-dex-id="${c.id}" style="width:100%;height:auto;">
            <span class="slot-tier-tag">${c.boss ? `${c.grade}보스` : `#${c.id + 1}`}</span>
            <img class="pet-art" src="./assets/pet_${c.id}.png" style="${c.caught ? '' : 'filter:brightness(0.45) grayscale(0.55);'}" alt="" />
            ${c.caught ? '<img src="./assets/kit_2.png" style="position:absolute;bottom:3px;right:3px;width:17px;height:17px;" alt="" />' : ''}
          </div>
        `).join('')}
      </div>
      <div class="bottom-inspector">
        <div style="display:flex;gap:10px;align-items:center;">
          <div class="sq-slot rar-${sp.grade}" style="width:56px;height:56px;flex-shrink:0;cursor:default;">
            <img class="slot-art" src="./assets/pet_${sp.id}.png" alt="" />
          </div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:10.5px;color:#67e8f9;font-family:'Pretendard',sans-serif;">[${sp.grade}등급] ${escHtml(sp.role)} · ${escHtml(sp.elem)} 속성</div>
            <div class="game-stroke" style="font-size:15px;color:#fde047;">#${String(sp.id + 1).padStart(3, '0')} ${escHtml(sp.name)} — ${escHtml(sp.skill)}</div>
            <div style="font-size:11px;color:#e2e8f0;font-family:'Pretendard',sans-serif;line-height:1.3;">${escHtml(sp.desc)}</div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px;">
          ${[0, 1, 2].map((slot) => {
            const unlocked = uiState.slotUnlocked[slot];
            const req = slot === 1 ? 10 : 20;
            return `
              <button class="juicy-btn ${unlocked ? 'blue' : 'slate'} sm dex-grant-btn" data-slot="${slot}">
                ${unlocked ? `슬롯 ${slot + 1} 즉시배치` : `슬롯 ${slot + 1} (Lv.${req})`}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    bindDexSubBar(body);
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
    body.querySelectorAll('.dex-grant-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        wasm.sim_dev_grant_pet(selectedDexId, 0, Number(btn.dataset.slot));
        playSfx('merge');
        syncUiSnapshot();
        updateHudAndMonitor(curFps, avgStepMs);
        renderFullPage();
      });
    });
  } else {
    const wbUnlocked = uiState.sandboxUnlock || uiState.lv >= 30;
    const list = uiState.storagePets || [];
    body.innerHTML = `
      ${segHtml}
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="game-stroke" style="font-size:13.5px;">펫 보관함 & 마스터 봉인구 거래소 (${list.length}마리)</span>
        <button id="btn-mint-trade-pet" class="juicy-btn gem sm">+거래가능 신화 샘플</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:7px;max-height:330px;overflow-y:auto;">
        ${list.length === 0 ? `
          <div class="stat-up-row" style="justify-content:center;padding:18px;color:#94a3b8;font-size:12px;">
            보관 중인 펫이 없습니다. 보스 결투에서 [마스터 봉인구]로 포획하면 거래소에 판매할 수 있습니다!
          </div>
        ` : list.map((p) => `
          <div class="stat-up-row">
            <div style="display:flex;align-items:center;gap:8px;">
              <div class="sq-slot rar-${p.grade}" style="width:48px;height:48px;cursor:default;">
                <img class="slot-art" src="./assets/pet_${p.species}.png" style="width:36px;height:36px;" alt="" />
              </div>
              <div>
                <div class="game-stroke" style="font-size:13px;">[${p.grade}] ${escHtml(p.name)} ${p.stage}성</div>
                <div style="font-size:10.5px;color:${p.tradeable ? '#4ade80' : '#94a3b8'};font-family:'Pretendard',sans-serif;">
                  ${p.tradeable ? '마스터 봉인구 [거래가능 개체]' : '일반 포획 [귀속 개체]'}
                </div>
              </div>
            </div>
            <div style="display:flex;gap:4px;">
              <button class="juicy-btn blue sm st-equip-btn" data-idx="${p.idx}">슬롯${selectedPetSlot + 1} 장착</button>
              ${p.tradeable ? `<button class="juicy-btn gem sm st-sell-btn" data-idx="${p.idx}">+${p.marketGems} 판매</button>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="bottom-inspector">
        <div style="display:flex;align-items:center;gap:10px;">
          <img src="./assets/pet_98.png" style="width:52px;height:52px;object-fit:contain;" alt="" />
          <div style="flex:1;">
            <div class="game-stroke" style="font-size:14.5px;color:#fde047;">월드 보스 레이드: 일식의 마룡왕 바하무트</div>
            <div style="font-size:11px;color:#cbd5e1;font-family:'Pretendard',sans-serif;">최고 누적 피해: ${Number(uiState.bestWbDmg).toLocaleString()} · 진화의 돌 대량 획득</div>
          </div>
        </div>
        <button id="btn-go-wb" class="juicy-btn ${wbUnlocked ? 'red' : 'slate'} sm" style="width:100%;margin-top:8px;">
          <img class="ico-inline" src="./assets/${wbUnlocked ? 'zone_8.png' : 'kit_1.png'}" alt="" />
          ${wbUnlocked ? '월드 보스 레이드 즉시 출격!' : 'Lv.30 달성 시 월드 보스 해금'}
        </button>
      </div>
    `;

    bindDexSubBar(body);
    body.querySelector('#btn-mint-trade-pet')?.addEventListener('click', () => {
      wasm.sim_dev_grant_pet(99, 1, 255);
      playSfx('merge');
      syncUiSnapshot();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    });
    body.querySelectorAll('.st-equip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        wasm.sim_equip_storage_pet(Number(btn.dataset.idx), selectedPetSlot);
        playSfx('click');
        syncUiSnapshot();
        updateHudAndMonitor(curFps, avgStepMs);
        renderFullPage();
      });
    });
    body.querySelectorAll('.st-sell-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        wasm.sim_sell_tradeable_pet(Number(btn.dataset.idx));
        playSfx('merge');
        syncUiSnapshot();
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
  }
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

// ===== 인게임 상단 미니멀 HUD & 우측 스튜디오 모니터 갱신 =====
function updateHudAndMonitor(fps, stepMs) {
  if (!uiState) return;
  document.getElementById('exp-bar-fill').style.width = `${Math.max(4, Math.round(uiState.expRatio * 100))}%`;
  document.getElementById('exp-lv-label').textContent = `Lv.${uiState.lv} · ${uiState.phaseTitle}`;
  document.getElementById('txt-zone').textContent = `${uiState.zoneCode}-${uiState.stage}`;

  const killEl = document.getElementById('txt-kills');
  if (uiState.mode === 1) killEl.textContent = `보스결투 ${uiState.duelTimer.toFixed(1)}s`;
  else if (uiState.mode === 3) killEl.textContent = `월드보스 ${uiState.wbTimer.toFixed(1)}s`;
  else killEl.textContent = `웨이브 ${uiState.waveKills}/${uiState.waveTarget}`;

  document.getElementById('txt-gold').textContent = fmtCompact(uiState.gold);
  document.getElementById('txt-gems').textContent = fmtCompact(uiState.gems);
  document.getElementById('txt-stones').textContent = fmtCompact(uiState.evoStones);

  const autoBtn = document.getElementById('btn-auto-hunt');
  autoBtn.textContent = uiState.autoHunt ? 'AUTO ON' : '수동조작';
  autoBtn.className = `juicy-btn ${uiState.autoHunt ? 'green' : 'slate'} sm`;

  const ultLocked = !uiState.sandboxUnlock && uiState.lv < 5;
  document.getElementById('ult-ico').src = ultLocked ? './assets/kit_1.png' : './assets/ui_11.png';
  document.getElementById('ult-lbl').textContent = ultLocked
    ? 'Lv.5 해금'
    : (uiState.ultCd > 0.05 ? `${uiState.ultCd.toFixed(1)}s` : '필살기!');

  const curSerial = uiState.zone * 20 + uiState.stage;
  document.getElementById('dot-hero').style.display = uiState.statPts > 0 ? 'block' : 'none';
  document.getElementById('dot-pets').style.display = uiState.evoStones >= 5 ? 'block' : 'none';
  document.getElementById('dot-gear').style.display = uiState.bagCount >= 2 ? 'block' : 'none';
  const dotMap = document.getElementById('dot-map');
  if (dotMap) dotMap.style.display = (uiState.clearedSerial || 0) >= curSerial ? 'block' : 'none';

  const capModal = document.getElementById('capture-overlay');
  if (uiState.mode === 2) {
    capModal.classList.remove('hidden');
    const sp = uiState.catalog[uiState.wildSpecies];
    document.getElementById('cap-wild-sprite').src = `./assets/pet_${uiState.wildSpecies}.png`;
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
      document.getElementById('clear-unlock-banner').textContent = uiState.unlockedLabel || '다음 스테이지 해금 완료!';
      document.getElementById('clear-cap-result').textContent = uiState.captureMsg || '';
      document.getElementById('clear-rw-gold').textContent = `+${Number(uiState.lastClearGold || 0).toLocaleString()}`;
      document.getElementById('clear-rw-stones').textContent = `+${uiState.lastClearStones || 1}`;
    } else {
      clearModal.classList.add('hidden');
    }
  }

  // 데스크탑 밸런스 스튜디오 갱신
  const monFps = document.getElementById('mon-fps-step');
  if (monFps) {
    monFps.textContent = currentTab === 'battle' ? `${fps} FPS · ${stepMs.toFixed(2)}ms` : '전투 일시정지 (풀페이지)';
    document.getElementById('mon-entities').textContent = `${uiState.enemies} / ${uiState.projs} / ${uiState.zones}`;
    document.getElementById('mon-lv-atk').textContent = `Lv.${uiState.lv} · ATK ${Number(uiState.atk).toLocaleString()}`;
    document.getElementById('mon-dex-zone').textContent = `${uiState.pokedexCount}/100종 · ${uiState.highZone}-${uiState.highStage}`;
    document.getElementById('mon-unlock-hint').textContent = `현재 단계: ${uiState.phaseTitle} · ${uiState.nextUnlockHint}`;

    const sbBtn = document.getElementById('dev-sandbox-unlock');
    if (sbBtn) {
      sbBtn.textContent = uiState.sandboxUnlock ? '해금모드: 샌드박스 전체해금' : '해금모드: 정규 단계제';
      sbBtn.className = `juicy-btn ${uiState.sandboxUnlock ? 'gem' : 'slate'} sm`;
    }

    document.getElementById('mon-wb-best').textContent = `최고 ${Number(uiState.bestWbDmg).toLocaleString()}`;
    const pDps = uiState.dpsPlayer;
    const [d0, d1, d2] = uiState.dpsPets;
    const rDps = uiState.dpsReact;
    const tot = Math.max(1, pDps + d0 + d1 + d2 + rDps);

    document.getElementById('mon-total-dps').textContent = `총합 ${Math.round(pDps + d0 + d1 + d2 + rDps).toLocaleString()} DPS`;
    document.getElementById('lbl-dps-player').textContent = `본체 (${uiState.className})`;
    document.getElementById('lbl-dps-pet0').textContent = `1번: ${uiState.activePets[0]?.name || '-'}`;
    document.getElementById('lbl-dps-pet1').textContent = `2번: ${uiState.slotUnlocked[1] ? (uiState.activePets[1]?.name || '-') : 'Lv.10 해금'}`;
    document.getElementById('lbl-dps-pet2').textContent = `3번: ${uiState.slotUnlocked[2] ? (uiState.activePets[2]?.name || '-') : 'Lv.20 해금'}`;

    document.getElementById('bar-dps-p').style.width = `${(pDps / tot) * 100}%`;
    document.getElementById('bar-dps-0').style.width = `${(d0 / tot) * 100}%`;
    document.getElementById('bar-dps-1').style.width = `${(d1 / tot) * 100}%`;
    document.getElementById('bar-dps-2').style.width = `${(d2 / tot) * 100}%`;
    document.getElementById('bar-dps-r').style.width = `${(rDps / tot) * 100}%`;

    document.getElementById('num-dps-p').textContent = pDps.toLocaleString();
    document.getElementById('num-dps-0').textContent = d0.toLocaleString();
    document.getElementById('num-dps-1').textContent = d1.toLocaleString();
    document.getElementById('num-dps-2').textContent = d2.toLocaleString();
    document.getElementById('num-dps-r').textContent = rDps.toLocaleString();

    document.getElementById('mon-react-wet').textContent = `젖음×번개 연쇄: ${uiState.cntWetShock.toLocaleString()}회`;
    document.getElementById('mon-react-gas').textContent = `독·기름×화염 폭발: ${uiState.cntGasBlast.toLocaleString()}회`;
    document.getElementById('mon-react-ice').textContent = `빙결×타격 파쇄: ${uiState.cntShatter.toLocaleString()}회`;

    document.getElementById('bm-gold-val').textContent = `${uiState.bmGold.toLocaleString()} G`;
    document.getElementById('bm-reset-val').textContent = `${uiState.bmGemsReset.toLocaleString()} 크리스탈`;
    document.getElementById('bm-skin-val').textContent = `${uiState.bmGemsSkin.toLocaleString()} 크리스탈`;
    document.getElementById('bm-rename-val').textContent = `${uiState.bmGemsRename.toLocaleString()} 크리스탈`;
    document.getElementById('bm-market-val').textContent = `+${uiState.bmMarketGems.toLocaleString()} 크리스탈`;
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
  }
  if (!cachedCtxPattern && tilePattern) {
    cachedCtxPattern = ctx.createPattern(tilePattern, 'repeat');
  }

  const ptr = wasm.sim_render_buf_ptr();
  const len = wasm.sim_render_buf_len();
  if (len < 8) return;
  const buf = new Float32Array(wasm.memory.buffer, ptr, len);

  const arenaW = buf[0], arenaH = buf[1], mode = buf[2];
  const px = buf[3], py = buf[4];
  const clsAndFace = buf[5] | 0;
  const pClass = clsAndFace % 10;
  const pFace = clsAndFace >= 10 ? -1 : 1;
  const pHpRatio = buf[6];
  const rawSh = buf[7];
  const pUltActive = rawSh >= 10.0;
  const pShieldRatio = rawSh % 10.0;

  const desiredW = mode === 1 ? Math.min(targetViewW, 560) : targetViewW;
  smoothViewW += (desiredW - smoothViewW) * Math.min(1, dt * 7.0);
  const viewW = smoothViewW;
  const viewH = viewW * (ch / Math.max(1, cw));

  const targetCamX = mode === 1 || mode === 3 ? arenaW * 0.5 : px;
  const targetCamY = mode === 1 || mode === 3 ? arenaH * 0.5 : py;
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

  if (cachedCtxPattern) {
    ctx.fillStyle = cachedCtxPattern;
    ctx.fillRect(leftW, topW, viewW, viewH);
  }

  if ((mode === 1 || mode === 2 || mode === 3) && fieldImages[5]?.complete) {
    ctx.save();
    ctx.globalAlpha = 0.62;
    ctx.translate(arenaW * 0.5, arenaH * 0.5);
    ctx.rotate(tSec * 0.35);
    ctx.drawImage(fieldImages[5], -245, -245, 490, 490);
    ctx.restore();
  }

  const zones = [], gems = [], actors = [], projs = [], vfxs = [], popups = [];
  let idx = 8;
  while (idx < len) {
    const rt = buf[idx];
    if (rt === 1.0) {
      zones.push({ x: buf[idx + 1], y: buf[idx + 2], r: buf[idx + 3], kind: buf[idx + 4] | 0, ttl: buf[idx + 5] });
      idx += 6;
    } else if (rt === 7.0) {
      gems.push({ x: buf[idx + 1], y: buf[idx + 2], kind: buf[idx + 3] | 0 });
      idx += 4;
    } else if (rt === 2.0) {
      actors.push({ kind: 'enemy', x: buf[idx + 1], y: buf[idx + 2], r: buf[idx + 3], sid: buf[idx + 4] | 0, hpR: buf[idx + 5], smask: buf[idx + 6] | 0, bf: buf[idx + 7] | 0 });
      idx += 8;
    } else if (rt === 3.0) {
      actors.push({ kind: 'pet', slot: buf[idx + 1] | 0, x: buf[idx + 2], y: buf[idx + 3], sid: buf[idx + 4] | 0, stage: buf[idx + 5] | 0, skin: buf[idx + 6] | 0 });
      idx += 8;
    } else if (rt === 4.0) {
      projs.push({ x: buf[idx + 1], y: buf[idx + 2], r: buf[idx + 3], elem: buf[idx + 4] | 0, ang: buf[idx + 5] });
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

  for (const z of zones) {
    if (Math.abs(z.x - camX) > viewW && Math.abs(z.y - camY) > viewH) continue;
    if (z.kind === 6) {
      const meatImg = fieldImages[9];
      if (meatImg?.complete) ctx.drawImage(meatImg, z.x - 22, z.y - 22 + Math.sin(tSec * 6 + z.x) * 3, 44, 44);
    } else {
      const fImg = fieldImages[z.kind] || fieldImages[0];
      if (fImg?.complete) {
        ctx.save();
        ctx.globalAlpha = Math.min(0.84, 0.35 + z.ttl * 0.25);
        ctx.translate(z.x, z.y);
        if (z.kind === 0 || z.kind === 4 || z.kind === 5) ctx.rotate(tSec * (z.kind === 4 ? -1.8 : 0.7));
        const d = z.r * 2.05;
        ctx.drawImage(fImg, -d * 0.5, -d * 0.5, d, d);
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

  for (const act of actors) {
    if (act.kind === 'enemy') {
      if (Math.abs(act.x - camX) > viewW * 0.72 || Math.abs(act.y - camY) > viewH * 0.72) continue;
      const faceLeft = act.bf >= 100;
      const rem = act.bf % 100;
      const isBoss = rem >= 10;
      const hitFlash = (rem % 10) === 1;
      const walk = Math.sin(tSec * 10.5 + act.x * 0.03 + act.sid);
      const hop = Math.abs(walk) * (isBoss ? 4.5 : 3.5);
      const sz = isBoss ? 126 : 56;

      if (isBoss && fieldImages[5]?.complete) {
        ctx.save();
        ctx.globalAlpha = 0.55;
        ctx.drawImage(fieldImages[5], act.x - 52, act.y + 8, 104, 42);
        ctx.restore();
      }

      ctx.save();
      ctx.translate(act.x, act.y - hop);
      ctx.rotate(walk * 0.075);
      ctx.scale((faceLeft ? -1 : 1) * (1 + walk * 0.04) * (hitFlash ? 1.14 : 1), (1 - Math.abs(walk) * 0.04) * (hitFlash ? 0.88 : 1));
      const spImg = petImages[act.sid];
      if (spImg?.complete) {
        ctx.filter = hitFlash ? 'brightness(2.5) contrast(1.2)' : 'drop-shadow(0 6px 4px rgba(0,0,0,0.48))';
        ctx.drawImage(spImg, -sz * 0.5, -sz * 0.5, sz, sz);
        ctx.filter = 'none';
      }
      ctx.restore();

      if (isBoss || act.hpR < 0.99) {
        drawSpriteHpBar(act.x, act.y - sz * 0.52, isBoss ? 96 : 44, isBoss ? 14 : 9, act.hpR, false);
      }

      if (act.smask !== 0) {
        let sxOff = act.x - 9;
        for (const [bit, sImg] of statusIconMap) {
          if ((act.smask & bit) && sImg?.complete) {
            ctx.drawImage(sImg, sxOff, act.y - sz * 0.72, 18, 18);
            sxOff += 16;
          }
        }
      }
    } else if (act.kind === 'pet') {
      const dxP = act.x - px, dyP = act.y - py;
      const distP = Math.hypot(dxP, dyP);
      const rx = distP > 1 && distP < 88 ? px + (dxP / distP) * 88 : act.x;
      const ry = distP > 1 && distP < 88 ? py + (dyP / distP) * 88 : act.y;
      const bounce = Math.abs(Math.sin(tSec * 8 + act.slot * 2.1)) * 5.5;
      const sz = 54 + act.stage * 2.5;

      if (act.skin > 0 && fieldImages[5]?.complete) {
        ctx.save();
        ctx.globalAlpha = 0.72;
        ctx.drawImage(fieldImages[5], rx - 26, ry + 5, 52, 22);
        ctx.restore();
      }

      ctx.save();
      ctx.translate(rx, ry - bounce);
      ctx.scale(rx < px ? 1 : -1, 1);
      const pImg = petImages[act.sid];
      if (pImg?.complete) {
        ctx.filter = 'drop-shadow(0 6px 4px rgba(0,0,0,0.5))';
        ctx.drawImage(pImg, -sz * 0.5, -sz * 0.5, sz, sz);
        ctx.filter = 'none';
      }
      ctx.restore();

      if (act.skin === 1 && dnaImages[17]?.complete) {
        ctx.drawImage(dnaImages[17], rx - 11, ry - sz * 0.5 - bounce - 10, 22, 22);
      }

      const petObj = uiState?.activePets?.[act.slot];
      const specName = uiState?.catalog?.[act.sid]?.name;
      if (petObj) {
        ctx.save();
        ctx.font = "11.5px 'Jua', sans-serif";
        ctx.textAlign = 'center';
        ctx.lineWidth = 3.2;
        ctx.strokeStyle = '#111522';
        const isRenamed = specName && petObj.name !== specName;
        ctx.fillStyle = isRenamed || act.skin > 0 ? '#fde047' : '#e0f2fe';
        const lbl = isRenamed ? petObj.name : `${act.stage}성`;
        ctx.strokeText(lbl, rx, ry + 30);
        ctx.fillText(lbl, rx, ry + 30);
        ctx.restore();
      }
    } else if (act.kind === 'hero') {
      const waddle = Math.sin(tSec * 11);
      const hop = Math.abs(waddle) * 4;
      const hSize = 80;

      if (pUltActive && hdVfxImages[15]?.complete) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.78 + Math.sin(tSec * 16) * 0.18;
        ctx.drawImage(hdVfxImages[15], px - 64, py - 76, 128, 128);
        if (hdVfxImages[14]?.complete) {
          const pulse = 92 + Math.sin(tSec * 12) * 14;
          ctx.globalAlpha = 0.45;
          ctx.drawImage(hdVfxImages[14], px - pulse * 0.5, py - pulse * 0.32, pulse, pulse * 0.64);
        }
        ctx.restore();
      }

      if (pShieldRatio > 0.03 && vfxImages[7]?.complete) {
        ctx.save();
        ctx.globalAlpha = 0.35 + pShieldRatio * 0.45;
        ctx.drawImage(vfxImages[7], px - 46, py - 48, 92, 92);
        ctx.restore();
      }

      ctx.save();
      ctx.translate(px, py - hop);
      ctx.rotate(waddle * 0.045);
      ctx.scale(pFace, 1);
      const heroImg = classImages[pClass];
      if (heroImg?.complete) {
        ctx.filter = 'drop-shadow(0 7px 5px rgba(0,0,0,0.55))';
        ctx.drawImage(heroImg, -hSize * 0.5, -hSize * 0.5, hSize, hSize);
        ctx.filter = 'none';
      }
      ctx.restore();

      drawSpriteHpBar(px, py + 33, 58, 12, pHpRatio, true);
    }
  }

  // AAA 다중 레이어 가산혼합(Additive) 스킬 & 투사체 잔상 VFX 렌더링!
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const pr of projs) {
    if (Math.abs(pr.x - camX) > viewW * 0.72 || Math.abs(pr.y - camY) > viewH * 0.72) continue;
    const pSprite = vfxImages[pr.elem % 7] || vfxImages[1];
    if (pSprite?.complete) {
      const sz = Math.max(32, pr.r * 3.1);
      const ca = Math.cos(pr.ang), sa = Math.sin(pr.ang);
      // 2단 모션 트레일 잔상
      for (let tr = 2; tr >= 1; tr--) {
        const distBack = tr * 13;
        const sc = 1 - tr * 0.22;
        ctx.save();
        ctx.globalAlpha = 0.48 - tr * 0.16;
        ctx.translate(pr.x - ca * distBack, pr.y - sa * distBack);
        ctx.rotate(pr.ang);
        ctx.drawImage(pSprite, -sz * 0.55 * sc, -sz * 0.5 * sc, sz * 1.1 * sc, sz * sc);
        ctx.restore();
      }
      ctx.save();
      ctx.translate(pr.x, pr.y);
      ctx.rotate(pr.ang);
      ctx.drawImage(pSprite, -sz * 0.58, -sz * 0.52, sz * 1.16, sz * 1.04);
      ctx.restore();
    }
  }

  const haloImg = hdVfxImages[14];
  const sparkImg = hdVfxImages[13];

  for (const fx of vfxs) {
    const alpha = Math.min(1, (fx.ea % 10) + 0.15);
    const prog = 1.0 - Math.min(1, fx.ea % 10);
    ctx.save();
    ctx.globalAlpha = alpha;

    if (fx.kind === 0) {
      // 분기형 초전도 체인 라이트닝 (hd_vfx_12) + 타격점 스파크 (hd_vfx_13)
      const bolt = hdVfxImages[12] || vfxImages[8];
      if (bolt?.complete) {
        const dx = fx.x2 - fx.x1, dy = fx.y2 - fx.y1;
        const lenBolt = Math.max(28, Math.hypot(dx, dy));
        ctx.save();
        ctx.translate(fx.x1, fx.y1);
        ctx.rotate(Math.atan2(dy, dx));
        ctx.drawImage(bolt, 0, -34, lenBolt, 68);
        ctx.restore();
        if (sparkImg?.complete) {
          ctx.drawImage(sparkImg, fx.x2 - 28, fx.y2 - 28, 56, 56);
        }
      }
    } else if (fx.kind === 1) {
      // 초신성 화염 폭발 (hd_vfx_2 회전 코어 + hd_vfx_14 확장 충격파 링)
      if (alpha > 0.82) shakeMag = Math.max(shakeMag, 5.5);
      const d = fx.r * (1.55 + prog * 0.75);
      if (haloImg?.complete) {
        const hd = d * 1.28;
        ctx.drawImage(haloImg, fx.x1 - hd * 0.5, fx.y1 - hd * 0.5, hd, hd);
      }
      const fireCore = hdVfxImages[2] || vfxImages[9];
      if (fireCore?.complete) {
        ctx.translate(fx.x1, fx.y1);
        ctx.rotate(prog * 1.4);
        ctx.drawImage(fireCore, -d * 0.5, -d * 0.5, d, d);
      }
    } else if (fx.kind === 2) {
      // 기가 플라즈마 레이저 브레스 (외곽 광휘 + 고밀도 코어 2중 레이어 + 머즐 스파크!)
      const beam = hdVfxImages[8] || vfxImages[10];
      if (beam?.complete) {
        const dx = fx.x2 - fx.x1, dy = fx.y2 - fx.y1;
        const dist = Math.max(48, Math.hypot(dx, dy));
        const bh = Math.max(54, fx.r * 3.4);
        ctx.save();
        ctx.translate(fx.x1, fx.y1);
        ctx.rotate(Math.atan2(dy, dx));
        ctx.globalAlpha = alpha * 0.55;
        ctx.drawImage(beam, 0, -bh * 0.75, dist, bh * 1.5);
        ctx.globalAlpha = alpha;
        ctx.drawImage(beam, 0, -bh * 0.42, dist, bh * 0.84);
        ctx.restore();
        if (sparkImg?.complete) {
          ctx.drawImage(sparkImg, fx.x1 - 42, fx.y1 - 42, 84, 84);
        }
      }
    } else if (fx.kind === 3) {
      // 차원 절단 십자참 (hd_vfx_10 + 확장 링)
      const xSlash = hdVfxImages[10] || vfxImages[11];
      const d = fx.r * (1.9 + prog * 0.45);
      if (haloImg?.complete) ctx.drawImage(haloImg, fx.x1 - d * 0.55, fx.y1 - d * 0.55, d * 1.1, d * 1.1);
      if (xSlash?.complete) ctx.drawImage(xSlash, fx.x1 - d * 0.5, fx.y1 - d * 0.5, d, d);
    } else if (fx.kind === 4) {
      // 천벌 수직 낙뢰 기둥 (hd_vfx_1 상공 직격 + 지면 충격파 링!)
      if (alpha > 0.80) shakeMag = Math.max(shakeMag, 6.0);
      const pw = Math.max(120, fx.r * 1.6);
      const ph = pw * 1.85;
      if (haloImg?.complete) {
        const rw = pw * (0.9 + prog * 0.6);
        ctx.drawImage(haloImg, fx.x1 - rw * 0.5, fx.y1 - rw * 0.28, rw, rw * 0.56);
      }
      if (hdVfxImages[1]?.complete) {
        ctx.drawImage(hdVfxImages[1], fx.x1 - pw * 0.5, fx.y1 - ph * 0.84, pw, ph);
      }
    } else if (fx.kind === 5) {
      // 절대영도 빙결정 스타버스트 (hd_vfx_3)
      const d = fx.r * (1.75 + prog * 0.55);
      if (haloImg?.complete) ctx.drawImage(haloImg, fx.x1 - d * 0.55, fx.y1 - d * 0.55, d * 1.1, d * 1.1);
      if (hdVfxImages[3]?.complete) ctx.drawImage(hdVfxImages[3], fx.x1 - d * 0.5, fx.y1 - d * 0.5, d, d);
    } else if (fx.kind === 6) {
      // 맹독 포자 구름 대폭발 (hd_vfx_4)
      const d = fx.r * (1.7 + prog * 0.6);
      if (hdVfxImages[4]?.complete) {
        ctx.translate(fx.x1, fx.y1);
        ctx.rotate(-prog * 0.9);
        ctx.drawImage(hdVfxImages[4], -d * 0.5, -d * 0.5, d, d);
      }
    } else if (fx.kind === 7) {
      // 사건의 지평선 은하 블랙홀 (hd_vfx_5 고속 회전!)
      const d = fx.r * (1.95 - prog * 0.25);
      if (hdVfxImages[5]?.complete) {
        ctx.translate(fx.x1, fx.y1);
        ctx.rotate(tSec * 4.2);
        ctx.drawImage(hdVfxImages[5], -d * 0.5, -d * 0.5, d, d);
      }
    } else if (fx.kind === 8) {
      // 천지파쇄 황금 권풍(hd_vfx_6) 또는 네온 초음파 공명링(hd_vfx_7)
      const d = fx.r * (1.5 + prog * 0.75);
      const sp8 = fx.x2 > 0.5 ? hdVfxImages[7] : hdVfxImages[6];
      if (haloImg?.complete) ctx.drawImage(haloImg, fx.x1 - d * 0.58, fx.y1 - d * 0.58, d * 1.16, d * 1.16);
      if (sp8?.complete) ctx.drawImage(sp8, fx.x1 - d * 0.5, fx.y1 - d * 0.5, d, d);
    } else if (fx.kind === 9) {
      // 심해 대해일 크레스트 (hd_vfx_0)
      const d = fx.r * (1.65 + prog * 0.55);
      if (haloImg?.complete) ctx.drawImage(haloImg, fx.x1 - d * 0.55, fx.y1 - d * 0.35, d * 1.1, d * 0.7);
      if (hdVfxImages[0]?.complete) ctx.drawImage(hdVfxImages[0], fx.x1 - d * 0.5, fx.y1 - d * 0.55, d, d);
    } else if (fx.kind === 10) {
      // 성운 유성우 낙하 (hd_vfx_11 상공 대각선 강하 -> 착탄 폭발!)
      const d = fx.r * 1.65;
      const fallOffset = (1.0 - prog) * 145;
      if (hdVfxImages[11]?.complete) {
        ctx.drawImage(hdVfxImages[11], fx.x1 - d * 0.5 + fallOffset * 0.65, fx.y1 - d * 0.5 - fallOffset, d, d);
      }
      if (prog > 0.45 && haloImg?.complete) {
        const bd = fx.r * (0.9 + prog * 0.9);
        ctx.drawImage(haloImg, fx.x1 - bd * 0.5, fx.y1 - bd * 0.5, bd, bd);
      }
    } else if (fx.kind === 11) {
      // 반월 검기 파동(hd_vfx_9) 또는 크리티컬 타격 스파크(hd_vfx_13)
      if (fx.y2 > 0.5 && hdVfxImages[9]?.complete) {
        const d = fx.r * (1.55 + prog * 0.45);
        ctx.translate(fx.x1, fx.y1);
        ctx.rotate(fx.x2);
        ctx.drawImage(hdVfxImages[9], -d * 0.5, -d * 0.5, d, d);
      } else if (sparkImg?.complete) {
        const d = fx.r * 2.1;
        ctx.translate(fx.x1, fx.y1);
        ctx.rotate(prog * 2.2);
        ctx.drawImage(sparkImg, -d * 0.5, -d * 0.5, d, d);
      }
    }
    ctx.restore();
  }
  ctx.restore();

  for (const pop of popups) {
    ctx.save();
    const sc = pop.ttl > 0.4 ? 1.28 : 1.0;
    ctx.translate(pop.x, pop.y);
    ctx.scale(sc, sc);
    ctx.globalAlpha = Math.min(1, pop.ttl * 2.4);
    ctx.font = pop.kind === 2 ? "16px 'Jua', sans-serif" : pop.kind === 1 ? "15px 'Jua', sans-serif" : "12.5px 'Jua', sans-serif";
    ctx.textAlign = 'center';
    ctx.lineWidth = 3.8;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#111522';
    ctx.fillStyle = pop.kind === 2 ? '#f472b6' : pop.kind === 1 ? '#fde047' : '#ffffff';
    const txt = pop.kind === 2 ? `${Math.round(pop.val)}!!` : pop.kind === 1 ? `${Math.round(pop.val)}!` : `${Math.round(pop.val)}`;
    ctx.strokeText(txt, 0, 0);
    ctx.fillText(txt, 0, 0);
    ctx.restore();
  }

  ctx.restore();
}

// ===== 메인 루프 (풀페이지 메뉴 활동 중에는 전투 시뮬 자동 일시정지!) =====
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

    renderBattlefield(now * 0.001, dt);

    frameCnt++;
    fpsTimer += dt;
    if (fpsTimer >= 0.5) {
      curFps = Math.round(frameCnt / fpsTimer);
      frameCnt = 0;
      fpsTimer = 0;
    }

    uiSyncAcc += dt;
    if (uiSyncAcc >= 0.2) {
      uiSyncAcc = 0;
      syncUiSnapshot();
      updateHudAndMonitor(curFps, avgStepMs);
    }
  }
  requestAnimationFrame(mainLoop);
}

await loadWasmEngine();
updateHudAndMonitor(60, 0.05);
requestAnimationFrame(mainLoop);
