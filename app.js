const CLASS_META = [
  { id: 0, name: '낚시꾼', badge: '포획·물원소', rar: 'B', desc: '거대 낚시바늘로 적 견인 & [젖음] 부여! 포획률 +8% · 물 펫 피해 +30%', ult: '대물 낚기: 심해 해일' },
  { id: 1, name: '음유시인', badge: '3펫 가속·공명', rar: 'A', desc: '3회 도탄 음표 탄환 발사! 동행 3펫 공속 +35% & 상태이상 시간 +40%', ult: '피날레: 앰프 과부하' },
  { id: 2, name: '무도사', badge: '1:1 결투 최강', rar: 'S', desc: '초고속 기공권 연타 & 충격파! 1:1 포획 결투 최종 피해 +45%', ult: '오의: 천지파쇄권' },
  { id: 3, name: '요리사', badge: '기름기폭·회복', rar: 'SR', desc: '식칼 부메랑 & 가연성 기름 장판! 회복 스테이크 드랍 · 화염·독 +30%', ult: '지옥의 웍 플람베' },
  { id: 4, name: '게이머', badge: '치명타·합성운', rar: 'SSR', desc: '8비트 유도 레이저 2연발! 치명타 +20% & 장비 합성 대성공 행운 보너스', ult: '치트코드: 탄막 지옥' },
];

const DNA_ELEM_CHIPS = [
  [0, '🧬 고유속성'],
  [1, '⚡ 번개변환'],
  [2, '🔥 화염변환'],
  [3, '❄️ 냉기변환'],
  [4, '☠️ 맹독변환'],
];

const DNA_MORPH_CHIPS = [
  [0, '🎯 기본기전'],
  [1, '🔱 +2발 분열'],
  [2, '💥 초광역 +65%'],
  [3, '⏩ 쿨감 -35%'],
  [4, '🔗 +3회 연쇄'],
  [5, '🪐 위성 공전'],
];

const DNA_TRIG_CHIPS = [
  [0, '⭕ 트리거 없음'],
  [1, '💧⚡ 젖음×번개 폭주'],
  [2, '☠️🔥 독·기름 분진기폭'],
  [3, '❄️💥 빙결 얼음산탄'],
  [4, '🌌 치명타 중력장'],
  [5, '👥 2연속 군체발동'],
];

const SKIN_CHIPS = [
  [0, '기본 외형'],
  [1, '👑 황금제왕 (180💎)'],
  [2, '💠 사이버네온 (220💎)'],
  [3, '🌑 심연군주 (260💎)'],
  [4, '✨ 성운프리즘 (320💎)'],
];

const ELEM_COLORS = ['#38bdf8', '#fde047', '#fb7185', '#67e8f9', '#4ade80', '#f8fafc', '#c084fc'];
const ELEM_GLOWS  = ['#0284c7', '#eab308', '#ef4444', '#06b6d4', '#16a34a', '#94a3b8', '#9333ea'];

// 에셋 프리로드 (타일맵 패턴 캐싱 + 5직업 + 20종 펫)
const tileImg = new Image();
let tilePattern = null;
tileImg.src = './assets/arena_tile.jpg';
tileImg.onload = () => {
  const off = document.createElement('canvas');
  off.width = 256;
  off.height = 256;
  off.getContext('2d').drawImage(tileImg, 0, 0, 256, 256);
  tilePattern = ctx.createPattern(off, 'repeat');
};

const classImages = [];
const petImages = [];
for (let i = 0; i < 5; i++) {
  const img = new Image();
  img.src = `./assets/class_${i}.png`;
  classImages.push(img);
}
for (let i = 0; i < 20; i++) {
  const img = new Image();
  img.src = `./assets/pet_${i}.png`;
  petImages.push(img);
}

let wasm = null;
let uiState = null;
let currentTab = 'battle'; // 'battle' | 'classes' | 'pets' | 'gear' | 'pokedex'
let pokedexSubMode = 'dex'; // 'dex' | 'zones'
let selectedPetSlot = 0;
let sheetDirty = true;
let lastBannerLogged = '';
const eventLogs = [];

// 카메라 추적 & 화면 타격 진동 & 클라이언트 파티클 버스트
let camX = 900;
let camY = 900;
let camInitialized = false;
let shakeMag = 0;
const sparks = [];

function spawnSparks(wx, wy, color, count = 6) {
  if (sparks.length > 140) return;
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const spd = 55 + Math.random() * 130;
    sparks.push({
      x: wx,
      y: wy,
      vx: Math.cos(a) * spd,
      vy: Math.sin(a) * spd,
      r: 2.5 + Math.random() * 3.5,
      color,
      ttl: 0.28 + Math.random() * 0.18,
    });
  }
}

function pushLog(msg) {
  if (!msg || msg === lastBannerLogged) return;
  lastBannerLogged = msg;
  const now = new Date();
  const ts = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
  eventLogs.unshift(`[${ts}] ${msg}`);
  if (eventLogs.length > 35) eventLogs.pop();
  const el = document.getElementById('event-log');
  if (el) el.innerHTML = eventLogs.map(l => `<div>${l}</div>`).join('');
}

async function loadWasmEngine() {
  const resp = await fetch('./pet_rpg_rust.wasm');
  const bytes = await resp.arrayBuffer();
  const { instance } = await WebAssembly.instantiate(bytes, {});
  wasm = instance.exports;
  wasm.sim_init(20261203);
  syncUiSnapshot(true);
}

function syncUiSnapshot(forceSheet = false) {
  if (!wasm) return;
  const len = wasm.sim_build_ui_json();
  const ptr = wasm.sim_json_ptr();
  const raw = new Uint8Array(wasm.memory.buffer, ptr, len);
  uiState = JSON.parse(new TextDecoder('utf-8').decode(raw));
  if (forceSheet) sheetDirty = true;
  pushLog(uiState.banner);
}

function fmtCompact(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 10_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toLocaleString();
}

// ===== 탕탕특공대 스타일 화면 어디든 드래그 다이나믹 조이스틱 + WASD =====
const keys = new Set();
const stageEl = document.getElementById('arena-stage');
const dynJoy = document.getElementById('dynamic-joy');
const dynKnob = document.getElementById('dynamic-joy-knob');
let pointerOrigin = null;
let joyVec = { x: 0, y: 0 };

stageEl.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button') || e.target.closest('#lobby-sheet') || e.target.closest('#capture-overlay')) return;
  const rect = stageEl.getBoundingClientRect();
  pointerOrigin = { id: e.pointerId, x: e.clientX - rect.left, y: e.clientY - rect.top, rect };
  dynJoy.style.left = `${pointerOrigin.x}px`;
  dynJoy.style.top = `${pointerOrigin.y}px`;
  dynKnob.style.transform = 'translate(0px, 0px)';
  dynJoy.classList.remove('hidden');
  stageEl.setPointerCapture(e.pointerId);
});

