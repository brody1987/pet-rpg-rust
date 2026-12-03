const CLASS_META = [
  { id: 0, name: '낚시꾼', role: '포획·물원소 특화', desc: '거대 낚시바늘 견인 & [젖음] 부여 · 포획률 +8% · 물 펫 피해 +30%', ult: '대물 낚기: 심해 해일' },
  { id: 1, name: '음유시인', role: '3펫 가속·공명', desc: '3회 도탄 음표 탄환 · 동행 3펫 공속 +35% & 상태이상 지속 +40%', ult: '피날레: 앰프 과부하' },
  { id: 2, name: '무도사', role: '1:1 결투 최강자', desc: '초고속 기공권 연타 · 1:1 포획 결투 최종 피해 +45% & 피해감소 25%', ult: '오의: 천지파쇄권' },
  { id: 3, name: '요리사', role: '기름기폭·생존회복', desc: '식칼 부메랑 & 가연성 기름 장판 · 회복 스테이크 드랍 · 화염·독 +30%', ult: '지옥의 웍 플람베' },
  { id: 4, name: '게이머', role: '치명타·합성행운', desc: '8비트 유도 레이저 2연발 · 치명타 +20% & 장비 합성 대성공 행운 보너스', ult: '치트코드: 탄막 지옥' },
];

const DNA_ELEM_OPTS = [
  [0, '고유 속성 유지'],
  [1, '⚡ 번개 속성 변환'],
  [2, '🔥 화염 속성 변환'],
  [3, '❄️ 냉기 속성 변환'],
  [4, '☠️ 맹독 속성 변환'],
];

const DNA_MORPH_OPTS = [
  [0, '기본 작동 기전'],
  [1, '다중 분열 (+2발 GMP)'],
  [2, '초광역 확산 (+65% 범위)'],
  [3, '과속 연사 (쿨타임 -35%)'],
  [4, '연쇄 반동 (+3체인)'],
  [5, '위성 공전 노바화'],
];

const DNA_TRIG_OPTS = [
  [0, '트리거 없음'],
  [1, '💧⚡ 젖음×번개 초전도 폭주'],
  [2, '☠️🔥 독·기름×화염 분진기폭'],
  [3, '❄️💥 빙결×타격 얼음산탄 파쇄'],
  [4, '🌌 치명타 시 중력 흡입'],
  [5, '🧬 키스톤: 2연속 군체 발동'],
];

const SKIN_OPTS = [
  [0, '기본 외형 (무료)'],
  [1, '👑 황금 제왕 스킨 (180💎)'],
  [2, '💠 사이버 네온 스킨 (220💎)'],
  [3, '🌑 심연 군주 스킨 (260💎)'],
  [4, '✨ 성운 프리즘 스킨 (320💎)'],
];

const ELEM_COLORS = ['#38bdf8', '#facc15', '#fb7185', '#67e8f9', '#4ade80', '#cbd5e1', '#c084fc'];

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
let activeTab = 'classes';
let selectedPetSlot = 0;
let drawerDirty = true;
let lastBannerLogged = '';
const eventLogs = [];

function pushLog(msg) {
  if (!msg || msg === lastBannerLogged) return;
  lastBannerLogged = msg;
  const now = new Date();
  const ts = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
  eventLogs.unshift(`[${ts}] ${msg}`);
  if (eventLogs.length > 40) eventLogs.pop();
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

function syncUiSnapshot(forceDrawer = false) {
  if (!wasm) return;
  const len = wasm.sim_build_ui_json();
  const ptr = wasm.sim_json_ptr();
  const raw = new Uint8Array(wasm.memory.buffer, ptr, len);
  uiState = JSON.parse(new TextDecoder('utf-8').decode(raw));
  if (forceDrawer) drawerDirty = true;
  pushLog(uiState.banner);
}

// ===== 조이스틱 & 키보드 입력 =====
const keys = new Set();
let joyDrag = false;
let joyVec = { x: 0, y: 0 };

const joyZone = document.getElementById('joystick-zone');
const joyKnob = document.getElementById('joystick-knob');

function updateJoystickFromPointer(clientX, clientY) {
  const rect = joyZone.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  let dx = clientX - cx;
  let dy = clientY - cy;
  const maxR = 30;
  const dist = Math.hypot(dx, dy);
  if (dist > maxR) {
    dx = (dx / dist) * maxR;
    dy = (dy / dist) * maxR;
  }
  joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  joyVec.x = dx / maxR;
  joyVec.y = dy / maxR;
}

joyZone.addEventListener('pointerdown', (e) => {
  joyDrag = true;
  joyZone.setPointerCapture(e.pointerId);
  updateJoystickFromPointer(e.clientX, e.clientY);
});
joyZone.addEventListener('pointermove', (e) => {
  if (joyDrag) updateJoystickFromPointer(e.clientX, e.clientY);
});
const resetJoy = () => {
  joyDrag = false;
  joyKnob.style.transform = 'translate(0px, 0px)';
  joyVec.x = 0;
  joyVec.y = 0;
};
joyZone.addEventListener('pointerup', resetJoy);
joyZone.addEventListener('pointercancel', resetJoy);

window.addEventListener('keydown', (e) => {
  if (document.activeElement?.tagName === 'INPUT') return;
  keys.add(e.code);
  if (e.code === 'Space') wasm?.sim_trigger_ult();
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

// ===== 상단/전투 퀵 버튼 & 데스크탑 프리셋 바인딩 =====
const speeds = [1.0, 2.0, 3.0];
let speedIdx = 0;

document.getElementById('btn-auto-hunt').addEventListener('click', () => {
  if (!wasm || !uiState) return;
  wasm.sim_set_auto_hunt(uiState.autoHunt ? 0 : 1);
  syncUiSnapshot();
});

document.getElementById('btn-speed').addEventListener('click', () => {
  if (!wasm) return;
  speedIdx = (speedIdx + 1) % speeds.length;
  wasm.sim_set_speed(speeds[speedIdx]);
  document.getElementById('btn-speed').textContent = `${speeds[speedIdx].toFixed(1)}x 배속`;
  syncUiSnapshot();
});

document.getElementById('btn-quick-duel').addEventListener('click', () => {
  wasm?.sim_start_duel(0);
  syncUiSnapshot(true);
});

document.getElementById('btn-quick-boss').addEventListener('click', () => {
  wasm?.sim_start_duel(1);
  syncUiSnapshot(true);
});

document.getElementById('ult-btn').addEventListener('click', () => {
  wasm?.sim_trigger_ult();
});

document.querySelectorAll('.cap-ball-btn[data-ball]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tier = Number(btn.dataset.ball);
    wasm?.sim_throw_capture(tier);
    syncUiSnapshot(true);
  });
});

document.getElementById('btn-skip-capture')?.addEventListener('click', () => {
  if (!wasm || !uiState) return;
  wasm.sim_set_zone_stage(uiState.zone, Math.min(50, uiState.stage + 1));
  syncUiSnapshot(true);
});

document.querySelectorAll('#mob-tabs .tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#mob-tabs .tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeTab = btn.dataset.tab;
    drawerDirty = true;
    renderDrawer();
  });
});

// 개발자 스튜디오 프리셋 버튼
document.querySelectorAll('.preset-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!wasm) return;
    const p = btn.dataset.preset;
    if (p === 'storm') {
      // 크라켄(폭우) + 구미호(초전도) + 발토르(번개브레스) => 히든 시너지 발현!
      wasm.sim_dev_grant_pet(17, 0, 0);
      wasm.sim_set_pet_dna(0, 0, 2, 0);
      wasm.sim_dev_grant_pet(9, 0, 1);
      wasm.sim_set_pet_dna(1, 1, 4, 1);
      wasm.sim_dev_grant_pet(18, 0, 2);
      wasm.sim_set_pet_dna(2, 1, 2, 1);
    } else if (p === 'gas') {
      // 그림자아귀(블랙홀) + 독안개두꺼비(독구름) + 화염도롱뇽(분진기폭)
      wasm.sim_dev_grant_pet(10, 0, 0);
      wasm.sim_set_pet_dna(0, 0, 2, 0);
      wasm.sim_dev_grant_pet(3, 0, 1);
      wasm.sim_set_pet_dna(1, 4, 2, 0);
      wasm.sim_dev_grant_pet(4, 0, 2);
      wasm.sim_set_pet_dna(2, 2, 1, 2);
    } else if (p === 'cryo') {
      // 서리부엉이 + 강철고슴도치(냉기 파쇄) + 만년설 예티
      wasm.sim_dev_grant_pet(6, 0, 0);
      wasm.sim_set_pet_dna(0, 3, 3, 0);
      wasm.sim_dev_grant_pet(7, 0, 1);
      wasm.sim_set_pet_dna(1, 0, 1, 3);
      wasm.sim_dev_grant_pet(13, 0, 2);
      wasm.sim_set_pet_dna(2, 3, 2, 3);
    } else if (p === 'boss3') {
      // 삼대 미니어처 보스 군주 히든 시너지!
      wasm.sim_dev_grant_pet(17, 1, 0);
      wasm.sim_dev_grant_pet(18, 1, 1);
      wasm.sim_dev_grant_pet(19, 1, 2);
    }
    if (uiState && uiState.zone < 4) {
      wasm.sim_set_zone_stage(4, 15); // S등급 존 15단계로 이동해 연쇄 폭발과 DPS를 제대로 관측!
    }
    syncUiSnapshot(true);
    renderDrawer();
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
document.getElementById('dev-force-wb')?.addEventListener('click', () => {
  wasm?.sim_start_world_boss();
  syncUiSnapshot(true);
});
document.getElementById('dev-add-res')?.addEventListener('click', () => {
  wasm?.sim_dev_add_resources();
  syncUiSnapshot(true);
  renderDrawer();
});

// ===== 하단 5탭 드로어 렌더링 =====
function renderDrawer() {
  if (!uiState || !drawerDirty) return;
  drawerDirty = false;
  const body = document.getElementById('drawer-body');

  if (activeTab === 'classes') {
    const cur = CLASS_META[uiState.playerClass] || CLASS_META[0];
    body.innerHTML = `
      <div class="class-grid">
        ${CLASS_META.map(c => `
          <div class="class-card ${c.id === uiState.playerClass ? 'selected' : ''}" data-cls="${c.id}">
            <img src="./assets/class_${c.id}.png" alt="${c.name}" />
            <div class="cname">${c.name}</div>
            <div style="font-size:9.5px;color:#94a3b8;">${c.role}</div>
          </div>
        `).join('')}
      </div>
      <div class="info-strip">
        <div style="font-weight:900;color:#fbbf24;">[${cur.name}] Lv.${uiState.lv} · 본체 공격력 ${uiState.atk} (1:1 결투 배율 ×${uiState.duelMult})</div>
        <div style="color:#e2e8f0;margin-top:2px;">• 특성: ${cur.desc}</div>
        <div style="color:#67e8f9;margin-top:2px;">• 궁극기: <b>${cur.ult}</b> · 총 포획 확률 보너스 <b>+${uiState.capBonus}%</b></div>
      </div>
    `;
    body.querySelectorAll('.class-card').forEach(el => {
      el.addEventListener('click', () => {
        wasm.sim_set_class(Number(el.dataset.cls));
        syncUiSnapshot(true);
        renderDrawer();
      });
    });
  } else if (activeTab === 'pets') {
    const pet = uiState.activePets[selectedPetSlot];
    body.innerHTML = `
      <div class="pet-slots-row">
        ${[0, 1, 2].map(idx => {
          const p = uiState.activePets[idx];
          if (!p) {
            return `<div class="pet-slot-card ${idx === selectedPetSlot ? 'selected' : ''}" data-slot="${idx}">
              <div style="font-size:11px;color:#64748b;">슬롯 ${idx + 1} 비어있음</div>
            </div>`;
          }
          return `<div class="pet-slot-card ${idx === selectedPetSlot ? 'selected' : ''}" data-slot="${idx}">
            <img src="./assets/pet_${p.species}.png" alt="${p.name}" />
            <div style="overflow:hidden;">
              <div style="font-size:11px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">[${p.grade}] ${p.name}</div>
              <div style="font-size:10px;color:#38bdf8;">★${p.stage}단계 · ${p.elem} · ${p.role}</div>
            </div>
          </div>`;
        }).join('')}
      </div>
      ${pet ? `
        <div class="dna-editor-box">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <b>🧬 [${pet.grade}등급 고정 · ★${pet.stage}단계] ${pet.name} — PoE식 DNA 개조</b>
            <span style="color:#fbbf24;">고유기: ${pet.skillName}</span>
          </div>
          <div class="dna-select-row">
            <select id="sel-dna-elem">
              ${DNA_ELEM_OPTS.map(([v, lbl]) => `<option value="${v}" ${pet.dnaElem === v ? 'selected' : ''}>${lbl}</option>`).join('')}
            </select>
            <select id="sel-dna-morph">
              ${DNA_MORPH_OPTS.map(([v, lbl]) => `<option value="${v}" ${pet.dnaMorph === v ? 'selected' : ''}>${lbl}</option>`).join('')}
            </select>
            <select id="sel-dna-trig">
              ${DNA_TRIG_OPTS.map(([v, lbl]) => `<option value="${v}" ${pet.dnaTrig === v ? 'selected' : ''}>${lbl}</option>`).join('')}
            </select>
          </div>
          <div class="bm-btn-row">
            <button id="btn-dna-reset" class="act-pill ${pet.resetIsGem ? 'gem' : 'gold'}">
              🔄 DNA 초기화 (${pet.resetIsGem ? `${pet.resetAmt}💎 [S+ 유료BM]` : `${pet.resetAmt} 골드`})
            </button>
            <button id="btn-pet-evolve" class="act-pill">
              🌟 단계 진화 (${pet.stage >= 5 ? 'MAX' : `🔮${pet.evoCost} 진화의돌`})
            </button>
            <select id="sel-pet-skin" style="width:auto;min-width:145px;">
              ${SKIN_OPTS.map(([v, lbl]) => `<option value="${v}" ${pet.skin === v ? 'selected' : ''}>${lbl}</option>`).join('')}
            </select>
          </div>
          <div style="display:flex;gap:5px;margin-top:5px;">
            <input id="inp-pet-rename" type="text" maxlength="14" placeholder="BM 펫 작명 입력 (100💎)" value="${pet.name}" />
            <button id="btn-pet-rename" class="act-pill gem" style="white-space:nowrap;">🏷️ 이름지정 (100💎)</button>
          </div>
        </div>
      ` : '<div class="info-strip">선택한 슬롯에 펫이 없습니다. 도감/보관함에서 장착하세요.</div>'}
    `;

    body.querySelectorAll('.pet-slot-card').forEach(el => {
      el.addEventListener('click', () => {
        selectedPetSlot = Number(el.dataset.slot);
        drawerDirty = true;
        renderDrawer();
      });
    });

    const applyDnaChange = () => {
      const e = Number(document.getElementById('sel-dna-elem').value);
      const m = Number(document.getElementById('sel-dna-morph').value);
      const t = Number(document.getElementById('sel-dna-trig').value);
      wasm.sim_set_pet_dna(selectedPetSlot, e, m, t);
      syncUiSnapshot(true);
      renderDrawer();
    };
    document.getElementById('sel-dna-elem')?.addEventListener('change', applyDnaChange);
    document.getElementById('sel-dna-morph')?.addEventListener('change', applyDnaChange);
    document.getElementById('sel-dna-trig')?.addEventListener('change', applyDnaChange);

    document.getElementById('btn-dna-reset')?.addEventListener('click', () => {
      wasm.sim_reset_pet_dna(selectedPetSlot);
      syncUiSnapshot(true);
      renderDrawer();
    });
    document.getElementById('btn-pet-evolve')?.addEventListener('click', () => {
      wasm.sim_evolve_pet(selectedPetSlot);
      syncUiSnapshot(true);
      renderDrawer();
    });
    document.getElementById('sel-pet-skin')?.addEventListener('change', (ev) => {
      wasm.sim_apply_pet_skin(selectedPetSlot, Number(ev.target.value));
      syncUiSnapshot(true);
      renderDrawer();
    });
    document.getElementById('btn-pet-rename')?.addEventListener('click', () => {
      const val = document.getElementById('inp-pet-rename')?.value || '';
      const bytes = new TextEncoder().encode(val);
      const ptr = wasm.sim_utf8_buf_ptr();
      new Uint8Array(wasm.memory.buffer, ptr, bytes.length).set(bytes);
      wasm.sim_rename_pet(selectedPetSlot, bytes.length);
      syncUiSnapshot(true);
      renderDrawer();
    });
  } else if (activeTab === 'gear') {
    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <div style="font-size:12px;font-weight:900;">⚔️ 본체 5부위 장비 (1:1 포획전 제압력 & 펫 지휘)</div>
        <button id="btn-gamble-gear" class="act-pill gold" style="font-size:12px;padding:6px 11px;">
          🎲 장비 합성 갬블! (가방 ${uiState.bagCount}개)
        </button>
      </div>
      <div style="font-size:11px;color:#fde68a;margin-bottom:6px;">${uiState.gambleMsg}</div>
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:5px;">
        ${uiState.gears.map((g) => g ? `
          <div style="background:#17223b;border:1px solid ${g.mythic ? '#f472b6' : '#334155'};border-radius:8px;padding:5px 7px;font-size:10.5px;">
            <div style="font-weight:900;color:${g.mythic ? '#f472b6' : '#38bdf8'};">${g.title}</div>
            <div style="color:#cbd5e1;">본체공격 +${g.atk} · 1:1결투 +${g.duelPct}% · 펫증폭 +${g.petPct}%</div>
          </div>
        ` : '').join('')}
      </div>
    `;
    document.getElementById('btn-gamble-gear')?.addEventListener('click', () => {
      wasm.sim_gamble_gear();
      syncUiSnapshot(true);
      renderDrawer();
    });
  } else if (activeTab === 'pokedex') {
    body.innerHTML = `
      <div style="font-size:11.5px;font-weight:900;margin-bottom:5px;display:flex;justify-content:space-between;align-items:center;">
        <span>📖 몬스터=펫 20종 도감 (${uiState.pokedexCount}/20 수집)</span>
        <span style="color:#e879f9;">보관함 ${uiState.storagePets.length}마리</span>
      </div>
      ${uiState.storagePets.length > 0 ? `
        <div style="display:flex;gap:5px;overflow-x:auto;padding-bottom:6px;margin-bottom:6px;border-bottom:1px solid #28395e;">
          ${uiState.storagePets.map(sp => `
            <div style="min-width:135px;background:#17223b;border:1px solid ${sp.tradeable ? '#e879f9' : '#334155'};border-radius:8px;padding:5px;font-size:10px;">
              <div style="font-weight:800;">[${sp.grade}] ${sp.name} ${sp.tradeable ? '🟣거래가능' : ''}</div>
              <div style="display:flex;gap:4px;margin-top:4px;">
                <button class="act-pill btn-eq-store" data-idx="${sp.idx}" style="padding:2px 5px;font-size:9.5px;">슬롯${selectedPetSlot + 1} 장착</button>
                ${sp.tradeable ? `<button class="act-pill gem btn-sell-pet" data-idx="${sp.idx}" style="padding:2px 5px;font-size:9.5px;">판매(+${sp.marketGems}💎)</button>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}
      <div class="dex-grid">
        ${uiState.catalog.map(c => `
          <div class="dex-item" style="opacity:${c.caught ? '1' : '0.78'};border-color:${c.boss ? '#fbbf24' : '#28395e'};">
            <img src="./assets/pet_${c.id}.png" alt="${c.name}" />
            <div style="font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">[${c.grade}] ${c.name}</div>
            <div style="font-size:9.5px;color:#94a3b8;">${c.elem} · ${c.role}</div>
            <button class="act-pill btn-test-pet" data-sid="${c.id}" style="margin-top:3px;padding:2px 6px;font-size:9.5px;width:100%;">슬롯${selectedPetSlot + 1} 테스트</button>
          </div>
        `).join('')}
      </div>
    `;
    body.querySelectorAll('.btn-test-pet').forEach(b => {
      b.addEventListener('click', () => {
        wasm.sim_dev_grant_pet(Number(b.dataset.sid), 0, selectedPetSlot);
        syncUiSnapshot(true);
        renderDrawer();
      });
    });
    body.querySelectorAll('.btn-eq-store').forEach(b => {
      b.addEventListener('click', () => {
        wasm.sim_equip_storage_pet(Number(b.dataset.idx), selectedPetSlot);
        syncUiSnapshot(true);
        renderDrawer();
      });
    });
    body.querySelectorAll('.btn-sell-pet').forEach(b => {
      b.addEventListener('click', () => {
        wasm.sim_sell_tradeable_pet(Number(b.dataset.idx));
        syncUiSnapshot(true);
        renderDrawer();
      });
    });
  } else if (activeTab === 'zones') {
    const zones = ['D', 'C', 'B', 'A', 'S', 'SR', 'SSR'];
    body.innerHTML = `
      <div style="font-size:11.5px;font-weight:900;margin-bottom:6px;">
        🗺️ D ~ SSR 등급 조닝 (각 50단계 = 총 350단계) & 월드 보스 레이드
      </div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:8px;">
        ${zones.map((z, idx) => `
          <button class="act-pill btn-zone-jump ${uiState.zone === idx ? 'on' : ''}" data-z="${idx}" style="padding:6px 2px;font-weight:900;border-color:${uiState.zone === idx ? '#38bdf8' : '#475569'};">
            ${z}존
          </button>
        `).join('')}
      </div>
      <div style="display:flex;gap:6px;margin-bottom:8px;">
        <button class="act-pill btn-stage-step" data-st="1">1단계</button>
        <button class="act-pill btn-stage-step" data-st="15">15단계</button>
        <button class="act-pill btn-stage-step" data-st="30">30단계</button>
        <button class="act-pill btn-stage-step" data-st="50">50단계(보스)</button>
      </div>
      <div class="info-strip" style="display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div style="font-weight:900;color:#fbbf24;">🏆 월드 보스 이벤트 (진화의 돌 핵심 수급처)</div>
          <div style="font-size:10.5px;color:#cbd5e1;">최고 누적 딜량 기록: <b>${uiState.bestWbDmg.toLocaleString()}</b></div>
        </div>
        <button id="btn-enter-wb" class="act-pill gem" style="padding:7px 10px;">🔥 월드보스 도전</button>
      </div>
    `;
    body.querySelectorAll('.btn-zone-jump').forEach(b => {
      b.addEventListener('click', () => {
        wasm.sim_set_zone_stage(Number(b.dataset.z), 1);
        syncUiSnapshot(true);
        renderDrawer();
      });
    });
    body.querySelectorAll('.btn-stage-step').forEach(b => {
      b.addEventListener('click', () => {
        wasm.sim_set_zone_stage(uiState.zone, Number(b.dataset.st));
        syncUiSnapshot(true);
        renderDrawer();
      });
    });
    document.getElementById('btn-enter-wb')?.addEventListener('click', () => {
      wasm.sim_start_world_boss();
      syncUiSnapshot(true);
    });
  }
}

// ===== HUD 및 우측 개발 모니터링 패널 업데이트 =====
function updateHudAndMonitor(fps, stepMs) {
  if (!uiState) return;
  document.getElementById('hud-zone-pill').textContent = `${uiState.zoneCode}등급 존 · ${uiState.stage}/50단계`;
  document.getElementById('hud-gold').textContent = `🪙 ${uiState.gold.toLocaleString()}`;
  document.getElementById('hud-gems').textContent = `💎 ${uiState.gems.toLocaleString()}`;
  document.getElementById('hud-stones').textContent = `🔮 ${uiState.evoStones}`;
  document.getElementById('mini-perf-badge').textContent = `${fps} FPS · ${stepMs.toFixed(2)}ms`;
  document.getElementById('live-banner').textContent = uiState.banner;

  const autoBtn = document.getElementById('btn-auto-hunt');
  autoBtn.textContent = uiState.autoHunt ? 'AUTO 사냥 ON' : '수동 조작';
  autoBtn.classList.toggle('on', uiState.autoHunt);

  const ultBtn = document.getElementById('ult-btn');
  ultBtn.textContent = uiState.ultCd > 0.05 ? `⚡ 쿨타임 ${uiState.ultCd.toFixed(1)}s` : `⚡ ${uiState.ultName}`;

  const fill = document.getElementById('wave-bar-fill');
  const wtxt = document.getElementById('wave-bar-text');
  if (uiState.mode === 0) {
    const pct = Math.min(100, (uiState.waveKills / Math.max(1, uiState.waveTarget)) * 100);
    fill.style.width = `${pct}%`;
    fill.style.background = 'linear-gradient(90deg, #10b981, #38bdf8)';
    wtxt.textContent = `웨이브 격파 ${uiState.waveKills} / ${uiState.waveTarget} (클리어 시 1:1 포획전!)`;
  } else if (uiState.mode === 1) {
    fill.style.width = `${(uiState.duelTimer / 25.0) * 100}%`;
    fill.style.background = 'linear-gradient(90deg, #f59e0b, #ef4444)';
    wtxt.textContent = `⚔️ 1:1 포획 결투! 남은 시간 ${uiState.duelTimer.toFixed(1)}초 (본체 장비로 제압)`;
  } else if (uiState.mode === 3) {
    fill.style.width = `${(uiState.wbTimer / 20.0) * 100}%`;
    fill.style.background = 'linear-gradient(90deg, #a855f7, #ec4899)';
    wtxt.textContent = `🔥 월드보스 딜량: ${uiState.wbDmg.toLocaleString()} (${uiState.wbTimer.toFixed(1)}초)`;
  }

  // 시너지 배지
  document.getElementById('syn-normal-badge').textContent = `🔗 ${uiState.synergyNormal}`;
  const hidEl = document.getElementById('syn-hidden-badge');
  if (uiState.synergyHiddenName) {
    hidEl.style.display = 'block';
    hidEl.textContent = `${uiState.synergyHiddenName} — ${uiState.synergyHiddenDesc}`;
  } else {
    hidEl.style.display = 'none';
  }

  // 포획 도구 투척 모달
  const capModal = document.getElementById('capture-overlay');
  if (uiState.mode === 2) {
    capModal.classList.remove('hidden');
    const sp = uiState.catalog[uiState.wildSpecies];
    document.getElementById('cap-wild-sprite').src = `./assets/pet_${uiState.wildSpecies}.png`;
    document.getElementById('cap-wild-title').textContent = `${uiState.wildBoss ? '👑 [거대 보스 → 미니어처화]' : '야생'} [${sp?.grade}] ${sp?.name}`;
    document.getElementById('cap-bonus-desc').textContent = `본체·도감·장비 포획 보너스 +${uiState.capBonus}% 적용`;
    document.getElementById('ball-cnt-0').textContent = `보유 ${uiState.balls[0]}개`;
    document.getElementById('ball-cnt-1').textContent = `보유 ${uiState.balls[1]}개`;
    document.getElementById('ball-cnt-2').textContent = `보유 ${uiState.balls[2]}개`;
  } else {
    capModal.classList.add('hidden');
  }

  // 데스크탑 모니터링 패널 업데이트
  const monFps = document.getElementById('mon-fps-step');
  if (monFps) {
    monFps.textContent = `${fps} FPS · ${stepMs.toFixed(2)}ms`;
    document.getElementById('mon-entities').textContent = `${uiState.enemies} / ${uiState.projs} / ${uiState.zones}`;
    document.getElementById('mon-dex-zone').textContent = `${uiState.pokedexCount}/20종 · ${uiState.highZone}-${uiState.highStage}`;
    document.getElementById('mon-wb-best').textContent = uiState.bestWbDmg.toLocaleString();

    const pDps = uiState.dpsPlayer;
    const d0 = uiState.dpsPets[0];
    const d1 = uiState.dpsPets[1];
    const d2 = uiState.dpsPets[2];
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

    document.getElementById('mon-react-wet').textContent = `💧⚡ 젖음×번개 연쇄: ${uiState.cntWetShock.toLocaleString()}회`;
    document.getElementById('mon-react-gas').textContent = `☠️🔥 독·기름×화염 폭발: ${uiState.cntGasBlast.toLocaleString()}회`;
    document.getElementById('mon-react-ice').textContent = `❄️💥 빙결×타격 파쇄: ${uiState.cntShatter.toLocaleString()}회`;

    document.getElementById('bm-gold-val').textContent = `${uiState.bmGold.toLocaleString()} G`;
    document.getElementById('bm-reset-val').textContent = `${uiState.bmGemsReset.toLocaleString()} 💎`;
    document.getElementById('bm-skin-val').textContent = `${uiState.bmGemsSkin.toLocaleString()} 💎`;
    document.getElementById('bm-rename-val').textContent = `${uiState.bmGemsRename.toLocaleString()} 💎`;
    document.getElementById('bm-market-val').textContent = `+${uiState.bmMarketGems.toLocaleString()} 💎`;
  }
}

// ===== High-DPI 2D 아레나 캔버스 렌더러 =====
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

function renderBattlefield(tSec) {
  if (!wasm) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = canvas.clientWidth || 380;
  const ch = canvas.clientHeight || 520;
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
  const pClass = buf[5] | 0;
  const pHpRatio = buf[6];
  const pShieldRatio = buf[7];

  ctx.save();
  ctx.scale(canvas.width / arenaW, canvas.height / arenaH);

  // 배경 아레나 타일
  const bgGrad = ctx.createRadialGradient(arenaW * 0.5, arenaH * 0.5, 40, arenaW * 0.5, arenaH * 0.5, 460);
  bgGrad.addColorStop(0, mode === 1 ? '#1e1b4b' : mode === 3 ? '#3b0764' : '#0f1f38');
  bgGrad.addColorStop(1, '#060b16');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, arenaW, arenaH);

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx <= arenaW; gx += 45) {
    ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, arenaH); ctx.stroke();
  }
  for (let gy = 0; gy <= arenaH; gy += 45) {
    ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(arenaW, gy); ctx.stroke();
  }

  // 1:1 포획 결투 링 연출
  if (mode === 1 || mode === 2) {
    ctx.save();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
    ctx.lineWidth = 3.5;
    ctx.setLineDash([10, 6]);
    ctx.beginPath();
    ctx.arc(arenaW * 0.5, arenaH * 0.5, 225, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 스트림 레코드 순회 렌더링
  let idx = 8;
  while (idx < len) {
    const rtype = buf[idx];
    if (rtype === 1.0) {
      // FieldZone: [1, x, y, radius, kind, ttl]
      const x = buf[idx + 1], y = buf[idx + 2], r = buf[idx + 3], kind = buf[idx + 4] | 0;
      idx += 6;
      ctx.save();
      if (kind === 6) {
        // 요리사 회복 스테이크
        ctx.font = '22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🥩', x, y + 7);
      } else {
        const colors = [
          'rgba(56, 189, 248, 0.23)',  // 0 물보라 [젖음]
          'rgba(74, 222, 128, 0.24)',  // 1 가연성 독구름
          'rgba(234, 179, 8, 0.24)',   // 2 요리사 기름 장판
          'rgba(249, 115, 22, 0.28)',  // 3 용암 화구
          'rgba(168, 85, 247, 0.30)',  // 4 중력 블랙홀
          'rgba(250, 204, 21, 0.25)',  // 5 타임스톱 역장
        ];
        ctx.fillStyle = colors[kind] || colors[0];
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = colors[kind]?.replace('0.2', '0.65').replace('0.30', '0.8') || '#38bdf8';
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }
      ctx.restore();
    } else if (rtype === 2.0) {
      // Enemy: [2, x, y, r, species, hpRatio, statusMask, bossFlash]
      const x = buf[idx + 1], y = buf[idx + 2], r = buf[idx + 3], sid = buf[idx + 4] | 0;
      const hpR = buf[idx + 5], smask = buf[idx + 6] | 0, bf = buf[idx + 7] | 0;
      idx += 8;
      const isBoss = bf >= 10;
      const hitFlash = (bf % 10) === 1;
      const bob = Math.sin(tSec * 7 + x * 0.05) * 2.5;
      const drawSize = isBoss ? r * 2.55 : r * 2.35;

      ctx.save();
      if (isBoss) {
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.75)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(x, y + 6, r * 1.05, 0, Math.PI * 2);
        ctx.stroke();
      }
      const spImg = petImages[sid];
      if (spImg && spImg.complete) {
        if (hitFlash) ctx.filter = 'brightness(2.2)';
        ctx.drawImage(spImg, x - drawSize / 2, y - drawSize / 2 + bob, drawSize, drawSize);
        ctx.filter = 'none';
      }

      // HP 바
      const bw = isBoss ? 72 : 30;
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.fillRect(x - bw / 2, y - r - 11, bw, 4.5);
      ctx.fillStyle = isBoss ? '#f59e0b' : '#ef4444';
      ctx.fillRect(x - bw / 2, y - r - 11, bw * hpR, 4.5);

      // 상태이상 아이콘 표시
      if (smask !== 0) {
        let icons = '';
        if (smask & 1) icons += '💧';
        if (smask & 2) icons += '❄️';
        if (smask & 4) icons += '☠️';
        if (smask & 8) icons += '🔥';
        if (smask & 16) icons += '💫';
        ctx.font = '11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(icons, x, y - r - 14);
      }
      ctx.restore();
    } else if (rtype === 3.0) {
      // Companion Pet: [3, slot, x, y, species, stage, skin, elem]
      const slot = buf[idx + 1] | 0, x = buf[idx + 2], y = buf[idx + 3];
      const sid = buf[idx + 4] | 0, stage = buf[idx + 5] | 0, skin = buf[idx + 6] | 0, elem = buf[idx + 7] | 0;
      idx += 8;

      ctx.save();
      // BM 스킨 전용 오라 렌더링!
      if (skin > 0) {
        const skinColors = ['#38bdf8', '#fbbf24', '#22d3ee', '#a855f7', '#f472b6'];
        ctx.strokeStyle = skinColors[skin] || '#fbbf24';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(x, y + 3, 23 + Math.sin(tSec * 6) * 2.5, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.strokeStyle = ELEM_COLORS[elem] || '#38bdf8';
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y + 4, 19, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1.0;
      }

      const sz = 44 + stage * 2.5;
      const pImg = petImages[sid];
      if (pImg && pImg.complete) {
        ctx.drawImage(pImg, x - sz / 2, y - sz / 2, sz, sz);
      }
      if (skin === 1) {
        ctx.font = '13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('👑', x, y - sz / 2 + 3);
      }

      // 펫 머리 위 커스텀 작명(BM) & 단계 표시
      const petObj = uiState?.activePets?.[slot];
      if (petObj) {
        ctx.font = 'bold 10px Pretendard, Malgun Gothic, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
        const tag = `★${stage} ${petObj.name}`;
        const tw = ctx.measureText(tag).width + 8;
        ctx.fillRect(x - tw / 2, y + sz / 2 - 4, tw, 13);
        ctx.fillStyle = skin > 0 ? '#fde68a' : '#e0f2fe';
        ctx.fillText(tag, x, y + sz / 2 + 6);
      }
      ctx.restore();
    } else if (rtype === 4.0) {
      // Projectile: [4, x, y, r, elem, skinTint]
      const x = buf[idx + 1], y = buf[idx + 2], r = buf[idx + 3], elem = buf[idx + 4] | 0;
      idx += 6;
      ctx.save();
      ctx.fillStyle = ELEM_COLORS[elem] || '#fff';
      ctx.shadowColor = ctx.fillStyle;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(x, y, Math.max(4, r * 0.65), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (rtype === 5.0) {
      // VFX: [5, kind, x1, y1, x2, y2, radius, elem_and_alpha]
      const kind = buf[idx + 1] | 0, x1 = buf[idx + 2], y1 = buf[idx + 3], x2 = buf[idx + 4], y2 = buf[idx + 5];
      const rad = buf[idx + 6], ea = buf[idx + 7];
      idx += 8;
      const elem = Math.floor(ea / 10);
      const alpha = (ea % 10);
      const col = ELEM_COLORS[elem] || '#facc15';

      ctx.save();
      ctx.globalAlpha = Math.min(1, alpha + 0.15);
      ctx.strokeStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = 12;

      if (kind === 0) {
        // 지그재그 번개 체인 아크!
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        const mx = (x1 + x2) * 0.5 + (Math.sin(tSec * 45 + x1) * 14);
        const my = (y1 + y2) * 0.5 + (Math.cos(tSec * 45 + y1) * 14);
        ctx.lineTo(mx, my);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      } else if (kind === 1) {
        // 원형 폭발 파동!
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.arc(x1, y1, rad * (1.15 - alpha * 0.35), 0, Math.PI * 2);
        ctx.stroke();
      } else if (kind === 2) {
        // 초장거리 관통 플라즈마/뇌룡 브레스 레이저!
        ctx.lineWidth = rad;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = rad * 0.38;
        ctx.stroke();
      } else if (kind === 3) {
        // 사마귀 십자 차원 절단!
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(x1 - rad * 0.7, y1 - rad * 0.7);
        ctx.lineTo(x1 + rad * 0.7, y1 + rad * 0.7);
        ctx.moveTo(x1 + rad * 0.7, y1 - rad * 0.7);
        ctx.lineTo(x1 - rad * 0.7, y1 + rad * 0.7);
        ctx.stroke();
      }
      ctx.restore();
    } else if (rtype === 6.0) {
      // Popup: [6, x, y, val, kind, ttl]
      const x = buf[idx + 1], y = buf[idx + 2], val = buf[idx + 3], pkind = buf[idx + 4] | 0, ttl = buf[idx + 5];
      idx += 6;
      ctx.save();
      ctx.globalAlpha = Math.min(1, ttl * 2.0);
      ctx.font = pkind === 2 ? '900 13px sans-serif' : pkind === 1 ? '900 12px sans-serif' : '700 10.5px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = pkind === 2 ? '#f472b6' : pkind === 1 ? '#fde047' : '#f8fafc';
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 2.5;
      const txt = pkind === 2 ? `⚡${Math.round(val)}` : Math.round(val).toString();
      ctx.strokeText(txt, x, y);
      ctx.fillText(txt, x, y);
      ctx.restore();
    } else {
      break;
    }
  }

  // 플레이어 본체 영웅 렌더링 (맨 위 중심)
  ctx.save();
  if (pShieldRatio > 0.02) {
    ctx.strokeStyle = `rgba(56, 189, 248, ${0.35 + pShieldRatio * 0.4})`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(px, py, 30, 0, Math.PI * 2);
    ctx.stroke();
  }
  const heroImg = classImages[pClass];
  const hSize = 62;
  if (heroImg && heroImg.complete) {
    ctx.drawImage(heroImg, px - hSize / 2, py - hSize / 2, hSize, hSize);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.75)';
  ctx.fillRect(px - 24, py - 38, 48, 5.5);
  ctx.fillStyle = '#22c55e';
  ctx.fillRect(px - 24, py - 38, 48 * pHpRatio, 5.5);
  ctx.restore();

  ctx.restore();
}

// ===== 메인 루프 =====
let lastTs = performance.now();
let frameCnt = 0;
let fpsTimer = 0;
let curFps = 60;
let avgStepMs = 0.08;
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

    renderBattlefield(now * 0.001);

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
      renderDrawer();
    }
  }
  requestAnimationFrame(mainLoop);
}

await loadWasmEngine();
renderDrawer();
updateHudAndMonitor(60, 0.08);
requestAnimationFrame(mainLoop);