stageEl.addEventListener('pointermove', (e) => {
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
stageEl.addEventListener('pointerup', releaseJoy);
stageEl.addEventListener('pointercancel', releaseJoy);

window.addEventListener('keydown', (e) => {
  if (document.activeElement?.tagName === 'INPUT') return;
  keys.add(e.code);
  if (e.code === 'Space') {
    wasm?.sim_trigger_ult();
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

// ===== 하단 5탭 네비게이션 & 인게임 버튼 이벤트 =====
function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('#habby-bottom-dock .dock-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });
  const sheet = document.getElementById('lobby-sheet');
  if (tab === 'battle') {
    sheet.classList.add('hidden');
  } else {
    sheet.classList.remove('hidden');
    sheetDirty = true;
    renderLobbySheet();
  }
}

document.querySelectorAll('#habby-bottom-dock .dock-btn').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

document.getElementById('btn-close-sheet').addEventListener('click', () => switchTab('battle'));

const speeds = [1.0, 2.0, 3.0];
let speedIdx = 0;

// 줌아웃 시야 프리셋 (기본 680 광각 시야! 휠 스크롤 미세 조절 지원)
const zoomPresets = [
  { w: 680, label: '🔍 광각' },
  { w: 850, label: '🔍 초광각' },
  { w: 520, label: '🔍 근접' },
];
let zoomIdx = 0;
let targetViewW = 680;
let smoothViewW = 680;

document.getElementById('btn-zoom')?.addEventListener('click', () => {
  zoomIdx = (zoomIdx + 1) % zoomPresets.length;
  targetViewW = zoomPresets[zoomIdx].w;
  document.getElementById('btn-zoom').textContent = zoomPresets[zoomIdx].label;
});

stageEl.addEventListener('wheel', (e) => {
  e.preventDefault();
  targetViewW = Math.min(980, Math.max(460, targetViewW + (e.deltaY > 0 ? 55 : -55)));
}, { passive: false });

document.getElementById('btn-auto-hunt').addEventListener('click', () => {
  if (!wasm || !uiState) return;
  wasm.sim_set_auto_hunt(uiState.autoHunt ? 0 : 1);
  syncUiSnapshot();
});

document.getElementById('btn-speed').addEventListener('click', () => {
  if (!wasm) return;
  speedIdx = (speedIdx + 1) % speeds.length;
  wasm.sim_set_speed(speeds[speedIdx]);
  document.getElementById('btn-speed').textContent = `⏩ ${speeds[speedIdx]}x`;
  syncUiSnapshot();
});

document.getElementById('btn-quick-boss').addEventListener('click', () => {
  switchTab('battle');
  wasm?.sim_start_duel(1);
  camInitialized = false;
  syncUiSnapshot(true);
});

document.getElementById('ult-circle-btn').addEventListener('click', () => {
  wasm?.sim_trigger_ult();
  shakeMag = 8;
});

document.querySelectorAll('.cap-ball-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tier = Number(btn.dataset.ball);
    wasm?.sim_throw_capture(tier);
    camInitialized = false;
    syncUiSnapshot(true);
  });
});

document.getElementById('btn-skip-capture')?.addEventListener('click', () => {
  if (!wasm || !uiState) return;
  wasm.sim_set_zone_stage(uiState.zone, Math.min(50, uiState.stage + 1));
  camInitialized = false;
  syncUiSnapshot(true);
});

// 우측 데스크탑 스튜디오 버튼 바인딩
document.querySelectorAll('.preset-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!wasm) return;
    const p = btn.dataset.preset;
    if (p === 'storm') {
      wasm.sim_dev_grant_pet(17, 0, 0);
      wasm.sim_set_pet_dna(0, 0, 2, 0);
      wasm.sim_dev_grant_pet(9, 0, 1);
      wasm.sim_set_pet_dna(1, 1, 4, 1);
      wasm.sim_dev_grant_pet(18, 0, 2);
      wasm.sim_set_pet_dna(2, 1, 2, 1);
    } else if (p === 'gas') {
      wasm.sim_dev_grant_pet(10, 0, 0);
      wasm.sim_set_pet_dna(0, 0, 2, 0);
      wasm.sim_dev_grant_pet(3, 0, 1);
      wasm.sim_set_pet_dna(1, 4, 2, 0);
      wasm.sim_dev_grant_pet(4, 0, 2);
      wasm.sim_set_pet_dna(2, 2, 1, 2);
    } else if (p === 'cryo') {
      wasm.sim_dev_grant_pet(6, 0, 0);
      wasm.sim_set_pet_dna(0, 3, 3, 0);
      wasm.sim_dev_grant_pet(7, 0, 1);
      wasm.sim_set_pet_dna(1, 0, 1, 3);
      wasm.sim_dev_grant_pet(13, 0, 2);
      wasm.sim_set_pet_dna(2, 3, 2, 3);
    } else if (p === 'boss3') {
      wasm.sim_dev_grant_pet(17, 1, 0);
      wasm.sim_dev_grant_pet(18, 1, 1);
      wasm.sim_dev_grant_pet(19, 1, 2);
    }
    if (uiState && uiState.zone < 4) {
      wasm.sim_set_zone_stage(4, 15);
      camInitialized = false;
    }
    shakeMag = 6;
    syncUiSnapshot(true);
    renderLobbySheet();
  });
});

document.getElementById('dev-spawn-40')?.addEventListener('click', () => {
  wasm?.sim_spawn_stress_wave(40);
  syncUiSnapshot();
});
document.getElementById('dev-spawn-100')?.addEventListener('click', () => {
  wasm?.sim_spawn_stress_wave(100);
  syncUiSnapshot();
});
document.getElementById('dev-force-duel')?.addEventListener('click', () => {
  switchTab('battle');
  wasm?.sim_start_duel(0);
  camInitialized = false;
  syncUiSnapshot(true);
});
document.getElementById('dev-force-wb')?.addEventListener('click', () => {
  switchTab('battle');
  wasm?.sim_start_world_boss();
  camInitialized = false;
  syncUiSnapshot(true);
});
document.getElementById('dev-add-res')?.addEventListener('click', () => {
  wasm?.sim_dev_add_resources();
  syncUiSnapshot(true);
  renderLobbySheet();
});

// ===== Habby 스쿼클 등급 프레임 & 3D 젤리 버튼 기반 로비 시트 렌더링 (<select> 0개!) =====
function renderLobbySheet() {
  if (!uiState || currentTab === 'battle' || !sheetDirty) return;
  sheetDirty = false;
  const titleEl = document.getElementById('sheet-title-text');
  const body = document.getElementById('sheet-body');

  if (currentTab === 'classes') {
    titleEl.textContent = '🎭 5대 플레이어 직업 선택';
    const cur = CLASS_META[uiState.playerClass] || CLASS_META[0];
    body.innerHTML = `
      <div style="background:radial-gradient(circle at 50% 35%, #3b4f82, #18223a);border:3px solid #111522;border-radius:20px;padding:12px;display:flex;gap:12px;align-items:center;margin-bottom:12px;box-shadow:0 5px 0 #0d1220;">
        <img src="./assets/class_${cur.id}.png" style="width:92px;height:92px;object-fit:contain;filter:drop-shadow(0 6px 8px rgba(0,0,0,0.6));" alt="${cur.name}" />
        <div style="flex:1;">
          <div class="game-stroke" style="font-size:19px;color:#fde047;">${cur.name} <span style="font-size:13px;color:#67e8f9;">Lv.${uiState.lv}</span></div>
          <div style="font-size:12px;color:#e2e8f0;font-family:'Pretendard',sans-serif;line-height:1.4;margin-top:3px;">${cur.desc}</div>
          <div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">
            <span class="habby-pill stage game-stroke" style="font-size:11px;">⚔️ 공격력 ${uiState.atk}</span>
            <span class="habby-pill game-stroke" style="font-size:11px;color:#fde047;">🥊 1:1결투 ×${uiState.duelMult}</span>
          </div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:7px;">
        ${CLASS_META.map(c => `
          <div class="squircle-card rar-${c.rar} ${c.id === uiState.playerClass ? 'selected' : ''}" data-cls="${c.id}">
            <img src="./assets/class_${c.id}.png" style="width:52px;height:52px;object-fit:contain;" alt="${c.name}" />
            <div class="game-stroke" style="font-size:12px;margin-top:2px;">${c.name}</div>
            <div style="font-size:9.5px;color:#e2e8f0;font-family:'Pretendard',sans-serif;">${c.badge}</div>
          </div>
        `).join('')}
      </div>
    `;
    body.querySelectorAll('[data-cls]').forEach(el => {
      el.addEventListener('click', () => {
        wasm.sim_set_class(Number(el.dataset.cls));
        syncUiSnapshot(true);
        renderLobbySheet();
      });
    });
  } else if (currentTab === 'pets') {
    titleEl.textContent = '🧬 동행 3펫 편성 · PoE DNA 개조 · 스킨/작명';
    const pet = uiState.activePets[selectedPetSlot];
    body.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px;">
        ${[0, 1, 2].map(idx => {
          const p = uiState.activePets[idx];
          if (!p) {
            return `<div class="squircle-card rar-D ${idx === selectedPetSlot ? 'selected' : ''}" data-slot="${idx}">
              <div style="height:66px;display:flex;align-items:center;justify-content:center;color:#94a3b8;font-size:12px;">빈 슬롯 ${idx + 1}</div>
            </div>`;
          }
          return `<div class="squircle-card rar-${p.grade} ${idx === selectedPetSlot ? 'selected' : ''}" data-slot="${idx}">
            <span class="grade-ribbon">${p.grade}</span>
            <img src="./assets/pet_${p.species}.png" style="width:54px;height:54px;object-fit:contain;" alt="${p.name}" />
            <div class="game-stroke" style="font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.name}</div>
            <div style="font-size:10px;color:#fde047;">${'★'.repeat(p.stage)} · ${p.elem}</div>
          </div>`;
        }).join('')}
      </div>

      ${pet ? `
        <div style="background:rgba(16,22,38,0.82);border:2.5px solid #111522;border-radius:18px;padding:10px 11px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="game-stroke" style="font-size:14px;color:#fde047;">[${pet.grade}등급 고정] ${pet.name} (★${pet.stage}단계)</span>
            <span style="font-size:11px;color:#67e8f9;">고유기: ${pet.skillName}</span>
          </div>

          <div class="rune-group-label game-stroke">① 원소 속성 변환 DNA</div>
          <div class="rune-chip-wrap">
            ${DNA_ELEM_CHIPS.map(([v, lbl]) => `
              <button class="rune-chip ${pet.dnaElem === v ? 'active' : ''}" data-de="${v}">${lbl}</button>
            `).join('')}
          </div>

          <div class="rune-group-label game-stroke">② 발사·범위 기전 개조 DNA</div>
          <div class="rune-chip-wrap">
            ${DNA_MORPH_CHIPS.map(([v, lbl]) => `
              <button class="rune-chip ${pet.dnaMorph === v ? 'active' : ''}" data-dm="${v}">${lbl}</button>
            `).join('')}
          </div>

          <div class="rune-group-label game-stroke">③ 상태이상 연쇄 트리거 DNA</div>
          <div class="rune-chip-wrap">
            ${DNA_TRIG_CHIPS.map(([v, lbl]) => `
              <button class="rune-chip ${pet.dnaTrig === v ? 'active' : ''}" data-dt="${v}">${lbl}</button>
            `).join('')}
          </div>

          <div class="rune-group-label game-stroke">🎨 펫 전용 스킨 장착 (BM 코스메틱)</div>
          <div class="rune-chip-wrap">
            ${SKIN_CHIPS.map(([v, lbl]) => `
              <button class="rune-chip ${pet.skin === v ? 'active' : ''}" data-skin="${v}">${lbl}</button>
            `).join('')}
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">
            <button id="btn-pet-evolve" class="juicy-btn green sm">
              🌟 단계 진화 (${pet.stage >= 5 ? 'MAX' : `🔮${pet.evoCost}`})
            </button>
            <button id="btn-dna-reset" class="juicy-btn ${pet.resetIsGem ? 'gem' : 'gold'} sm">
              🔄 DNA 초기화 (${pet.resetIsGem ? `${pet.resetAmt}💎 [S+BM]` : `${pet.resetAmt}🪙`})
            </button>
          </div>

          <div style="display:flex;gap:6px;margin-top:8px;">
            <input id="inp-pet-rename" class="game-input" type="text" maxlength="12" value="${pet.name}" placeholder="펫 커스텀 이름 입력" />
            <button id="btn-pet-rename" class="juicy-btn gem sm">🏷️ 작명 (100💎)</button>
          </div>
        </div>
      ` : ''}
    `;

    body.querySelectorAll('[data-slot]').forEach(el => {
      el.addEventListener('click', () => {
        selectedPetSlot = Number(el.dataset.slot);
        sheetDirty = true;
        renderLobbySheet();
      });
    });

    body.querySelectorAll('[data-de]').forEach(b => {
      b.addEventListener('click', () => {
        wasm.sim_set_pet_dna(selectedPetSlot, Number(b.dataset.de), pet.dnaMorph, pet.dnaTrig);
        syncUiSnapshot(true);
        renderLobbySheet();
      });
    });
    body.querySelectorAll('[data-dm]').forEach(b => {
      b.addEventListener('click', () => {
        wasm.sim_set_pet_dna(selectedPetSlot, pet.dnaElem, Number(b.dataset.dm), pet.dnaTrig);
        syncUiSnapshot(true);
        renderLobbySheet();
      });
    });
    body.querySelectorAll('[data-dt]').forEach(b => {
      b.addEventListener('click', () => {
        wasm.sim_set_pet_dna(selectedPetSlot, pet.dnaElem, pet.dnaMorph, Number(b.dataset.dt));
        syncUiSnapshot(true);
        renderLobbySheet();
      });
    });
    body.querySelectorAll('[data-skin]').forEach(b => {
      b.addEventListener('click', () => {
        wasm.sim_apply_pet_skin(selectedPetSlot, Number(b.dataset.skin));
        syncUiSnapshot(true);
        renderLobbySheet();
      });
    });

    document.getElementById('btn-pet-evolve')?.addEventListener('click', () => {
      wasm.sim_evolve_pet(selectedPetSlot);
      syncUiSnapshot(true);
      renderLobbySheet();
    });
    document.getElementById('btn-dna-reset')?.addEventListener('click', () => {
      wasm.sim_reset_pet_dna(selectedPetSlot);
      syncUiSnapshot(true);
      renderLobbySheet();
    });
    document.getElementById('btn-pet-rename')?.addEventListener('click', () => {
      const val = document.getElementById('inp-pet-rename')?.value || '';
      const bytes = new TextEncoder().encode(val);
      const ptr = wasm.sim_utf8_buf_ptr();
      new Uint8Array(wasm.memory.buffer, ptr, bytes.length).set(bytes);
      wasm.sim_rename_pet(selectedPetSlot, bytes.length);
      syncUiSnapshot(true);
      renderLobbySheet();
    });
  } else if (currentTab === 'gear') {
    titleEl.textContent = '🔨 장비 합성 대장간 (+2등급 대성공 & 신화 변이)';
    const slotIcons = ['🗡️', '🛡️', '💍', '📿', '🎯'];
    body.innerHTML = `
      <div style="text-align:center;background:radial-gradient(circle, #334155, #172036);border:3px solid #111522;border-radius:20px;padding:14px;margin-bottom:12px;">
        <div class="game-stroke" style="font-size:15px;color:#fde047;margin-bottom:8px;">${uiState.gambleMsg}</div>
        <button id="btn-gamble-cta" class="juicy-btn gold" style="width:100%;font-size:17px;padding:12px;">
          🎲 장비 합성 갬블 돌리기! (보유 재료 ${uiState.bagCount}개)
        </button>
      </div>
      <div class="game-stroke" style="font-size:13px;color:#93c5fd;margin-bottom:7px;">장착 중인 5부위 장비 (1:1 포획전 제압력 & 동행 펫 지휘력)</div>
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">
        ${uiState.gears.map((g, i) => g ? `
          <div class="squircle-card rar-${g.tier}" style="text-align:left;padding:9px 10px;">
            <span class="grade-ribbon">${g.tier}${g.mythic ? '★신화' : ''}</span>
            <div class="game-stroke" style="font-size:13px;margin-top:6px;">${slotIcons[i]} ${g.title}</div>
            <div style="font-size:11px;color:#f1f5f9;font-family:'Pretendard',sans-serif;margin-top:3px;">
              공격 +${g.atk} · 결투 +${g.duelPct}% · 펫 +${g.petPct}%
            </div>
          </div>
        ` : '').join('')}
      </div>
    `;
    document.getElementById('btn-gamble-cta')?.addEventListener('click', () => {
      wasm.sim_gamble_gear();
      syncUiSnapshot(true);
      renderLobbySheet();
    });
  } else if (currentTab === 'pokedex') {
    titleEl.textContent = '📖 20종 도감 · 거래소 · 조닝/월드보스';
    const zones = ['D', 'C', 'B', 'A', 'S', 'SR', 'SSR'];
    body.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:10px;">
        <button id="sub-dex" class="juicy-btn ${pokedexSubMode === 'dex' ? 'gold' : 'slate'} sm">📖 20종 도감 & 거래소 (${uiState.pokedexCount}/20)</button>
        <button id="sub-zone" class="juicy-btn ${pokedexSubMode === 'zones' ? 'gold' : 'slate'} sm">🗺️ 조닝 이동 & 월드보스</button>
      </div>

      ${pokedexSubMode === 'dex' ? `
        ${uiState.storagePets.length > 0 ? `
          <div class="game-stroke" style="font-size:12px;color:#f472b6;margin-bottom:5px;">보관함 · 거래가능 밀봉 펫 (${uiState.storagePets.length}마리)</div>
          <div style="display:flex;gap:7px;overflow-x:auto;padding-bottom:8px;margin-bottom:8px;">
            ${uiState.storagePets.map(sp => `
              <div class="squircle-card rar-${sp.grade}" style="min-width:136px;">
                <span class="grade-ribbon">${sp.grade}</span>
                <img src="./assets/pet_${sp.species}.png" style="width:44px;height:44px;object-fit:contain;" />
                <div class="game-stroke" style="font-size:11px;">${sp.name}</div>
                <div style="display:flex;gap:4px;justify-content:center;margin-top:4px;">
                  <button class="juicy-btn blue sm btn-eq-store" data-idx="${sp.idx}" style="padding:3px 6px;font-size:10px;">장착</button>
                  ${sp.tradeable ? `<button class="juicy-btn gem sm btn-sell-pet" data-idx="${sp.idx}" style="padding:3px 6px;font-size:10px;">+${sp.marketGems}💎판매</button>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">
          ${uiState.catalog.map(c => `
            <div class="squircle-card rar-${c.grade}" data-grant="${c.id}" style="opacity:${c.caught ? '1' : '0.82'};">
              <span class="grade-ribbon">${c.grade}${c.boss ? '👑' : ''}</span>
              <img src="./assets/pet_${c.id}.png" style="width:50px;height:50px;object-fit:contain;margin-top:4px;" alt="${c.name}" />
              <div class="game-stroke" style="font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.name}</div>
              <div style="font-size:9.5px;color:#fde047;">슬롯${selectedPetSlot + 1} 장착</div>
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="game-stroke" style="font-size:13px;color:#fde047;margin-bottom:6px;">🏰 D ~ SSR 등급 조닝 선택 (각 50스테이지 = 총 350단계)</div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-bottom:10px;">
          ${zones.map((z, idx) => `
            <button class="juicy-btn ${uiState.zone === idx ? 'gold' : 'blue'} sm btn-zone-go" data-z="${idx}">${z}등급 존</button>
          `).join('')}
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:14px;">
          ${[1, 15, 30, 50].map(st => `
            <button class="juicy-btn slate sm btn-stage-go" data-st="${st}">${st}단계</button>
          `).join('')}
        </div>
        <div style="background:radial-gradient(circle, #581c87, #1e1b4b);border:3px solid #111522;border-radius:20px;padding:14px;text-align:center;">
          <div class="game-stroke" style="font-size:17px;color:#fde047;">🏆 월드 보스: 종말의 시계태엽 거신</div>
          <div style="font-size:12px;color:#e9d5ff;margin:4px 0 10px;font-family:'Pretendard',sans-serif;">
            20초간 3펫 DNA 연쇄 화력을 측정하고 [🔮 진화의 돌]을 획득합니다! (최고 딜량: ${uiState.bestWbDmg.toLocaleString()})
          </div>
          <button id="btn-raid-wb" class="juicy-btn gem" style="width:100%;font-size:15px;">🔥 월드 보스 레이드 즉시 출격!</button>
        </div>
      `}
    `;

    document.getElementById('sub-dex')?.addEventListener('click', () => {
      pokedexSubMode = 'dex';
      sheetDirty = true;
      renderLobbySheet();
    });
    document.getElementById('sub-zone')?.addEventListener('click', () => {
      pokedexSubMode = 'zones';
      sheetDirty = true;
      renderLobbySheet();
    });
    body.querySelectorAll('[data-grant]').forEach(card => {
      card.addEventListener('click', () => {
        wasm.sim_dev_grant_pet(Number(card.dataset.grant), 0, selectedPetSlot);
        syncUiSnapshot(true);
        renderLobbySheet();
      });
    });
    body.querySelectorAll('.btn-eq-store').forEach(b => {
      b.addEventListener('click', (ev) => {
        ev.stopPropagation();
        wasm.sim_equip_storage_pet(Number(b.dataset.idx), selectedPetSlot);
        syncUiSnapshot(true);
        renderLobbySheet();
      });
    });
    body.querySelectorAll('.btn-sell-pet').forEach(b => {
      b.addEventListener('click', (ev) => {
        ev.stopPropagation();
        wasm.sim_sell_tradeable_pet(Number(b.dataset.idx));
        syncUiSnapshot(true);
        renderLobbySheet();
      });
    });
    body.querySelectorAll('.btn-zone-go').forEach(b => {
      b.addEventListener('click', () => {
        wasm.sim_set_zone_stage(Number(b.dataset.z), 1);
        camInitialized = false;
        switchTab('battle');
        syncUiSnapshot(true);
      });
    });
    body.querySelectorAll('.btn-stage-go').forEach(b => {
      b.addEventListener('click', () => {
        wasm.sim_set_zone_stage(uiState.zone, Number(b.dataset.st));
        camInitialized = false;
        switchTab('battle');
        syncUiSnapshot(true);
      });
    });
    document.getElementById('btn-raid-wb')?.addEventListener('click', () => {
      wasm.sim_start_world_boss();
      camInitialized = false;
      switchTab('battle');
      syncUiSnapshot(true);
    });
  }
}

// ===== 상단 Habby HUD & 우측 모니터링 패널 업데이트 =====
function updateHudAndMonitor(fps, stepMs) {
  if (!uiState) return;
  document.getElementById('hud-zone-pill').textContent = `🏰 ${uiState.zoneCode}-${uiState.stage}`;
  document.getElementById('hud-kill-pill').textContent = `💀 ${uiState.waveKills}/${uiState.waveTarget}`;
  document.getElementById('hud-gold').textContent = `🪙 ${fmtCompact(uiState.gold)}`;
  document.getElementById('hud-gems').textContent = `💎 ${fmtCompact(uiState.gems)}`;
  document.getElementById('hud-stones').textContent = `🔮 ${uiState.evoStones}`;

  const expFill = document.getElementById('exp-bar-fill');
  const expLbl = document.getElementById('exp-lv-label');
  if (uiState.mode === 0) {
    expFill.style.width = `${Math.max(6, (uiState.expRatio || 0) * 100)}%`;
    expFill.style.background = 'linear-gradient(180deg, #6ee7b7 0%, #10b981 50%, #059669 100%)';
    expLbl.textContent = `Lv. ${uiState.lv} (${uiState.className}) · 경험치 보석 흡수 중`;
  } else if (uiState.mode === 1) {
    expFill.style.width = `${(uiState.duelTimer / 25.0) * 100}%`;
    expFill.style.background = 'linear-gradient(180deg, #fde047 0%, #f97316 55%, #dc2626 100%)';
    expLbl.textContent = `⚔️ 1:1 포획 결투! ${uiState.duelTimer.toFixed(1)}초 내 제압하세요!`;
  } else if (uiState.mode === 3) {
    expFill.style.width = `${(uiState.wbTimer / 20.0) * 100}%`;
    expFill.style.background = 'linear-gradient(180deg, #f472b6 0%, #a855f7 60%, #6d28d9 100%)';
    expLbl.textContent = `🏆 월드보스 딜량 ${uiState.wbDmg.toLocaleString()} (${uiState.wbTimer.toFixed(1)}초)`;
  }

  const autoBtn = document.getElementById('btn-auto-hunt');
  autoBtn.textContent = uiState.autoHunt ? '🤖 AUTO' : '🕹️ 수동';
  autoBtn.className = `juicy-btn ${uiState.autoHunt ? 'green' : 'slate'} sm`;

  document.getElementById('ult-lbl').textContent = uiState.ultCd > 0.05 ? `${uiState.ultCd.toFixed(1)}s` : '필살기!';

  // 레드닷 알림 배지 (Habby 핵심 UX!)
  document.getElementById('dot-gear').style.display = uiState.bagCount >= 2 ? 'block' : 'none';
  document.getElementById('dot-pets').style.display = uiState.evoStones >= 5 ? 'block' : 'none';

  // 시너지 칩
  document.getElementById('syn-normal-chip').textContent = `🔗 ${uiState.synergyNormal.split(' · ')[0]}`;
  const hidChip = document.getElementById('syn-hidden-chip');
  if (uiState.synergyHiddenName) {
    hidChip.style.display = 'block';
    hidChip.textContent = uiState.synergyHiddenName;
  } else {
    hidChip.style.display = 'none';
  }

  // 포획 모달
  const capModal = document.getElementById('capture-overlay');
  if (uiState.mode === 2) {
    capModal.classList.remove('hidden');
    const sp = uiState.catalog[uiState.wildSpecies];
    document.getElementById('cap-wild-sprite').src = `./assets/pet_${uiState.wildSpecies}.png`;
    document.getElementById('cap-wild-title').textContent = `${uiState.wildBoss ? '👑 [미니어처 보스화] ' : ''}[${sp?.grade}등급] ${sp?.name}`;
    document.getElementById('cap-bonus-desc').textContent = `포획 확률 보너스 +${uiState.capBonus}% 적용`;
    document.getElementById('ball-cnt-0').textContent = `${uiState.balls[0]}개`;
    document.getElementById('ball-cnt-1').textContent = `${uiState.balls[1]}개`;
    document.getElementById('ball-cnt-2').textContent = `${uiState.balls[2]}개`;
  } else {
    capModal.classList.add('hidden');
  }

  // 우측 데스크탑 스튜디오
  const monFps = document.getElementById('mon-fps-step');
  if (monFps) {
    monFps.textContent = `${fps} FPS · ${stepMs.toFixed(2)}ms`;
    document.getElementById('mon-entities').textContent = `${uiState.enemies} / ${uiState.projs} / ${uiState.zones}`;
    document.getElementById('mon-dex-zone').textContent = `${uiState.pokedexCount}/20종 · ${uiState.highZone}-${uiState.highStage}`;
    document.getElementById('mon-wb-best').textContent = uiState.bestWbDmg.toLocaleString();

    const pDps = uiState.dpsPlayer;
    const d0 = uiState.dpsPets[0], d1 = uiState.dpsPets[1], d2 = uiState.dpsPets[2];
    const rDps = uiState.dpsReact;
    const tot = Math.max(1, pDps + d0 + d1 + d2 + rDps);

    document.getElementById('mon-total-dps').textContent = `총합 ${Math.round(tot).toLocaleString()} DPS`;
    document.getElementById('lbl-dps-player').textContent = `본체 (${uiState.className})`;
    document.getElementById('lbl-dps-pet0').textContent = `1번: ${uiState.activePets[0]?.name || '-'}`;
    document.getElementById('lbl-dps-pet1').textContent = `2번: ${uiState.activePets[1]?.name || '-'}`;
    document.getElementById('lbl-dps-pet2').textContent = `3번: ${uiState.activePets[2]?.name || '-'}`;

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

    document.getElementById('mon-react-wet').textContent = `💧⚡ 젖음×번개: ${uiState.cntWetShock.toLocaleString()}회`;
    document.getElementById('mon-react-gas').textContent = `☠️🔥 독·기름×화염: ${uiState.cntGasBlast.toLocaleString()}회`;
    document.getElementById('mon-react-ice').textContent = `❄️💥 빙결×파쇄: ${uiState.cntShatter.toLocaleString()}회`;

    document.getElementById('bm-gold-val').textContent = `${uiState.bmGold.toLocaleString()} G`;
    document.getElementById('bm-reset-val').textContent = `${uiState.bmGemsReset.toLocaleString()} 💎`;
    document.getElementById('bm-skin-val').textContent = `${uiState.bmGemsSkin.toLocaleString()} 💎`;
    document.getElementById('bm-rename-val').textContent = `${uiState.bmGemsRename.toLocaleString()} 💎`;
    document.getElementById('bm-market-val').textContent = `+${uiState.bmMarketGems.toLocaleString()} 💎`;
  }
}

// ===== 《탕탕특공대》 디자인 시스템 적용 High-DPI 카메라 스크롤링 2D 렌더러 =====
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

function drawShadow(x, y, rx, ry) {
  ctx.fillStyle = 'rgba(10, 14, 24, 0.44)';
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function renderBattlefield(tSec, dt) {
  if (!wasm) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = canvas.clientWidth || 420;
  const ch = canvas.clientHeight || 720;
  if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
  }

  const ptr = wasm.sim_render_buf_ptr();
  const len = wasm.sim_render_buf_len();
  if (len < 8) return;
  const buf = new Float32Array(wasm.memory.buffer, ptr, len);

  const arenaW = buf[0];
  const arenaH = buf[1];
  const mode = buf[2];
  const px = buf[3];
  const py = buf[4];
  const clsAndFace = buf[5] | 0;
  const pClass = clsAndFace % 10;
  const pFace = clsAndFace >= 10 ? -1 : 1;
  const pHpRatio = buf[6];
  const pShieldRatio = buf[7];

  // 줌아웃 광각 카메라 뷰포트 (기본 680 월드 유닛 — 기존 430 대비 약 2.5배 넓은 전장 면적 확보!)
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
  const sx = (Math.random() - 0.5) * shakeMag;
  const sy = (Math.random() - 0.5) * shakeMag;

  const leftW = camX - viewW * 0.5 + sx;
  const topW = camY - viewH * 0.5 + sy;

  ctx.save();
  ctx.scale(canvas.width / viewW, canvas.height / viewH);
  ctx.translate(-leftW, -topW);

  // 1. 저채도 심리스 석재 정원 타일맵 초고속 패턴 스크롤링 렌더링!
  if (tilePattern) {
    ctx.fillStyle = tilePattern;
    ctx.fillRect(leftW, topW, viewW, viewH);
  } else if (tileImg.complete && tileImg.naturalWidth > 0) {
    const tileSz = 256;
    const startTx = Math.floor(leftW / tileSz) * tileSz;
    const startTy = Math.floor(topW / tileSz) * tileSz;
    for (let tx = startTx; tx < leftW + viewW + tileSz; tx += tileSz) {
      for (let ty = startTy; ty < topW + viewH + tileSz; ty += tileSz) {
        ctx.drawImage(tileImg, tx, ty, tileSz, tileSz);
      }
    }
  } else {
    ctx.fillStyle = '#364552';
    ctx.fillRect(leftW, topW, viewW, viewH);
  }

  // 조닝 분위기 살짝 틴트 (결투/월드보스 시 긴장감 조명)
  if (mode === 1 || mode === 3) {
    ctx.fillStyle = mode === 3 ? 'rgba(46, 16, 101, 0.28)' : 'rgba(15, 23, 42, 0.22)';
    ctx.fillRect(leftW, topW, viewW, viewH);
  }

  // 1:1 결투 / 월드보스 황금 결계 링
  if (mode === 1 || mode === 2 || mode === 3) {
    const cx = arenaW * 0.5, cy = arenaH * 0.5;
    ctx.save();
    ctx.strokeStyle = mode === 3 ? '#c084fc' : '#fde047';
    ctx.lineWidth = 5;
    ctx.shadowColor = ctx.strokeStyle;
    ctx.shadowBlur = 14;
    ctx.setLineDash([16, 10]);
    ctx.lineDashOffset = -tSec * 40;
    ctx.beginPath();
    ctx.arc(cx, cy, 220, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 레코드 파싱 및 레이어 분류 (장판 -> 보석 -> Y정렬 캐릭터/몬스터 -> 투사체 -> 가산혼합 VFX -> 데미지폰트)
  const zones = [];
  const gems = [];
  const actors = [];
  const projs = [];
  const vfxs = [];
  const popups = [];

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
      actors.push({
        kind: 'enemy',
        x: buf[idx + 1],
        y: buf[idx + 2],
        r: buf[idx + 3],
        sid: buf[idx + 4] | 0,
        hpR: buf[idx + 5],
        smask: buf[idx + 6] | 0,
        bf: buf[idx + 7] | 0,
      });
      idx += 8;
    } else if (rt === 3.0) {
      actors.push({
        kind: 'pet',
        slot: buf[idx + 1] | 0,
        x: buf[idx + 2],
        y: buf[idx + 3],
        sid: buf[idx + 4] | 0,
        stage: buf[idx + 5] | 0,
        skin: buf[idx + 6] | 0,
        elem: buf[idx + 7] | 0,
      });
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
    } else {
      break;
    }
  }

  // 플레이어도 Y-정렬 액터 목록에 투입!
  actors.push({ kind: 'hero', x: px, y: py });
  actors.sort((a, b) => a.y - b.y);

  // 2. 다중 레이어 유기적 원소 장판 렌더링 (단순 원형 금지!)
  for (const z of zones) {
    if (Math.abs(z.x - camX) > viewW && Math.abs(z.y - camY) > viewH) continue;
    ctx.save();
    if (z.kind === 6) {
      drawShadow(z.x, z.y + 12, 13, 6);
      const bob = Math.sin(tSec * 6 + z.x) * 3;
      ctx.font = '26px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🥩', z.x, z.y + 8 + bob);
    } else if (z.kind === 0) {
      // 물보라 [젖음] 파동: 동심원 물결 리플 + 물방울 기포!
      const grad = ctx.createRadialGradient(z.x, z.y, z.r * 0.1, z.x, z.y, z.r);
      grad.addColorStop(0, 'rgba(56, 189, 248, 0.08)');
      grad.addColorStop(0.75, 'rgba(14, 165, 233, 0.22)');
      grad.addColorStop(1, 'rgba(186, 230, 253, 0.0)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(z.x, z.y, z.r, 0, Math.PI * 2); ctx.fill();

      for (let ring = 0; ring < 2; ring++) {
        const prog = ((tSec * 0.8 + ring * 0.5) % 1);
        ctx.strokeStyle = `rgba(186, 230, 253, ${(1 - prog) * 0.55})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(z.x, z.y, z.r * (0.25 + prog * 0.72), 0, Math.PI * 2); ctx.stroke();
      }
    } else if (z.kind === 1 || z.kind === 2) {
      // 가연성 독구름(초록) / 요리사 식용유(황금 호박색): 구름 덩어리 클러스터!
      const isOil = z.kind === 2;
      for (let k = 0; k < 5; k++) {
        const a = k * 1.256 + tSec * 0.6;
        const ox = z.x + Math.cos(a) * z.r * 0.36;
        const oy = z.y + Math.sin(a) * z.r * 0.30;
        const g = ctx.createRadialGradient(ox, oy, 4, ox, oy, z.r * 0.62);
        g.addColorStop(0, isOil ? 'rgba(250, 204, 21, 0.32)' : 'rgba(74, 222, 128, 0.32)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(ox, oy, z.r * 0.62, 0, Math.PI * 2); ctx.fill();
      }
    } else if (z.kind === 4) {
      // 중력 블랙홀 소용돌이!
      const g = ctx.createRadialGradient(z.x, z.y, 4, z.x, z.y, z.r);
      g.addColorStop(0, 'rgba(15, 7, 36, 0.88)');
      g.addColorStop(0.45, 'rgba(147, 51, 234, 0.45)');
      g.addColorStop(1, 'rgba(147, 51, 234, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(z.x, z.y, z.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(232, 121, 249, 0.65)';
      ctx.lineWidth = 2.5;
      for (let arm = 0; arm < 3; arm++) {
        const a0 = tSec * 4.5 + arm * 2.094;
        ctx.beginPath();
        ctx.arc(z.x, z.y, z.r * 0.55, a0, a0 + 1.15);
        ctx.stroke();
      }
    } else {
      // 용암 화구 / 타임스톱 황금 역장
      const isTime = z.kind === 5;
      const g = ctx.createRadialGradient(z.x, z.y, 8, z.x, z.y, z.r);
      g.addColorStop(0, isTime ? 'rgba(253, 224, 71, 0.28)' : 'rgba(249, 115, 22, 0.42)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(z.x, z.y, z.r, 0, Math.PI * 2); ctx.fill();
      if (isTime) {
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.75)';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([8, 8]);
        ctx.beginPath(); ctx.arc(z.x, z.y, z.r * 0.85, 0, Math.PI * 2); ctx.stroke();
      }
    }
    ctx.restore();
  }

  // 3. 탕탕특공대 시그니처 반짝이는 경험치 바이오 보석(ExpGem) 렌더링!
  for (const gm of gems) {
    const cols = ['#4ade80', '#38bdf8', '#fde047'];
    const c = cols[gm.kind] || cols[0];
    const sz = gm.kind === 2 ? 9 : gm.kind === 1 ? 7.5 : 6.2;
    drawShadow(gm.x, gm.y + sz + 2, sz * 0.85, 3);
    ctx.save();
    ctx.translate(gm.x, gm.y + Math.sin(tSec * 6 + gm.x) * 2);
    ctx.fillStyle = c;
    ctx.strokeStyle = '#111522';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, -sz * 1.25);
    ctx.lineTo(sz, 0);
    ctx.lineTo(0, sz * 1.25);
    ctx.lineTo(-sz, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-sz * 0.25, -sz * 0.35, sz * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 4. Y-정렬 캐릭터 · 동행 3펫 · 야생 몬스터 렌더링 (접지 그림자 + 뒤뚱 모션 + 스쿼시&스트레치!)
  for (const act of actors) {
    if (act.kind === 'enemy') {
      if (Math.abs(act.x - camX) > viewW * 0.72 || Math.abs(act.y - camY) > viewH * 0.72) continue;
      const faceLeft = act.bf >= 100;
      const rem = act.bf % 100;
      const isBoss = rem >= 10;
      const hitFlash = (rem % 10) === 1;

      const seed = act.x * 0.03 + act.sid;
      const walkCycle = Math.sin(tSec * 10.5 + seed);
      const hop = Math.abs(walkCycle) * (isBoss ? 4.5 : 3.5);
      const tilt = walkCycle * 0.075;
      const sxScale = (faceLeft ? -1 : 1) * (1 + walkCycle * 0.04) * (hitFlash ? 1.14 : 1.0);
      const syScale = (1 - Math.abs(walkCycle) * 0.04) * (hitFlash ? 0.88 : 1.0);
      const sz = isBoss ? 118 : 54;

      drawShadow(act.x, act.y + (isBoss ? 36 : 18), isBoss ? 38 : 17, isBoss ? 13 : 6.5);

      if (isBoss) {
        ctx.save();
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.8)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(act.x, act.y + 34, 44, 16, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(act.x, act.y - hop);
      ctx.rotate(tilt);
      ctx.scale(sxScale, syScale);
      const spImg = petImages[act.sid];
      if (spImg && spImg.complete) {
        if (hitFlash) ctx.filter = 'brightness(2.8) contrast(1.2)';
        ctx.drawImage(spImg, -sz / 2, -sz / 2, sz, sz);
        ctx.filter = 'none';
      }
      ctx.restore();

      // 깔끔한 라운드 체력바 (피격되었거나 보스일 때 표시해 화면 공해 제거!)
      if (isBoss || act.hpR < 0.99) {
        const bw = isBoss ? 84 : 34;
        const bh = isBoss ? 8 : 5.5;
        const by = act.y - sz * 0.46;
        ctx.fillStyle = '#111522';
        ctx.fillRect(act.x - bw / 2 - 1.5, by - 1.5, bw + 3, bh + 3);
        ctx.fillStyle = isBoss ? '#f59e0b' : '#ef4444';
        ctx.fillRect(act.x - bw / 2, by, bw * act.hpR, bh);
      }

      if (act.smask !== 0) {
        let icons = '';
        if (act.smask & 1) icons += '💧';
        if (act.smask & 2) icons += '❄️';
        if (act.smask & 4) icons += '☠️';
        if (act.smask & 8) icons += '🔥';
        if (act.smask & 16) icons += '💫';
        ctx.font = '13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(icons, act.x, act.y - sz * 0.54);
      }
    } else if (act.kind === 'pet') {
      // 캐릭터와 겹치지 않도록 120도 삼각 편대 간격을 시각적으로 넓혀 가독성 확보
      const dxP = act.x - px, dyP = act.y - py;
      const distP = Math.hypot(dxP, dyP);
      const rx = distP > 1 && distP < 85 ? px + (dxP / distP) * 86 : act.x;
      const ry = distP > 1 && distP < 85 ? py + (dyP / distP) * 86 : act.y;

      const bounce = Math.abs(Math.sin(tSec * 8 + act.slot * 2.1)) * 5.5;
      const sz = 52 + act.stage * 2.5;
      drawShadow(rx, ry + 18, 16, 6);

      // BM 스킨 발밑 마법진 오라
      ctx.save();
      const skinCols = [ELEM_COLORS[act.elem], '#fde047', '#22d3ee', '#c084fc', '#f472b6'];
      ctx.strokeStyle = skinCols[act.skin] || '#38bdf8';
      ctx.lineWidth = act.skin > 0 ? 3 : 2;
      ctx.beginPath();
      ctx.ellipse(rx, ry + 17, 20 + Math.sin(tSec * 6) * 2, 8, 0, 0, Math.PI * 2);
      ctx.stroke();

      const pImg = petImages[act.sid];
      const face = rx < px ? 1 : -1;
      ctx.translate(rx, ry - bounce);
      ctx.scale(face, 1);
      if (pImg && pImg.complete) {
        ctx.drawImage(pImg, -sz / 2, -sz / 2, sz, sz);
      }
      ctx.restore();

      if (act.skin === 1) {
        ctx.font = '15px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('👑', rx, ry - sz / 2 - bounce + 2);
      }

      const petObj = uiState?.activePets?.[act.slot];
      const specName = uiState?.catalog?.[act.sid]?.name;
      if (petObj) {
        ctx.save();
        ctx.font = "11px 'Jua', sans-serif";
        ctx.textAlign = 'center';
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#111522';
        const isRenamed = specName && petObj.name !== specName;
        ctx.fillStyle = isRenamed || act.skin > 0 ? '#fde047' : '#e0f2fe';
        const lbl = isRenamed ? `🏷️${petObj.name}` : `★${act.stage}`;
        ctx.strokeText(lbl, rx, ry + 28);
        ctx.fillText(lbl, rx, ry + 28);
        ctx.restore();
      }
    } else if (act.kind === 'hero') {
      const waddle = Math.sin(tSec * 11);
      const hop = Math.abs(waddle) * 4;
      const hSize = 78;
      drawShadow(px, py + 26, 23, 8.5);

      if (pShieldRatio > 0.03) {
        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)';
        ctx.fillStyle = 'rgba(56, 189, 248, 0.10)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(px, py - 2, 36, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(px, py - hop);
      ctx.rotate(waddle * 0.045);
      ctx.scale(pFace, 1);
      const heroImg = classImages[pClass];
      if (heroImg && heroImg.complete) {
        ctx.drawImage(heroImg, -hSize / 2, -hSize / 2, hSize, hSize);
      }
      ctx.restore();

      // 《탕탕특공대》 시그니처 발밑 라운드 체력바!
      const bw = 50, bh = 7;
      const bx = px - bw / 2, by = py + 32;
      ctx.fillStyle = '#111522';
      ctx.beginPath();
      ctx.roundRect(bx - 2, by - 2, bw + 4, bh + 4, 5);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.roundRect(bx, by, bw * pHpRatio, bh, 3.5);
      ctx.fill();
    }
  }

  // 5. 3중 레이어 가산 혼합(Additive Glow + 컬러 바디 + 순백색 #FFF 코어) 투사체 & 이펙트!
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  for (const pr of projs) {
    if (Math.abs(pr.x - camX) > viewW * 0.7 || Math.abs(pr.y - camY) > viewH * 0.7) continue;
    const col = ELEM_COLORS[pr.elem] || '#fde047';
    const glow = ELEM_GLOWS[pr.elem] || '#eab308';
    const lenBolt = Math.max(14, pr.r * 1.9);
    const thick = Math.max(5.5, pr.r * 0.78);

    ctx.save();
    ctx.translate(pr.x, pr.y);
    ctx.rotate(pr.ang);

    // Layer 1: 외곽 소프트 글로우
    ctx.fillStyle = glow;
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.ellipse(-3, 0, lenBolt * 0.95, thick * 1.15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Layer 2: 채도 높은 원소 탄체
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, 0, lenBolt * 0.7, thick * 0.72, 0, 0, Math.PI * 2);
    ctx.fill();

    // Layer 3: 순백색(#FFFFFF) 코어!
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(2, 0, lenBolt * 0.38, thick * 0.36, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (const fx of vfxs) {
    const elem = Math.floor(fx.ea / 10);
    const alpha = fx.ea % 10;
    const col = ELEM_COLORS[elem] || '#fde047';
    const glow = ELEM_GLOWS[elem] || '#eab308';

    if (fx.kind === 0) {
      // 다단 분기 번개 체인 라이트닝!
      if (Math.random() < 0.25) spawnSparks(fx.x2, fx.y2, col, 2);
      ctx.save();
      ctx.globalAlpha = Math.min(1, alpha + 0.25);
      const segs = 5;
      const pts = [[fx.x1, fx.y1]];
      for (let s = 1; s < segs; s++) {
        const t = s / segs;
        const jx = (Math.sin(tSec * 60 + s * 9 + fx.x1) * 14);
        const jy = (Math.cos(tSec * 60 + s * 7 + fx.y1) * 14);
        pts.push([fx.x1 + (fx.x2 - fx.x1) * t + jx, fx.y1 + (fx.y2 - fx.y1) * t + jy]);
      }
      pts.push([fx.x2, fx.y2]);

      // 외곽 번개 광채
      ctx.strokeStyle = glow;
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      pts.forEach(([px0, py0], i) => (i === 0 ? ctx.moveTo(px0, py0) : ctx.lineTo(px0, py0)));
      ctx.stroke();

      // 순백색 번개 코어
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.restore();
    } else if (fx.kind === 1) {
      // 열압력 분진 대폭발 / 궁극기 노바 링!
      if (alpha > 0.82) {
        shakeMag = Math.max(shakeMag, 4.5);
        spawnSparks(fx.x1, fx.y1, col, 5);
      }
      const curR = fx.r * (1.18 - alpha * 0.45);
      const rg = ctx.createRadialGradient(fx.x1, fx.y1, curR * 0.2, fx.x1, fx.y1, curR);
      rg.addColorStop(0, 'rgba(255,255,255,0.55)');
      rg.addColorStop(0.6, col + '66');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(fx.x1, fx.y1, curR, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = '#ffffff';
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(fx.x1, fx.y1, curR * 0.92, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = 1.0;
    } else if (fx.kind === 2) {
      // 기가 라이트닝 / 플라즈마 브레스 레이저!
      ctx.save();
      ctx.globalAlpha = Math.min(1, alpha + 0.2);
      ctx.lineCap = 'round';
      ctx.strokeStyle = glow;
      ctx.lineWidth = fx.r * 1.45;
      ctx.beginPath(); ctx.moveTo(fx.x1, fx.y1); ctx.lineTo(fx.x2, fx.y2); ctx.stroke();

      ctx.strokeStyle = col;
      ctx.lineWidth = fx.r * 0.85;
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = fx.r * 0.35;
      ctx.stroke();
      ctx.restore();
    } else if (fx.kind === 3) {
      // 사마귀 차원 십자 절단!
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(fx.x1 - fx.r * 0.75, fx.y1 - fx.r * 0.75); ctx.lineTo(fx.x1 + fx.r * 0.75, fx.y1 + fx.r * 0.75);
      ctx.moveTo(fx.x1 + fx.r * 0.75, fx.y1 - fx.r * 0.75); ctx.lineTo(fx.x1 - fx.r * 0.75, fx.y1 + fx.r * 0.75);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.restore();
    }
  }

  // 스파크 파티클 업데이트 & 렌더
  for (let si = sparks.length - 1; si >= 0; si--) {
    const sp = sparks[si];
    sp.ttl -= dt;
    if (sp.ttl <= 0) {
      sparks.splice(si, 1);
      continue;
    }
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    ctx.fillStyle = sp.color;
    ctx.globalAlpha = Math.min(1, sp.ttl * 3.5);
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore(); // end additive

  // 6. 두꺼운 먹색 외곽선 캐주얼 게임 데미지 팝업 폰트!
  for (const pop of popups) {
    ctx.save();
    const scalePop = pop.ttl > 0.4 ? 1.28 : 1.0;
    ctx.translate(pop.x, pop.y);
    ctx.scale(scalePop, scalePop);
    ctx.globalAlpha = Math.min(1, pop.ttl * 2.4);
    ctx.font = pop.kind === 2 ? "16px 'Jua', sans-serif" : pop.kind === 1 ? "15px 'Jua', sans-serif" : "12.5px 'Jua', sans-serif";
    ctx.textAlign = 'center';
    ctx.lineWidth = 3.8;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#111522';
    ctx.fillStyle = pop.kind === 2 ? '#f472b6' : pop.kind === 1 ? '#fde047' : '#ffffff';
    const txt = pop.kind === 2 ? `⚡${Math.round(pop.val)}!` : pop.kind === 1 ? `${Math.round(pop.val)}!` : `${Math.round(pop.val)}`;
    ctx.strokeText(txt, 0, 0);
    ctx.fillText(txt, 0, 0);
    ctx.restore();
  }

  ctx.restore();
}

// ===== 메인 루프 =====
let lastTs = performance.now();
let frameCnt = 0;
let fpsTimer = 0;
let curFps = 60;
let avgStepMs = 0.06;
let uiSyncAcc = 0;

function mainLoop(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
  lastTs = now;

  if (wasm) {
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
      syncUiSnapshot(false);
      updateHudAndMonitor(curFps, avgStepMs);
      renderLobbySheet();
    }
  }
  requestAnimationFrame(mainLoop);
}

await loadWasmEngine();
updateHudAndMonitor(60, 0.06);
requestAnimationFrame(mainLoop);
