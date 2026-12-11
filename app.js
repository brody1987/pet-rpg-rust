const CLASS_META = [
  {
    id: 0, name: '수군도독', badge: '수계화공·등용운', rar: 'B',
    desc: '장강 파도참·적벽 화선탄 & 몽충 닻창 · 등용첩 행운 +8% · 수계 부장 피해 +30%',
    ult: '적벽대전: 장강 대해일',
    awkTag: '眞 무쌍각성 · 대도독',
    awkTitle: '極義 · 적벽 대수공 파천해일!!',
    awkColor: '#38bdf8',
    slashImg: './assets/hd_vfx_0.png?v=13.1',
  },
  {
    id: 1, name: '경국악사', badge: '3부장 가속·고무', rar: 'A',
    desc: '비파 음파인·옥피리 충격파 & 호접 비수 · 동행 3부장 공속 +35%',
    ult: '경국지색: 천상 고쟁파',
    awkTag: '眞 무쌍각성 · 절세가인',
    awkTitle: '極義 · 폐월수화 천뢰주악진!!',
    awkColor: '#c084fc',
    slashImg: './assets/hd_vfx_7.png?v=13.1',
  },
  {
    id: 2, name: '패왕창장', badge: '1:1 일기토 최강', rar: 'S',
    desc: '청룡언월도·방천화극 패왕참 & 대지파쇄 · 1:1 일기토 최종 피해 +45%',
    ult: '무쌍난무: 천하무적',
    awkTag: '眞 무쌍각성 · 패왕창장',
    awkTitle: '極義 · 일기당천 패왕무쌍격!!',
    awkColor: '#fde047',
    slashImg: './assets/hd_vfx_10.png?v=13.1',
  },
  {
    id: 3, name: '기문책사', badge: '화계기폭·군량치유', rar: 'SR',
    desc: '백우선 화룡계·팔괘 부적탄 & 박망포 화공 · 화유 기폭 & 회복 군량만두 보급',
    ult: '오장원: 칠성 화룡진',
    awkTag: '眞 무쌍각성 · 와룡승상',
    awkTitle: '極義 · 팔진도 적벽화룡소각!!',
    awkColor: '#fb923c',
    slashImg: './assets/hd_vfx_9.png?v=13.1',
  },
  {
    id: 4, name: '신궁연노', badge: '제갈연노·연성운', rar: 'SSR',
    desc: '제갈연노 관통화살·유성시 & 기관 거노포 · 치명타 확률 +20% · 신병 연성 행운',
    ult: '기관신기: 만발유성우',
    awkTag: '眞 무쌍각성 · 천하신궁',
    awkTitle: '極義 · 제갈신기 만발유성폭격!!',
    awkColor: '#22d3ee',
    slashImg: './assets/hd_vfx_8.png?v=13.1',
  },
];

const FACTION_LABELS = ['촉', '위', '오', '군웅'];
function renderFacBadge(facIdOrStr, extraCls = '') {
  let fid = 3;
  if (typeof facIdOrStr === 'number') fid = Math.max(0, Math.min(3, facIdOrStr));
  else if (facIdOrStr === '촉') fid = 0;
  else if (facIdOrStr === '위') fid = 1;
  else if (facIdOrStr === '오') fid = 2;
  const lbl = FACTION_LABELS[fid] || '군웅';
  return `<span class="tk-fac-badge fac-${fid} ${extraCls}">${lbl}</span>`;
}

const DNA_TREE_NODES = {
  elem: [
    { val: 0, reqLv: 1, icon: 'dna_0.png?v=13.1', xPct: 13,   yPx: 104, name: '고유 정통 병법', tag: '1단계 · 원소 계책 [기본]', desc: '무장 고유의 원소 계책과 기본 상태이상 판정을 그대로 유지합니다.' },
    { val: 1, reqLv: 5, icon: 'dna_1.png?v=13.1', xPct: 31.5, yPx: 104, name: '태평 천뢰계 전수', tag: '1단계 · Lv.5 해금 [천뢰]', desc: '모든 피해를 [천뢰]로 전환합니다. [침수] 상태 적병 타격 시 연쇄 낙뢰가 폭발합니다.' },
    { val: 2, reqLv: 5, icon: 'dna_2.png?v=13.1', xPct: 50,   yPx: 104, name: '적벽 화공계 전수', tag: '1단계 · Lv.5 해금 [화계]', desc: '맹렬한 [화계] 속성으로 전환합니다. 독무·화유 장판 위 적병 타격 시 화공 대폭발이 일어납니다.' },
    { val: 3, reqLv: 5, icon: 'dna_3.png?v=13.1', xPct: 68.5, yPx: 104, name: '북방 한빙계 전수', tag: '1단계 · Lv.5 해금 [한빙]', desc: '[한빙] 속성으로 전환하여 적중 시 적병의 발을 묶는 [빙결] 제압 효과를 부여합니다.' },
    { val: 4, reqLv: 5, icon: 'dna_4.png?v=13.1', xPct: 87,   yPx: 104, name: '남만 독무계 전수', tag: '1단계 · Lv.5 해금 [독무]', desc: '[독무] 속성으로 전환하여 지속 중독과 화계 기폭이 가능한 가연성 독안개를 남깁니다.' },
  ],
  morph: [
    { val: 0, reqLv: 1,  icon: 'dna_5.png?v=13.1',  xPct: 10, yPx: 192, name: '단기 직사 진형', tag: '2단계 · 진형 기전 [기본]', desc: '패널티 없이 무장 고유의 기본 공격 궤적과 100% 단일 돌파 화력을 유지합니다.' },
    { val: 1, reqLv: 25, icon: 'dna_6.png?v=13.1',  xPct: 26, yPx: 192, name: '학익 산탄 진형', tag: '2단계 · Lv.25 해금 [+2발]', desc: '투사체가 +2발 추가 전개되어 학익진 부채꼴 탄막을 형성합니다. (단발 피해 78% 보정)' },
    { val: 2, reqLv: 25, icon: 'dna_7.png?v=13.1',  xPct: 42, yPx: 192, name: '팔괘 광역 진형', tag: '2단계 · Lv.25 해금 [범위 +65%]', desc: '화공 장판·폭발·충격파 반경이 +65% 확장되어 적 대군을 동시에 휩씁니다.' },
    { val: 3, reqLv: 25, icon: 'dna_8.png?v=13.1',  xPct: 58, yPx: 192, name: '질풍 속공 진형', tag: '2단계 · Lv.25 해금 [쿨 -35%]', desc: '무장 고유기 재사용 대기시간을 35% 단축시켜 전장을 쉴 새 없이 압박합니다.' },
    { val: 4, reqLv: 25, icon: 'dna_9.png?v=13.1',  xPct: 74, yPx: 192, name: '연환 도탄 진형', tag: '2단계 · Lv.25 해금 [연쇄 +3회]', desc: '투사체 적중 시 인접한 적병에게 최대 +3회 연환 도탄 타격을 가합니다.' },
    { val: 5, reqLv: 25, icon: 'dna_10.png?v=13.1', xPct: 90, yPx: 192, name: '방원 호위 진형', tag: '2단계 · Lv.25 해금 [호위궤도]', desc: '투사체를 주군 주위를 고속 선회하는 호위 검기 방패로 개편합니다.' },
  ],
  trig: [
    { val: 0, reqLv: 1,  icon: 'dna_11.png?v=13.1', xPct: 10, yPx: 280, name: '비전 인장 봉인', tag: '3단계 · 팔진 오의 [비활성]', desc: '추가 비전 발동 없이 기본 원소 상성 반응만 적용합니다.' },
    { val: 1, reqLv: 50, icon: 'dna_12.png?v=13.1', xPct: 26, yPx: 280, name: '수뢰 합격진', tag: '3단계 · Lv.50 해금 [침수×천뢰]', desc: '[침수] 적병에게 천뢰 적중 시 전이 반경 240% 확장 및 최대 6체 동시 뇌격이 작렬합니다!' },
    { val: 2, reqLv: 50, icon: 'dna_13.png?v=13.1', xPct: 42, yPx: 280, name: '박망포 연환화공', tag: '3단계 · Lv.50 해금 [독무×화계]', desc: '독무·화유 위 적병에게 화계 적중 시 반경 135 연쇄 화염폭풍 대폭발을 일으킵니다!' },
    { val: 3, reqLv: 50, icon: 'dna_14.png?v=13.1', xPct: 58, yPx: 280, name: '빙하 파쇄격', tag: '3단계 · Lv.50 해금 [빙결파쇄]', desc: '[빙결] 적병 타격 시 얼음을 분쇄하며 사방으로 빙창 파편 6발을 2차 사출합니다!' },
    { val: 4, reqLv: 50, icon: 'dna_15.png?v=13.1', xPct: 74, yPx: 280, name: '오장원 팔문금쇄', tag: '3단계 · Lv.50 해금 [진형흡입]', desc: '치명타 적중 시 팔문금쇄 소용돌이를 열어 주변 적병을 한 점으로 강제 결박합니다!' },
    { val: 5, reqLv: 50, icon: 'dna_16.png?v=13.1', xPct: 90, yPx: 280, name: '무쌍 그림자 합공', tag: '3단계 · Lv.50 해금 [2연속 발동]', desc: '단일 피해 72% 보정 대신 무장의 모든 고유 비기가 잔상과 함께 2연속 발동됩니다!' },
  ],
};

const SKIN_DATA = [
  { id: 0, icon: 'skin_ico_0.png?v=13.1', name: '기본 전포',   gemCost: 0,   cost: '기본 지급', aura: 'rgba(226,232,240,0.45)', spotTint: 'none', badge: '1단계 · 정통 군복' },
  { id: 1, icon: 'skin_ico_1.png?v=13.1', name: '명장 용린갑', gemCost: 180, cost: '180 보옥', aura: 'rgba(250,204,21,0.88)',  spotTint: 'sepia(1) saturate(3.2) hue-rotate(5deg)',   badge: '2단계 · 세공 배기·금갑' },
  { id: 2, icon: 'skin_ico_2.png?v=13.1', name: '창천 청룡기', gemCost: 220, cost: '220 보옥', aura: 'rgba(56,189,248,0.90)', spotTint: 'sepia(1) saturate(3.5) hue-rotate(162deg)', badge: '3단계 · 청룡 뇌전 아우라' },
  { id: 3, icon: 'skin_ico_3.png?v=13.1', name: '업화 주작기', gemCost: 260, cost: '260 보옥', aura: 'rgba(244,63,94,0.92)',  spotTint: 'sepia(1) saturate(4.2) hue-rotate(312deg)', badge: '4단계 · 주작 화염날개 아우라' },
  { id: 4, icon: 'skin_ico_4.png?v=13.1', name: '천하 명마기승', gemCost: 320, cost: '320 보옥', aura: 'rgba(253,224,71,0.94)', spotTint: 'sepia(0.88) saturate(2.55) hue-rotate(12deg) brightness(1.06)', badge: '최종 · 3D 한혈천마 기승' },
];

let packBuyQtyMode = 1; // 1, 5, 10, 0(=MAX)
const seatedRiderCanvasCache = new WeakMap();

function getSeatedRiderCanvas(baseDrawable) {
  if (!baseDrawable) return null;
  const nw = baseDrawable.naturalWidth || baseDrawable.width || 0;
  const nh = baseDrawable.naturalHeight || baseDrawable.height || 0;
  if (!nw || !nh) return baseDrawable;
  if (seatedRiderCanvasCache.has(baseDrawable)) return seatedRiderCanvasCache.get(baseDrawable);
  const c = document.createElement('canvas');
  c.width = nw;
  c.height = nh;
  const g = c.getContext('2d');
  g.drawImage(baseDrawable, 0, 0, nw, nh);
  // Softly taper the bottom standing boots (y > 74%..92%) so the general sits naturally IN the golden saddle!
  g.globalCompositeOperation = 'destination-in';
  const maskGrad = g.createLinearGradient(0, nh * 0.68, 0, nh * 0.90);
  maskGrad.addColorStop(0.0, 'rgba(0,0,0,1)');
  maskGrad.addColorStop(0.65, 'rgba(0,0,0,0.85)');
  maskGrad.addColorStop(1.0, 'rgba(0,0,0,0)');
  g.fillStyle = maskGrad;
  g.fillRect(0, 0, nw, nh);
  g.globalCompositeOperation = 'source-over';
  seatedRiderCanvasCache.set(baseDrawable, c);
  return c;
}

let heroSubTab = 'status';
let gearSlotFilter = -1;
let tcgCardFlipped = false;
let tcgDeckBackMode = false;
const previewSkinBySlot = {};

// [v11.0] 전포 외형(스킨 1~4) 실시간 픽셀 셰이더 캐시: 인물 피부톤은 보호하고 갑주·전포 색상과 금속 광택을 실제 변신시킴!
const skinnedCanvasCache = new WeakMap();
const skinnedDataUrlCache = new WeakMap();

function getSkinnedSpriteCanvas(img, skinId) {
  if (!img?.complete || !img.naturalWidth || !skinId || skinId <= 0) return img;
  let arrMap = skinnedCanvasCache.get(img);
  if (!arrMap) {
    arrMap = {};
    skinnedCanvasCache.set(img, arrMap);
  }
  if (arrMap[skinId]) return arrMap[skinId];

  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  g.drawImage(img, 0, 0, w, h);
  try {
    const imd = g.getImageData(0, 0, w, h);
    const d = imd.data;
    // Target hue in [0, 360): 1=Imperial Gold(43), 2=Glacial Azure(198), 3=Demon Crimson(352), 4=Sovereign Platinum-Gold(46)
    const targetHue = [0, 43, 198, 352, 46][skinId] || 43;
    const satMult = [1.0, 1.45, 1.38, 1.52, 1.18][skinId] || 1.35;
    const rad = (targetHue * Math.PI) / 180.0;
    const cosH = Math.cos(rad);
    const sinH = Math.sin(rad);

    for (let i = 0; i < d.length; i += 4) {
      const a = d[i + 3];
      if (a < 18) continue;
      const r = d[i], gr = d[i + 1], b = d[i + 2];
      const cmax = Math.max(r, gr, b);
      const cmin = Math.min(r, gr, b);
      const delta = cmax - cmin;
      const lum = 0.299 * r + 0.587 * gr + 0.114 * b;
      const sat = cmax > 0 ? delta / cmax : 0;

      // Protect warm human face/hand skin tones so faces stay natural!
      const isWarmFace = r > gr && gr > b && (r - b) > 22 && (r - b) < 95 && lum > 128 && sat > 0.15 && sat < 0.52;
      if (isWarmFace || lum < 24) continue;

      // Re-colorize armor/robes/trim toward skin's signature metallic palette!
      const boostLum = skinId === 1 ? Math.min(255, lum * 1.12 + 10)
        : (skinId === 2 ? Math.min(255, lum * 1.08 + 8)
        : (skinId === 3 ? Math.max(18, lum * 0.96 + (lum > 165 ? 18 : -6))
        : Math.min(255, lum * 1.10 + 10)));
      const chroma = Math.min(118, (26 + delta * 0.68) * satMult * (1.0 - Math.abs(boostLum - 135) / 165));
      let nr = boostLum + chroma * cosH;
      let ng = boostLum + chroma * Math.cos(rad - 2.0944);
      let nb = boostLum + chroma * Math.cos(rad + 2.0944);

      if (skinId === 1) {
        nr = boostLum * 1.22 + 22;
        ng = boostLum * 1.02 + 6;
        nb = boostLum * 0.52;
      } else if (skinId === 2) {
        nr = boostLum * 0.62;
        ng = boostLum * 1.06 + 10;
        nb = boostLum * 1.32 + 24;
      } else if (skinId === 3) {
        nr = boostLum * 1.34 + 20;
        ng = boostLum * 0.50;
        nb = boostLum * 0.58;
      } else if (skinId === 4) {
        // 백은·황금 천마 대장군 전포: 백은 광택 + 24K 금장 하이라이트로 한혈천마와 완벽 조화!
        nr = r * 0.28 + (boostLum * 1.14 + 16) * 0.72;
        ng = gr * 0.28 + (boostLum * 1.08 + 11) * 0.72;
        nb = b * 0.28 + (boostLum * 0.98 + 8) * 0.72;
      }
      // Preserve crisp white-gold specular peaks
      if (lum > 222) {
        nr = nr * 0.45 + 255 * 0.55;
        ng = ng * 0.45 + 250 * 0.55;
        nb = nb * 0.45 + 240 * 0.55;
      }
      d[i]     = Math.max(0, Math.min(255, Math.round(nr)));
      d[i + 1] = Math.max(0, Math.min(255, Math.round(ng)));
      d[i + 2] = Math.max(0, Math.min(255, Math.round(nb)));
    }
    g.putImageData(imd, 0, 0);
  } catch (_) {
    return img;
  }
  arrMap[skinId] = c;
  return c;
}

function getSkinnedDataUrl(img, skinId, fallbackSrc) {
  if (!skinId || skinId <= 0 || !img?.complete || !img.naturalWidth) return fallbackSrc;
  let urlMap = skinnedDataUrlCache.get(img);
  if (!urlMap) {
    urlMap = {};
    skinnedDataUrlCache.set(img, urlMap);
  }
  if (!urlMap[skinId]) {
    const cv = getSkinnedSpriteCanvas(img, skinId);
    urlMap[skinId] = cv && typeof cv.toDataURL === 'function' ? cv.toDataURL('image/png') : fallbackSrc;
  }
  return urlMap[skinId];
}

// [v11.0] 100인 무장별 고유 병법 팔진도(Eight-Trigrams) 생성기 — 진형 도식(8종 성좌 배치)·병법명·특화 적성이 무장마다 모두 다름!
const BAGUA_LAYOUT_CONSTELLATIONS = [
  { name: '천복진(天覆陣)', elemX: [12, 31, 50, 69, 88], elemY: [98, 110, 92, 110, 98], morphX: [10, 26, 42, 58, 74, 90], morphY: [188, 198, 182, 182, 198, 188], trigX: [11, 27, 43, 59, 75, 89], trigY: [276, 286, 272, 272, 286, 276] },
  { name: '지재진(地載陣)', elemX: [14, 32, 50, 68, 86], elemY: [112, 96, 112, 96, 112], morphX: [11, 27, 43, 57, 73, 89], morphY: [184, 200, 190, 190, 200, 184], trigX: [10, 26, 42, 58, 74, 90], trigY: [284, 272, 284, 284, 272, 284] },
  { name: '풍양진(風揚陣)', elemX: [11, 29, 48, 68, 88], elemY: [114, 104, 94, 102, 114], morphX: [9, 25, 41, 59, 75, 91], morphY: [200, 188, 180, 192, 200, 186], trigX: [12, 28, 44, 60, 76, 90], trigY: [286, 276, 268, 278, 286, 274] },
  { name: '운수진(雲垂陣)', elemX: [15, 33, 50, 67, 85], elemY: [94, 108, 118, 108, 94], morphX: [10, 26, 42, 58, 74, 90], morphY: [182, 194, 204, 204, 194, 182], trigX: [11, 27, 43, 57, 73, 89], trigY: [272, 282, 290, 290, 282, 272] },
  { name: '용비진(龍飛陣)', elemX: [12, 30, 50, 70, 88], elemY: [108, 94, 104, 94, 108], morphX: [10, 25, 41, 59, 75, 90], morphY: [196, 182, 194, 182, 196, 186], trigX: [10, 26, 42, 58, 74, 90], trigY: [284, 270, 282, 270, 284, 274] },
  { name: '호익진(虎翼陣)', elemX: [10, 30, 50, 70, 90], elemY: [96, 112, 100, 112, 96], morphX: [12, 27, 43, 57, 73, 88], morphY: [184, 198, 186, 186, 198, 184], trigX: [10, 26, 42, 58, 74, 90], trigY: [274, 288, 276, 276, 288, 274] },
  { name: '조상진(鳥翔陣)', elemX: [13, 31, 50, 69, 87], elemY: [116, 100, 88, 100, 116], morphX: [10, 26, 42, 58, 74, 90], morphY: [202, 190, 178, 178, 190, 202], trigX: [11, 27, 43, 57, 73, 89], trigY: [288, 278, 268, 268, 278, 288] },
  { name: '사반진(蛇蟠陣)', elemX: [12, 31, 50, 69, 88], elemY: [96, 112, 96, 112, 96], morphX: [10, 26, 42, 58, 74, 90], morphY: [196, 182, 196, 182, 196, 182], trigX: [10, 26, 42, 58, 74, 90], trigY: [274, 288, 274, 288, 274, 288] },
];

function buildGeneralUniqueBaguaTree(petObj, spec) {
  const sid = Number(petObj?.species ?? spec?.id ?? 0);
  const sName = spec?.name || petObj?.name || '무장';
  const shortName = sName.split(' ').pop();
  const skName = (spec?.skill || petObj?.skillName || '고유무예').replace(/^\[[^\]]+\]\s*/, '');
  const roleStr = spec?.role || petObj?.role || '선봉';
  const elemStr = spec?.elem || petObj?.elem || '물리';
  const facId = Number(spec?.factionId ?? petObj?.factionId ?? 3);
  const facDoc = ['촉한 의협', '조위 패도', '강동 수화', '군웅 패기'][facId] || '삼국 병법';
  const roleCode = roleStr.includes('호위') || roleStr.includes('방어') ? 1 : (roleStr.includes('책사') || roleStr.includes('지원') ? 2 : 0);
  const prefMorphVal = ((sid * 3 + roleCode) % 5) + 1;
  const lay = BAGUA_LAYOUT_CONSTELLATIONS[(sid * 3 + facId) % BAGUA_LAYOUT_CONSTELLATIONS.length];

  // 무장별 고유 병법 유파·아이콘 풀·전술 수식어 완전 개별화!
  const ICON_POOL = [
    'dna_0.png?v=13.1', 'dna_1.png?v=13.1', 'dna_2.png?v=13.1', 'dna_3.png?v=13.1', 'dna_4.png?v=13.1', 'dna_5.png?v=13.1',
    'dna_6.png?v=13.1', 'dna_7.png?v=13.1', 'dna_8.png?v=13.1', 'dna_9.png?v=13.1', 'dna_10.png?v=13.1', 'dna_11.png?v=13.1',
    'dna_12.png?v=13.1', 'dna_13.png?v=13.1', 'dna_14.png?v=13.1', 'dna_15.png?v=13.1', 'dna_16.png?v=13.1', 'dna_17.png?v=13.1',
    'dna_18.png?v=13.1', 'dna_19.png?v=13.1', 'dna_20.png?v=13.1', 'dna_21.png?v=13.1', 'dna_22.png?v=13.1', 'dna_23.png?v=13.1',
    'tactic_ico_18.png?v=13.1', 'tactic_ico_19.png?v=13.1', 'tactic_ico_20.png?v=13.1', 'tactic_ico_21.png?v=13.1', 'tactic_ico_22.png?v=13.1', 'tactic_ico_23.png?v=13.1',
  ];
  // gcd(7, 30) === 1 이므로 동일 무장의 17개 팔진도 노드가 모두 겹침 없이 서로 다른 고유 아이콘을 배정받음!
  const pickIco = (slotOffset) => ICON_POOL[(sid * 11 + facId * 3 + slotOffset * 7) % ICON_POOL.length];

  const ATTACK_SCHOOLS = [
    { school: '청룡 언월비전', eNames: ['구천 자전참', '적벽 열화인', '만년 설풍참', '남만 흑독참'], mNames: ['쌍익 파진격', '태산 압살진', '섬전 연참세', '유성 추격진', '호위 검륜진'], tNames: ['천뢰 심판인', '홍련 폭염결', '빙백 쇄파인', '건곤 포박진', '무신 분신참'] },
    { school: '서량 신마창술', eNames: ['은뢰 질풍창', '홍련 유성창', '빙하 관통창', '독아 추격창'], mNames: ['삼첨 다중창', '대지 열파창', '천리 속공창', '도탄 비창술', '선풍 호위창'], tNames: ['구천 낙뢰창', '열화 파멸창', '극한 빙쇄창', '폭풍 결박창', '잔상 이연창'] },
    { school: '무신 파천창검', eNames: ['자전 뇌룡격', '화룡 파성참', '한빙 열공창', '비취 파사참'], mNames: ['만군 연격창', '건곤 일섬진', '질풍 쾌검세', '섬광 추격창', '천강 호신진'], tNames: ['뇌제 강림참', '업화 초토진', '빙옥 분쇄창', '무쌍 인력장', '쌍룡 합일격'] },
  ];
  const DEFENSE_SCHOOLS = [
    { school: '함진 철기병법', eNames: ['천둥 파성추', '업화 충격방패', '서리 중갑진', '독연 차단막'], mNames: ['창림 일제사', '지진 대충격', '돌격 강행군', '연쇄 철퇴격', '주군 근위진'], tNames: ['번개 반격장', '용암 분화벽', '설산 붕괴격', '철쇄 흡입진', '쌍중 파성타'] },
    { school: '태산 불괴방진', eNames: ['뇌광 금강패', '적염 수호벽', '현빙 철갑진', '흑무 방어막'], mNames: ['방패 산탄격', '대지 진동타', '선봉 강습진', '연환 방패타', '어전 철옹성'], tNames: ['천벌 역습진', '홍련 화성벽', '빙산 파열타', '중력 결박패', '복합 중장타'] },
  ];
  const SUPPORT_SCHOOLS = [
    { school: '봉추 연환기문', eNames: ['태평 뇌전부', '화룡 소각계', '빙정 봉인계', '오장 부식무'], mNames: ['칠성 분산계', '팔문 광역계', '질풍 속결계', '연환 전이계', '선회 방어진'], tNames: ['수뢰 공명법', '동남풍 대화계', '한빙 열파진', '기문 성운박', '환영 쌍생계'] },
    { school: '경국 현음비보', eNames: ['자전 현음파', '주작 화선무', '옥적 빙설곡', '취옥 향무진'], mNames: ['오음 산탄곡', '천향 확산무', '급조 변주곡', '공명 메아리', '수호 선율진'], tNames: ['낙뢰 합주곡', '불꽃 피날레', '얼음 결정파', '현혹 중력장', '거울 이중주'] },
    { school: '강동 수군육도', eNames: ['장강 뇌류선', '화선 기폭계', '한강 결빙파', '수독 안개진'], mNames: ['몽충 제사격', '대해일 확장', '순풍 급습선', '급류 연쇄탄', '누선 철벽진'], tNames: ['폭풍우 천벌', '적벽 화선폭', '유빙 파편우', '소용돌이 진', '쌍류 중첩파'] },
  ];
  const rolePool = roleCode === 1 ? DEFENSE_SCHOOLS : (roleCode === 2 ? SUPPORT_SCHOOLS : ATTACK_SCHOOLS);
  const th = rolePool[(sid * 5 + facId) % rolePool.length];

  return {
    treatiseTitle: `[${sName} 전용] ${th.school} · ${lay.name}`,
    prefMorphVal,
    elem: [
      { val: 0, reqLv: 1, icon: pickIco(0), xPct: lay.elemX[0], yPx: lay.elemY[0], name: `${shortName} 본연·${skName.slice(0, 5)}`, tag: `1단계 · ${elemStr} 고유 비전`, desc: `${sName} 고유의 [${skName}] (${elemStr}) 본연 전술과 상태이상을 순수하게 발휘합니다.` },
      { val: 1, reqLv: 5, icon: pickIco(1), xPct: lay.elemX[1], yPx: lay.elemY[1], name: `${shortName}·${th.eNames[0]}`, tag: '1단계 · Lv.5 [천뢰 오의 변전]', desc: `[${skName}]에 구천 뇌전을 주입합니다. [수몰] 적군 타격 시 연쇄 감전 폭발이 격발됩니다 (+적성 화력 +5%).` },
      { val: 2, reqLv: 5, icon: pickIco(2), xPct: lay.elemX[2], yPx: lay.elemY[2], name: `${shortName}·${th.eNames[1]}`, tag: '1단계 · Lv.5 [화계 오의 변전]', desc: `[${skName}]을 적벽 업화로 전환해 독무·화유 장판 위 적군을 연쇄 화염 대폭발로 소각합니다 (+적성 화력 +5%).` },
      { val: 3, reqLv: 5, icon: pickIco(3), xPct: lay.elemX[3], yPx: lay.elemY[3], name: `${shortName}·${th.eNames[2]}`, tag: '1단계 · Lv.5 [한빙 오의 변전]', desc: `[${skName}] 적중 시 극한의 서리 결정을 퍼뜨려 적군의 발을 얼리는 [빙결]을 부여합니다 (+적성 화력 +5%).` },
      { val: 4, reqLv: 5, icon: pickIco(4), xPct: lay.elemX[4], yPx: lay.elemY[4], name: `${shortName}·${th.eNames[3]}`, tag: '1단계 · Lv.5 [독무 오의 변전]', desc: `[${skName}] 궤적마다 가연성 비취 독안개를 깔아 지속 부식과 화계 대폭발 밑작업을 완성합니다.` },
    ],
    morph: [
      { val: 0, reqLv: 1,  icon: pickIco(5),  xPct: lay.morphX[0], yPx: lay.morphY[0], name: `${shortName} 정통 일격세`, tag: '2단계 · 집중 돌파 진형', desc: `패널티 없이 [${skName}]의 단발 집중 화력(100%)을 적장 급소에 그대로 꽂아 넣습니다.` },
      { val: 1, reqLv: 25, icon: pickIco(6),  xPct: lay.morphX[1], yPx: lay.morphY[1], name: `${th.mNames[0]}${prefMorphVal === 1 ? ' [천부특화]' : ''}`, tag: `2단계 · Lv.25 [+2갈래 확장]${prefMorphVal === 1 ? ' · 고유적성 무력+12%' : ''}`, desc: `[${skName}] 투사체를 +2갈래 부채꼴 탄막으로 확장합니다.${prefMorphVal === 1 ? ` (${sName} 천부 특화: 최종 무력 +12% 추가 증폭!)` : ''}` },
      { val: 2, reqLv: 25, icon: pickIco(7),  xPct: lay.morphX[2], yPx: lay.morphY[2], name: `${th.mNames[1]}${prefMorphVal === 2 ? ' [천부특화]' : ''}`, tag: `2단계 · Lv.25 [반경 +65%]${prefMorphVal === 2 ? ' · 고유적성 무력+12%' : ''}`, desc: `[${skName}]의 폭발·장판·충격파 범위를 +65% 넓혀 적 대군을 한 번에 제압합니다.${prefMorphVal === 2 ? ` (${sName} 천부 특화: 최종 무력 +12% 추가 증폭!)` : ''}` },
      { val: 3, reqLv: 25, icon: pickIco(8),  xPct: lay.morphX[3], yPx: lay.morphY[3], name: `${th.mNames[2]}${prefMorphVal === 3 ? ' [천부특화]' : ''}`, tag: `2단계 · Lv.25 [쿨타임 -35%]${prefMorphVal === 3 ? ' · 고유적성 무력+12%' : ''}`, desc: `[${skName}] 재사용 주기를 35% 단축해 전장을 쉴 새 없이 몰아칩니다.${prefMorphVal === 3 ? ` (${sName} 천부 특화: 최종 무력 +12% 추가 증폭!)` : ''}` },
      { val: 4, reqLv: 25, icon: pickIco(9),  xPct: lay.morphX[4], yPx: lay.morphY[4], name: `${th.mNames[3]}${prefMorphVal === 4 ? ' [천부특화]' : ''}`, tag: `2단계 · Lv.25 [연쇄도탄 +3]${prefMorphVal === 4 ? ' · 고유적성 무력+12%' : ''}`, desc: `[${skName}] 적중 시 주변 적병에게 최대 +3회 번개처럼 도탄 추격합니다.${prefMorphVal === 4 ? ` (${sName} 천부 특화: 최종 무력 +12% 추가 증폭!)` : ''}` },
      { val: 5, reqLv: 25, icon: pickIco(10), xPct: lay.morphX[5], yPx: lay.morphY[5], name: `${th.mNames[4]}${prefMorphVal === 5 ? ' [천부특화]' : ''}`, tag: `2단계 · Lv.25 [주군 호위선회]${prefMorphVal === 5 ? ' · 고유적성 무력+12%' : ''}`, desc: `[${skName}]을 주군 주위를 고속 공전하는 난공불락 호위 진법으로 개편합니다.${prefMorphVal === 5 ? ` (${sName} 천부 특화: 최종 무력 +12% 추가 증폭!)` : ''}` },
    ],
    trig: [
      { val: 0, reqLv: 1,  icon: pickIco(11), xPct: lay.trigX[0], yPx: lay.trigY[0], name: `${th.school} 기본결`, tag: '3단계 · 기본 운용', desc: '추가 오의 발동 없이 1·2단계 병법 조합의 순수 효율에 집중합니다.' },
      { val: 1, reqLv: 50, icon: pickIco(12), xPct: lay.trigX[1], yPx: lay.trigY[1], name: `${shortName}·${th.tNames[0]}`, tag: '3단계 · Lv.50 [수몰×천뢰 극의]', desc: `[수몰] 적군 타격 시 전이 반경 240% 확장 및 최대 6체 동시 천벌 낙뢰가 내리꽂힙니다!` },
      { val: 2, reqLv: 50, icon: pickIco(13), xPct: lay.trigX[2], yPx: lay.trigY[2], name: `${shortName}·${th.tNames[1]}`, tag: '3단계 · Lv.50 [독무×화계 극의]', desc: `독무·화유 위 적군 타격 시 ${sName} 전용 반경 135 연환 화염폭풍이 대폭발합니다!` },
      { val: 3, reqLv: 50, icon: pickIco(14), xPct: lay.trigX[3], yPx: lay.trigY[3], name: `${shortName}·${th.tNames[2]}`, tag: '3단계 · Lv.50 [빙결 파쇄 극의]', desc: `[빙결] 적군 타격 시 얼음을 산산조각내며 사방으로 한빙 칼날 6발을 2차 사출합니다!` },
      { val: 4, reqLv: 50, icon: pickIco(15), xPct: lay.trigX[4], yPx: lay.trigY[4], name: `${shortName}·${th.tNames[3]}`, tag: '3단계 · Lv.50 [기문 흡입 극의]', desc: `치명타 적중 시 기문 팔문금쇄 소용돌이를 열어 주변 대군을 한 점으로 강제 결박합니다!` },
      { val: 5, reqLv: 50, icon: pickIco(16), xPct: lay.trigX[5], yPx: lay.trigY[5], name: `${shortName}·${th.tNames[4]}`, tag: '3단계 · Lv.50 [무혼 2연속 합공]', desc: `${sName}의 무혼 분신이 동시에 현현하여 [${skName}]을 2연속 중첩 발동합니다!` },
    ],
  };
}

const GEAR_SLOTS = [
  { slot: 0, name: '주무기(신병)', icon: 'ui_12.png?v=13.1' },
  { slot: 1, name: '명갑(갑주)',   icon: 'ui_13.png?v=13.1' },
  { slot: 2, name: '비취옥패',     icon: 'ui_14.png?v=13.1' },
  { slot: 3, name: '병법보물',     icon: 'ui_15.png?v=13.1' },
  { slot: 4, name: '전국옥새',     icon: 'ui_10.png?v=13.1' },
];

const ZONE_META = [
  {
    z: 0, code: 'D', rec: 'Lv.1~15', loLv: 1, hiLv: 15, wx: 24, wy: 82,
    shortName: '거록 황건전장', packName: '황건 초빙첩', dangerLabel: '입문 · 황건봉기',
    conceptDesc: '누런 깃발이 뒤덮인 거록 들판. 황건적 본대와 천공장군 장각을 토벌하는 첫 출진지입니다.',
    title: 'D존 제1장 · 거록 황건전장', pool: [0,1,2,20,21,22,23,24,25,26,27,28,29],
  },
  {
    z: 1, code: 'C', rec: 'Lv.16~40', loLv: 16, hiLv: 40, wx: 76, wy: 83,
    shortName: '사수관·낙양성', packName: '낙양 제후첩', dangerLabel: '주의 · 화염황궁',
    conceptDesc: '불타는 낙양 황궁과 사수관 협곡. 서량 철기병과 화웅·동탁의 폭정을 격파하십시오.',
    title: 'C존 제2장 · 사수관·낙양성', pool: [3,4,5,30,31,32,33,34,36,37,38,39,40,41,42,35],
  },
  {
    z: 2, code: 'B', rec: 'Lv.41~75', loLv: 41, hiLv: 75, wx: 32, wy: 49,
    shortName: '호로관·관도', packName: '관도 명장첩', dangerLabel: '경계 · 설원관문',
    conceptDesc: '눈보라 치는 호로관과 관도 요새. 안량·원소의 하북 대군과 한빙 진형을 돌파하십시오.',
    title: 'B존 제3장 · 호로관·관도', pool: [6,7,8,43,44,45,46,47,48,49,50,52,51],
  },
  {
    z: 3, code: 'A', rec: 'Lv.76~110', loLv: 76, hiLv: 110, wx: 68, wy: 56,
    shortName: '장판파·적벽', packName: '적벽 영웅첩', dangerLabel: '위험 · 적벽화선',
    conceptDesc: '불타는 연환 전선과 장판교! 조인·하후연의 추격군과 화공 폭풍이 몰아치는 결전지!',
    title: 'A존 제4장 · 장판파·적벽', pool: [9,10,11,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67],
  },
  {
    z: 4, code: 'S', rec: 'Lv.111~145', loLv: 111, hiLv: 145, wx: 52, wy: 24,
    shortName: '합비·번성', packName: '번성 대장첩', dangerLabel: '고위험! 수공화성',
    conceptDesc: '수공과 화염이 교차하는 합비·번성 요새! 여몽·맹획의 정예 군단이 전장을 포위합니다!',
    title: 'S존 제5장 · 합비·번성', pool: [12,13,14,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83],
  },
  {
    z: 5, code: 'SR', rec: 'Lv.146~175', loLv: 146, hiLv: 175, wx: 18, wy: 21,
    shortName: '이릉·남만밀림', packName: '남만 신장첩', dangerLabel: '극위험!! 독무밀림',
    conceptDesc: '화염에 휩싸인 이릉 연영과 남만 독천 밀림! 육손의 화공진과 손견의 맹공이 쏟아집니다!',
    title: 'SR존 제6장 · 이릉·남만밀림', pool: [15,16,84,85,86,87,88,89,90,91,92,93,17],
  },
  {
    z: 6, code: 'SSR', rec: 'Lv.176~200', loLv: 176, hiLv: 200, wx: 84, wy: 18,
    shortName: '오장원 팔진도', packName: '오장원 무신첩', dangerLabel: '극악 · 오장원!!',
    conceptDesc: '별이 지는 오장원 팔괘 제단! 총사마 사마의와 천하무쌍 마신 여포가 강림하는 최후 결전지!',
    title: 'SSR존 제7장 · 오장원 팔진도', pool: [94,95,18,19,96,97,98,99],
  },
];

function getStageBossProfile(z, stage) {
  const st = Math.max(1, Math.min(20, Number(stage || 1)));
  if (z === 0) {
    const dTable = [
      null,
      [29, 100, '황건 선봉장 파재'], [25, 101, '신상장군 장만성'], [29, 102, '거록 철추장 정원지'], [25, 103, '인공장군 장량'], [29, 29, '지공장군 장보'],
      [25, 106, '창양 파성장 고승'], [29, 105, '적혈 쇄겸장 배원소'], [25, 108, '영천 철벽장 관해'], [29, 103, '황천 대법사 장량'], [25, 25, '천공장군 장각'],
      [29, 100, '황건 정예장 파재'], [25, 101, '독정 대수장 장만성'], [29, 102, '광종 쌍추장 정원지'], [25, 104, '황건 화극장 마원의'], [29, 29, '지공대장군 장보'],
      [25, 106, '거록 공성장 장연'], [29, 105, '태평 혈쇄장 하의'], [25, 103, '인공대법사 장량'], [29, 29, '황천 호법장 장보'], [25, 25, '천공장군 장각'],
    ];
    const [csid, vid, nm] = dTable[st] || dTable[20];
    return { catalogSid: csid, visualId: vid, name: nm };
  }
  const zoneCycles = {
    1: [[42,104,'서량 화극장 이각'], [35,105,'낙양 혈쇄장 곽사'], [42,106,'황궁 파성장 번조'], [42,42,'서량선봉 화웅'], [35,35,'폭군 태사 동탁']],
    2: [[47,107,'하북 흑창장 문추'], [51,108,'관도 빙벽장 고람'], [47,47,'하북맹장 안량'], [51,111,'오소 수비대장 순우경'], [51,51,'명문총수 원소']],
    3: [[55,109,'형주 수군도독 채모'], [67,110,'적벽 화노대장 장윤'], [55,55,'철벽대장군 조인'], [67,107,'장판 추격장 문빙'], [67,67,'정서장군 하후연']],
    4: [[80,111,'번성 총독 우금'], [83,112,'독골선주 타사대왕'], [80,80,'백의도강 여몽'], [83,113,'남만 야수왕 목록대왕'], [83,83,'남만대왕 맹획']],
    5: [[92,113,'만수제왕 목록대왕'], [17,112,'만독신관 타사대왕'], [92,92,'이릉대도독 육손'], [17,114,'비검 기문장 종회'], [17,17,'강동맹호 손견']],
    6: [[18,114,'천상 비검장 종회'], [96,115,'파촉 나선창 등애'], [18,18,'호로관 여포'], [96,96,'화신 축융부인'], [98,98,'오장원 총사마 사마의'], [99,99,'천하무쌍 마신 여포']],
  };
  if (z === 3 && st === 10) return { catalogSid: 55, visualId: 55, name: '철벽대장군 조인' };
  if (z === 3 && st === 20) return { catalogSid: 67, visualId: 67, name: '정서장군 하후연' };
  if (z === 6 && st === 10) return { catalogSid: 96, visualId: 96, name: '화신 축융부인' };
  if (z === 6 && st === 20) return { catalogSid: 99, visualId: 99, name: '천하무쌍 마신 여포' };
  const cyc = zoneCycles[z] || zoneCycles[1];
  const [csid, vid, nm] = cyc[(st - 1) % cyc.length];
  return { catalogSid: csid, visualId: vid, name: nm };
}

function getStageBossId(z, stage) {
  return getStageBossProfile(z, stage).visualId;
}

function computeBulkPackQty(tier) {
  const goldNow = Number(uiState?.gold || 0);
  const gemsNow = Number(uiState?.gems || 0);
  const maxAfford = tier === 0
    ? Math.floor(goldNow / 1800)
    : (tier === 1 ? Math.floor(goldNow / 4800) : Math.floor(gemsNow / 260));
  if (packBuyQtyMode === 0) {
    return Math.max(1, Math.min(200, maxAfford));
  }
  return packBuyQtyMode;
}

function resolveZoneIdx(val) {
  if (typeof val === 'number' && Number.isFinite(val)) return Math.min(6, Math.max(0, Math.floor(val)));
  const found = ZONE_META.findIndex((z) => z.code === String(val || 'D'));
  return found >= 0 ? found : 0;
}

function renderPackBulkSupplyWidget(showGoCardsBtn) {
  const curZ = resolveZoneIdx(uiState?.zone ?? uiState?.zoneCode);
  const hiZ  = resolveZoneIdx(uiState?.highZone);
  const upZ  = Math.min(6, hiZ + 1);
  const q0 = computeBulkPackQty(0);
  const q1 = computeBulkPackQty(1);
  const q2 = computeBulkPackQty(2);
  const can0 = (uiState?.gold || 0) >= 1800 * q0;
  const can1 = (uiState?.gold || 0) >= 4800 * q1;
  const can2 = (uiState?.gems || 0) >= 260 * q2;

  return `
    <div class="bottom-inspector" style="padding:9px 10px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;gap:4px;flex-wrap:wrap;">
        <span class="game-stroke" style="font-size:12.5px;color:#67e8f9;">시대별 봉인 등용첩 대량 보급소</span>
        <div style="display:flex;align-items:center;gap:4px;">
          <div class="pack-bulk-qty-bar">
            ${[
              { m: 1,  lbl: 'x1' },
              { m: 5,  lbl: 'x5' },
              { m: 10, lbl: 'x10' },
              { m: 0,  lbl: 'MAX' },
            ].map((opt) => `
              <button type="button" class="pack-bulk-pill ${packBuyQtyMode === opt.m ? 'active' : ''}" data-pack-qty="${opt.m}">${opt.lbl}</button>
            `).join('')}
          </div>
          ${showGoCardsBtn ? `
            <button type="button" id="btn-shop-go-cards" class="juicy-btn gem sm" style="padding:3px 7px;font-size:10px;white-space:nowrap;">
              개봉(${uiState?.totalCards || 0})
            </button>
          ` : ''}
        </div>
      </div>
      <div class="pack-supply-grid">
        <div class="pack-supply-card">
          <div class="pack-supply-art-wrap">
            <img src="./assets/cardpack_${curZ}.png?v=13.1" alt="" />
            <span class="pack-supply-cnt-tag">+${3 * q0}통</span>
          </div>
          <div class="game-stroke" style="font-size:11px;color:#f8fafc;">[${ZONE_META[curZ].code}존] 현재전역첩</div>
          <div style="font-size:9.5px;color:#94a3b8;">1회 3통 · x${q0}세트</div>
          <button type="button" class="juicy-btn ${can0 ? 'gold' : 'slate'} sm buy-ball-btn" data-bt="0" style="width:100%;padding:5px 3px;font-size:10.5px;">
            ${(1800 * q0).toLocaleString()} G
          </button>
        </div>

        <div class="pack-supply-card tier-mid">
          <div class="pack-supply-art-wrap">
            <img src="./assets/cardpack_${hiZ}.png?v=13.1" alt="" />
            <span class="pack-supply-cnt-tag">+${5 * q1}통</span>
          </div>
          <div class="game-stroke" style="font-size:11px;color:#bae6fd;">[${ZONE_META[hiZ].code}존] 해금정예첩</div>
          <div style="font-size:9.5px;color:#93c5fd;">1회 5통 · x${q1}세트</div>
          <button type="button" class="juicy-btn ${can1 ? 'blue' : 'slate'} sm buy-ball-btn" data-bt="1" style="width:100%;padding:5px 3px;font-size:10.5px;">
            ${(4800 * q1).toLocaleString()} G
          </button>
        </div>

        <div class="pack-supply-card tier-hi">
          <div class="pack-supply-art-wrap">
            <img src="./assets/cardpack_${upZ}.png?v=13.1" alt="" />
            <span class="pack-supply-cnt-tag" style="background:linear-gradient(90deg,#99221b,#b88635);border:1px solid #f3dca2;">+${4 * q2}통</span>
          </div>
          <div class="game-stroke" style="font-size:11px;color:#f5d0fe;">[${ZONE_META[upZ].code}존] 상위특선첩</div>
          <div style="font-size:9.5px;color:#e9d5ff;">1회 4통 · x${q2}세트</div>
          <button type="button" class="juicy-btn ${can2 ? 'gem' : 'slate'} sm buy-ball-btn" data-bt="2" style="width:100%;padding:5px 3px;font-size:10.5px;">
            ${(260 * q2).toLocaleString()} 보옥
          </button>
        </div>
      </div>
    </div>
  `;
}

function bindPackBulkSupplyEvents(body) {
  body.querySelectorAll('[data-pack-qty]').forEach((b) => {
    b.addEventListener('click', () => {
      packBuyQtyMode = Number(b.dataset.packQty);
      playSfx('click');
      renderFullPage();
    });
  });
  body.querySelector('#btn-shop-go-cards')?.addEventListener('click', () => {
    mapSubView = 'cards';
    switchTab('map');
  });
  body.querySelectorAll('.buy-ball-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bt = Number(btn.dataset.bt);
      const qty = computeBulkPackQty(bt);
      const prevCards = uiState.totalCards || 0;
      if (wasm.sim_buy_balls_bulk) {
        wasm.sim_buy_balls_bulk(bt, qty);
      } else {
        for (let i = 0; i < qty; i++) wasm.sim_buy_balls?.(bt);
      }
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
      const gained = Math.max(0, (uiState.totalCards || 0) - prevCards);
      if (gained > 0) {
        playSfx('capture_win');
        const pZone = bt === 2 ? Math.min(6, resolveZoneIdx(uiState.highZone) + 1) : (bt === 1 ? resolveZoneIdx(uiState.highZone) : resolveZoneIdx(uiState.zone ?? uiState.zoneCode));
        const zm = ZONE_META[pZone] || ZONE_META[0];
        showToast(`[${zm.code}존] ${zm.packName} +${gained}통 일괄 구매 완료! (총 ${uiState.totalCards}통 보유)`);
      } else {
        playSfx('click');
        showToast(bt === 2 ? '보옥이 부족하여 등용첩을 구매할 수 없습니다.' : '금화가 부족하여 등용첩을 구매할 수 없습니다.');
      }
    });
  });
}
function calcStageRecLv(z, stage) {
  const zm = ZONE_META[z] || ZONE_META[0];
  const ratio = Math.max(0, Math.min(1, (stage - 1) / 19));
  return Math.round(zm.loLv + (zm.hiLv - zm.loLv) * ratio);
}

function calcStageDifficultyInfo(recLv, playerLv, zoneIdx) {
  const diff = recLv - (playerLv || 1);
  if (diff >= 18 || (zoneIdx >= 6 && diff > 4)) {
    return { tag: '극악 · 일기당천!!', color: '#fb7185', desc: '압도적 대군! 고성급 무장 승급과 무신 신병 연성이 필수입니다!' };
  }
  if (diff >= 6) {
    return { tag: '고위험 격전지!', color: '#f97316', desc: '적장 필살기 예고 장판 회피(극한 회피)와 금낭묘계 조합에 집중하십시오!' };
  }
  if (diff >= -6) {
    return { tag: '적정 백병전', color: '#fde047', desc: '현재 군세에 걸맞은 박진감 넘치는 일기당천 무쌍 구간입니다.' };
  }
  return { tag: '파죽지세 평정', color: '#4ade80', desc: '쾌속 진군 구간! 적장을 단숨에 베고 무장 등용첩을 확보하십시오!' };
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
  { lv: 5,   label: 'Lv.5 무쌍기·원소계책' },
  { lv: 10,  label: 'Lv.10 좌익 부장 해금' },
  { lv: 20,  label: 'Lv.20 3부장 완전체' },
  { lv: 25,  label: 'Lv.25 진형기전 병법' },
  { lv: 30,  label: 'Lv.30 마신 토벌전' },
  { lv: 50,  label: 'Lv.50 팔진 오의비전' },
  { lv: 80,  label: 'Lv.80 합동비기 결의' },
  { lv: 200, label: 'Lv.200 천하통일 패황' },
];

const PAGE_HEADERS = {
  classes: { title: '주군 · 무예', icon: './assets/dk_ico_hero.png?v=13.1' },
  pets:    { title: '부장 · 팔진도', icon: './assets/dk_ico_pet.png?v=13.1' },
  map:     { title: '중원지도 · 등용', icon: './assets/dk_ico_map.png?v=13.1' },
  gear:    { title: '신병 · 행낭', icon: './assets/dk_ico_bag.png?v=13.1' },
  pokedex: { title: '무장열전 · 교역', icon: './assets/dk_ico_dex.png?v=13.1' },
  shop:    { title: '군수상점 · 군령', icon: './assets/dk_ico_shop_gold.png?v=13.1' },
};

// ===== [v11.1] 스튜디오 폴리(CC0 Real Foley + TangoFlux 44.1kHz Stereo) & Wwise급 다성부/더킹 WebAudio 사운드 엔진 =====
let sfxEnabled = true;
let bgmEnabled = true;
let audioCtx = null;
let masterCompressor = null;
let hallConvolver = null;
let hallWetGain = null;
let audioUnlocked = false;
let sfxDecodeStarted = false;
let activeSfxVoices = 0;
let hitRoundRobin = 0;
let critRoundRobin = 0;
let bgmDuckUntilMs = 0;
let gemStreak = 0;
let lastGemChimeAt = 0;
const sfxLastPlayedAt = {};

const GEM_WARM_RATES = [0.92, 0.98, 1.04, 1.10, 1.16, 1.22];

const STUDIO_SFX_FILES = {
  war_horn:      './assets/audio/sfx_war_horn.mp3?v=13.1',
  musou_ult:     './assets/audio/sfx_musou_ult.mp3?v=13.1',
  blade_hit:     './assets/audio/sfx_blade_hit.mp3?v=13.1',
  blade_hit_2:   './assets/audio/sfx_blade_hit_2.mp3?v=13.1',
  blade_hit_3:   './assets/audio/sfx_blade_hit_3.mp3?v=13.1',
  heavy_crit:    './assets/audio/sfx_heavy_crit.mp3?v=13.1',
  heavy_crit_2:  './assets/audio/sfx_heavy_crit_2.mp3?v=13.1',
  bow_shot:      './assets/audio/sfx_bow_shot.mp3?v=13.1',
  fire_blast:    './assets/audio/sfx_fire_blast.mp3?v=13.1',
  thunder_bolt:  './assets/audio/sfx_thunder_bolt.mp3?v=13.1',
  ice_shatter:   './assets/audio/sfx_ice_shatter.mp3?v=13.1',
  water_surge:   './assets/audio/sfx_water_surge.mp3?v=13.1',
  boss_slam:     './assets/audio/sfx_boss_slam.mp3?v=13.1',
  war_drum:      './assets/audio/sfx_war_drum.mp3?v=13.1',
  dodge_wind:    './assets/audio/sfx_dodge_wind.mp3?v=13.1',
  gacha_incense: './assets/audio/sfx_gacha_incense.mp3?v=13.1',
  gacha_jackpot: './assets/audio/sfx_gacha_jackpot.mp3?v=13.1',
  stage_victory: './assets/audio/sfx_stage_victory.mp3?v=13.1',
  seal_equip:    './assets/audio/sfx_seal_equip.mp3?v=13.1',
  gem_jade:      './assets/audio/sfx_gem_jade.mp3?v=13.1',
  ui_click:      './assets/audio/sfx_ui_click.mp3?v=13.1',
  ui_scroll:     './assets/audio/sfx_ui_scroll.mp3?v=13.1',
};
const sfxRawBytes = {};
const sfxBuffers = {};

// 페이지 로드 즉시 22종 스튜디오 효과음 바이트를 선행 캐싱 (첫 터치 즉시 0-지연 디코딩, 전자 비프음 폴백 완전 폐기!)
for (const [key, url] of Object.entries(STUDIO_SFX_FILES)) {
  fetch(url)
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
    .then((ab) => {
      sfxRawBytes[key] = ab;
      if (audioCtx && !sfxBuffers[key]) {
        audioCtx.decodeAudioData(ab.slice(0)).then((dec) => { sfxBuffers[key] = dec; }).catch(() => {});
      }
    })
    .catch(() => {});
}

const BGM_TRACK_URLS = {
  lobby:  './assets/audio/bgm_lobby.mp3?v=13.1',
  battle: './assets/audio/bgm_battle.mp3?v=13.1',
  boss:   './assets/audio/bgm_boss.mp3?v=13.1',
};
const bgmAudios = {};
const BGM_TARGET_VOL = { lobby: 0.42, battle: 0.44, boss: 0.48 };
let activeBgmKey = null;

function createWarmPavilionImpulse(ac) {
  // 고역 치찰음(백색소음 치이익 현상)을 원천 배제한 0.42초 목조 누각 초기반사 임펄스
  const sr = ac.sampleRate || 44100;
  const len = Math.floor(sr * 0.42);
  const buf = ac.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    let s = ch === 0 ? 13579 : 24680;
    let lp = 0;
    for (let i = 0; i < len; i++) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const white = (s / 2147483648.0) - 1.0;
      // 1차 저역통과 필터로 고역 노이즈를 88% 감쇠해 따뜻한 목조 공간감만 남김
      lp = lp * 0.84 + white * 0.16;
      const env = Math.pow(1.0 - i / len, 3.6);
      data[i] = lp * env * 0.35;
    }
  }
  return buf;
}

function ensureAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
    masterCompressor = audioCtx.createDynamicsCompressor();
    masterCompressor.threshold.setValueAtTime(-12, audioCtx.currentTime);
    masterCompressor.knee.setValueAtTime(14, audioCtx.currentTime);
    masterCompressor.ratio.setValueAtTime(3.2, audioCtx.currentTime);
    masterCompressor.attack.setValueAtTime(0.006, audioCtx.currentTime);
    masterCompressor.release.setValueAtTime(0.16, audioCtx.currentTime);
    masterCompressor.connect(audioCtx.destination);

    try {
      hallConvolver = audioCtx.createConvolver();
      hallConvolver.buffer = createWarmPavilionImpulse(audioCtx);
      const hallToneFilter = audioCtx.createBiquadFilter();
      hallToneFilter.type = 'lowpass';
      hallToneFilter.frequency.setValueAtTime(2100, audioCtx.currentTime);
      hallWetGain = audioCtx.createGain();
      hallWetGain.gain.setValueAtTime(0.14, audioCtx.currentTime);
      hallConvolver.connect(hallToneFilter);
      hallToneFilter.connect(hallWetGain);
      hallWetGain.connect(masterCompressor);
    } catch (_) {
      hallConvolver = null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  if (!sfxDecodeStarted) {
    sfxDecodeStarted = true;
    for (const [key, url] of Object.entries(STUDIO_SFX_FILES)) {
      if (sfxBuffers[key]) continue;
      const raw = sfxRawBytes[key];
      if (raw) {
        audioCtx.decodeAudioData(raw.slice(0)).then((dec) => { sfxBuffers[key] = dec; }).catch(() => {});
      } else {
        fetch(url)
          .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
          .then((ab) => audioCtx.decodeAudioData(ab))
          .then((decoded) => { sfxBuffers[key] = decoded; })
          .catch(() => {});
      }
    }
  }
  return audioCtx;
}

function canPlaySfxCooldown(tag, minIntervalMs) {
  const now = performance.now();
  if (now - (sfxLastPlayedAt[tag] || 0) < minIntervalMs) return false;
  sfxLastPlayedAt[tag] = now;
  return true;
}

function playStudioBuffer(bufKey, vol = 0.55, rate = 1.0, pan = 0.0, wetSend = 0.0, isCombatVoice = false) {
  const buf = sfxBuffers[bufKey];
  if (!buf || !audioCtx || !masterCompressor) return false;
  if (isCombatVoice && activeSfxVoices >= 6) return false;
  try {
    const now = audioCtx.currentTime;
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.setValueAtTime(Math.max(0.72, Math.min(1.38, rate)), now);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(vol, now);

    let lastNode = gain;
    src.connect(gain);
    if (typeof audioCtx.createStereoPanner === 'function' && Math.abs(pan) > 0.02) {
      const panner = audioCtx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-0.78, Math.min(0.78, pan)), now);
      gain.connect(panner);
      lastNode = panner;
    }
    lastNode.connect(masterCompressor);
    if (hallConvolver && wetSend > 0.01) {
      const sendG = audioCtx.createGain();
      sendG.gain.setValueAtTime(vol * wetSend, now);
      gain.connect(sendG);
      sendG.connect(hallConvolver);
    }
    if (isCombatVoice) {
      activeSfxVoices++;
      src.onended = () => { activeSfxVoices = Math.max(0, activeSfxVoices - 1); };
    }
    src.start(now);
    return true;
  } catch (_) {
    return false;
  }
}

function playGemChime() {
  if (!sfxEnabled) return;
  try {
    ensureAudioCtx();
    const nowMs = performance.now();
    // 145ms 간격 제한 + 온화한 저배율(0.92~1.22x) 하프/옥패 울림으로 귀 피로도 0%!
    if (nowMs - lastGemChimeAt < 145) return;
    if (nowMs - lastGemChimeAt < 720) {
      gemStreak = Math.min(GEM_WARM_RATES.length - 1, gemStreak + 1);
    } else {
      gemStreak = 0;
    }
    lastGemChimeAt = nowMs;
    playStudioBuffer('gem_jade', 0.19, GEM_WARM_RATES[gemStreak], (Math.random() - 0.5) * 0.24, 0.0, true);
  } catch (_) {}
}

function playSfx(kind, pan = 0) {
  if (!sfxEnabled) return;
  try {
    ensureAudioCtx();
    const jitter = 0.95 + Math.random() * 0.10;

    if (kind === 'ult') {
      if (!canPlaySfxCooldown('ult', 320)) return;
      bgmDuckUntilMs = performance.now() + 1350;
      playStudioBuffer('musou_ult', 0.78, 0.98 + Math.random() * 0.04, 0, 0.16, false);
    } else if (kind === 'equip_epic') {
      if (!canPlaySfxCooldown('equip', 90)) return;
      playStudioBuffer('seal_equip', 0.64, 0.97 + Math.random() * 0.06, 0, 0.0, false);
    } else if (kind === 'dodge') {
      if (!canPlaySfxCooldown('dodge', 120)) return;
      playStudioBuffer('dodge_wind', 0.52, jitter, pan, 0.0, true);
    } else if (kind === 'boss_siren') {
      if (!canPlaySfxCooldown('boss_siren', 900)) return;
      bgmDuckUntilMs = performance.now() + 1650;
      playStudioBuffer('war_horn', 0.80, 1.0, 0, 0.18, false);
    } else if (kind === 'boss_warn') {
      if (!canPlaySfxCooldown('boss_warn', 800)) return;
      playStudioBuffer('war_drum', 0.66, 0.94, 0, 0.08, false);
    } else if (kind === 'boss_slam') {
      if (!canPlaySfxCooldown('boss_slam', 540)) return;
      playStudioBuffer('boss_slam', 0.64, 0.94 + Math.random() * 0.10, pan, 0.08, true);
    } else if (kind === 'jackpot_fanfare') {
      if (!canPlaySfxCooldown('jackpot', 400)) return;
      bgmDuckUntilMs = performance.now() + 1450;
      playStudioBuffer('gacha_jackpot', 0.78, 1.0, 0, 0.16, false);
    } else if (kind === 'stage_victory' || kind === 'capture_win') {
      if (!canPlaySfxCooldown('victory', 350)) return;
      bgmDuckUntilMs = performance.now() + 1100;
      playStudioBuffer('stage_victory', 0.70, 1.0, 0, 0.12, false);
    } else if (kind === 'gacha_stage1' || kind === 'draft') {
      if (!canPlaySfxCooldown('incense', 240)) return;
      playStudioBuffer('gacha_incense', 0.58, kind === 'draft' ? 1.04 : 1.0, 0, 0.10, false);
    } else if (kind === 'merge' || kind === 'levelup') {
      if (!canPlaySfxCooldown('levelup', 160)) return;
      playStudioBuffer(kind === 'levelup' ? 'gacha_incense' : 'seal_equip', 0.52, kind === 'levelup' ? 1.06 : 1.02, 0, 0.06, false);
    } else if (kind === 'battle_start' || kind === 'heartbeat') {
      if (!canPlaySfxCooldown('drum', 220)) return;
      playStudioBuffer('war_drum', 0.62, 0.96 + Math.random() * 0.06, 0, 0.06, false);
    } else if (kind === 'fire') {
      if (!canPlaySfxCooldown('fire', 340)) return;
      playStudioBuffer('fire_blast', 0.44, jitter, pan, 0.0, true);
    } else if (kind === 'thunder') {
      if (!canPlaySfxCooldown('thunder', 360)) return;
      playStudioBuffer('thunder_bolt', 0.44, jitter, pan, 0.0, true);
    } else if (kind === 'ice') {
      if (!canPlaySfxCooldown('ice', 360)) return;
      playStudioBuffer('ice_shatter', 0.42, jitter, pan, 0.0, true);
    } else if (kind === 'water') {
      if (!canPlaySfxCooldown('water', 380)) return;
      playStudioBuffer('water_surge', 0.42, jitter, pan, 0.0, true);
    } else if (kind === 'crit') {
      if (!canPlaySfxCooldown('crit', 118)) return;
      critRoundRobin = (critRoundRobin + 1) % 2;
      const bKey = critRoundRobin === 0 ? 'heavy_crit' : 'heavy_crit_2';
      playStudioBuffer(bKey, 0.48, 0.94 + Math.random() * 0.11, pan, 0.0, true);
    } else if (kind === 'hit') {
      if (!canPlaySfxCooldown('hit', 92)) return;
      hitRoundRobin = (hitRoundRobin + 1) % 3;
      let bKey = hitRoundRobin === 0 ? 'blade_hit' : (hitRoundRobin === 1 ? 'blade_hit_2' : 'blade_hit_3');
      if (uiState?.playerClass === 4 && hitRoundRobin === 2) bKey = 'bow_shot';
      playStudioBuffer(bKey, 0.34, 0.93 + Math.random() * 0.13, pan, 0.0, true);
    } else if (kind === 'scroll') {
      if (!canPlaySfxCooldown('scroll', 85)) return;
      playStudioBuffer('ui_scroll', 0.34, 0.97 + Math.random() * 0.06, 0, 0.0, false);
    } else if (kind === 'click') {
      if (!canPlaySfxCooldown('click', 42)) return;
      playStudioBuffer('ui_click', 0.26, 0.96 + Math.random() * 0.08, 0, 0.0, false);
    }
  } catch (_) {}
}

function getBgmAudio(key) {
  if (!bgmAudios[key]) {
    const a = new Audio(BGM_TRACK_URLS[key]);
    a.loop = true;
    a.preload = 'auto';
    a.volume = 0;
    bgmAudios[key] = a;
  }
  return bgmAudios[key];
}

function resolveDesiredBgmKey() {
  if (!bgmEnabled || !uiState?.charCreated) return null;
  if (currentTab !== 'battle') return 'lobby';
  const m = uiState.mode || 0;
  const isBossSituation =
    m === 1 ||
    m === 3 ||
    Boolean(uiState.bossHud?.isBoss) ||
    (uiState.bossWarnTimer || 0) > 0.04 ||
    (m === 7 && (uiState.tower?.floor || 1) >= 10);
  return isBossSituation ? 'boss' : 'battle';
}

function updateBgmLoop() {
  const lbl = document.getElementById('lbl-bgm');
  const btn = document.getElementById('btn-bgm');
  if (lbl) lbl.textContent = bgmEnabled ? 'BGM ON' : 'BGM OFF';
  if (btn) btn.classList.toggle('active-sys', bgmEnabled);

  const desired = resolveDesiredBgmKey();
  activeBgmKey = desired;
  if (!audioUnlocked) return;

  for (const key of ['lobby', 'battle', 'boss']) {
    const aud = bgmAudios[key];
    if (key === desired) {
      const targetAud = getBgmAudio(key);
      if (targetAud.paused) {
        targetAud.play().catch(() => {});
      }
    } else if (aud && !aud.paused && aud.volume <= 0.02) {
      aud.pause();
    }
  }
}

setInterval(() => {
  const desired = resolveDesiredBgmKey();
  if (desired !== activeBgmKey) {
    activeBgmKey = desired;
    if (audioUnlocked && desired) {
      const targetAud = getBgmAudio(desired);
      if (targetAud.paused) targetAud.play().catch(() => {});
    }
  }
  const isDucked = performance.now() < bgmDuckUntilMs;
  for (const key of ['lobby', 'battle', 'boss']) {
    const aud = bgmAudios[key];
    if (!aud) continue;
    const baseGoal = (bgmEnabled && audioUnlocked && key === activeBgmKey) ? (BGM_TARGET_VOL[key] || 0.44) : 0;
    const goal = isDucked ? baseGoal * 0.56 : baseGoal;
    const diff = goal - aud.volume;
    if (Math.abs(diff) > 0.015) {
      aud.volume = Math.max(0, Math.min(1, aud.volume + Math.sign(diff) * 0.045));
    } else {
      aud.volume = goal;
      if (goal === 0 && !aud.paused) aud.pause();
    }
  }
}, 90);

function unlockStudioAudioOnce() {
  if (audioUnlocked) return;
  audioUnlocked = true;
  try { ensureAudioCtx(); } catch (_) {}
  updateBgmLoop();
}
window.addEventListener('pointerdown', unlockStudioAudioOnce, { passive: true });
window.addEventListener('keydown', unlockStudioAudioOnce, { passive: true });

// ===== 270+종 수묵 금박 무쌍풍 2D 스프라이트 & 8종 삼국 전장 바이옴 타일 프리로드 =====
function loadImg(src) {
  const im = new Image();
  im.src = src;
  return im;
}

const tileImg = loadImg('./assets/arena_tile.jpg?v=13.1');
let tilePattern = null;
tileImg.onload = () => {
  const off = document.createElement('canvas');
  off.width = 256;
  off.height = 256;
  const octx = off.getContext('2d');
  octx.filter = 'saturate(1.02) brightness(0.86) contrast(1.05)';
  octx.drawImage(tileImg, 0, 0, 256, 256);
  octx.filter = 'none';
  octx.fillStyle = 'rgba(10, 12, 16, 0.14)';
  octx.fillRect(0, 0, 256, 256);
  tilePattern = off;
};

const biomeCanvases = Array(8).fill(null);
const biomeCtxPatterns = Array(8).fill(null);
const biomeImages = Array.from({ length: 8 }, (_, i) => {
  const im = loadImg(`./assets/biome_${i}.jpg?v=13.1`);
  im.onload = () => {
    const off = document.createElement('canvas');
    off.width = 256;
    off.height = 256;
    const octx = off.getContext('2d');
    // [v10.0 수묵 금박 전장 바닥] 삼국 고전장 황토·석판·적벽 갑판 톤을 유지하면서 무장 실루엣 대비 확보
    octx.filter = 'saturate(1.02) brightness(0.86) contrast(1.05)';
    octx.drawImage(im, 0, 0, 256, 256);
    octx.filter = 'none';
    octx.fillStyle = 'rgba(10, 12, 16, 0.14)';
    octx.fillRect(0, 0, 256, 256);
    biomeCanvases[i] = off;
    biomeCtxPatterns[i] = null;
  };
  return im;
});
const shopImages      = Array.from({ length: 16 }, (_, i) => loadImg(`./assets/shop_${i}.png?v=13.1`));
const classImages     = Array.from({ length: 5 }, (_, i) => loadImg(`./assets/class_${i}.png?v=13.1`));
const heroAnimImages  = Array.from({ length: 5 }, (_, c) => Array.from({ length: 16 }, (__, f) => loadImg(`./assets/hero_${c}_${f}.png?v=13.1`)));
const classProjImages = Array.from({ length: 16 }, (_, i) => loadImg(`./assets/cproj_${i}.png?v=13.1`));
const mobFxImages     = Array.from({ length: 16 }, (_, i) => loadImg(`./assets/mobfx_${i}.png?v=13.1`));
const cutinImages     = Array.from({ length: 5 }, (_, i) => loadImg(`./assets/cutin_${i}.jpg?v=13.1`));
const petImages       = Array.from({ length: 100 }, (_, i) => loadImg(`./assets/pet_${i}.png?v=13.1`));
const cardPackImages  = Array.from({ length: 7 }, (_, i) => loadImg(`./assets/cardpack_${i}.png?v=13.1`));
const stoneImages     = Array.from({ length: 5 }, (_, i) => loadImg(`./assets/stone_${i}.png?v=13.1`));
const roadBgImages    = Array.from({ length: 7 }, (_, i) => loadImg(`./assets/road_bg_${i}.jpg?v=13.1`));
const worldMapPreload = loadImg('./assets/world_map_v7.jpg?v=13.1');
const shrinePreload   = loadImg('./assets/gacha_shrine_bg.jpg?v=13.1');
const fieldImages     = Array.from({ length: 10 }, (_, i) => loadImg(`./assets/field_${i}.png?v=13.1`));
const vfxImages       = Array.from({ length: 12 }, (_, i) => loadImg(`./assets/vfx_${i}.png?v=13.1`));
const hdVfxImages     = Array.from({ length: 16 }, (_, i) => loadImg(`./assets/hd_vfx_${i}.png?v=13.1`));
const zoneImages      = Array.from({ length: 9 }, (_, i) => loadImg(`./assets/zone_${i}.png?v=13.1`));
const dnaImages       = Array.from({ length: 20 }, (_, i) => loadImg(`./assets/dna_${i}.png?v=13.1`));
const uiImages        = Array.from({ length: 16 }, (_, i) => loadImg(`./assets/ui_${i}.png?v=13.1`));
const kitImages       = Array.from({ length: 9 }, (_, i) => loadImg(`./assets/kit_${i}.png?v=13.1`));
// 6프레임 연속 시퀀스 스킬 플립북 & 지면 데칼·단상 프리로드
const vfxSeqFireImg       = loadImg('./assets/vfx_seq_fire.png?v=13.1');
const vfxSeqWaterImg      = loadImg('./assets/vfx_seq_water.png?v=13.1');
const vfxSeqIceImg        = loadImg('./assets/vfx_seq_ice.png?v=13.1');
const vfxSeqThunderImg    = loadImg('./assets/vfx_seq_thunder.png?v=13.1');
const vfxSeqVoidImg       = loadImg('./assets/vfx_seq_void.png?v=13.1');
const vfxSeqChiImg        = loadImg('./assets/vfx_seq_chi.png?v=13.1');
const vfxSeqSlashImg      = loadImg('./assets/vfx_seq_slash.png?v=13.1');
const vfxSeqEmeraldImg    = loadImg('./assets/vfx_seq_emerald.png?v=13.1');
const vfxSeqSkyboltImg    = loadImg('./assets/vfx_seq_skybolt.png?v=13.1');
const dkJadeRimImg        = loadImg('./assets/dk_vfx_jade_rim.png?v=13.1');
const dkTelegraphRimImg   = loadImg('./assets/dk_vfx_telegraph_rim.png?v=13.1');
const dkTelegraphLaneImg  = loadImg('./assets/dk_vfx_telegraph_lane.png?v=13.1');
const dkLotusStageImg     = loadImg('./assets/dk_lotus_stage.png?v=13.1');
const dkSpotlightImg      = loadImg('./assets/dk_spotlight.png?v=13.1');
const dkSilhouetteImg     = loadImg('./assets/dk_silhouette.png?v=13.1');
const actorShadowImg      = loadImg('./assets/actor_shadow.png?v=13.1');
// 4막 생애주기 부장 전용 2.5D 입체 장판 6종
const zoneSeqWaterImg     = loadImg('./assets/zone_seq_water.png?v=13.1');
const zoneSeqPoisonImg    = loadImg('./assets/zone_seq_poison.png?v=13.1');
const zoneSeqOilImg       = loadImg('./assets/zone_seq_oil.png?v=13.1');
const zoneSeqMagmaImg     = loadImg('./assets/zone_seq_magma.png?v=13.1');
const zoneSeqVoidImg      = loadImg('./assets/zone_seq_void.png?v=13.1');
const zoneSeqFrostImg     = loadImg('./assets/zone_seq_frost.png?v=13.1');
const zoneSeqSheets = [
  zoneSeqWaterImg,
  zoneSeqPoisonImg,
  zoneSeqOilImg,
  zoneSeqMagmaImg,
  zoneSeqVoidImg,
  zoneSeqFrostImg,
];
// 동행 부장 전용 원소 투사체 7종 + 비도탄막 + 무절단 창끝 레이저·천뢰 아크
const projSeqFireImg      = loadImg('./assets/proj_seq_fire.png?v=13.1');
const projSeqWaterImg     = loadImg('./assets/proj_seq_water.png?v=13.1');
const projSeqPoisonImg    = loadImg('./assets/proj_seq_poison.png?v=13.1');
const projSeqThunderImg   = loadImg('./assets/proj_seq_thunder.png?v=13.1');
const projSeqChiImg       = loadImg('./assets/proj_seq_chi.png?v=13.1');
const projSeqIceImg       = loadImg('./assets/proj_seq_ice.png?v=13.1');
const projSeqVoidImg      = loadImg('./assets/proj_seq_void.png?v=13.1');
const projSeqElemMap = [
  projSeqChiImg,
  projSeqWaterImg,
  projSeqThunderImg,
  projSeqPoisonImg,
  projSeqFireImg,
  projSeqIceImg,
  projSeqVoidImg,
];
const beamSeqArcImg       = loadImg('./assets/beam_seq_arc.png?v=13.1');
const beamSeqLaserImg     = loadImg('./assets/beam_seq_laser.png?v=13.1');
const petSeqThornImg      = loadImg('./assets/pet_seq_thorn.png?v=13.1');

// 주군 5병과 전용 투사체 5종 & 전용 무쌍 각성기 5종 & 호위 진막 버프 시트
const heroProjSheets      = Array.from({ length: 5 }, (_, i) => loadImg(`./assets/hero_proj_${i}.png?v=13.1`));
const heroUltSheets       = Array.from({ length: 5 }, (_, i) => loadImg(`./assets/hero_ult_${i}.png?v=13.1`));
const buffSeqAegisImg     = loadImg('./assets/buff_seq_aegis.png?v=13.1');

// 적군 총대장 거대 보스 전용 512px 원화 32종 (기존 16종 + 스테이지 고유 수호장 16종 = 연속 중복 0건!)
const BOSS_HD_IDS = [
  17, 18, 25, 29, 35, 42, 47, 51, 55, 67, 80, 83, 92, 96, 98, 99,
  100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115,
];
const BOSS_HD_SET = new Set(BOSS_HD_IDS);
const bossHdImages = {};
for (const bId of BOSS_HD_IDS) {
  bossHdImages[bId] = loadImg(`./assets/boss_hd_${bId}.png?v=13.1`);
}
// [v12.1] 5단계 전포 진화 파츠(세공 등깃·봉황관·청룡아우라·어검·주작날개·화염법륜·대장군망토) & 8프레임 3D 한혈천마 스트립!
const mountSteedStripImg      = loadImg('./assets/mount_steed_8f.png?v=13.1');
const mountSteedFrontStripImg = loadImg('./assets/mount_steed_front_8f.png?v=13.1');
const skinPartImages          = Array.from({ length: 7 }, (_, i) => loadImg(`./assets/skin_part_${i}.png?v=13.1`));
const tacticIconImages        = Array.from({ length: 24 }, (_, i) => loadImg(`./assets/tactic_ico_${i}.png?v=13.1`));
const bossProjSeqImg      = loadImg('./assets/boss_proj_seq.png?v=13.1');
const bossBeamSeqImg      = loadImg('./assets/boss_beam_seq.png?v=13.1');
const bossSlamSheets = [
  loadImg('./assets/boss_slam_water.png?v=13.1'),
  loadImg('./assets/boss_slam_nature.png?v=13.1'),
  loadImg('./assets/boss_slam_frost.png?v=13.1'),
  loadImg('./assets/boss_slam_storm.png?v=13.1'),
  loadImg('./assets/boss_slam_inferno.png?v=13.1'),
  loadImg('./assets/boss_slam_abyss.png?v=13.1'),
];

// 삼국 전장 적군 병종 전용 원화 32종 + 전용 화시·충격파 시트
const mobWildImages       = Array.from({ length: 32 }, (_, i) => loadImg(`./assets/mob_wild_${i}.png?v=13.1`));
const mobProjSeqImg       = loadImg('./assets/mob_proj_seq.png?v=13.1');
const mobHitSeqImg        = loadImg('./assets/mob_hit_seq.png?v=13.1');
const WILD_MOB_NAMES = [
  '황건 단검보졸', '황건 창기병', '황건 방패역사', '태평도 부적술사',
  '동탁군 곡도병', '서량 돌격기병', '낙양 중갑보병', '이각군 독화궁수',
  '원소군 철갑창병', '하북 백마기병', '안량군 대도무사', '업성 연노사수',
  '조조군 청주정병', '호표기 중장기병', '허창 철퇴역사', '위군 화시궁수',
  '강동 수군검병', '동오 화선투척병', '여몽군 몽충창병', '적벽 연환노수',
  '남만 등갑전사', '맹획군 상병기수', '독천 맹독취관병', '축융 화염무녀',
  '사마군 현갑사병', '오장원 기문술사', '청동 목우전차병', '사령 주술음양사',
  '정예 선봉교위', '군량 수송치중병', '무신전 금위대장', '오장원 팔진수호장',
];
const gachaAltarChestImg   = loadImg('./assets/gacha_altar_chest.png?v=13.1');
const gachaJackpotCrestImg = loadImg('./assets/gacha_jackpot_crest.png?v=13.1');
const towerEmblemImg       = loadImg('./assets/tower_emblem.png?v=13.1');
const dkIcoTowerImg        = loadImg('./assets/dk_ico_tower.png?v=13.1');

// ===== 전역 UI 상태 (v10.0 삼국 무쌍록 정식 에디션 — V8_SAVE 100% 호환) =====
const SAVE_KEY = 'pet_rpg_v8_official_save';
const RANDOM_HERO_NAMES = [
  '운장청룡', '자룡백룡', '와룡선생', '강동주랑',
  '봉선무신', '맹덕패왕', '경국초선', '서량금마',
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

let lastGoldDeltaAt = 0;
let activeGoldDeltaEl = null;
let activeGoldDeltaSum = 0;
let activeGoldRemoveTimer = null;
let goldBumpTimer = null;

function spawnTopHudResourceDelta(kind, amount) {
  if (!amount || amount <= 0) return;
  const isGold = kind === 'gold';
  const wrap = document.getElementById(isGold ? 'hud-gold-deltas' : 'hud-stone-deltas');
  const pill = document.getElementById(isGold ? 'pill-open-shop-gold' : 'pill-stone-stat');
  if (pill) {
    pill.classList.add('res-bump');
    if (isGold) {
      if (goldBumpTimer) clearTimeout(goldBumpTimer);
      goldBumpTimer = setTimeout(() => pill.classList.remove('res-bump'), 210);
    } else {
      setTimeout(() => pill.classList.remove('res-bump'), 210);
    }
  }
  if (!wrap || currentTab !== 'battle') return;

  const now = performance.now();
  // 420ms 이내 연속 금화 획득은 상단 활성 +칩 숫자를 경쾌하게 누적 갱신하며 유지 시간을 연장!
  if (isGold && activeGoldDeltaEl && activeGoldDeltaEl.isConnected && (now - lastGoldDeltaAt) < 420) {
    lastGoldDeltaAt = now;
    activeGoldDeltaSum += amount;
    activeGoldDeltaEl.textContent = `+${activeGoldDeltaSum.toLocaleString()}G`;
    activeGoldDeltaEl.style.animation = 'none';
    void activeGoldDeltaEl.offsetWidth;
    activeGoldDeltaEl.style.animation = '';
    if (activeGoldRemoveTimer) clearTimeout(activeGoldRemoveTimer);
    const refTag = activeGoldDeltaEl;
    activeGoldRemoveTimer = setTimeout(() => {
      if (refTag === activeGoldDeltaEl) {
        activeGoldDeltaEl = null;
        activeGoldDeltaSum = 0;
      }
      refTag.remove();
    }, 1240);
    return;
  }

  while (wrap.childElementCount >= (isGold ? 2 : 3)) {
    wrap.firstElementChild?.remove();
  }
  const tag = document.createElement('span');
  tag.className = isGold ? 'hud-gold-delta-tag' : 'hud-stone-delta-tag';
  tag.textContent = isGold ? `+${amount.toLocaleString()}G` : `+${amount.toLocaleString()}`;
  wrap.appendChild(tag);

  if (isGold) {
    lastGoldDeltaAt = now;
    activeGoldDeltaEl = tag;
    activeGoldDeltaSum = amount;
    if (activeGoldRemoveTimer) clearTimeout(activeGoldRemoveTimer);
    activeGoldRemoveTimer = setTimeout(() => {
      if (tag === activeGoldDeltaEl) {
        activeGoldDeltaEl = null;
        activeGoldDeltaSum = 0;
      }
      tag.remove();
    }, 1240);
  } else {
    setTimeout(() => tag.remove(), 1240);
  }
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

function sanitizeTkMsg(raw) {
  return String(raw || '')
    .replace(/시너지·DNA가/g, '결속·팔진도 병법이')
    .replace(/시너지·DNA/g, '결속·팔진도 병법')
    .replace(/DNA/g, '팔진도 병법')
    .replace(/크리스탈/g, '보옥')
    .replace(/진화의 돌/g, '무혼석')
    .replace(/카드팩/g, '등용첩')
    .replace(/신화 변이/g, '천하명장')
    .replace(/신화변이/g, '천하명장');
}

function showToast(msg) {
  const normalized = sanitizeTkMsg(msg).trim();
  if (!normalized || normalized === lastToastMsg) return;
  lastToastMsg = normalized;
  const el = document.getElementById('milestone-toast');
  if (!el) return;
  el.textContent = normalized;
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
    playSfx(gachaCurrentCfg.isHighTier ? 'jackpot_fanfare' : 'battle_start');
    const fl = document.getElementById('gacha-climax-flash');
    if (fl) {
      fl.style.animation = 'none';
      void fl.offsetWidth;
      fl.style.animation = '';
    }
  }
}

/**
 * [v10.0] 무장 등용 · 신병 연성 · 황실 보물함 · 옥벽 초빙 통합 『3단계 삼고초려 등용 극장』
 * 1단계: 구룡 향로 공명 인트로 -> 2단계: 고등급 황금 용문 잭팟 -> 3단계: 최종 등용 리포트 페이지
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
  if (ikEl) ikEl.textContent = cfg.introKicker || 'IMPERIAL RECRUITMENT ALTAR';
  if (itEl) itEl.textContent = cfg.introTitle || '구룡 향로가 천하 영웅의 기운에 공명합니다…';
  if (isEl) isEl.textContent = cfg.introSub || '전북의 울림과 함께 등용 등급이 결정됩니다!';
  if (ivEl) ivEl.src = cfg.vesselSrc || './assets/gacha_altar_chest.png?v=13.1';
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
  if (ckEl) ckEl.textContent = cfg.climaxKicker || (cfg.isHighTier ? 'IMPERIAL DRAGON OMEN!!' : 'HERO RECRUITED');
  if (ctEl) ctEl.textContent = cfg.climaxTitle || '천하 명장이 주군의 막하에 합류했습니다!';
  if (cdEl) cdEl.textContent = cfg.climaxDesc || '최종 등용 리포트를 집계하고 있습니다…';
  if (hcEl) hcEl.className = `gacha-climax-showcase rar-${cfg.bestGrade || 'A'}`;
  if (hgEl) hgEl.textContent = cfg.bestBadge || `${cfg.bestGrade || 'A'}명장`;
  if (haEl) haEl.src = cfg.bestArt || './assets/gacha_altar_chest.png?v=13.1';
  if (hnEl) hnEl.textContent = cfg.bestName || '영입 완료';
  if (hrEl) {
    hrEl.textContent = cfg.bestRibbon || '영입!';
    hrEl.style.background = cfg.bestRibbonBg || 'linear-gradient(90deg,#ca8a04,#dc2626)';
  }

  // Stage 3 setup (final report)
  const rtEl = document.getElementById('gacha-report-title');
  if (rtEl) rtEl.textContent = cfg.reportTitle || '조서 개봉 · 최종 등용 리포트';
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
  playSfx('gacha_stage1');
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
    let ribbonTxt = `${p.stage}성 출진`;
    if (p.tradeable) {
      ribbonBg = 'linear-gradient(90deg,#99221b,#b88635)';
      ribbonTxt = '조서밀봉 교역가능!';
    } else if (p.isNew) {
      ribbonBg = 'linear-gradient(90deg,#16a34a,#059669)';
      ribbonTxt = 'NEW 열전등록!';
    } else if (p.isUpgrade) {
      ribbonBg = 'linear-gradient(90deg,#2563eb,#7c3aed)';
      ribbonTxt = `+1성 승급(${p.stage}성)`;
    } else if (p.stones > 0) {
      ribbonBg = '#b45309';
      ribbonTxt = `무혼석 +${p.stones}`;
    }
    return `
      <div class="pulled-pet-card tcg-rar-${p.grade}" style="position:relative;width:100%;height:auto;border-radius:11px;padding:5px 5px 6px;display:flex;flex-direction:column;align-items:center;gap:3px;animation-delay:${Math.min(idx * 0.03, 0.35)}s;cursor:default;overflow:hidden;">
        <div style="width:100%;display:flex;justify-content:space-between;align-items:center;z-index:2;">
          ${renderFacBadge(p.factionId ?? p.faction)}
          <span class="tcg-grade-gem">${p.grade}</span>
        </div>
        <img src="./assets/portrait_${p.species}.jpg?v=13.1" style="width:100%;aspect-ratio:3/3.6;object-fit:cover;object-position:center 15%;border-radius:7px;border:1px solid rgba(255,232,165,0.35);" alt="" />
        <div class="game-stroke" style="font-size:10.5px;color:#fff;max-width:96%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;z-index:2;">${escHtml(p.name)}</div>
        <span class="pulled-tag-ribbon game-stroke" style="background:${ribbonBg};z-index:2;">${ribbonTxt}</span>
      </div>
    `;
  }).join('');

  const rem = uiState?.totalCards || 0;
  runGachaTheater({
    introKicker: `HERO RECRUITMENT · ${pulls.length}통`,
    introTitle: '삼국 영웅 등용첩이 구룡 향로 위에서 공명합니다…',
    introSub: isHighTier ? '찬란한 황금 용기의 상서로운 기운이 솟구칩니다!!' : '조서 인장이 열리며 난세의 명장이 응답합니다!',
    vesselSrc: `./assets/cardpack_${Math.min(6, Math.max(0, bestR))}.png?v=13.1`,
    omenClass,
    isHighTier,
    climaxKicker: best.tradeable ? 'IMPERIAL EDICT JACKPOT!!' : (isHighTier ? 'WARLORD AWAKENING!!' : 'GENERAL RECRUITED!'),
    climaxTitle: isHighTier ? `[${best.faction || '삼국'} · ${best.grade}] ${best.name} 전격 합류!!` : `[${best.faction || '삼국'} · ${best.grade}] ${best.name} 등용!`,
    climaxDesc: `총 ${pulls.length}통의 등용 결과를 최종 리포트로 정리합니다…`,
    bestGrade: best.grade,
    bestBadge: `${best.faction || ''} ${best.grade}명장`.trim(),
    bestArt: `./assets/portrait_${best.species}.jpg?v=13.1`,
    bestName: `${best.name} (${best.stage}성)`,
    bestRibbon: best.tradeable ? '조서밀봉 교역가능 대박!' : (best.isNew ? '무장열전 신규 등재!' : `${best.stage}성 전력 합류!`),
    bestRibbonBg: best.tradeable ? 'linear-gradient(90deg,#99221b,#b88635)' : 'linear-gradient(90deg,#ca8a04,#16a34a)',
    reportTitle: `무장 등용 · 최종 리포트 (${pulls.length}통)`,
    summaryText: `신규 열전 +${newCnt}명 · 자동 성급승급 +${upCnt}회 · 밀봉 교역조서 ${sealCnt}통`,
    kpis: [
      { label: '개봉 수량', val: `${pulls.length}통` },
      { label: '최고 등용 등급', val: `${best.grade}명장` },
      { label: '신규 · 승급', val: `+${newCnt + upCnt}건` },
    ],
    gridHtml,
    moreLabel: rem > 0 ? `남은 등용첩 마저 개봉! (${rem}장)` : null,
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
  if (slashEl) slashEl.src = meta.slashImg || './assets/hd_vfx_8.png?v=13.1';
  if (poseEl) poseEl.src = `./assets/class_${clsId}.png?v=13.1`;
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
  const spId = uiState?.incomingBossVisualId ?? uiState?.incomingBossSpecies ?? 100;
  const bGrade = uiState?.incomingBossGrade || uiState?.zoneCode || 'D';
  const bName = uiState?.incomingBossName || '적군 총대장';

  const sprEl = document.getElementById('boss-warn-sprite');
  if (sprEl) {
    const targetSrc = BOSS_HD_SET.has(spId) ? `./assets/boss_hd_${spId}.png?v=13.1` : `./assets/mob_wild_${spId % 32}.png?v=13.1`;
    if (sprEl.getAttribute('src') !== targetSrc) {
      sprEl.src = targetSrc;
    }
  }
  const nmEl = document.getElementById('boss-warn-name');
  if (nmEl) nmEl.textContent = `[${bGrade}등급 총대장 · 거대 보스] ${bName}`;
  const subEl = document.getElementById('boss-warn-sub');
  if (subEl) subEl.textContent = `일기토 개전까지 ${wt.toFixed(1)}초 — 적군 총대장 본진 강림 임박!!`;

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
  if (prevImg) prevImg.src = `./assets/class_${cMeta.id}.png?v=13.1`;
  if (badgeEl) badgeEl.textContent = cMeta.badge;
  if (titleEl) titleEl.textContent = cMeta.name;
  if (descEl) descEl.textContent = cMeta.desc;
  if (ultEl) ultEl.textContent = `眞 무쌍기: ${cMeta.awkTitle}`;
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
  const resp = await fetch('./pet_rpg_rust.wasm?v=13.1');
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
  updateBgmLoop();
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
      playSfx(uiState.mode === 8 && uiState.tower?.newRecord ? 'jackpot_fanfare' : 'stage_victory');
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
    msgEl.textContent = '[안내] 창설 후 병과(직업) 중도 변경은 불가하며, 변경 시 처음부터 새 주군을 창설해야 합니다.';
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
      msgEl.textContent = '[필수] 주군 호칭을 2글자 이상 10자 이내로 입력해 주십시오!';
    }
    inp?.focus();
    playSfx('click');
    return;
  }
  if (msgEl) {
    msgEl.classList.remove('warn-error');
    msgEl.textContent = '[안내] 창설 후 병과(직업) 중도 변경은 불가하며, 변경 시 처음부터 새 주군을 창설해야 합니다.';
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

  unlockStudioAudioOnce();
  playSfx('battle_start');
  syncUiSnapshot();
  saveProgress();
  switchTab('battle');
  updateBgmLoop();
  updateHudAndMonitor(curFps, avgStepMs);
}

document.getElementById('btn-confirm-create-char')?.addEventListener('click', submitCreateCharacter);
document.getElementById('inp-char-name')?.addEventListener('input', (e) => {
  const clean = (e.target.value || '').trim();
  const msgEl = document.getElementById('cc-name-msg');
  if (msgEl && Array.from(clean).length >= 2) {
    msgEl.classList.remove('warn-error');
    msgEl.textContent = '[안내] 창설 후 병과(직업) 중도 변경은 불가하며, 변경 시 처음부터 새 주군을 창설해야 합니다.';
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
    msgEl.textContent = '[안내] 새 주군 호칭과 병과를 선택해 창설하면 Lv.1부터 새롭게 거병합니다.';
  }
  syncCharCreatePreview();
  syncCharCreateUi();
  playSfx('click');
});

// ===== 독립 풀사이즈 페이지 전환 (#battle-page <-> #full-page-container) =====
function switchTab(tab) {
  if (!uiState?.charCreated) return;
  currentTab = tab;
  playSfx('scroll');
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
  updateBgmLoop();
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
  { w: 0,   label: '자동시야', auto: true },
  { w: 585, label: '근접시야', auto: false },
  { w: 760, label: '표준시야', auto: false },
  { w: 925, label: '초광각',   auto: false },
];
let zoomIdx = 0;
let autoZoomMode = true;
let targetViewW = 585;
let smoothViewW = 585;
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
  playSfx('battle_start');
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
  const zp = zoomPresets[zoomIdx];
  autoZoomMode = Boolean(zp.auto);
  if (!autoZoomMode) targetViewW = zp.w;
  const zBtn = document.getElementById('btn-zoom');
  if (zBtn) {
    zBtn.textContent = zp.label;
    zBtn.classList.toggle('active-sys', autoZoomMode);
  }
  playSfx('click');
});

battlePageEl.addEventListener('wheel', (e) => {
  e.preventDefault();
  autoZoomMode = false;
  targetViewW = Math.min(980, Math.max(480, smoothViewW + (e.deltaY > 0 ? 55 : -55)));
  const zBtn = document.getElementById('btn-zoom');
  if (zBtn) {
    zBtn.textContent = '수동시야';
    zBtn.classList.remove('active-sys');
  }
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

// [v10.0] 주군 고유 5병과 보유 무예·병법 명세 (전장 토벌 PVE / 1:1 일기토 결투 스펙 카드)
const CLASS_SKILLS_SPEC = [
  [
    { name: '장강 파도참 연격', tag: '기본 무예 · 수계', cd: '0.4초', range: '6m', pve: '단일 145% · 3연발 관통 수류검기', pvp: '1:1 일기토 결투 피해 +18%', proj: 0 },
    { name: '몽충 철닻 파쇄격', tag: '특수 병법 · 수공 제어', cd: '4.5초', range: '7m', pve: '광역 장강 수공파 320% + [침수] 부여', pvp: '적장 기동 둔화 및 연쇄 결투 피해 +35%', proj: 2 },
    { name: '적벽 대수공 파천해일', tag: '무쌍 각성기 · 광역', cd: '14.0초', range: '전역', pve: '거대 적벽 대해일 다단 폭발 540%', pvp: '1:1 일기토 결투 피해 집중 증폭', proj: 2 },
  ],
  [
    { name: '비파 현음 칼날', tag: '기본 무예 · 음공', cd: '0.35초', range: '6.5m', pve: '부채꼴 130% · 출진 부장 공속 +35%', pvp: '1:1 일기토 결투 음파 중첩 +22%', proj: 4 },
    { name: '경국 칠현 고무진', tag: '특수 병법 · 군악 고무', cd: '5.0초', range: '8m', pve: '동행 부장 3인 가속 진영 전개', pvp: '일기토 결투 시 치명타 피해 +40%', proj: 5 },
    { name: '폐월수화 천뢰주악진', tag: '무쌍 각성기 · 천뢰', cd: '14.0초', range: '전역', pve: '광역 고쟁 음파 폭풍 530% + 천공 낙뢰', pvp: '1:1 일기토 결투 적장 기절 및 집중 증폭', proj: 4 },
  ],
  [
    { name: '언월 패왕 반월참', tag: '기본 무예 · 근접 강타', cd: '0.38초', range: '4.5m', pve: '전방 황금 검기 165% 관통 참격', pvp: '1:1 일기토 결투 최종 피해 +45%', proj: 8 },
    { name: '방천 대지 분쇄진', tag: '특수 병법 · 강인/파쇄', cd: '4.8초', range: '5.5m', pve: '패왕 투기 대지 파열 360% + 기절', pvp: '적장 필살기 호위막 + 결투 피해 감쇄 25%', proj: 7 },
    { name: '일기당천 패왕무쌍격', tag: '무쌍 각성기 · 절명', cd: '14.0초', range: '전역', pve: '대지 균열 황룡 파쇄파 560% 연쇄 폭발', pvp: '1:1 일기토 결투 단죄 890% 극대화', proj: 8 },
  ],
  [
    { name: '백우선 화룡 부적탄', tag: '기본 무예 · 화계', cd: '0.4초', range: '6m', pve: '화염 풍압탄 150% + 화상 지속 피해', pvp: '1:1 일기토 결투 화상 증폭 +30%', proj: 9 },
    { name: '박망포 화유 연환폭발', tag: '특수 병법 · 기폭', cd: '5.2초', range: '7m', pve: '화공 폭풍 기폭 390% + 적벽 화구', pvp: '일기토 결투 시 치유 군량만두 보급', proj: 11 },
    { name: '팔진도 적벽화룡소각', tag: '무쌍 각성기 · 화계', cd: '14.0초', range: '전역', pve: '거대 화룡 폭풍 580% + 병력 30% 회복', pvp: '1:1 일기토 결투 화공 소각 증폭', proj: 11 },
  ],
  [
    { name: '제갈연노 속사철전', tag: '기본 무예 · 연노 저격', cd: '0.32초', range: '7.5m', pve: '고속 관통화살 140% · 치명타 +25%', pvp: '1:1 일기토 결투 급소 저격 치명 +35%', proj: 12 },
    { name: '오장원 팔문 결박진', tag: '특수 병법 · 기문 진법', cd: '5.5초', range: '7.5m', pve: '팔진 흡입 후 성운 뇌화 해방', pvp: '적장 이동 둔화 및 결투 연쇄 감전', proj: 14 },
    { name: '제갈신기 만발유성폭격', tag: '무쌍 각성기 · 폭격', cd: '14.0초', range: '전역', pve: '하늘을 뒤덮는 4연속 유성화우 대폭격', pvp: '1:1 일기토 결투 집중 화살세례', proj: 14 },
  ],
];

// 1) [주군 · 무예 v11.0] 4분할 전용 서브탭(능력치 상세 / 고유 무예 / 역량 연마 / 천하 서사) — 한 페이지 짬뽕 완전 해소!
function renderHeroPage(body) {
  const curCls = CLASS_META[uiState.playerClass] || CLASS_META[0];
  const heroName = uiState.playerName || '난세주군';
  const skList = CLASS_SKILLS_SPEC[curCls.id] || CLASS_SKILLS_SPEC[2];
  const totalPetDps = Math.round((uiState.dpsPets || [0, 0, 0]).reduce((a, b) => a + b, 0));
  const critChanceEst = (12.0 + (uiState.statIns || 0) * 0.25 + (curCls.id === 4 ? 20.0 : 0)).toFixed(1);

  const heroHeaderHtml = `
    <div class="paperdoll-stage" style="grid-template-columns: 92px 1fr 78px; gap: 10px; padding: 10px 11px; align-items:center;">
      <div class="tcg-hero-portrait-frame" style="min-height:112px;height:112px;border-radius:10px;">
        <img src="./assets/hero_port_${curCls.id}.jpg?v=13.1" alt="${escHtml(curCls.name)}" />
      </div>
      <div style="display:flex;flex-direction:column;gap:4px;min-width:0;">
        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
          <span class="habby-pill stage" style="font-size:10px;padding:2px 8px;">Lv.${uiState.lv} · ${escHtml(curCls.name)}</span>
          <span class="habby-pill" style="font-size:9.5px;color:#fde68a;">전투력 ${Number(uiState.combatPower || 0).toLocaleString()}</span>
        </div>
        <div style="font-size:18px;font-weight:800;color:#f3ead8;word-break:keep-all;">${escHtml(heroName)}</div>
        <div style="font-size:10.5px;font-weight:700;color:#8ec5c9;">${escHtml(uiState.classTitle)} · ${escHtml(curCls.badge)}</div>
        <div style="font-size:10px;color:#b8b4ab;line-height:1.3;word-break:keep-all;">${escHtml(curCls.desc)}</div>
      </div>
      <div style="position:relative;height:106px;display:flex;align-items:center;justify-content:center;">
        <img src="./assets/dk_lotus_stage.png?v=13.1" style="position:absolute;bottom:2px;width:76px;height:38px;object-fit:contain;" alt="" />
        <img src="./assets/class_${curCls.id}.png?v=13.1" style="position:relative;width:68px;height:68px;object-fit:contain;margin-bottom:10px;" alt="" />
      </div>
    </div>

    <div class="hero-subtab-bar">
      <button type="button" class="juicy-btn ${heroSubTab === 'status' ? 'gold' : 'slate'} sm" data-hero-sub="status" style="padding:6px 2px;font-size:11px;">능력치 상세</button>
      <button type="button" class="juicy-btn ${heroSubTab === 'skills' ? 'gold' : 'slate'} sm" data-hero-sub="skills" style="padding:6px 2px;font-size:11px;">고유 무예</button>
      <button type="button" class="juicy-btn ${heroSubTab === 'training' ? 'gold' : 'slate'} sm" data-hero-sub="training" style="padding:6px 2px;font-size:11px;">
        역량 연마${uiState.statPts > 0 ? `(${uiState.statPts})` : ''}
      </button>
      <button type="button" class="juicy-btn ${heroSubTab === 'chronicle' ? 'gold' : 'slate'} sm" data-hero-sub="chronicle" style="padding:6px 2px;font-size:11px;">천하 서사</button>
    </div>
  `;

  let subBodyHtml = '';
  if (heroSubTab === 'status') {
    subBodyHtml = `
      <div style="background:rgba(22,21,17,0.92);border:1px solid var(--dk-border);border-radius:12px;padding:10px 11px;display:flex;flex-direction:column;gap:8px;">
        <div style="font-size:12.5px;font-weight:800;color:#fde047;">· 핵심 전투 능력치 명세</div>
        <div class="hero-stat-grid-2">
          <div class="hero-stat-box"><span class="k">종합 전투력</span><span class="v" style="color:#fde047;">${Number(uiState.combatPower || 0).toLocaleString()}</span></div>
          <div class="hero-stat-box"><span class="k">주군 무력(ATK)</span><span class="v">${Number(uiState.atk).toLocaleString()}</span></div>
          <div class="hero-stat-box"><span class="k">최대 병력(HP)</span><span class="v">${Number(uiState.maxHp).toLocaleString()}</span></div>
          <div class="hero-stat-box"><span class="k">호위 방벽</span><span class="v" style="color:#67e8f9;">+${Number(uiState.shield || 0).toLocaleString()}</span></div>
          <div class="hero-stat-box"><span class="k">1:1 일기토 배율</span><span class="v" style="color:#fda4af;">x${uiState.duelMult.toFixed(2)}</span></div>
          <div class="hero-stat-box"><span class="k">치명타 확률</span><span class="v" style="color:#fcd34d;">${critChanceEst}%</span></div>
          <div class="hero-stat-box"><span class="k">등용 행운 보너스</span><span class="v" style="color:#6ee7b7;">+${uiState.capBonus.toFixed(1)}%</span></div>
          <div class="hero-stat-box"><span class="k">최고 연참 기록</span><span class="v">${Number(uiState.bestCombo || 0).toLocaleString()}연참</span></div>
        </div>

        <div style="font-size:12.5px;font-weight:800;color:#8ec5c9;margin-top:4px;">· 실시간 진영 화력 &amp; 결속 효과</div>
        <div class="hero-stat-grid-2">
          <div class="hero-stat-box"><span class="k">주군 실시간 DPS</span><span class="v">${fmtCompact(uiState.dpsPlayer || 0)}/s</span></div>
          <div class="hero-stat-box"><span class="k">3부장 합산 DPS</span><span class="v">${fmtCompact(totalPetDps)}/s</span></div>
          <div class="hero-stat-box"><span class="k">연환계 반응 DPS</span><span class="v" style="color:#fb923c;">${fmtCompact(uiState.dpsReact || 0)}/s</span></div>
          <div class="hero-stat-box"><span class="k">무쌍기 재사용</span><span class="v">14.0초</span></div>
        </div>
        <div style="background:rgba(12,15,20,0.85);border:1px solid rgba(142,197,201,0.28);border-radius:9px;padding:7px 9px;font-size:10.5px;color:#cbd5e1;line-height:1.35;">
          <b style="color:#fde68a;">출진 시너지:</b> ${escHtml(uiState.synergyNormal || '기본 진형')}
        </div>
      </div>

      <div style="background:rgba(28,20,20,0.82);border:1px solid rgba(224,99,99,0.42);border-radius:12px;padding:9px 11px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div style="min-width:0;">
          <div style="font-size:11.5px;font-weight:700;color:#fca5a5;">다른 병과로 새 주군 거병 (초기화)</div>
          <div style="font-size:10px;color:#a8a49c;">병과 변경 시 Lv.1부터 새 주군으로 출진합니다.</div>
        </div>
        <button id="btn-open-recreate" class="juicy-btn red sm" style="flex-shrink:0;white-space:nowrap;">새 주군 창설</button>
      </div>
    `;
  } else if (heroSubTab === 'skills') {
    subBodyHtml = `
      <div id="hero-skill-sec" style="background:rgba(24,22,18,0.92);border:1px solid var(--dk-border);border-radius:12px;padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <span style="font-size:13px;font-weight:800;color:#fde047;">· ${escHtml(curCls.name)} 전승 3대 무예 명세</span>
          <button type="button" id="btn-toggle-arena-pve" class="dk-pve-toggle">
            ● ${arenaPvpMode ? '1:1 일기토 결투 기준' : '전장 토벌(PVE) 기준'}
          </button>
        </div>
        ${skList.map((s, idx) => {
          const skillIconIdx = curCls.id * 3 + idx;
          return `
            <div class="stat-up-row" style="padding:9px 10px;border-color:${idx === 2 ? 'rgba(242,196,90,0.52)' : 'rgba(255,255,255,0.12)'};">
              <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
                <div class="sq-slot ${idx === 2 ? 'rar-SSR' : (idx === 1 ? 'rar-S' : 'rar-A')}" style="width:48px;height:48px;flex-shrink:0;cursor:default;">
                  <img class="slot-art" src="./assets/hero_skill_${skillIconIdx}.png?v=13.1" style="width:40px;height:40px;" alt="" />
                </div>
                <div style="min-width:0;flex:1;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                    <span style="font-size:13px;font-weight:800;color:${idx === 2 ? '#fde047' : '#f3ead8'};">${escHtml(s.name)}</span>
                    <span style="font-size:10px;color:#8ec5c9;flex-shrink:0;">사거리 ${escHtml(s.range)} · 쿨 ${escHtml(s.cd)}</span>
                  </div>
                  <div style="font-size:9.5px;color:#f2c45a;margin-top:1px;">${escHtml(s.tag)}</div>
                  <div style="font-size:11px;color:#e2e8f0;margin-top:3px;line-height:1.35;word-break:keep-all;">${escHtml(arenaPvpMode ? s.pvp : s.pve)}</div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (heroSubTab === 'training') {
    subBodyHtml = `
      <div style="background:rgba(22,21,17,0.92);border:1px solid var(--dk-border);border-radius:12px;padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:13px;font-weight:800;color:#fde047;">· 주군 3대 역량 연마소</span>
          <span class="habby-pill stage" style="font-size:11px;">잔여 역량: ${uiState.statPts} PT</span>
        </div>
        <div style="font-size:10.5px;color:#b8b4ab;line-height:1.35;">레벨업마다 획득한 역량 포인트를 투자하여 무력·통솔·지략을 영구 강화합니다.</div>
        ${[
          { kind: 0, icon: 'ui_12.png?v=13.1', name: '무력 (STR)', val: uiState.statStr, desc: '주군 공격력 +3.5% · 1:1 일기토 피해 +1.5%', cur: `현재 보너스: 무력 +${(uiState.statStr * 3.5).toFixed(1)}%` },
          { kind: 1, icon: 'dna_22.png?v=13.1', name: '통솔 (CMD)', val: uiState.statBnd, desc: '출진 부장 3인 고유기 피해 +3.8%', cur: `현재 보너스: 부장 화력 +${(uiState.statBnd * 3.8).toFixed(1)}%` },
          { kind: 2, icon: 'dna_20.png?v=13.1', name: '지략 (INT)', val: uiState.statIns, desc: '치명타 +0.25% · 고등급 등용운 +0.15%', cur: `현재 보너스: 치명 +${(uiState.statIns * 0.25).toFixed(2)}%` },
        ].map((st) => `
          <div class="stat-up-row" style="padding:10px 11px;">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
              <img src="./assets/${st.icon}" style="width:34px;height:34px;object-fit:contain;flex-shrink:0;" alt="" />
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:800;">${st.name} <span style="color:#fde047;">+${st.val}</span></div>
                <div style="font-size:10.5px;color:#cbd5e1;">${st.desc}</div>
                <div style="font-size:9.5px;color:#6ee7b7;margin-top:2px;">${st.cur}</div>
              </div>
            </div>
            <div style="display:flex;gap:4px;flex-shrink:0;">
              <button class="juicy-btn ${uiState.statPts >= 1 ? 'green' : 'slate'} sm stat-alloc-btn" data-kind="${st.kind}" data-amt="1">+1</button>
              <button class="juicy-btn ${uiState.statPts >= 5 ? 'gold' : 'slate'} sm stat-alloc-btn" data-kind="${st.kind}" data-amt="5">+5</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  } else {
    subBodyHtml = `
      <div style="background:rgba(24,22,18,0.92);border:1px solid var(--dk-border);border-radius:12px;padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:13px;font-weight:800;color:#fde047;">${escHtml(uiState.phaseTitle)}</span>
          <span style="font-size:10.5px;color:#8ec5c9;">Lv.1 ~ Lv.200 천하통일 서사</span>
        </div>
        <div style="font-size:11px;color:#e2e8f0;background:rgba(12,15,20,0.8);padding:7px 9px;border-radius:8px;border:1px solid rgba(255,255,255,0.08);">
          ${escHtml(uiState.nextUnlockHint)}
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">
          ${MILESTONES.map((m) => {
            const unlocked = uiState.lv >= m.lv;
            return `
              <div style="display:flex;align-items:center;gap:7px;background:rgba(16,15,12,0.88);border:1px solid ${unlocked ? 'rgba(94,178,128,0.62)' : 'rgba(255,255,255,0.10)'};border-radius:9px;padding:7px 8px;font-size:11px;color:${unlocked ? '#eae6df' : '#8c8880'};">
                <img src="./assets/${unlocked ? 'kit_2.png?v=13.1' : 'kit_1.png?v=13.1'}" style="width:15px;height:15px;object-fit:contain;flex-shrink:0;" alt="" />
                <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m.label}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  body.innerHTML = `${heroHeaderHtml}${subBodyHtml}`;

  body.querySelectorAll('[data-hero-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      heroSubTab = btn.dataset.heroSub;
      playSfx('click');
      renderFullPage();
    });
  });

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
      infoEl.textContent = `현재 출진 주군: Lv.${uiState.lv} ${uiState.playerName || '난세주군'} (${curCls.name})`;
    }
    document.getElementById('recreate-confirm-overlay')?.classList.remove('hidden');
    playSfx('click');
  });
}

// 2) [부장 · 팔진도 v11.0] 100인 무장별 고유 병법 팔진도 트리 + 실시간 전포 외형 픽셀 셰이더 변신 단상!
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
              <img src="./assets/kit_1.png?v=13.1" style="width:24px;height:24px;object-fit:contain;" alt="" />
              <span class="game-stroke" style="font-size:11px;color:#94a3b8;">Lv.${reqLv} 해금</span>
            </div>
          `;
        }
        const sel = idx === selectedPetSlot;
        return `
          <div class="sq-slot ${p ? `rar-${p.grade}` : 'empty'} ${sel ? 'selected' : ''}" data-pet-slot="${idx}" style="width:100%;min-width:0;overflow:hidden;height:70px;flex-direction:column;gap:2px;">
            ${p ? `
              <span class="slot-tier-tag">${p.grade} · ${p.stage}성</span>
              ${renderFacBadge(p.factionId ?? p.faction, 'slot-fac-corner')}
              <img class="slot-art" src="./assets/pet_${p.species}.png?v=13.1" style="width:42px;height:42px;" alt="" />
              <span class="game-stroke" style="font-size:11px;max-width:92%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(p.name)}</span>
            ` : `<span style="font-size:11px;color:#94a3b8;">부장 ${idx + 1} 공석</span>`}
          </div>
        `;
      }).join('')}
    </div>
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px 8px;background:#121b31;border:2px solid var(--ink);border-radius:12px;padding:6px 10px;font-size:11px;line-height:1.3;">
      <span style="color:#93c5fd;min-width:0;word-break:keep-all;">${escHtml(uiState.synergyNormal.split(' · ')[0])}</span>
      <span style="color:#fde047;flex-shrink:0;" class="game-stroke">${escHtml(uiState.synergyHiddenName || '결의 진형 대기')}</span>
    </div>
    <div class="seg-bar" style="grid-template-columns:repeat(2,minmax(0,1fr));">
      <button class="juicy-btn ${petSubTab === 'tree' ? 'gold' : 'slate'} sm" data-pet-sub="tree">고유 병법 팔진도</button>
      <button class="juicy-btn ${petSubTab === 'custom' ? 'gold' : 'slate'} sm" data-pet-sub="custom">승급 · 전포 · 호칭</button>
    </div>
  `;

  if (!activePet) {
    body.innerHTML = `${topSlotsHtml}<div class="bottom-inspector" style="text-align:center;padding:24px;">선택한 진영 슬롯에 배속된 부장이 없습니다. 무장열전·막사에서 무장을 배치하십시오.</div>`;
    bindPetTopBar(body);
    return;
  }

  const petSpec = uiState.catalog?.[activePet.species] || null;

  if (petSubTab === 'tree') {
    const heroTree = buildGeneralUniqueBaguaTree(activePet, petSpec);
    const eqMap = { elem: activePet.dnaElem, morph: activePet.dnaMorph, trig: activePet.dnaTrig };
    const boardH = window.innerHeight < 740 ? 256 : 312;
    const yScale = boardH / 332;
    const boardW = Math.max(280, Math.min(390, (body.clientWidth || 356) - 24));
    const rootX = 50, rootY = Math.round(32 * yScale);
    const eqElemNode = heroTree.elem[eqMap.elem] || heroTree.elem[0];
    const eqMorphNode = heroTree.morph[eqMap.morph] || heroTree.morph[0];

    const makeBeam = (x1Pct, y1Px, x2Pct, y2Px, active, beamAsset) => {
      const dx = ((x2Pct - x1Pct) / 100) * boardW;
      const dy = y2Px - y1Px;
      const len = Math.hypot(dx, dy);
      const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
      return `<img class="tree-beam-img ${active ? 'active-link' : 'dormant'}" src="./assets/${beamAsset}" style="left:${x1Pct}%;top:${y1Px}px;width:${len}px;transform:rotate(${ang}deg);" alt="" />`;
    };

    const beams = [
      ...heroTree.elem.map((n) => makeBeam(rootX, rootY, n.xPct, Math.round(n.yPx * yScale), n.val === eqMap.elem, 'vfx_8.png')),
      ...heroTree.morph.map((n) => makeBeam(eqElemNode.xPct, Math.round(eqElemNode.yPx * yScale), n.xPct, Math.round(n.yPx * yScale), n.val === eqMap.morph, 'vfx_10.png')),
      ...heroTree.trig.map((n) => makeBeam(eqMorphNode.xPct, Math.round(eqMorphNode.yPx * yScale), n.xPct, Math.round(n.yPx * yScale), n.val === eqMap.trig, 'vfx_8.png')),
    ].join('');

    const renderTierNodes = (tierKey) => heroTree[tierKey].map((n) => {
      const isEquipped = eqMap[tierKey] === n.val;
      const isInspected = inspectedNode.tier === tierKey && inspectedNode.val === n.val;
      const isSpecialty = tierKey === 'morph' && n.val === heroTree.prefMorphVal;
      const locked = !uiState.sandboxUnlock && uiState.lv < n.reqLv;
      const cls = [
        'dna-node-btn',
        isEquipped ? 'equipped-node' : 'inactive-node',
        isInspected ? 'inspected-node' : '',
      ].join(' ');
      const badge = isEquipped
        ? '<img class="node-badge" src="./assets/kit_2.png?v=13.1" alt="" />'
        : (locked ? '<img class="node-badge" src="./assets/kit_1.png?v=13.1" alt="" />'
        : (isSpecialty ? '<span style="position:absolute;top:-5px;right:-5px;background:#ca8a04;color:#fff;font-size:8px;font-weight:900;padding:0 3px;border-radius:99px;border:1px solid #fef08a;">특화</span>' : ''));
      return `
        <button class="${cls}" data-dna-tier="${tierKey}" data-dna-val="${n.val}" style="left:${n.xPct}%;top:${Math.round(n.yPx * yScale)}px;${isSpecialty ? 'box-shadow:0 0 10px rgba(250,204,21,0.65);' : ''}">
          <img class="node-main" src="./assets/${n.icon}" alt="" />
          ${badge}
        </button>
      `;
    }).join('');

    const selNode = (heroTree[inspectedNode.tier] || heroTree.elem).find((n) => n.val === inspectedNode.val) || heroTree.elem[0];
    const selLocked = !uiState.sandboxUnlock && uiState.lv < selNode.reqLv;
    const selEquipped = eqMap[inspectedNode.tier] === selNode.val;
    const resetCostLabel = activePet.resetIsGem ? `${activePet.resetAmt} 보옥` : `${activePet.resetAmt.toLocaleString()} 금화`;

    body.innerHTML = `
      ${topSlotsHtml}
      <div style="display:flex;justify-content:space-between;align-items:center;padding:3px 8px;background:rgba(28,24,16,0.92);border:1px solid rgba(242,196,90,0.42);border-radius:9px;font-size:10.5px;">
        <span style="color:#fde047;font-weight:800;">${escHtml(heroTree.treatiseTitle)}</span>
        <span style="color:#6ee7b7;font-size:9.5px;">[특화 진형 +12% 무력]</span>
      </div>
      <div class="dna-tree-board" style="height:${boardH}px;">
        <span class="tier-side-tag game-stroke" style="top:${Math.round(60 * yScale)}px;">1단계 계책</span>
        <span class="tier-side-tag game-stroke" style="top:${Math.round(148 * yScale)}px;">2단계 진형</span>
        <span class="tier-side-tag game-stroke" style="top:${Math.round(236 * yScale)}px;">3단계 오의</span>
        ${beams}
        <button class="dna-node-btn root-pet" style="left:${rootX}%;top:${rootY}px;">
          <img class="node-main" src="./assets/pet_${activePet.species}.png?v=13.1" alt="" />
        </button>
        ${renderTierNodes('elem')}
        ${renderTierNodes('morph')}
        ${renderTierNodes('trig')}
      </div>

      <div class="bottom-inspector">
        <div style="display:flex;gap:10px;align-items:center;">
          <div class="sq-slot rar-SSR" style="width:54px;height:54px;flex-shrink:0;cursor:default;">
            <img class="slot-art" src="./assets/${selNode.icon}" style="width:44px;height:44px;" alt="" />
          </div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:10px;color:#67e8f9;font-family:'Pretendard',sans-serif;">${escHtml(selNode.tag)}</div>
            <div class="game-stroke" style="font-size:15px;color:#fde047;">${escHtml(selNode.name)}</div>
            <div style="font-size:11px;color:#e2e8f0;font-family:'Pretendard',sans-serif;line-height:1.32;margin-top:2px;word-break:keep-all;">${escHtml(selNode.desc)}</div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr auto;gap:7px;margin-top:8px;">
          <button id="btn-imprint-dna" class="juicy-btn ${selLocked ? 'slate' : (selEquipped ? 'blue' : 'green')} sm">
            ${selLocked ? `Lv.${selNode.reqLv} 달성 시 병법 해금` : (selEquipped ? '현재 전수 중인 병법' : '선택 병법 전수하기')}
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
    // [v11.0] 전포 외형 실시간 픽셀 셰이더 변신 단상 (클릭 즉시 갑주·의복 색채와 오라가 실시간 변신!)
    const gradeOrder = { D: 0, C: 1, B: 2, A: 3, S: 4, SR: 5, SSR: 6 };
    const actG = gradeOrder[activePet.grade] ?? 0;
    const fuseCandidates = (uiState.storagePets || []).filter(
      (sp) => activePet.stage < 5 && (sp.species === activePet.species || (gradeOrder[sp.grade] ?? 0) >= actG)
    );
    const unlockedMask = Number(activePet.skinMask ?? 1);
    const shownSkinId = previewSkinBySlot[selectedPetSlot] !== undefined ? previewSkinBySlot[selectedPetSlot] : (activePet.skin || 0);
    const shownSkinObj = SKIN_DATA.find((s) => s.id === shownSkinId) || SKIN_DATA[0];
    const isPreviewOnly = shownSkinId !== (activePet.skin || 0);
    const isSkinUnlocked = (unlockedMask & (1 << shownSkinId)) !== 0;

    const basePetImg = petImages[activePet.species];
    const fallbackSrc = `./assets/pet_${activePet.species}.png?v=13.1`;
    const skinnedActorSrc = getSkinnedDataUrl(basePetImg, shownSkinId, fallbackSrc);

    body.innerHTML = `
      ${topSlotsHtml}
      <div class="dk-shinsu-stage" style="background:radial-gradient(circle at 50% 52%, ${shownSkinObj.aura.replace('0.9', '0.28').replace('0.88', '0.28').replace('0.94', '0.30')} 0%, rgba(12,14,12,0.96) 76%);">
        <img class="dk-shinsu-spotlight" src="./assets/dk_spotlight.png?v=13.1" style="filter:${shownSkinObj.spotTint};" alt="" />
        <img class="dk-shinsu-altar-img" src="./assets/dk_lotus_stage.png?v=13.1" alt="" />
        <img class="dk-shinsu-pet-actor" src="${skinnedActorSrc}" style="opacity:0;pointer-events:none;" alt="" />
        <canvas id="shinsu-live-stage-canvas" data-species="${activePet.species}" data-skin="${shownSkinId}" width="360" height="188" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3;"></canvas>
        <div class="dk-shinsu-hdr-pill" style="z-index:4;">
          <span class="habby-pill stage">${renderFacBadge(activePet.factionId ?? activePet.faction)} [${activePet.grade}] ${escHtml(activePet.name)} · ${activePet.stage}/5성</span>
          <span class="habby-pill" style="color:#fde047;border-color:rgba(250,204,21,0.55);">
            ${isPreviewOnly ? `[미리보기] ${escHtml(shownSkinObj.name)}` : `착용 전포: ${escHtml(shownSkinObj.name)}`}
          </span>
        </div>
      </div>

      <div style="background:var(--dk-card);border:1px solid var(--dk-border);border-radius:12px;padding:9px 10px;display:flex;flex-direction:column;gap:7px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:12px;font-weight:800;color:#fde047;">· 무장 전포 외형 선택 (터치 시 즉시 외형 변신!)</span>
          <span style="font-size:10px;color:#8ec5c9;">${escHtml(shownSkinObj.badge)}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;">
          ${SKIN_DATA.map((sk) => {
            const eq = activePet.skin === sk.id;
            const owned = (unlockedMask & (1 << sk.id)) !== 0;
            const prev = shownSkinId === sk.id;
            return `
              <div class="sq-slot ${eq ? 'rar-SSR' : (owned ? 'rar-A' : 'rar-B')} ${prev ? 'selected' : ''}" data-skin="${sk.id}" style="width:100%;min-width:0;overflow:hidden;height:74px;flex-direction:column;gap:2px;">
                <img class="slot-art" src="./assets/${sk.icon}" style="width:34px;height:34px;border-radius:6px;" alt="" />
                <span style="font-size:9px;font-weight:800;white-space:nowrap;">${sk.name}</span>
                <span style="font-size:7.5px;color:${eq ? '#6ee7b7' : (owned ? '#fde68a' : '#f2c45a')};white-space:nowrap;">${eq ? '착용중' : (owned ? '보유중' : sk.cost)}</span>
                ${eq ? '<img src="./assets/kit_2.png?v=13.1" style="position:absolute;top:2px;right:2px;width:13px;height:13px;" alt="" />' : ''}
              </div>
            `;
          }).join('')}
        </div>
        ${isPreviewOnly && !isSkinUnlocked ? `
          <button type="button" id="btn-unlock-preview-skin" class="juicy-btn ${(uiState.gems || 0) >= shownSkinObj.gemCost ? 'gold' : 'slate'} sm" style="width:100%;">
            <img class="ico-inline" src="./assets/ui_6.png?v=13.1" alt="" />
            [${escHtml(shownSkinObj.name)}] 영구 해금 및 전장 착용 (${shownSkinObj.gemCost} 보옥 · 보유 ${Number(uiState.gems || 0).toLocaleString()})
          </button>
        ` : ''}
      </div>

      <div style="display:grid;grid-template-columns:${fuseCandidates.length > 0 ? '1fr 1fr' : '1fr'};gap:6px;">
        <button id="btn-evo-pet" class="juicy-btn ${activePet.stage >= 5 ? 'slate' : 'green'} sm">
          <img class="ico-inline" src="./assets/ui_7.png?v=13.1" alt="" />
          ${activePet.stage >= 5 ? '최종 5성 무신 각성 완료' : `${activePet.stage + 1}성 관직 승급 (무혼석 ${activePet.evoCost}개)`}
        </button>
        ${fuseCandidates.length > 0 ? `
          <button id="btn-fuse-first" class="juicy-btn blue sm" data-st-idx="${fuseCandidates[0].idx}" style="font-size:10.5px;padding:5.5px 7px;">
            <img class="ico-inline" src="./assets/pet_${fuseCandidates[0].species}.png?v=13.1" alt="" />
            무혼 전승 +1성 (${escHtml(fuseCandidates[0].name)})
          </button>
        ` : ''}
      </div>

      <div class="bottom-inspector">
        <div style="font-size:12px;font-weight:700;color:#f3ead8;margin-bottom:6px;">· 무장 자(字)·호칭 변경 (전장 상시 표시)</div>
        <div style="display:flex;gap:7px;">
          <input id="inp-pet-rename" class="game-input" maxlength="12" placeholder="새 이름 입력 (최대 12자)" value="${escHtml(activePet.name)}" />
          <button id="btn-rename-pet" class="juicy-btn gem sm">
            <img class="ico-inline" src="./assets/ui_6.png?v=13.1" alt="" /> 100 변경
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
        const skId = Number(el.dataset.skin);
        previewSkinBySlot[selectedPetSlot] = skId;
        const skMeta = SKIN_DATA.find((s) => s.id === skId) || SKIN_DATA[0];
        const owned = (unlockedMask & (1 << skId)) !== 0;
        if (owned || (uiState.gems || 0) >= skMeta.gemCost) {
          wasm.sim_apply_pet_skin(selectedPetSlot, skId);
          playSfx('equip_epic');
          syncUiSnapshot();
          saveProgress();
          showToast(`[${skMeta.name}] 전포 외형 착용 완료! 전장 출진 외형에 즉시 반영됩니다.`);
        } else {
          playSfx('merge');
          showToast(`[${skMeta.name}] 외형 미리보기 적용! (영구 착용에는 ${skMeta.gemCost} 보옥이 필요합니다)`);
        }
        updateHudAndMonitor(curFps, avgStepMs);
        renderFullPage();
      });
    });
    body.querySelector('#btn-unlock-preview-skin')?.addEventListener('click', () => {
      const skMeta = shownSkinObj;
      if ((uiState.gems || 0) < skMeta.gemCost) {
        playSfx('click');
        showToast(`보옥이 부족합니다 (필요 ${skMeta.gemCost} · 보유 ${uiState.gems || 0})`);
        return;
      }
      wasm.sim_apply_pet_skin(selectedPetSlot, skMeta.id);
      playSfx('equip_epic');
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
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

    // 단상 진입 즉시 1프레임 동기 렌더링 및 미디코딩 이미지 완료 시 즉시 재렌더링!
    renderShinsuStagePreviewCanvas(performance.now() * 0.001);
    for (const im of [basePetImg, mountSteedStripImg, mountSteedFrontStripImg, ...skinPartImages]) {
      if (im && !im.complete) {
        im.addEventListener('load', () => renderShinsuStagePreviewCanvas(performance.now() * 0.001), { once: true });
      }
    }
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

// 3) [신병 · 행낭 v11.0] 복잡했던 다중 아코디언·8박스 비교표를 걷어내고, 5슬롯 무기고 + 부위 필터 + 단일 핵심 인스펙터로 전면 개편!
function renderPaperDollGearPage(body) {
  const bagList = uiState.bagItems || [];
  const filteredBag = gearSlotFilter < 0
    ? bagList.map((item, i) => ({ item, i }))
    : bagList.map((item, i) => ({ item, i })).filter((eb) => eb.item.slot === gearSlotFilter);

  if (selectedBagIdx >= bagList.length) selectedBagIdx = bagList.length > 0 ? 0 : -1;

  const hasAnyUpgradeInBag = bagList.some((b) => {
    const eq = uiState.gears[b.slot];
    return !eq || b.cp > eq.cp;
  });

  const topSlotsHtml = `
    <div class="armory-top-slots ${equipBurstTimer > 0.05 ? 'equip-burst' : ''}">
      ${GEAR_SLOTS.map((meta, sIdx) => {
        const g = uiState.gears[sIdx];
        const sel = selectedBagIdx < 0 && selectedGearSlot === sIdx;
        return `
          <div class="sq-slot ${g ? `rar-${g.tier} has-gear` : 'empty'} ${sel ? 'selected' : ''}" data-eq-slot="${sIdx}" style="width:100%;height:68px;flex-direction:column;gap:2px;">
            <span class="slot-tier-tag">${g ? (g.mythic ? `${g.tier}신화` : g.tier) : meta.name.split('(')[0]}</span>
            <img class="slot-art" src="./assets/${meta.icon}" style="width:34px;height:34px;" alt="" />
            <span class="slot-bot-lvl">${g ? fmtCompact(g.cp) : '미장착'}</span>
          </div>
        `;
      }).join('')}
    </div>
  `;

  const activeSets = uiState.activeSets || [];
  const pickedBag = selectedBagIdx >= 0 ? bagList[selectedBagIdx] : null;
  const activeSlotIdx = pickedBag ? pickedBag.slot : selectedGearSlot;
  const selMeta = GEAR_SLOTS[activeSlotIdx] || GEAR_SLOTS[0];
  const selGear = uiState.gears[activeSlotIdx];
  const targetItem = pickedBag || selGear;

  const fmtDelta = (newVal, oldVal, suffix = '') => {
    const d = Number(newVal || 0) - Number(oldVal || 0);
    if (Math.abs(d) < 0.05) return '';
    const absStr = Number.isInteger(d) ? Math.abs(d).toLocaleString() : Math.abs(d).toFixed(1);
    return d > 0
      ? `<span class="dk-delta-up">+${absStr}${suffix} ▲</span>`
      : `<span class="dk-delta-down">-${absStr}${suffix} ▼</span>`;
  };

  const inspectorHtml = !targetItem ? `
    <div style="text-align:center;padding:12px 8px;">
      <div style="font-size:12.5px;font-weight:800;color:#f3ead8;margin-bottom:4px;">[${escHtml(selMeta.name)}] 장착 신병 없음</div>
      <div style="font-size:10.5px;color:#a8a49c;margin-bottom:8px;">전역 총대장 보스 토벌 또는 군수상점 보급함에서 신병을 획득하십시오.</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
        <button id="btn-gear-go-boss" class="juicy-btn red sm">총대장 토벌 출진</button>
        <button id="slot-go-shop-chest" class="juicy-btn gold sm">신병 보급상점 (${uiState.shop?.pity || 0}/10)</button>
      </div>
    </div>
  ` : `
    <div style="display:flex;flex-direction:column;gap:7px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div style="display:flex;align-items:center;gap:9px;min-width:0;flex:1;">
          <div class="sq-slot rar-${targetItem.tier}" style="width:48px;height:48px;flex-shrink:0;cursor:default;">
            <img class="slot-art" src="./assets/${selMeta.icon}" style="width:36px;height:36px;" alt="" />
          </div>
          <div style="min-width:0;flex:1;">
            <div style="font-size:10px;color:${pickedBag ? '#6ee7b7' : '#fde68a'};font-weight:700;">
              ${pickedBag ? `[선택 행낭 신병 · ${escHtml(selMeta.name)}]` : `[현재 장착 중 · ${escHtml(selMeta.name)}]`}
              ${targetItem.mythic ? ' · 천하명품' : ''}
            </div>
            <div style="font-size:13.5px;font-weight:800;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(targetItem.title)}</div>
            <div style="font-size:10.5px;color:#fde047;font-weight:700;">
              전투력 CP ${Number(targetItem.cp).toLocaleString()} ${pickedBag ? fmtDelta(targetItem.cp, selGear?.cp) : ''}
            </div>
          </div>
        </div>
      </div>

      <div class="tcg-stat-matrix">
        <div class="tcg-stat-cell"><span class="k">무력(ATK)</span><span class="v">+${Number(targetItem.atk).toLocaleString()} ${pickedBag ? fmtDelta(targetItem.atk, selGear?.atk) : ''}</span></div>
        <div class="tcg-stat-cell"><span class="k">병력(HP)</span><span class="v">+${Number(targetItem.hp).toLocaleString()} ${pickedBag ? fmtDelta(targetItem.hp, selGear?.hp) : ''}</span></div>
        <div class="tcg-stat-cell"><span class="k">일기토 피해</span><span class="v">+${targetItem.duelPct}% ${pickedBag ? fmtDelta(targetItem.duelPct, selGear?.duelPct, '%') : ''}</span></div>
        <div class="tcg-stat-cell"><span class="k">세트 소속</span><span class="v" style="color:#93c5fd;">${escHtml(targetItem.setName.split(' ')[0])} (${targetItem.setCnt || 0}/5)</span></div>
      </div>

      <div style="background:rgba(14,16,20,0.86);border:1px solid rgba(192,132,252,0.35);border-radius:8px;padding:6px 8px;font-size:10.5px;line-height:1.34;">
        <div style="color:#e9d5ff;font-weight:700;">고유 비기 &lt;${escHtml(targetItem.effName)}&gt; — <span style="color:#cbd5e1;font-weight:400;">${escHtml(targetItem.effDesc)}</span></div>
        ${(targetItem.subOpts || []).length > 0 ? `<div style="color:#8ec5c9;font-size:9.5px;margin-top:3px;">추가 연마: ${(targetItem.subOpts || []).map(escHtml).join(' · ')}</div>` : ''}
      </div>
    </div>
  `;

  body.innerHTML = `
    ${uiState.equipFeedback ? `
      <div class="equip-shockwave-banner">
        <img class="ico-inline" src="./assets/hero_skill_8.png?v=13.1" alt="" /> ${escHtml(uiState.equipFeedback)}
      </div>
    ` : ''}

    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:0 2px;">
      <span style="font-size:12px;font-weight:800;color:#fde047;">· 장착 5대 신병 (총 전투력 ${Number(uiState.combatPower || 0).toLocaleString()})</span>
      <button type="button" id="btn-auto-equip-best" class="juicy-btn ${hasAnyUpgradeInBag ? 'green' : 'slate'} sm" style="padding:4px 9px;font-size:10.5px;">
        <img class="ico-inline" src="./assets/kit_2.png?v=13.1" alt="" /> 최적 일괄장착
      </button>
    </div>

    ${topSlotsHtml}

    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;background:rgba(20,19,15,0.88);border:1px solid var(--dk-border);border-radius:9px;padding:5px 9px;font-size:10px;">
      <div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;">
        <span style="color:#f2c45a;font-weight:700;">발동 세트:</span>
        ${activeSets.length === 0
          ? '<span style="color:#9e9a91;">동일 세트 2/4/5장착 시 발동</span>'
          : activeSets.map((as) => `<span class="habby-pill ${as.cnt >= 2 ? 'stage' : ''}" style="font-size:9.5px;padding:1px 6px;">${escHtml(as.name)} (${as.cnt}/5)</span>`).join('')}
      </div>
      <button type="button" id="btn-top-shop-chest" class="juicy-btn slate sm" style="padding:2px 7px;font-size:9.5px;">보급함(${uiState.shop?.pity || 0}/10)</button>
    </div>

    <div class="armory-filter-bar">
      ${[
        { flt: -1, lbl: `전체(${bagList.length})` },
        { flt: 0, lbl: '무기' },
        { flt: 1, lbl: '갑주' },
        { flt: 2, lbl: '옥패' },
        { flt: 3, lbl: '병법' },
        { flt: 4, lbl: '옥새' },
      ].map((f) => `
        <button type="button" class="juicy-btn ${gearSlotFilter === f.flt ? 'blue' : 'slate'} sm" data-gear-flt="${f.flt}" style="padding:4px 2px;font-size:10px;min-width:0;white-space:nowrap;">${f.lbl}</button>
      `).join('')}
    </div>

    ${filteredBag.length === 0 ? `
      <div style="text-align:center;padding:14px 10px;background:rgba(14,16,13,0.82);border:1px solid var(--dk-border);border-radius:11px;color:#9e9a91;font-size:11px;">
        해당 부위에 대기 중인 행낭 신병이 없습니다.
      </div>
    ` : `
      <div class="armory-grid-5 custom-dark-scroll">
        ${filteredBag.map(({ item, i }) => {
          const meta = GEAR_SLOTS[item.slot] || GEAR_SLOTS[0];
          const isSel = selectedBagIdx === i;
          const curEq = uiState.gears[item.slot];
          const isUpgrade = !curEq || item.cp > curEq.cp;
          return `
            <div class="sq-slot rar-${item.tier} ${isSel ? 'selected' : ''}" data-bag-idx="${i}" style="width:100%;height:62px;">
              <span class="slot-tier-tag">${item.mythic ? `${item.tier}!` : item.tier}</span>
              <img class="slot-art" src="./assets/${meta.icon}" style="width:32px;height:32px;" alt="" />
              <span class="slot-bot-lvl" style="color:${isUpgrade ? '#6ee7b7' : '#eae6df'};">${isUpgrade ? '▲UP' : fmtCompact(item.cp)}</span>
            </div>
          `;
        }).join('')}
      </div>
    `}

    <div class="bottom-inspector">
      ${inspectorHtml}
      ${pickedBag ? `
        <div style="display:grid;grid-template-columns:1.3fr 0.85fr;gap:6px;margin-top:8px;">
          <button id="btn-equip-bag" class="juicy-btn green sm" style="font-size:12px;">선택 신병 장착</button>
          <button id="btn-dismantle-bag" class="juicy-btn slate sm" style="font-size:11px;">분해 (+금화/석)</button>
        </div>
      ` : ''}
      <button id="btn-merge-gear" class="juicy-btn ${uiState.bagCount >= 2 ? 'gold' : 'slate'} sm" style="width:100%;margin-top:6px;">
        <img class="ico-inline" src="./assets/dk_ico_bag.png?v=13.1" alt="" />
        ${uiState.bagCount >= 2 ? `행낭 신병 2점 상위 연성 (대기 ${uiState.bagCount}점)` : `신병 상위 연성 (${uiState.bagCount}/2점 — 총대장 격파 시 획득)`}
      </button>
    </div>
  `;

  body.querySelectorAll('[data-gear-flt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      gearSlotFilter = Number(btn.dataset.gearFlt);
      playSfx('click');
      renderFullPage();
    });
  });

  body.querySelector('#btn-auto-equip-best')?.addEventListener('click', () => {
    let equippedAny = false;
    for (let pass = 0; pass < 5; pass++) {
      syncUiSnapshot();
      const curBag = uiState.bagItems || [];
      let bestUpgradeIdx = -1;
      let bestGain = 0;
      for (let bi = 0; bi < curBag.length; bi++) {
        const it = curBag[bi];
        const curEq = uiState.gears[it.slot];
        const gain = it.cp - (curEq ? curEq.cp : 0);
        if (gain > bestGain) {
          bestGain = gain;
          bestUpgradeIdx = it.idx;
        }
      }
      if (bestUpgradeIdx >= 0) {
        wasm.sim_equip_bag_gear?.(bestUpgradeIdx);
        equippedAny = true;
      } else {
        break;
      }
    }
    if (equippedAny) {
      selectedBagIdx = -1;
      playSfx('equip_epic');
      syncUiSnapshot();
      saveProgress();
      updateHudAndMonitor(curFps, avgStepMs);
      renderFullPage();
    } else {
      playSfx('click');
      showToast('현재 행낭에 장착 신병보다 전투력이 높은 장비가 없습니다.');
    }
  });

  body.querySelector('#btn-gear-go-boss')?.addEventListener('click', () => {
    switchTab('battle');
    wasm?.sim_trigger_boss_warning?.();
    syncUiSnapshot();
    updateHudAndMonitor(curFps, avgStepMs);
  });

  const goShopSupply = () => {
    shopSubTab = 'supply';
    switchTab('shop');
  };
  body.querySelector('#slot-go-shop-chest')?.addEventListener('click', goShopSupply);
  body.querySelector('#btn-top-shop-chest')?.addEventListener('click', goShopSupply);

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
        introKicker: 'IMPERIAL SMITHY FORGE · 신병 연성',
        introTitle: '황실 주조로에서 명장 신병 2점이 적염을 뿜습니다…',
        introSub: isHighTier ? '무신전승의 금빛 불길이 주조로를 뒤흔듭니다!!' : '백련강철이 단조되어 상위 등급 명장 보구로 재탄생합니다!',
        vesselSrc: './assets/gacha_altar_chest.png?v=13.1',
        omenClass,
        isHighTier,
        climaxKicker: forged.mythic ? 'IMPERIAL RELIC FORGED!!' : (isHighTier ? 'EPIC RELIC FORGED!!' : 'ALCHEMY COMPLETE!'),
        climaxTitle: `${forged.title} 연성!!`,
        climaxDesc: `고유 효과 <${forged.effName}> 및 ${forged.setName} 부여 완료!`,
        bestGrade: forged.tier,
        bestBadge: `${forged.tier}등급${forged.mythic ? ' · 천하명품' : ''} 연성`,
        bestArt: `./assets/${gMeta.icon}`,
        bestName: forged.title,
        bestRibbon: forged.mythic ? '천하명품 x1.58 대성공!!' : `전투력 CP ${Number(forged.cp).toLocaleString()}`,
        bestRibbonBg: forged.mythic ? 'linear-gradient(90deg,#99221b,#c89d54)' : 'linear-gradient(90deg,#2563eb,#16a34a)',
        reportTitle: '신병 상위 연성 · 최종 리포트',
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
          </div>
        `,
        moreLabel: remainCnt >= 2 ? `연속 상위 연성 진행! (대기 ${remainCnt}점)` : null,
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
        <img class="ico-inline" src="./assets/zone_0.png?v=13.1" alt="" /> 중원지도
      </button>
      <button class="juicy-btn ${mapSubView === 'road' ? 'gold' : 'slate'} sm" data-map-view="road" style="padding:5px 2px;font-size:10.5px;min-width:0;white-space:nowrap;">
        <img class="ico-inline" src="./assets/stone_2.png?v=13.1" alt="" /> ${zm.code}존 진군
      </button>
      <button class="juicy-btn ${mapSubView === 'cards' ? 'gold' : (totalCards > 0 ? 'gem' : 'slate')} sm" data-map-view="cards" style="padding:5px 2px;font-size:10.5px;min-width:0;white-space:nowrap;position:relative;">
        <img class="ico-inline" src="./assets/cardpack_6.png?v=13.1" alt="" /> 등용(${totalCards})
      </button>
      <button class="juicy-btn ${mapSubView === 'tower' ? 'gold' : (tw.claimableCnt > 0 ? 'gem' : 'slate')} sm" data-map-view="tower" style="padding:5px 2px;font-size:10.5px;min-width:0;white-space:nowrap;position:relative;">
        <img class="ico-inline" src="./assets/tower_emblem.png?v=13.1" alt="" /> 무신탑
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
          <span class="habby-pill stage game-stroke" style="font-size:10px;">MUSOU SURVIVAL TOWER</span>
          <span style="font-size:10.5px;color:#fde68a;font-weight:700;">
            ${tw.bestFloor > 0 ? `내 최고 도달 기록: ${tw.bestFloor}층` : '첫 등반 신기록에 도전하세요!'}
          </span>
        </div>

        <div class="tower-hall-top">
          <div class="tower-emblem-stage">
            <img src="./assets/tower_emblem.png?v=13.1" alt="무한의 탑" />
          </div>
          <div style="min-width:0;display:flex;flex-direction:column;gap:4px;">
            <div class="game-stroke" style="font-size:16px;color:#fde047;line-height:1.2;">통천무신탑 · 일기당천 혈전</div>
            <div style="font-size:10.5px;color:#dbeafe;line-height:1.34;word-break:keep-all;">
              <b>1층</b>에서 출발해 <b>${(tw.floorMax || 12).toFixed(0)}초 생존</b>할 때마다 전투 중단 없이 자동으로 다음 층계로 승급합니다!
              층이 높아질수록 적군 대군 물량과 무력이 기하급수로 강해집니다.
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
              <img class="ico-inline" src="./assets/dk_ico_battle.png?v=13.1" alt="" /> 등반 중(${tw.floor}층) 복귀
            </button>
            <button type="button" id="btn-start-infinite-tower" class="juicy-btn gold" style="font-size:12.5px;padding:8px 6px;">
              <img class="ico-inline" src="./assets/dk_ico_tower.png?v=13.1" alt="" /> 1층 새로 출발
            </button>
          </div>
        ` : `
          <button type="button" id="btn-start-infinite-tower" class="juicy-btn gold" style="width:100%;font-size:14px;padding:9px 12px;">
            <img class="ico-md" src="./assets/dk_ico_tower.png?v=13.1" alt="" /> 1층부터 통천무신탑 출진 시작!
          </button>
        `}
      </div>

      <div class="tower-rule-strip">
        <div class="game-stroke" style="font-size:11.5px;color:#8ec5c9;margin-bottom:2px;">· 층별 자동 군세 증폭 &amp; 적군 총대장 규칙</div>
        <div>• 매 층 승급: 병력 즉시 회복 + 호위막 충전 + 금화 하사 (짝수 층 무혼석 보너스)</div>
        <div>• <b>5층마다</b> 무장 등용첩 + 선봉교위 출현 · <b>10층마다</b> 초거대 적군 총대장 강림 및 명장 신병 드랍!</div>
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
        <span class="game-stroke" style="font-size:12.5px;color:#fde047;">· 최초 돌파 층계 영구 전공 포상</span>
        <span style="font-size:10px;color:#93c5fd;">달성 즉시 옥벽·무혼석·등용첩 수령</span>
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
              +${m.gems} 옥벽 · 무혼석+${m.stones} · ${m.packZone}등용첩+2
            </div>
            <button type="button" class="juicy-btn ${m.ready ? 'green' : 'slate'} sm claim-tower-ms-btn" data-tmidx="${m.idx}" style="width:100%;padding:4px 6px;font-size:10.5px;">
              ${m.claimed ? '<img class="ico-inline" src="./assets/kit_2.png?v=13.1" alt="" /> 수령 완료' : (m.ready ? '업적 보상 수령!' : `${m.floor}층 도달 필요`)}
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
      playSfx('battle_start');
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
          `<img class="world-route-dot ${nextOpen ? '' : 'locked-dot'}" src="./assets/kit_0.png?v=13.1" style="left:${px.toFixed(1)}%;top:${py.toFixed(1)}%;" alt="" />`
        );
      }
    }

    const pinsHtml = ZONE_META.map((z) => {
      const zStart = z.z * 20 + 1;
      const zUnlocked = uiState.sandboxUnlock || zStart <= cleared + 1;
      const zDone = Math.max(0, Math.min(20, cleared - z.z * 20));
      const isCur = z.z === mapZoneSel;
      const boss20 = getStageBossId(z.z, 20);
      const pinArt = z.z >= 6 ? `./assets/boss_hd_${boss20}.png?v=13.1` : `./assets/cardpack_${z.z}.png?v=13.1`;
      return `
        <button class="world-zone-pin danger-${z.z} ${isCur ? 'current-zone' : ''} ${zUnlocked ? '' : 'locked-zone'}" data-world-zone="${z.z}" style="left:${z.wx}%;top:${z.wy}%;">
          <img class="pin-pack-ico" src="${pinArt}" alt="" />
          ${z.z >= 5 ? '<img src="./assets/shop_3.png?v=13.1" style="position:absolute;top:-6px;right:2px;width:15px;height:15px;object-fit:contain;" alt="" />' : ''}
          <div class="game-stroke" style="font-size:10.5px;color:#fff;white-space:nowrap;">${z.code}존 · ${z.shortName}</div>
          <span class="pin-danger-tag game-stroke">${z.dangerLabel}</span>
          <div style="font-size:8.5px;color:${zUnlocked ? '#fde68a' : '#94a3b8'};display:flex;align-items:center;gap:2px;">
            <img src="./assets/${!zUnlocked ? 'kit_1.png' : (zDone >= 20 ? 'kit_2.png' : 'stone_2.png?v=13.1')}" style="width:10px;height:10px;object-fit:contain;" alt="" />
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
            <img src="./assets/kit_8.png?v=13.1" style="width:12px;height:12px;object-fit:contain;" alt="" />
            드래그 이동 · 전역 거점 터치 시 진군로 개방 (${cleared}/140)
          </div>
          ${routeDots.join('')}
          ${pinsHtml}
        </div>
      </div>

      <div class="bottom-inspector" style="padding:7px 10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div style="display:flex;align-items:center;gap:7px;min-width:0;flex:1;">
            <img src="./assets/cardpack_${zm.z}.png?v=13.1" style="width:34px;height:34px;object-fit:contain;flex-shrink:0;" alt="" />
            <div style="min-width:0;flex:1;">
              <div class="game-stroke" style="font-size:12px;color:#fde047;line-height:1.25;word-break:keep-all;">${zm.title} (${zm.dangerLabel})</div>
              <div style="font-size:10px;color:#cbd5e1;font-family:'Pretendard',sans-serif;line-height:1.3;word-break:keep-all;">${escHtml(zm.conceptDesc)}</div>
            </div>
          </div>
          <div style="display:flex;gap:4px;flex-shrink:0;">
            ${totalCards > 0 ? `
              <button id="btn-world-open-cards" class="juicy-btn gem sm" style="padding:5px 7px;font-size:10.5px;white-space:nowrap;">
                개봉(${totalCards})
              </button>
            ` : ''}
            <button id="btn-enter-zone-road" class="juicy-btn green sm" style="padding:5px 8px;font-size:11px;white-space:nowrap;">
              진군로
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
      const mapW = vp.scrollWidth || 720;
      const mapH = vp.scrollHeight || 660;
      vp.scrollLeft = Math.max(0, (focusZ.wx / 100) * mapW - vp.clientWidth * 0.5);
      vp.scrollTop = Math.max(0, (focusZ.wy / 100) * mapH - vp.clientHeight * 0.55);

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
          <span class="game-stroke" style="font-size:15px;color:#fde047;">삼고초려 무장 등용 제단</span>
          <span class="habby-pill stage game-stroke" style="font-size:10.5px;">명장·밀봉 천장 ${pity} / 20통</span>
        </div>
        <div style="font-size:11px;color:#e2e8f0;font-family:'Pretendard',sans-serif;line-height:1.35;word-break:keep-all;">
          전역 적장을 격파해 획득한 시대별 등용첩을 한 번에 개봉하십시오! 중복 등용첩은 자동으로 1~5성 관직을 승급합니다.
        </div>
        <div class="exp-bar-shell" style="height:22px;flex-shrink:0;">
          <div style="height:100%;width:${Math.max(8, pityPct)}%;background:linear-gradient(90deg,#2d5a46,#4d8b6f,#c9a461);border-radius:999px;"></div>
          <div class="game-stroke" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:10px;color:#fff;padding:0 6px;">
            20통마다 상위 명장 & 밀봉 교역조서 100% 확정!
          </div>
        </div>
        <button id="btn-bulk-open-all" class="juicy-btn ${totalCards > 0 ? 'gem' : 'slate'}" style="width:100%;font-size:14px;padding:9px 10px;line-height:1.25;">
          <img class="ico-md" src="./assets/cardpack_6.png?v=13.1" alt="" />
          ${totalCards > 0 ? `모아둔 전 전역 등용첩 한번에 개봉!! (총 ${totalCards}통)` : '보유 등용첩 0통 — 적장 보스를 격파해 등용첩을 확보하십시오!'}
        </button>
      </div>

      <div class="pack-grid-7">
        ${ZONE_META.map((z) => {
          const cnt = petCards[z.z] || 0;
          return `
            <div class="pack-card-box ${cnt > 0 ? 'has-cards' : ''}">
              <div style="display:flex;align-items:center;gap:9px;min-width:0;flex:1;">
                <img class="pack-art" src="./assets/cardpack_${z.z}.png?v=13.1" alt="" />
                <div style="min-width:0;flex:1;display:flex;flex-direction:column;gap:2px;">
                  <div class="game-stroke" style="font-size:12.5px;color:#fde047;line-height:1.25;word-break:keep-all;">[${z.code}존] ${z.packName}</div>
                  <div style="font-size:10.5px;color:${cnt > 0 ? '#4ade80' : '#94a3b8'};line-height:1.25;">보유 수량: <b>${cnt}장</b> · ${z.shortName}</div>
                </div>
              </div>
              <button class="juicy-btn ${cnt > 0 ? 'green' : 'slate'} sm open-zone-pack-btn" data-pz="${z.z}" style="padding:6px 10px;font-size:11px;flex-shrink:0;white-space:nowrap;">
                ${cnt > 0 ? `${cnt}장 전량 개봉` : `${z.code}존 보스 드랍`}
              </button>
            </div>
          `;
        }).join('')}
      </div>

      ${renderPackBulkSupplyWidget(false)}

      <div class="bottom-inspector" style="padding:9px 11px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span class="game-stroke" style="font-size:13px;color:#e5c683;">천자 보옥 신화 명장 즉시 초빙</span>
          <span style="font-size:10.5px;color:#fde68a;">최고 해금 [${uiState.highZone}존+] 상위 등급 확률업!</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1.35fr;gap:6px;">
          <button id="btn-prem-card-1" class="juicy-btn blue sm">
            <img class="ico-inline" src="./assets/ui_6.png?v=13.1" alt="" /> 1회 초빙 (150보옥)
          </button>
          <button id="btn-prem-card-10" class="juicy-btn gold sm">
            <img class="ico-inline" src="./assets/ui_6.png?v=13.1" alt="" /> 10연속 초빙 (1,350보옥)
          </button>
        </div>
      </div>
    `;

    bindMapSegBar(body);
    bindPackBulkSupplyEvents(body);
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
  const bossProf = getStageBossProfile(mapZoneSel, mapStageSel);
  const bossId = bossProf.visualId;
  const bossSpec = uiState.catalog[bossProf.catalogSid] || uiState.catalog[0];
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
        `<img class="stone-bridge-pebble ${nextOpen ? '' : 'locked-pebble'}" src="./assets/stone_1.png?v=13.1" style="left:${bx.toFixed(1)}%;top:${Math.round(by)}px;" alt="" />`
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
    const stBossArt = BOSS_HD_SET.has(stBossId) ? `./assets/boss_hd_${stBossId}.png?v=13.1` : `./assets/pet_${stBossId}.png?v=13.1`;
    const topActorHtml = isSelected
      ? `<img class="stone-top-actor" src="./assets/class_${uiState.playerClass}.png?v=13.1" alt="" />`
      : (isBoss ? `<img class="stone-top-actor" src="${stBossArt}" style="${isUnlocked ? '' : 'filter:brightness(0.55);'}" alt="" />` : '');
    const cornerBadge = isCleared
      ? '<img class="stone-corner-ico" src="./assets/kit_2.png?v=13.1" alt="" />'
      : (!isUnlocked ? '<img class="stone-corner-ico" src="./assets/kit_1.png?v=13.1" alt="" />' : '');

    return `
      <button class="stepping-stone-node ${isBoss ? 'boss-stone' : ''} ${isSelected ? 'selected-stone' : ''}" data-mst="${st}" style="left:${pos.xPct}%;top:${pos.yPx}px;">
        ${topActorHtml}
        <img class="stone-plat-img" src="./assets/stone_${stoneIdx}.png?v=13.1" style="${!isUnlocked && isBoss ? 'filter:grayscale(0.65) brightness(0.75);' : ''}" alt="" />
        ${cornerBadge}
        <span class="stone-num-pill game-stroke">${zm.code}-${st}${st === 20 ? ' 군주' : (isBoss ? ' 보스' : '')}</span>
      </button>
    `;
  }).join('');

  body.innerHTML = `
    ${modeSegHtml}
    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
      <button id="btn-back-worldmap" class="juicy-btn blue sm" style="padding:4px 9px;font-size:11.5px;">
        <img class="ico-inline" src="./assets/zone_0.png?v=13.1" alt="" /> 대륙 월드맵
      </button>
      <div class="game-stroke" style="font-size:13.5px;color:#fde047;text-align:right;">
        ${zm.title} <span style="font-size:11px;color:#fda4af;">(${zm.dangerLabel})</span>
      </div>
    </div>

    <div id="stone-road-vp" class="stone-road-viewport" style="background-image:url('./assets/road_bg_${zm.z}.jpg?v=13.1');">
      <div class="stone-road-canvas">
        <div class="stone-road-shade"></div>
        ${bridgePebbles.join('')}
        ${stonesHtml}
      </div>
    </div>

    <div class="bottom-inspector" style="padding:7px 9px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:5px;">
        <div class="game-stroke" style="font-size:12.5px;color:#fde047;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
          [${zm.code}-${mapStageSel}] ${mapStageSel === 20 ? '조닝 최종 군주 제단' : (mapStageSel % 5 === 0 ? '중간 보스 수호석' : '전역 요충지 전장')}
          <span style="font-size:10.5px;color:#93c5fd;">(권장 Lv.${recLv})</span>
        </div>
        <span class="habby-pill game-stroke" style="font-size:10px;padding:1px 6px;border-color:${diffInfo.color};color:${diffInfo.color};">
          ${diffInfo.tag}
        </span>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;background:rgba(13,19,34,0.88);border:1.5px solid var(--ink);border-radius:11px;padding:4px 7px;margin-bottom:5px;">
        <div style="display:flex;align-items:center;gap:6px;min-width:0;flex:1;">
          <div class="sq-slot rar-${bossSpec.grade}" style="width:34px;height:34px;flex-shrink:0;cursor:default;">
            <img class="slot-art" src="./assets/${BOSS_HD_SET.has(bossId) ? `boss_hd_${bossId}.png?v=13.1` : `pet_${bossId}.png?v=13.1`}" style="width:27px;height:27px;" alt="" />
          </div>
          <div style="min-width:0;flex:1;">
            <div style="font-size:10px;color:#e5c683;line-height:1.25;word-break:keep-all;">적군 총대장 · ${escHtml(bossProf.name)} (${escHtml(bossSpec.skill)})</div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-top:2px;">
              <span style="font-size:9px;color:#93c5fd;white-space:nowrap;">출현 적군 병종:</span>
              <div style="display:flex;gap:3px;align-items:center;">
                ${[0, 1, 2, 3].map((k) => {
                  const mid = (mapZoneSel * 4 + k) % 32;
                  return `<img src="./assets/mob_wild_${mid}.png?v=13.1" title="${escHtml(WILD_MOB_NAMES[mid] || '적군 병졸')}" style="width:21px;height:21px;object-fit:contain;background:rgba(30,41,59,0.85);border:1px solid #475569;border-radius:5px;padding:1px;" alt="" />`;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;gap:2px;background:rgba(38,30,18,0.88);border:1.5px solid rgba(212,176,106,0.72);border-radius:9px;padding:3px 6px;flex-shrink:0;">
          <div style="display:flex;align-items:center;gap:2px;">
            <img src="./assets/ui_12.png?v=13.1" style="width:16px;height:16px;object-fit:contain;" alt="" />
            <img src="./assets/cardpack_${zm.z}.png?v=13.1" style="width:18px;height:18px;object-fit:contain;" alt="" />
          </div>
          <span class="game-stroke" style="font-size:8.5px;color:#fde047;">명장신병+${cardMin}~${cardMax}통</span>
        </div>
      </div>

      <button id="btn-launch-stage" class="juicy-btn ${selUnlocked ? 'green' : 'slate'}" style="width:100%;font-size:13px;padding:6px 10px;">
        <img class="ico-inline" src="./assets/${selUnlocked ? 'ui_2.png?v=13.1' : 'kit_1.png?v=13.1'}" alt="" />
        ${selUnlocked ? `[${zm.code}-${mapStageSel}] 요충지 출진! (${selCleared ? '카드 파밍' : '첫 클리어 +1장'})` : `선행 요충지 평정 시 [${zm.code}-${mapStageSel}] 해금`}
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
      showToast('선행 요충지 수비장을 먼저 격파해 진군로를 여세요!');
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

// 4) [무장열전 v11.0] 정통 TCG 컬렉터블 카드 디자인 (앞면: 실사 영웅 초상화 + 직관적 7등급 프레임 <-> 뒷면: 3D 플립 전장 캐릭터 디자인 & 세부 능력치!)
function renderPokedexWorldPage(body) {
  if (pokedexSubTab === 'zones') pokedexSubTab = 'dex';
  const segHtml = `
    <div class="seg-bar" style="grid-template-columns:repeat(2,minmax(0,1fr));">
      <button class="juicy-btn ${pokedexSubTab === 'dex' ? 'gold' : 'slate'} sm" data-dex-sub="dex" style="min-width:0;padding:6px 6px;">100인 무장열전 카드 (${uiState.pokedexCount}/100)</button>
      <button class="juicy-btn ${pokedexSubTab === 'market' ? 'gold' : 'slate'} sm" data-dex-sub="market" style="min-width:0;padding:6px 6px;">교역소 · 막사 · 마신</button>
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
    const spSpriteSrc = isBossEntry ? `./assets/boss_hd_${sp.id}.png?v=13.1` : `./assets/pet_${sp.id}.png?v=13.1`;
    const spPortraitSrc = `./assets/portrait_${sp.id}.jpg?v=13.1`;
    const habitatZoneIdx = Math.max(0, ZONE_META.findIndex((zm) => zm.pool.includes(sp.id)));
    const habitatMeta = ZONE_META[habitatZoneIdx] || ZONE_META[0];
    const activePetsNow = uiState.activePets || [];
    const slotUnlockedNow = uiState.slotUnlocked || [true, false, false];

    const baseAtk = Number(sp.atk || 40);
    const baseCd = Number(sp.cd || 1.2);
    const baseRangeM = ((Number(sp.range || 200)) / 36.0).toFixed(1);
    const estDps = Math.round(baseAtk / Math.max(0.2, baseCd));

    const deployButtonsHtml = isBossEntry ? `
      <button id="btn-dex-go-habitat" class="juicy-btn red sm" data-hz="${habitatZoneIdx}" style="width:100%;">
        <img class="ico-inline" src="./assets/dk_ico_boss.png?v=13.1" alt="" />
        적군 총대장 전용 — [${habitatMeta.title}] 토벌 출진
      </button>
    ` : (sp.caught ? `
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;">
        ${[0, 1, 2].map((sIdx) => {
          const isEqHere = activePetsNow[sIdx] && activePetsNow[sIdx].species === sp.id;
          const isOpen = Boolean(slotUnlockedNow[sIdx]);
          const reqLv = sIdx === 1 ? 10 : 20;
          const btnCls = isEqHere ? 'gold' : (isOpen ? 'green' : 'slate');
          const lbl = isEqHere
            ? `<img class="ico-inline" src="./assets/kit_2.png?v=13.1" alt="" /> 슬롯 ${sIdx + 1} 출전중`
            : (isOpen ? `슬롯 ${sIdx + 1} 배치` : `슬롯 ${sIdx + 1} (Lv.${reqLv})`);
          return `<button type="button" class="juicy-btn ${btnCls} sm" data-dex-deploy-slot="${sIdx}" data-slot-open="${isOpen ? '1' : '0'}" data-req-lv="${reqLv}" style="min-width:0;padding:5px 4px;font-size:10px;">${lbl}</button>`;
        }).join('')}
      </div>
    ` : `
      <button id="btn-dex-go-habitat" class="juicy-btn blue sm" data-hz="${habitatZoneIdx}" style="width:100%;">
        <img class="ico-inline" src="./assets/cardpack_${habitatZoneIdx}.png?v=13.1" alt="" />
        출몰지 [${habitatMeta.title}] 등용첩 획득 이동
      </button>
    `);

    body.innerHTML = `
      ${segHtml}
      ${nextColl ? `
        <div class="stat-up-row" style="padding:5px 9px;background:rgba(24,22,18,0.92);">
          <div style="display:flex;align-items:center;gap:7px;min-width:0;">
            <img src="./assets/shop_13.png?v=13.1" style="width:24px;height:24px;object-fit:contain;" alt="" />
            <div style="min-width:0;">
              <div class="game-stroke" style="font-size:11.5px;color:#fde047;">${escHtml(nextColl.title)} (${nextColl.cur}/${nextColl.req}명) · 무력+${nextColl.atkPct}%</div>
            </div>
          </div>
          <button id="btn-claim-coll" class="juicy-btn ${collReady ? 'green' : 'slate'} sm" data-cidx="${nextColl.idx}" style="white-space:nowrap;padding:4px 8px;font-size:10px;">
            ${nextColl.claimed ? '달성완료' : (collReady ? `보상(+${nextColl.gems}보옥)` : '수집중')}
          </button>
        </div>
      ` : ''}

      <!-- 대표 선택 무장 3D 플립 TCG 쇼케이스 카드 (앞면: 실사 초상화 <-> 뒷면: 전장 외형 & 세부 능력치) -->
      <div class="tcg-flip-scene">
        <div id="featured-tcg-card" class="tcg-flip-inner ${tcgCardFlipped ? 'is-flipped' : ''}">
          <!-- [앞면: 실사 영웅 초상화 + 직관적 등급 프레임] -->
          <div class="tcg-face tcg-face-front tcg-rar-${sp.grade}">
            <div class="tcg-hero-portrait-frame">
              <img src="${spPortraitSrc}" alt="${escHtml(sp.name)}" />
              <div style="position:absolute;top:5px;left:5px;display:flex;gap:3px;align-items:center;">
                ${renderFacBadge(sp.factionId ?? sp.faction)}
              </div>
              <span class="tcg-grade-gem" style="position:absolute;top:5px;right:5px;">${sp.grade}${isBossEntry ? ' 총대장' : ''}</span>
            </div>
            <div style="display:flex;flex-direction:column;justify-content:space-between;min-width:0;gap:5px;z-index:2;">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                  <span style="font-size:10px;color:#fde68a;font-weight:800;">NO.${String(sp.id + 1).padStart(3, '0')} · ${escHtml(sp.role)} · ${escHtml(sp.elem)}</span>
                  <button type="button" id="btn-flip-to-back" class="juicy-btn gold sm" style="padding:3px 8px;font-size:10px;white-space:nowrap;">뒷면 능력치</button>
                </div>
                <div class="game-stroke" style="font-size:17px;color:#ffffff;margin-top:2px;word-break:keep-all;">${escHtml(sp.name)}</div>
                <div style="font-size:11.5px;color:#fde047;font-weight:800;margin-top:2px;">고유 비기: ${escHtml(sp.skill)}</div>
                <div style="font-size:10.5px;color:#e2e8f0;line-height:1.34;margin-top:3px;word-break:keep-all;">${escHtml(sp.desc)}</div>
              </div>
              <div style="display:flex;flex-direction:column;gap:4px;">
                <div style="font-size:9.5px;color:#93c5fd;">카드를 터치하거나 [뒷면 능력치]를 누르면 전장 외형과 세부 수치가 표시됩니다.</div>
              </div>
            </div>
          </div>

          <!-- [뒷면: 전장 캐릭터 디자인 + 세부 전투 능력치 명세] -->
          <div class="tcg-face tcg-face-back tcg-rar-${sp.grade}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <div style="display:flex;align-items:center;gap:5px;min-width:0;">
                ${renderFacBadge(sp.factionId ?? sp.faction)}
                <span class="game-stroke" style="font-size:14px;color:#fde047;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">#${String(sp.id + 1).padStart(3, '0')} ${escHtml(sp.name)} · 세부 능력치</span>
              </div>
              <button type="button" id="btn-flip-to-front" class="juicy-btn blue sm" style="padding:3px 8px;font-size:10px;flex-shrink:0;">앞면 초상화</button>
            </div>

            <div style="display:grid;grid-template-columns:88px 1fr;gap:9px;align-items:center;">
              <div style="height:92px;background:rgba(8,10,14,0.82);border:1px solid rgba(255,232,165,0.35);border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px;">
                <img src="${spSpriteSrc}" style="width:66px;height:66px;object-fit:contain;" alt="" />
                <span style="font-size:8.5px;color:#cbd5e1;">전장 외형</span>
              </div>
              <div class="tcg-stat-matrix">
                <div class="tcg-stat-cell"><span class="k">기본 무력</span><span class="v">ATK ${baseAtk}</span></div>
                <div class="tcg-stat-cell"><span class="k">공격 주기</span><span class="v">${baseCd.toFixed(2)}초</span></div>
                <div class="tcg-stat-cell"><span class="k">유효 사거리</span><span class="v">${baseRangeM}m</span></div>
                <div class="tcg-stat-cell"><span class="k">기대 화력</span><span class="v" style="color:#6ee7b7;">${estDps} DPS</span></div>
                <div class="tcg-stat-cell"><span class="k">전술 역할</span><span class="v" style="color:#93c5fd;">${escHtml(sp.role)}·${escHtml(sp.elem)}</span></div>
                <div class="tcg-stat-cell"><span class="k">출몰 전역</span><span class="v">${habitatMeta.code}존</span></div>
              </div>
            </div>

            <div style="font-size:10px;color:#e2e8f0;background:rgba(0,0,0,0.48);border-radius:7px;padding:4px 7px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              <b style="color:#fde047;">[${escHtml(sp.skill)}]</b> ${escHtml(sp.desc)}
            </div>
          </div>
        </div>
      </div>

      <!-- [v12.1] 3D 회전 미러링 간섭을 100% 원천 차단한 평면 고정 슬롯 배치 바 (슬롯 1/2/3 정확도 100%!) -->
      <div style="background:rgba(13,20,38,0.92);border:1px solid var(--dk-border);border-radius:10px;padding:5px 7px;flex-shrink:0;">
        ${deployButtonsHtml}
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;flex-shrink:0;">
        <div style="display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:2.5px;flex:1;">
          ${grades.map((g) => `
            <button class="juicy-btn ${dexGradeFilter === g ? 'blue' : 'slate'} sm dex-flt-btn" data-g="${g}" style="min-width:0;padding:4px 1px;font-size:9.5px;">
              ${g === 'ALL' ? '전체' : g}
            </button>
          `).join('')}
        </div>
        <button type="button" id="btn-toggle-deck-side" class="juicy-btn ${tcgDeckBackMode ? 'gold' : 'slate'} sm" style="padding:4px 7px;font-size:9.5px;flex-shrink:0;white-space:nowrap;">
          ${tcgDeckBackMode ? '덱:뒷면스탯' : '덱:실사앞면'}
        </button>
      </div>

      <div class="tcg-deck-grid">
        ${filtered.map((c) => {
          const cIsBoss = BOSS_HD_SET.has(c.id);
          const cSprite = cIsBoss ? `./assets/boss_hd_${c.id}.png?v=13.1` : `./assets/pet_${c.id}.png?v=13.1`;
          const cPort = `./assets/portrait_${c.id}.jpg?v=13.1`;
          const cAtk = Number(c.atk || 40);
          const cCd = Number(c.cd || 1.2).toFixed(1);
          return `
            <div class="dex-tile tcg-mini-card tcg-rar-${c.grade} ${c.caught ? '' : 'uncaught'} ${c.id === selectedDexId ? 'selected' : ''}" data-dex-id="${c.id}">
              ${!tcgDeckBackMode ? `
                <img class="tcg-port-img" src="${cPort}" alt="" />
                <div class="tcg-card-frame-overlay"></div>
                <div class="tcg-mini-top">
                  ${renderFacBadge(c.factionId ?? c.faction)}
                  <span class="tcg-grade-gem">${c.grade}</span>
                </div>
                <div class="tcg-mini-bot">
                  <div class="tcg-mini-name">${escHtml(c.name)}</div>
                  <div class="tcg-mini-sub">${cIsBoss ? '총대장' : c.role} · ${c.elem}</div>
                </div>
              ` : `
                <div class="tcg-card-frame-overlay"></div>
                <div class="tcg-mini-top">
                  ${renderFacBadge(c.factionId ?? c.faction)}
                  <span class="tcg-grade-gem">${c.grade}</span>
                </div>
                <div class="tcg-mini-back-body">
                  <img class="tcg-mini-sprite" src="${cSprite}" style="${c.caught ? '' : 'filter:grayscale(0.75) brightness(0.5);'}" alt="" />
                  <div class="tcg-mini-stat-pills">
                    <span>무력 ${cAtk}</span>
                    <span>${cCd}s</span>
                  </div>
                </div>
                <div class="tcg-mini-bot" style="padding-top:4px;">
                  <div class="tcg-mini-name">${escHtml(c.name)}</div>
                </div>
              `}
              ${c.caught ? '<img src="./assets/kit_2.png?v=13.1" style="position:absolute;bottom:5px;right:5px;width:14px;height:14px;z-index:4;" alt="" />' : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    bindDexSubBar(body);
    const toggleFlip = (e) => {
      if (e.target.closest('button') && !e.target.closest('#btn-flip-to-back') && !e.target.closest('#btn-flip-to-front')) return;
      tcgCardFlipped = !tcgCardFlipped;
      playSfx('click');
      body.querySelector('#featured-tcg-card')?.classList.toggle('is-flipped', tcgCardFlipped);
    };
    body.querySelector('#btn-flip-to-back')?.addEventListener('click', (e) => { e.stopPropagation(); toggleFlip(e); });
    body.querySelector('#btn-flip-to-front')?.addEventListener('click', (e) => { e.stopPropagation(); toggleFlip(e); });
    body.querySelector('.tcg-hero-portrait-frame')?.addEventListener('click', toggleFlip);

    body.querySelector('#btn-toggle-deck-side')?.addEventListener('click', () => {
      tcgDeckBackMode = !tcgDeckBackMode;
      playSfx('click');
      renderFullPage();
    });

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
        const clickedId = Number(el.dataset.dexId);
        if (selectedDexId === clickedId) {
          tcgCardFlipped = !tcgCardFlipped;
        } else {
          selectedDexId = clickedId;
        }
        playSfx('click');
        renderFullPage();
      });
    });
    body.querySelectorAll('[data-dex-deploy-slot]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const sIdx = Number(btn.dataset.dexDeploySlot);
        if (btn.dataset.slotOpen !== '1') {
          playSfx('click');
          showToast(`Lv.${btn.dataset.reqLv} 달성 시 슬롯 ${sIdx + 1}이 해금됩니다!`);
          return;
        }
        selectedPetSlot = sIdx;
        wasm.sim_equip_species_from_dex?.(sp.id, sIdx);
        playSfx('merge');
        syncUiSnapshot();
        saveProgress();
        updateHudAndMonitor(curFps, avgStepMs);
        renderFullPage();
      });
    });
    body.querySelectorAll('#btn-dex-go-habitat').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        mapZoneSel = Number(e.currentTarget.dataset.hz);
        mapStageSel = 1;
        mapSubView = 'road';
        switchTab('map');
      });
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
            <img class="ico-inline" src="./assets/shop_14.png?v=13.1" alt="" /> 천하 제후 명장 등용첩 교역소
          </span>
          <span style="font-size:10.5px;color:#93c5fd;">등용첩 봉인 명장 직교역</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">
          ${marketList.map((m) => `
            <div style="min-width:0;background:#11192d;border:2px solid var(--ink);border-radius:12px;padding:7px 7px;display:flex;flex-direction:column;justify-content:space-between;gap:5px;">
              <div style="display:flex;align-items:center;gap:6px;min-width:0;">
                <img src="./assets/pet_${m.species}.png?v=13.1" style="width:30px;height:30px;object-fit:contain;flex-shrink:0;" alt="" />
                <div style="min-width:0;flex:1;">
                  <div class="game-stroke" style="font-size:11px;color:#fff;line-height:1.25;word-break:keep-all;">[${m.grade}] ${escHtml(m.name)} ${m.stage}성</div>
                  <div style="font-size:9.5px;color:#94a3b8;line-height:1.25;word-break:keep-all;">판매자: ${escHtml(m.seller)}</div>
                </div>
              </div>
              <button class="juicy-btn ${m.sold ? 'slate' : 'gem'} sm mkt-buy-btn" data-midx="${m.idx}" style="width:100%;min-width:0;padding:4px 4px;font-size:10.5px;">
                ${m.sold ? '판매 완료' : `<img class="ico-inline" src="./assets/ui_6.png?v=13.1" alt="" /> ${m.price} 낙찰구입`}
              </button>
            </div>
          `).join('')}
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="game-stroke" style="font-size:13px;">내 무장 대기소 (${list.length}명 · 수수료 10% 정산)</span>
      </div>
      <div class="storage-scroll-box" style="display:flex;flex-direction:column;gap:6px;max-height:190px;overflow-y:auto;">
        ${list.length === 0 ? `
          <div class="stat-up-row" style="justify-content:center;padding:14px;color:#94a3b8;font-size:11.5px;">
            보관 중인 무장이 없습니다. [등용첩 개봉]에서 명장 등용첩을 한번에 개봉해 보십시오!
          </div>
        ` : list.map((p) => `
          <div class="stat-up-row" style="padding:6px 9px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <div class="sq-slot rar-${p.grade}" style="width:44px;height:44px;cursor:default;">
                <img class="slot-art" src="./assets/pet_${p.species}.png?v=13.1" style="width:34px;height:34px;" alt="" />
              </div>
              <div>
                <div class="game-stroke" style="font-size:12.5px;">[${p.grade}] ${escHtml(p.name)} ${p.stage}성</div>
                <div style="font-size:10px;color:${p.tradeable ? '#4ade80' : '#94a3b8'};font-family:'Pretendard',sans-serif;">
                  ${p.tradeable ? '등용첩 밀봉 [교역가능]' : '일반 등용 [귀속]'}
                </div>
              </div>
            </div>
            <div style="display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end;">
              ${[0, 1, 2].map((sIdx) => {
                const sOpen = Boolean((uiState.slotUnlocked || [true, false, false])[sIdx]);
                return `<button type="button" class="juicy-btn ${sOpen ? 'blue' : 'slate'} sm st-equip-btn" data-idx="${p.idx}" data-target-slot="${sIdx}" style="padding:4px 6px;font-size:10px;">${sIdx + 1}번배치</button>`;
              }).join('')}
              ${p.tradeable ? `<button type="button" class="juicy-btn gem sm st-sell-btn" data-idx="${p.idx}" style="padding:4px 6px;font-size:10px;">+${Math.round(p.marketGems * 0.9)} 매각</button>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="bottom-inspector">
        <div style="display:flex;align-items:center;gap:10px;">
          <img src="./assets/boss_hd_98.png?v=13.1" style="width:48px;height:48px;object-fit:contain;" alt="" />
          <div style="flex:1;">
            <div class="game-stroke" style="font-size:14px;color:#fde047;">마신 토벌전: 천하무쌍 마신 여포</div>
            <div style="font-size:11px;color:#cbd5e1;font-family:'Pretendard',sans-serif;">최고 누적 피해: ${Number(uiState.bestWbDmg).toLocaleString()} · 5성 승급용 무혼석 대량 획득</div>
          </div>
        </div>
        <button id="btn-go-wb" class="juicy-btn ${wbUnlocked ? 'red' : 'slate'} sm" style="width:100%;margin-top:7px;">
          <img class="ico-inline" src="./assets/${wbUnlocked ? 'zone_8.png?v=13.1' : 'kit_1.png?v=13.1'}" alt="" />
          ${wbUnlocked ? '호로관 마신 토벌전 즉시 출진!' : 'Lv.30 달성 시 마신 토벌전 해금'}
        </button>
        <button id="btn-dex-go-tower" class="juicy-btn gold sm" style="width:100%;margin-top:6px;">
          <img class="ico-inline" src="./assets/dk_ico_tower.png?v=13.1" alt="" />
          통천무신탑 최고 층수 도전 (최고 ${uiState.tower?.bestFloor || 0}층)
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
            introKicker: 'IMPERIAL JADE DECREE · 보옥 명장 초빙',
            introTitle: '황실 초빙 조서의 봉인이 경건하게 열립니다…',
            introSub: `[${offer.grade}등급] 밀봉 등용 조서가 찬란한 서기를 뿜어냅니다!`,
            vesselSrc: './assets/gacha_altar_chest.png?v=13.1',
            omenClass: r >= 5 ? 'tier-mythic' : (r >= 3 ? 'tier-gold' : 'tier-purple'),
            isHighTier,
            climaxKicker: isHighTier ? 'FAMOUS WARLORD RECRUITED!!' : 'GENERAL RECRUITED!',
            climaxTitle: `[${offer.grade}등급] ${offer.name} (${offer.stage}성) 초빙 성사!!`,
            climaxDesc: '예비 막사 및 무장열전에 즉시 등록되었습니다!',
            bestGrade: offer.grade,
            bestBadge: `${offer.grade}등급 · ${offer.stage}성 초빙`,
            bestArt: `./assets/pet_${offer.species}.png?v=13.1`,
            bestName: `${offer.name} (${offer.stage}성)`,
            bestRibbon: `${offer.price} 보옥 초빙 성공!`,
            bestRibbonBg: 'linear-gradient(90deg,#99221b,#b88635)',
            reportTitle: '교역소 명장 초빙 · 최종 리포트',
            summaryText: `천거인 ${offer.seller} · 소모 보옥 ${offer.price}개 · 예비 막사 즉시 합류`,
            kpis: [
              { label: '초빙 등급', val: `${offer.grade}등급` },
              { label: '초기 성급', val: `${offer.stage}성` },
              { label: '초빙 예물', val: `${offer.price} 보옥` },
            ],
            singleWide: true,
            gridHtml: `
              <div class="pulled-pet-card sq-slot rar-${offer.grade}" style="width:100%;height:auto;padding:12px 10px;gap:5px;cursor:default;">
                <span class="slot-tier-tag">${offer.grade}등급 · ${offer.stage}성</span>
                <img class="pulled-art" src="./assets/pet_${offer.species}.png?v=13.1" style="width:64px;height:64px;" alt="" />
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
        const tSlot = btn.dataset.targetSlot !== undefined ? Number(btn.dataset.targetSlot) : selectedPetSlot;
        selectedPetSlot = tSlot;
        wasm.sim_equip_storage_pet(Number(btn.dataset.idx), tSlot);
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
      <button class="juicy-btn ${shopSubTab === 'supply' ? 'gold' : 'slate'} sm" data-shop-sub="supply" style="min-width:0;padding:6px 4px;">군수 · 황실보물함</button>
      <button class="juicy-btn ${shopSubTab === 'pass' ? 'gold' : 'slate'} sm" data-shop-sub="pass" style="min-width:0;padding:6px 4px;">천하무쌍 패스</button>
      <button class="juicy-btn ${shopSubTab === 'mission' ? 'gold' : 'slate'} sm" data-shop-sub="mission" style="min-width:0;padding:6px 4px;">일일군령 5종</button>
    </div>
  `;

  if (shopSubTab === 'supply') {
    const pityPct = Math.min(100, Math.round((sh.pity / 10) * 100));
    body.innerHTML = `
      ${segHtml}
      <div class="stat-up-row" style="background:linear-gradient(90deg,rgba(116,36,30,0.52),rgba(20,24,31,0.95));border-color:rgba(212,176,106,0.68);">
        <div style="display:flex;align-items:center;gap:10px;">
          <img src="./assets/shop_6.png?v=13.1" style="width:44px;height:44px;object-fit:contain;" alt="" />
          <div>
            <div class="game-stroke" style="font-size:14.5px;color:#ebd39b;">오늘의 무료 군수청 하사품</div>
            <div style="font-size:11px;color:#d6d0c4;font-family:'Pretendard',sans-serif;">+150 옥벽 · +5,000 금화 · 시대별 무장 등용첩 +3통</div>
          </div>
        </div>
        <button id="btn-daily-free" class="juicy-btn ${sh.dailyFree ? 'green' : 'slate'} sm">
          ${sh.dailyFree ? '무료 수령!' : '수령 완료'}
        </button>
      </div>

      <div style="background:rgba(16,20,26,0.94);border:1.5px solid rgba(197,162,100,0.34);border-radius:16px;padding:10px 11px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
          <span class="game-stroke" style="font-size:13.5px;color:#e5c683;">천하명품 신병 &amp; 상위전역 등용첩 천장 보급</span>
          <span class="habby-pill stage game-stroke" style="font-size:11px;">확정 천장 ${sh.pity} / 10회</span>
        </div>
        <div class="exp-bar-shell" style="height:20px;margin-bottom:9px;">
          <div style="height:100%;width:${Math.max(8, pityPct)}%;background:linear-gradient(90deg,#2d5a46,#4d8b6f,#c9a461);border-radius:999px;"></div>
          <div class="game-stroke" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:11px;color:#f5efe4;">
            10회마다 [천하명품 신병 + 상위전역 등용첩] 확정!
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
          <div style="min-width:0;background:linear-gradient(180deg,#1d222b,#11141b);border:1.5px solid rgba(148,136,112,0.45);border-radius:14px;padding:8px 5px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:4px;">
            <img src="./assets/shop_4.png?v=13.1" style="width:46px;height:46px;object-fit:contain;" alt="" />
            <div class="game-stroke" style="font-size:11.5px;color:#efeae0;">군수 성장 보급함</div>
            <div style="font-size:9.5px;color:#a8a296;line-height:1.25;">무혼석+3 · 등용첩+2</div>
            <button class="juicy-btn gold sm open-chest-btn" data-ck="0" style="width:100%;font-size:10.5px;padding:5px 4px;">3,500 G</button>
          </div>
          <div style="min-width:0;background:linear-gradient(180deg,#182a24,#0f1715);border:1.5px solid rgba(74,135,108,0.65);border-radius:14px;padding:8px 5px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:4px;">
            <img src="./assets/shop_5.png?v=13.1" style="width:46px;height:46px;object-fit:contain;" alt="" />
            <div class="game-stroke" style="font-size:11.5px;color:#bfe8d3;">명장 성물함 1회</div>
            <div style="font-size:9.5px;color:#a8b8af;line-height:1.25;">상위 신병 · 천장+1</div>
            <button class="juicy-btn blue sm open-chest-btn" data-ck="1" style="width:100%;font-size:10.5px;padding:5px 4px;">120 보옥</button>
          </div>
          <div style="min-width:0;background:linear-gradient(180deg,#332615,#141210);border:2px solid #d4b06a;border-radius:14px;padding:8px 5px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:4px;">
            <img src="./assets/shop_5.png?v=13.1" style="width:46px;height:46px;object-fit:contain;filter:drop-shadow(0 0 8px rgba(212,176,106,0.65));" alt="" />
            <div class="game-stroke" style="font-size:11.5px;color:#f3dca2;">성물함 10연차</div>
            <div style="font-size:9.5px;color:#dfc484;line-height:1.25;">10%할인 · 신화 확정!</div>
            <button class="juicy-btn gem sm open-chest-btn" data-ck="2" style="width:100%;font-size:10.5px;padding:5px 4px;">1,080 보옥</button>
          </div>
        </div>
      </div>

      ${renderPackBulkSupplyWidget(true)}
    `;

    bindShopSubBar(body);
    bindPackBulkSupplyEvents(body);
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
                <span class="pulled-tag-ribbon game-stroke" style="background:${g.mythic ? 'linear-gradient(90deg,#99221b,#c89d54)' : '#2563eb'};">CP ${fmtCompact(g.cp)}</span>
              </div>
            `);
          }
          if (dCards > 0) {
            const hz = Math.min(6, Math.max(0, uiState.highZone || 0));
            cardsHtml.push(`
              <div class="pulled-pet-card sq-slot rar-S" style="width:100%;height:auto;cursor:default;">
                <span class="slot-tier-tag">등용첩</span>
                <img class="pulled-art" src="./assets/cardpack_${hz}.png?v=13.1" alt="" />
                <div class="game-stroke" style="font-size:10.5px;color:#fde047;">봉인 등용첩</div>
                <span class="pulled-tag-ribbon game-stroke" style="background:#2f6b53;">+${dCards}통 획득</span>
              </div>
            `);
          }
          if (dStones > 0) {
            cardsHtml.push(`
              <div class="pulled-pet-card sq-slot rar-A" style="width:100%;height:auto;cursor:default;">
                <span class="slot-tier-tag">성장재화</span>
                <img class="pulled-art" src="./assets/ui_7.png?v=13.1" alt="" />
                <div class="game-stroke" style="font-size:10.5px;color:#f5dfa8;">무혼석</div>
                <span class="pulled-tag-ribbon game-stroke" style="background:#8f6b2e;">+${dStones}개 획득</span>
              </div>
            `);
          }
          const bestMeta = bestGear ? (GEAR_SLOTS[bestGear.slot] || GEAR_SLOTS[0]) : null;
          runGachaTheater({
            introKicker: ck === 2 ? 'IMPERIAL CHEST x10 · 성물함 10연차' : (ck === 1 ? 'WARLORD RELIC CHEST · 명장 성물함' : 'SUPPLY CHEST · 군수 보급함'),
            introTitle: '황실 명장 성물함의 자물쇠가 경건하게 열립니다…',
            introSub: isHighTier ? '찬란한 천하명품 서기가 성물함 틈새로 터져 나옵니다!!' : '명장 신병과 봉인 등용첩 보급품을 개봉합니다!',
            vesselSrc: './assets/gacha_altar_chest.png?v=13.1',
            omenClass: bestGear?.mythic || bestR >= 5 ? 'tier-mythic' : (isHighTier ? 'tier-gold' : 'tier-blue'),
            isHighTier,
            climaxKicker: bestGear?.mythic ? 'MYTHIC RELIC JACKPOT!!' : 'TREASURE UNSEALED!',
            climaxTitle: bestGear ? `${bestGear.title} 출현!!` : `무혼석 +${dStones} · 등용첩 +${dCards}통 획득!`,
            climaxDesc: '성물함 개봉 전리품 목록을 정산합니다…',
            bestGrade: bestGear ? bestGear.tier : 'A',
            bestBadge: bestGear ? `${bestGear.tier}등급 하이라이트` : '군수 보급 완료',
            bestArt: bestMeta ? `./assets/${bestMeta.icon}` : './assets/gacha_jackpot_crest.png?v=13.1',
            bestName: bestGear ? bestGear.title : `봉인 등용첩 +${dCards}통`,
            bestRibbon: bestGear?.mythic ? '천하명품 성물 당첨!!' : `신병 +${newGears.length}점 · 첩 +${dCards}통`,
            bestRibbonBg: bestGear?.mythic ? 'linear-gradient(90deg,#99221b,#c89d54)' : 'linear-gradient(90deg,#2d5a46,#b88635)',
            reportTitle: '성물함 보급 · 최종 정산 리포트',
            summaryText: `신규 신병 +${newGears.length}점 · 봉인 등용첩 +${dCards}통 · 무혼석 +${dStones}개`,
            kpis: [
              { label: '획득 신병', val: `+${newGears.length}점` },
              { label: '추가 등용첩', val: `+${dCards}통` },
              { label: '무혼석', val: `+${dStones}개` },
            ],
            gridHtml: cardsHtml.join(''),
            moreLabel: (uiState.totalCards || 0) > 0 ? `획득 등용첩 즉시 개봉! (${uiState.totalCards}통)` : null,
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
  } else if (shopSubTab === 'pass') {
    const expInTier = sh.passExp % 100;
    const freeMask = sh.freeMask || 0;
    const premMask = sh.premMask || 0;
    body.innerHTML = `
      ${segHtml}
      <div class="paperdoll-stage" style="grid-template-columns:82px 1fr;padding:10px 12px;">
        <img src="./assets/shop_7.png?v=13.1" style="width:74px;height:74px;object-fit:contain;" alt="" />
        <div style="display:flex;flex-direction:column;gap:5px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="game-stroke" style="font-size:16px;color:#fde047;">천하무쌍 군략 패스 Lv.${sh.passTier}/20</span>
            <span class="habby-pill stage game-stroke" style="font-size:10.5px;">EXP ${expInTier}/100</span>
          </div>
          <div style="font-size:11px;color:#cbd5e1;font-family:'Pretendard',sans-serif;">
            적병 격파·적장 총대장 평정마다 군공 경험치가 자동 누적됩니다!
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            <button id="btn-unlock-pass" class="juicy-btn ${sh.passPrem ? 'slate' : 'gem'} sm" style="font-size:11px;">
              ${sh.passPrem ? '프리미엄 활성화됨' : '황실 패스 개방 (980보옥)'}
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
                기본 군자금: ${(t * 1200).toLocaleString()}G + 무혼석 ${2 + Math.floor(t / 3)}개 ${fDone ? '(수령됨)' : ''}
              </div>
              <div style="font-size:11px;color:${pDone ? '#6ee7b7' : '#e5c683'};">
                황실특전: +${t % 5 === 0 ? 180 : 65}보옥${t % 4 === 0 ? '+등용첩' : ''} ${pDone ? '(수령됨)' : ''}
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
        <img src="./assets/shop_12.png?v=13.1" style="width:28px;height:28px;object-fit:contain;" alt="" />
        <span class="game-stroke" style="font-size:14px;color:#fde047;">일일 대장군 군령 (보옥 & 무혼석 하사)</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${missions.map((m) => {
          const done = m.prog >= m.target;
          return `
            <div class="stat-up-row" style="padding:9px 11px;">
              <div style="flex:1;min-width:0;">
                <div class="game-stroke" style="font-size:13px;color:#fff;">${escHtml(m.title)} (${Math.min(m.prog, m.target)}/${m.target})</div>
                <div style="font-size:11px;color:#93c5fd;font-family:'Pretendard',sans-serif;margin-top:2px;">
                  하사품: +${m.gems} 보옥 · 무혼석 +${m.stones}개 · 등용첩 보너스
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
    ? `무신탑 ${tw.floor}층`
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

  // [v12.1] 캐릭터 옆 시야를 가리던 전리품 캡슐 폐기 -> 상단 금화/무혼석 재화 HUD에서 +수치가 직관적으로 상승!
  if (uiState.charCreated) {
    if (prevGoldVal >= 0 && uiState.gold > prevGoldVal) {
      const diffG = uiState.gold - prevGoldVal;
      if (diffG >= 1) spawnTopHudResourceDelta('gold', diffG);
    }
    if (prevStonesVal >= 0 && uiState.evoStones > prevStonesVal) {
      spawnTopHudResourceDelta('stone', uiState.evoStones - prevStonesVal);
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

  document.getElementById('ult-ico').src = './assets/ui_11.png?v=13.1';
  document.getElementById('ult-lbl').textContent = ultOnCd ? `${uiState.ultCd.toFixed(1)}` : '무쌍기';
  const ultIcoEl = document.getElementById('ult-ico');
  if (ultIcoEl) {
    const desiredUltSrc = `./assets/hero_skill_${(uiState.playerClass || 0) * 3 + 2}.png?v=13.1`;
    if (!ultIcoEl.getAttribute('src')?.includes(`hero_skill_${(uiState.playerClass || 0) * 3 + 2}.png`)) {
      ultIcoEl.src = desiredUltSrc;
    }
  }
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
      document.getElementById('txt-combo').textContent = `${uiState.combo} 연참 · 금화+${bonusPct}%`;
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
      const bVis = bh.visualId ?? bh.species;
      document.getElementById('boss-hud-ico').src = (bh.isBoss && BOSS_HD_SET.has(bVis))
        ? `./assets/boss_hd_${bVis}.png?v=13.1`
        : `./assets/mob_wild_${bh.species % 32}.png?v=13.1`;
      const crownEl = bossHudEl.querySelector('.boss-crown-tag');
      if (crownEl) crownEl.src = `./assets/shop_${bh.elite === 2 ? 4 : 3}.png`;
      const prefix = bh.isBoss ? `[${bh.grade}총대장]` : (bh.elite === 2 ? '[군량치중병]' : '[선봉교위]');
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
                  <img src="./assets/tactic_ico_${pc.ico}.png?v=13.1" style="width:14px;height:14px;object-fit:contain;border-radius:3px;" alt="" />
                  ${escHtml(pc.name)}
                </span>
              `).join('');
        }
        const rarNames = ['정예 병법', '비전 묘계', '패왕 비책', '금낭 초월오의'];
        const clsTag = CLASS_META[uiState.playerClass || 0]?.name || '주군';
        const box = document.getElementById('draft-cards-box');
        if (box) {
          box.innerHTML = cards.map((c, cIdx) => `
            <button class="tactic-card-btn rar-${c.rar}" data-draft-slot="${cIdx}">
              <div class="tactic-ico-box">
                <img src="./assets/tactic_ico_${c.ico}.png?v=13.1" style="border-radius:7px;" alt="" />
              </div>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;">
                  <span style="font-size:10.5px;color:#fde047;">[${rarNames[c.rar] || '전술'} · ${escHtml(clsTag)} ${escHtml(c.badge)}]</span>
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
              playSfx('scroll');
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
          ? '보옥 긴급 재기 (50 보옥 · 병력 100%)'
          : '무료 긴급 재기 (판당 1회 · 병력 100% + 방벽)';
      }
      const defRetLbl = document.getElementById('lbl-defeat-retreat');
      if (defRetLbl) {
        defRetLbl.textContent = uiState.tower?.inRun
          ? '등반 종료 · 최종 층수 기록 리포트 확인'
          : '전리품 정산 후 본진 군막으로 귀환';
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
      if (klEl) klEl.textContent = `${Number(tw.kills || 0).toLocaleString()}명`;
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
      ? `./assets/boss_hd_${uiState.wildSpecies}.png?v=13.1`
      : `./assets/pet_${uiState.wildSpecies}.png?v=13.1`;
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
      if (packImg) packImg.src = `./assets/cardpack_${uiState.lastClearCardZone || 0}.png?v=13.1`;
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

// ===== [v10.0] 수묵 금박 2.5D 전장 렌더러 (실시간 실루엣 투영 그림자 + 전장 불티·안개 파티클 + 4막 생애주기 플립북) =====
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
let cachedCtxPattern = null;

// [Phase 2] 스프라이트 알파 마스크 기반 실시간 2.5D 사선 투영 그림자 캐시 (WeakMap으로 프레임당 할당 0!)
const silhouetteShadowCache = new WeakMap();
function getSilhouetteCanvas(img) {
  if (!img?.complete || !img.naturalWidth) return null;
  let sil = silhouetteShadowCache.get(img);
  if (sil) return sil;
  const dim = img.naturalWidth > 300 ? 128 : 96;
  sil = document.createElement('canvas');
  sil.width = dim;
  sil.height = dim;
  const sctx = sil.getContext('2d');
  sctx.drawImage(img, 0, 0, dim, dim);
  sctx.globalCompositeOperation = 'source-in';
  sctx.fillStyle = '#0a0907';
  sctx.fillRect(0, 0, dim, dim);
  silhouetteShadowCache.set(img, sil);
  return sil;
}

const emberWarmCanvas = (() => {
  const c = document.createElement('canvas');
  c.width = 24; c.height = 24;
  const g = c.getContext('2d');
  const rad = g.createRadialGradient(12, 12, 0.8, 12, 12, 11);
  rad.addColorStop(0.0, 'rgba(255, 251, 210, 1.0)');
  rad.addColorStop(0.35, 'rgba(251, 146, 60, 0.88)');
  rad.addColorStop(0.72, 'rgba(220, 38, 38, 0.34)');
  rad.addColorStop(1.0, 'rgba(220, 38, 38, 0.0)');
  g.fillStyle = rad;
  g.fillRect(0, 0, 24, 24);
  return c;
})();

const emberCoolCanvas = (() => {
  const c = document.createElement('canvas');
  c.width = 24; c.height = 24;
  const g = c.getContext('2d');
  const rad = g.createRadialGradient(12, 12, 0.8, 12, 12, 11);
  rad.addColorStop(0.0, 'rgba(240, 253, 250, 1.0)');
  rad.addColorStop(0.40, 'rgba(125, 211, 252, 0.78)');
  rad.addColorStop(1.0, 'rgba(56, 189, 248, 0.0)');
  g.fillStyle = rad;
  g.fillRect(0, 0, 24, 24);
  return c;
})();

// [v10.1] 스튜디오 4각 다이아몬드 금속 반사광(Gold / Forged Steel) 오프스크린 스프라이트 & 알파 마스크 광택 스윕 캔버스
function buildStarGlintCanvas(coreRgb, rayRgb, glowRgba) {
  const sz = 56;
  const half = sz * 0.5;
  const c = document.createElement('canvas');
  c.width = sz;
  c.height = sz;
  const g = c.getContext('2d');
  const rad = g.createRadialGradient(half, half, 0.5, half, half, half * 0.72);
  rad.addColorStop(0.0, `rgba(${coreRgb}, 0.96)`);
  rad.addColorStop(0.28, glowRgba);
  rad.addColorStop(1.0, 'rgba(255, 240, 190, 0.0)');
  g.fillStyle = rad;
  g.fillRect(0, 0, sz, sz);

  const drawRay = (angle, len, thick, alpha) => {
    g.save();
    g.translate(half, half);
    g.rotate(angle);
    g.globalAlpha = alpha;
    const lg = g.createLinearGradient(-len, 0, len, 0);
    lg.addColorStop(0.0, `rgba(${rayRgb}, 0.0)`);
    lg.addColorStop(0.38, `rgba(${rayRgb}, 0.82)`);
    lg.addColorStop(0.5, `rgba(${coreRgb}, 1.0)`);
    lg.addColorStop(0.62, `rgba(${rayRgb}, 0.82)`);
    lg.addColorStop(1.0, `rgba(${rayRgb}, 0.0)`);
    g.fillStyle = lg;
    g.beginPath();
    g.moveTo(-len, 0);
    g.quadraticCurveTo(0, -thick, len, 0);
    g.quadraticCurveTo(0, thick, -len, 0);
    g.closePath();
    g.fill();
    g.restore();
  };
  drawRay(0, half * 0.94, 2.2, 0.98);
  drawRay(Math.PI * 0.5, half * 0.94, 2.2, 0.98);
  drawRay(Math.PI * 0.25, half * 0.52, 1.35, 0.68);
  drawRay(-Math.PI * 0.25, half * 0.52, 1.35, 0.68);
  return c;
}

const glintGoldCanvas = buildStarGlintCanvas('255, 254, 245', '255, 224, 130', 'rgba(255, 206, 84, 0.44)');
const glintSteelCanvas = buildStarGlintCanvas('255, 255, 255', '205, 236, 255', 'rgba(148, 212, 255, 0.40)');

const metalSweepScratch = (() => {
  const c = document.createElement('canvas');
  c.width = 112;
  c.height = 112;
  return c;
})();
const metalSweepCtx = metalSweepScratch.getContext('2d');

function drawAlphaMaskedMetallicSheen(targetCtx, spriteImg, cx, cy, sz, flipX, tSec, seed = 0, intensity = 0.42) {
  if (!spriteImg?.complete || !spriteImg.naturalWidth || intensity <= 0.01) return;
  const cyc = (tSec * 0.46 + seed) % 1.0;
  if (cyc > 0.52) return; // 2.17초 주기 중 1.1초간 날카로운 사선 금속 광택 스윕!
  const u = cyc / 0.52;
  const env = Math.sin(u * Math.PI);
  const dim = 112;
  metalSweepCtx.globalCompositeOperation = 'source-over';
  metalSweepCtx.clearRect(0, 0, dim, dim);
  metalSweepCtx.drawImage(spriteImg, 0, 0, dim, dim);
  metalSweepCtx.globalCompositeOperation = 'source-in';
  const bandPos = -dim * 0.45 + u * dim * 1.9;
  const lg = metalSweepCtx.createLinearGradient(bandPos - 28, bandPos - 24, bandPos + 28, bandPos + 24);
  lg.addColorStop(0.0, 'rgba(255, 244, 196, 0.0)');
  lg.addColorStop(0.38, 'rgba(255, 236, 168, 0.52)');
  lg.addColorStop(0.50, 'rgba(255, 254, 245, 0.95)');
  lg.addColorStop(0.62, 'rgba(216, 238, 255, 0.48)');
  lg.addColorStop(1.0, 'rgba(255, 244, 196, 0.0)');
  metalSweepCtx.fillStyle = lg;
  metalSweepCtx.fillRect(0, 0, dim, dim);

  targetCtx.save();
  targetCtx.globalCompositeOperation = 'lighter';
  targetCtx.globalAlpha = Math.min(0.75, intensity * env);
  targetCtx.translate(cx, cy);
  targetCtx.scale(flipX, 1);
  targetCtx.drawImage(metalSweepScratch, -sz * 0.5, -sz * 0.5, sz, sz);
  targetCtx.restore();
}

function drawMetallicGlintCluster(targetCtx, cx, cy, sz, dir, tSec, seed, count = 2, boost = 1.0) {
  const anchors = [
    [0.26, -0.24, true],   // 우상단 무기창끝·검날 반짝임
    [-0.18, -0.16, false], // 좌상단 견갑·은갑 반사광
    [0.04, -0.34, true],   // 투구 금관·보관 정점 반짝임
    [0.32, 0.08, false],   // 하단 검신·방패 모서리 반사광
  ];
  targetCtx.save();
  targetCtx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < count; i++) {
    const [ax, ay, useGold] = anchors[(i + Math.floor(seed)) % anchors.length];
    const wave = Math.sin(tSec * (5.4 + i * 1.35) + seed * 2.7 + i * 1.9);
    const pulse = Math.max(0, (wave - 0.12) / 0.88);
    if (pulse <= 0.02) continue;
    const ease = pulse * pulse;
    const gSz = Math.max(13, sz * (0.22 + 0.13 * ease) * Math.min(1.35, boost));
    const gx = cx + ax * sz * dir;
    const gy = cy + ay * sz;
    targetCtx.save();
    targetCtx.globalAlpha = Math.min(0.95, (0.34 + 0.62 * ease) * Math.min(1.25, boost));
    targetCtx.translate(gx, gy);
    targetCtx.rotate(Math.sin(tSec * 1.8 + i) * 0.22);
    targetCtx.drawImage(useGold ? glintGoldCanvas : glintSteelCanvas, -gSz * 0.5, -gSz * 0.5, gSz, gSz);
    targetCtx.restore();
  }
  targetCtx.restore();
}

const BATTLE_EMBERS = Array.from({ length: 34 }, (_, i) => ({
  u: ((i * 73) % 100) / 100,
  v: ((i * 41 + 17) % 100) / 100,
  vx: -16 - (i % 5) * 6,
  vy: -20 - (i % 4) * 7,
  sz: 5.5 + (i % 4) * 2.4,
  ph: i * 1.13,
}));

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
  // [v12.1] 게임 시작 시 근접 박진감 시점(580) -> 단계(웨이브 페이즈·인런 기세 1~5단 / 무신탑 층수) 상승에 따라 자동 줌아웃(580 -> 855 -> 보스전 885)!
  let autoComputedW = targetViewW;
  if (autoZoomMode) {
    if (mode === 7) {
      const twFloor = Math.max(1, Number(uiState?.tower?.floor || 1));
      const twProg = Math.min(1, (twFloor - 1) / 14);
      autoComputedW = 585 + twProg * 265;
    } else {
      const wPhase = Math.max(1, Math.min(5, Number(uiState?.wavePhase || 1)));
      const tierStep = Math.max(wPhase, Math.min(5, runTier));
      const elapsedRatio = Math.max(0, Math.min(1, Number(uiState?.stageElapsed || 0) / 75.0));
      const smoothStage = Math.max((tierStep - 1) / 4.0, elapsedRatio * 0.92);
      autoComputedW = 580 + smoothStage * 275; // 1단계 580 -> 2단계 649 -> 3단계 718 -> 4단계 786 -> 5단계 855!
    }
  }
  const desiredW = (mode === 1 || mode === 3) ? 885 : (warnActive ? 845 : (autoZoomMode ? autoComputedW : targetViewW));
  const zoomLerp = autoZoomMode ? Math.min(1, dt * 3.2) : Math.min(1, dt * 7.5);
  smoothViewW += (desiredW - smoothViewW) * zoomLerp;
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

  const drawCastSilhouetteShadow = (img, footX, footY, sz, hopPx = 0, scaleDirX = 1, baseAlpha = 0.25) => {
    const sil = getSilhouetteCanvas(img);
    if (!sil) return;
    const sc = Math.max(0.68, 1.0 - Math.max(0, hopPx) * 0.018);
    ctx.save();
    ctx.globalAlpha = Math.max(0.08, baseAlpha - Math.max(0, hopPx) * 0.008);
    ctx.translate(footX + 6, footY + 2);
    ctx.transform(1, 0, -0.52, 0.34, 0, 0);
    ctx.scale(scaleDirX * sc, sc);
    ctx.drawImage(sil, -sz * 0.5, -sz * 0.94, sz, sz);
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

      const enemySpriteForShadow = isBoss
        ? (bossHdImages[act.sid] || mobWildImages[31])
        : mobWildImages[((act.sid % 32) + 32) % 32];
      if (eState !== 5) {
        drawCastSilhouetteShadow(enemySpriteForShadow, act.x, act.y + sz * 0.38, sz, 0, dir, isBoss ? 0.30 : 0.23);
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
      if (eState !== 5 && (isBoss || eliteKind > 0)) {
        if (isBoss && spImg?.complete) {
          drawAlphaMaskedMetallicSheen(ctx, spImg, act.x + offX, act.y + offY, sz, dir * scX, tSec, act.sid * 0.37, 0.44);
        }
        drawMetallicGlintCluster(
          ctx,
          act.x + offX,
          act.y + offY,
          sz,
          dir,
          tSec,
          act.sid * 1.17,
          isBoss ? 3 : 1,
          (eState === 1 || eState === 2) ? 1.28 : 0.92,
        );
      }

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

      // 1) 2.5D 사선 투영 실루엣 그림자 + 발밑 지면 접촉 AO 그림자
      const isMountedSkin = act.skin === 4;
      drawCastSilhouetteShadow(petImages[act.sid], rx + offX * 0.6, ry + sz * (isMountedSkin ? 0.40 : 0.34), isMountedSkin ? sz * 1.28 : sz, hopY, -pDir, 0.24);
      drawActorShadow(rx + offX * 0.6, ry + sz * (isMountedSkin ? 0.40 : 0.34), sz * (isMountedSkin ? 1.24 : 0.78), sz * (isMountedSkin ? 0.38 : 0.30), hopY, 0.56);

      // 보행 시 발밑 잔먼지 모션
      if (act.petMoving && act.petState === 0 && Math.floor(tSec * 8 + act.slot) % 3 === 0 && mobFxImages[8]?.complete) {
        ctx.save();
        ctx.globalAlpha = isMountedSkin ? 0.52 : 0.36;
        const dustSz = isMountedSkin ? 32 : 24;
        ctx.drawImage(mobFxImages[8], rx - pDir * (isMountedSkin ? 26 : 18) - dustSz * 0.5, ry + sz * 0.18, dustSz, dustSz);
        ctx.restore();
      }

      const pImg = petImages[act.sid];
      if (pImg?.complete) {
        drawEvolvedCompanionRig(
          ctx,
          pImg,
          act.sid,
          act.skin || 0,
          rx + offX,
          ry - (isMountedSkin ? hopY * 0.35 : hopY),
          sz,
          pDir,
          scX,
          scY,
          rot,
          Boolean(act.petMoving || act.petState === 1 || act.petState === 2),
          tSec,
          act.slot,
          hitGlow,
        );
        if (act.syncTier >= 3 || act.petState === 1 || act.petState === 2 || act.skin >= 1) {
          drawAlphaMaskedMetallicSheen(ctx, pImg, rx + offX, ry - hopY - (isMountedSkin ? sz * 0.24 : 0), sz * (isMountedSkin ? 0.88 : 1.0), -pDir * scX, tSec, act.slot * 0.41 + 0.2, 0.36);
        }
        drawMetallicGlintCluster(
          ctx,
          rx + offX,
          ry - hopY - (isMountedSkin ? sz * 0.18 : 0),
          sz,
          pDir,
          tSec,
          act.sid * 0.73 + act.slot,
          act.skin >= 1 || act.syncTier >= 4 ? 2 : 1,
          (act.petState === 1 || act.petState === 2) ? 1.25 : 0.92,
        );
      }

      // 공격 타격 발톱 / 스킬 발광 / 피격 별 오버레이 스프라이트!
      if (petFxIdx >= 0 && mobFxImages[petFxIdx]?.complete) {
        const fxX = act.petState === 1 ? rx + offX + pDir * (sz * 0.42) : rx + offX;
        const fxY = ry - hopY - sz * (isMountedSkin ? 0.26 : 0.12);
        ctx.drawImage(mobFxImages[petFxIdx], fxX - 19, fxY - 19, 38, 38);
      }

      // 동행 펫 인런 각성 게이지 바 (지면 고정 위치)
      const gaugeFill = act.syncTier >= 5 ? 1.0 : act.syncGauge;
      drawSpriteHpBar(rx, ry + 23, 38, 7, gaugeFill, true);

      const petObj = uiState?.activePets?.[act.slot];
      const specName = uiState?.catalog?.[act.sid]?.name;
      if (petObj) {
        ctx.save();
        ctx.font = "700 10.5px 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.textAlign = 'center';
        ctx.lineWidth = 3.0;
        ctx.strokeStyle = '#111522';
        const isRenamed = specName && petObj.name !== specName;
        ctx.fillStyle = act.syncTier >= 5 ? '#fde047' : (isRenamed ? '#f472b6' : '#bae6fd');
        const facPre = petObj.faction ? `[${petObj.faction}]` : '';
        const lbl = isRenamed ? `${facPre}${petObj.name}·${act.syncTier}단` : `${facPre}기세${act.syncTier}단`;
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

      drawCastSilhouetteShadow(poseImg || classImages[pClass], px, py + 29, hSize, hHop, pFace, 0.28);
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
      if (pAnimState !== 5) {
        const activeHeroSprite = (poseImg?.complete && poseImg.naturalWidth > 0) ? poseImg : classImages[pClass];
        drawAlphaMaskedMetallicSheen(
          ctx,
          activeHeroSprite,
          px,
          py - hHop,
          hSize,
          pFace,
          tSec,
          0.12,
          (pUltActive || pAnimState === 2) ? 0.56 : 0.42,
        );
        drawMetallicGlintCluster(
          ctx,
          px,
          py - hHop,
          hSize,
          pFace,
          tSec,
          pClass * 1.3 + 0.5,
          pUltActive ? 3 : 2,
          (pAnimState === 1 || pAnimState === 2 || pUltActive) ? 1.32 : 1.0,
        );
      }

      if (hOverlayFx >= 0 && mobFxImages[hOverlayFx]?.complete) {
        ctx.drawImage(mobFxImages[hOverlayFx], px - 24, py - hSize * 0.56, 48, 48);
      }

      drawSpriteHpBar(px, py + 34, 58, 12, pHpRatio, true);
      const customHeroName = (uiState?.playerName || '').trim();
      if (customHeroName) {
        ctx.save();
        ctx.font = "800 12px 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif";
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
      if (!isFizzling) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.62 * (0.65 + 0.35 * Math.sin(tSec * 22.0 + pSeed));
        const gSz = waveH * 0.46;
        const tipX = pr.x + Math.cos(pr.ang) * (waveW * 0.24);
        const tipY = pr.y + Math.sin(pr.ang) * (waveW * 0.24);
        ctx.drawImage(clsIdx === 2 || clsIdx === 0 ? glintSteelCanvas : glintGoldCanvas, tipX - gSz * 0.5, tipY - gSz * 0.5, gSz, gSz);
        ctx.restore();
      }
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
    // [v11.0] 실사풍 HDR 코어 발광 패스 (화염·천뢰·검기 폭발 중심부의 물리적 고휘도 광원 효과!)
    if (p > 0.08 && p < 0.68) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = finalAlpha * 0.48 * Math.sin(((p - 0.08) / 0.60) * Math.PI);
      ctx.drawImage(stripImg, f0 * cellW, 0, cellW, cellH, -w * 0.44, -h * anchorY * 0.88, w * 0.88, h * 0.88);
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
    if (currentTab === 'battle' && prog >= 0.015 && prog <= 0.13) {
      const fxPan = Math.max(-0.75, Math.min(0.75, (fx.x1 - camX) / Math.max(180, viewW * 0.55)));
      if (fx.kind >= 30 && fx.kind <= 36) playSfx('boss_slam', fxPan);
      else if (fx.kind === 0 || fx.kind === 4) playSfx('thunder', fxPan);
      else if (fx.kind === 1 && elemId === 4) playSfx('fire', fxPan);
      else if (fx.kind === 6 || (fx.kind === 1 && elemId === 5)) playSfx('ice', fxPan);
      else if (fx.kind === 9 || (fx.kind === 1 && elemId === 1)) playSfx('water', fxPan);
    } else if (currentTab === 'battle' && fx.kind === 10 && prog >= 0.34 && prog <= 0.42) {
      const fxPan = Math.max(-0.75, Math.min(0.75, (fx.x1 - camX) / Math.max(180, viewW * 0.55)));
      playSfx('fire', fxPan);
    }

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
      if (prog < 0.58) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const spA = Math.sin((prog / 0.58) * Math.PI);
        const gSz = d * (0.42 + prog * 0.25);
        ctx.globalAlpha = 0.85 * spA;
        ctx.drawImage(glintGoldCanvas, fx.x1 - gSz * 0.5, fx.y1 - gSz * 0.5, gSz, gSz);
        ctx.restore();
      }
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

  // [Phase 2] 삼국 고전장 부유 화염 불티 · 설원 서리 입자 레이어 (카메라 뷰포트 순환 · 할당 0)
  const emberSprite = curZone === 2 ? emberCoolCanvas : emberWarmCanvas;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let ei = 0; ei < BATTLE_EMBERS.length; ei++) {
    const em = BATTLE_EMBERS[ei];
    const wx = leftW + (((em.u * viewW + tSec * em.vx) % viewW + viewW) % viewW);
    const wy = topW + (((em.v * viewH + tSec * em.vy) % viewH + viewH) % viewH);
    const pulse = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(tSec * 3.8 + em.ph));
    ctx.globalAlpha = (isHighSpectacleZone ? 0.58 : 0.42) * pulse;
    ctx.drawImage(emberSprite, wx, wy, em.sz * 1.45, em.sz);
  }
  ctx.restore();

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
    renderShinsuStagePreviewCanvas(now * 0.001);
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
  } else if (wasm && currentTab === 'pets' && petSubTab === 'custom') {
    renderShinsuStagePreviewCanvas(now * 0.001);
  }
  requestAnimationFrame(mainLoop);
}

// [v12.1] 5단계 전포 외형 진화 렌더러 (단상 60fps 미리보기 & 인게임 60fps 전장 동시 구동!)
// 0: 기본 전포 -> 1: 세공 쌍룡배기·금갑 -> 2: 창천 청룡아우라·어검 -> 3: 업화 주작화염날개·법륜 -> 4: 8프레임 3D 한혈천마 기승!
const MOUNT_BOB_PX   = [0, -5, -3, 2, 1, -4, -2, 1];
const MOUNT_PITCH_RD = [-0.028, -0.062, -0.018, 0.036, 0.018, -0.048, -0.015, 0.028];

function drawEvolvedCompanionRig(targetCtx, pImg, sid, skinId, cx, cy, sz, pDir, scX, scY, rot, isMoving, tSec, slotSeed, hitGlow) {
  if (!pImg?.complete || !pImg.naturalWidth) return;
  const skinnedDrawable = skinId > 0 ? getSkinnedSpriteCanvas(pImg, skinId) : pImg;

  // === [최종 5단계 (skinId === 4): 8프레임 3D 볼류메트릭 한혈천마 기승!] ===
  if (skinId === 4 && mountSteedStripImg?.complete && mountSteedStripImg.naturalWidth >= 2048) {
    const fps = isMoving ? 13.5 : 9.8;
    const fIdx = ((Math.floor(tSec * fps + slotSeed * 1.9) % 8) + 8) % 8;
    const mSz = sz * 1.58;
    const bobWorld = (MOUNT_BOB_PX[fIdx] / 256.0) * mSz;
    const pitch = MOUNT_PITCH_RD[fIdx];

    // Layer 0: 3D 지면 원근 천명 기마 진법 링
    targetCtx.save();
    targetCtx.translate(cx, cy + sz * 0.34);
    targetCtx.scale(1.0, 0.36);
    targetCtx.rotate(tSec * 1.35);
    targetCtx.strokeStyle = 'rgba(250, 204, 21, 0.62)';
    targetCtx.lineWidth = Math.max(1.8, sz * 0.035);
    targetCtx.beginPath();
    targetCtx.arc(0, 0, sz * 0.72, 0, Math.PI * 2);
    targetCtx.stroke();
    targetCtx.strokeStyle = 'rgba(56, 189, 248, 0.52)';
    targetCtx.setLineDash([8, 6]);
    targetCtx.beginPath();
    targetCtx.arc(0, 0, sz * 0.56, 0, Math.PI * 2);
    targetCtx.stroke();
    targetCtx.restore();

    targetCtx.save();
    targetCtx.translate(cx, cy);
    targetCtx.scale(-pDir, 1);

    // Layer 1: 후면 휘날리는 대장군 비단 망토 (skin_part_6)
    const cloakImg = skinPartImages[6];
    if (cloakImg?.complete && cloakImg.naturalWidth > 0) {
      targetCtx.save();
      targetCtx.translate(sz * 0.24, -sz * 0.30 + bobWorld);
      targetCtx.rotate(0.08 + Math.sin(tSec * 7.5 + slotSeed) * 0.09);
      const cSz = sz * 0.96;
      targetCtx.drawImage(cloakImg, -cSz * 0.5, -cSz * 0.5, cSz, cSz);
      targetCtx.restore();
    }

    // Layer 2: 8프레임 3D 한혈천마 본체 & 역동적 질주 다리 모션
    targetCtx.save();
    if (hitGlow) targetCtx.filter = 'brightness(1.9) contrast(1.12)';
    targetCtx.drawImage(mountSteedStripImg, fIdx * 256, 0, 256, 256, -mSz * 0.5, -mSz * 0.44, mSz, mSz);
    targetCtx.filter = 'none';
    targetCtx.restore();

    // Layer 3: 황금 안장(Saddle)에 탑승한 무장 (하단 부츠 자연 테이퍼링 + 말의 8프레임 보폭과 1:1 상하·기울기 동기화!)
    const riderCv = getSeatedRiderCanvas(skinnedDrawable) || skinnedDrawable;
    const rSz = sz * 0.86;
    targetCtx.save();
    targetCtx.translate(mSz * 0.015, -mSz * 0.17 + bobWorld);
    targetCtx.rotate(pitch + rot * 0.35);
    targetCtx.filter = hitGlow ? 'brightness(2.0) contrast(1.15)' : 'drop-shadow(0 2px 6px rgba(0,0,0,0.65))';
    targetCtx.drawImage(riderCv, -rSz * 0.5, -rSz * 0.5, rSz, rSz);
    targetCtx.filter = 'none';
    targetCtx.restore();

    // Layer 4: 전면 3D 차폐 레이어 (말의 뿔 투구·목 갑주·안장 앞머리가 무장 허리/앞다리 앞쪽을 입체적으로 감쌈!)
    if (mountSteedFrontStripImg?.complete && mountSteedFrontStripImg.naturalWidth >= 2048) {
      targetCtx.drawImage(mountSteedFrontStripImg, fIdx * 256, 0, 256, 256, -mSz * 0.5, -mSz * 0.44, mSz, mSz);
    }

    // Layer 5: 말발굽 황금 성운 스파크
    if (glintGoldCanvas) {
      for (let sp = 0; sp < 2; sp++) {
        const ph = (tSec * 3.4 + sp * 0.5 + slotSeed * 0.3) % 1.0;
        const gx = sz * (0.28 + ph * 0.48);
        const gy = sz * (0.30 - ph * 0.16);
        const gSz = sz * 0.24 * (1.0 - ph);
        targetCtx.globalAlpha = (1.0 - ph) * 0.85;
        targetCtx.drawImage(glintGoldCanvas, gx - gSz * 0.5, gy - gSz * 0.5, gSz, gSz);
      }
      targetCtx.globalAlpha = 1.0;
    }

    targetCtx.restore();
    return;
  }

  // === [3단계 창천 청룡기 (skinId === 2) / 4단계 업화 주작기 (skinId === 3): 입체 지면 진법 & 후면 아우라!] ===
  if (skinId === 2 || skinId === 3) {
    targetCtx.save();
    targetCtx.translate(cx, cy + sz * 0.33);
    targetCtx.scale(1.0, 0.36);
    targetCtx.rotate(tSec * (skinId === 2 ? -1.6 : 1.4));
    targetCtx.strokeStyle = skinId === 2 ? 'rgba(56, 189, 248, 0.72)' : 'rgba(251, 113, 133, 0.75)';
    targetCtx.lineWidth = Math.max(1.8, sz * 0.036);
    targetCtx.beginPath();
    targetCtx.arc(0, 0, sz * 0.62, 0, Math.PI * 2);
    targetCtx.stroke();
    targetCtx.restore();
  }

  targetCtx.save();
  targetCtx.translate(cx, cy);
  targetCtx.rotate(rot);
  targetCtx.scale(-pDir * scX, scY);

  // [2단계 명장 용린갑 (skinId === 1)]: 화려한 황금 봉황 후광관 + 쌍룡 등깃(장군 배기) 장착!
  if (skinId === 1) {
    const crest = skinPartImages[1];
    const banners = skinPartImages[0];
    if (crest?.complete && crest.naturalWidth > 0) {
      const cSz = sz * 1.18;
      targetCtx.drawImage(crest, -cSz * 0.5, -cSz * 0.62, cSz, cSz);
    }
    if (banners?.complete && banners.naturalWidth > 0) {
      targetCtx.save();
      targetCtx.rotate(Math.sin(tSec * 3.6 + slotSeed) * 0.035);
      const bSz = sz * 1.38;
      targetCtx.drawImage(banners, -bSz * 0.5, -bSz * 0.60, bSz, bSz);
      targetCtx.restore();
    }
  } else if (skinId === 2) {
    // [3단계 창천 청룡기]: 회전 청룡 뇌전 소용돌이(screen) + 상단 6자루 창천 어검진!
    const vortex = skinPartImages[2];
    const swords = skinPartImages[3];
    if (vortex?.complete && vortex.naturalWidth > 0) {
      targetCtx.save();
      targetCtx.globalCompositeOperation = 'screen';
      targetCtx.globalAlpha = 0.88;
      targetCtx.rotate(tSec * 1.15);
      const vSz = sz * 1.56;
      targetCtx.drawImage(vortex, -vSz * 0.5, -vSz * 0.52, vSz, vSz);
      targetCtx.restore();
    }
    if (swords?.complete && swords.naturalWidth > 0) {
      const floatY = Math.sin(tSec * 4.2 + slotSeed) * (sz * 0.04);
      const sSz = sz * 1.34;
      targetCtx.save();
      targetCtx.globalCompositeOperation = 'screen';
      targetCtx.drawImage(swords, -sSz * 0.5, -sSz * 0.74 + floatY, sSz, sSz);
      targetCtx.restore();
    }
  } else if (skinId === 3) {
    // [4단계 업화 주작기]: 회전 화염 법륜 + 살아 퍼덕이는 거대 주작 화염 날개!
    const wheel = skinPartImages[5];
    const wings = skinPartImages[4];
    if (wheel?.complete && wheel.naturalWidth > 0) {
      targetCtx.save();
      targetCtx.globalCompositeOperation = 'screen';
      targetCtx.globalAlpha = 0.84;
      targetCtx.rotate(-tSec * 0.85);
      const wSz = sz * 1.44;
      targetCtx.drawImage(wheel, -wSz * 0.5, -wSz * 0.54, wSz, wSz);
      targetCtx.restore();
    }
    if (wings?.complete && wings.naturalWidth > 0) {
      const flap = Math.sin(tSec * 5.4 + slotSeed);
      targetCtx.save();
      targetCtx.globalCompositeOperation = 'screen';
      targetCtx.scale(1.0 + flap * 0.10, 1.0 - flap * 0.04);
      const wgSz = sz * 1.72;
      targetCtx.drawImage(wings, -wgSz * 0.5, -wgSz * 0.56, wgSz, wgSz);
      targetCtx.restore();
    }
  }

  // 무장 본체 렌더링
  const auraFilter = skinId === 1 ? 'drop-shadow(0 0 9px rgba(250,204,21,0.88))'
    : (skinId === 2 ? 'drop-shadow(0 0 11px rgba(56,189,248,0.92))'
    : (skinId === 3 ? 'drop-shadow(0 0 11px rgba(244,63,94,0.92))' : 'none'));
  targetCtx.filter = hitGlow ? 'brightness(2.1) contrast(1.15)' : auraFilter;
  targetCtx.drawImage(skinnedDrawable, -sz * 0.5, -sz * 0.5, sz, sz);
  targetCtx.filter = 'none';
  targetCtx.restore();

  // [3·4단계 전면 3D 공전 구체]: 무장 앞쪽 반원을 가로지르는 입체 영기 탄환으로 전·후 3D 공간감 완성!
  if (skinId === 2 || skinId === 3) {
    for (let k = 0; k < 2; k++) {
      const ang = tSec * 2.8 + k * Math.PI + slotSeed;
      if (Math.sin(ang) < 0) continue; // 앞쪽 반원만 무장 위에 그려 진짜 3D 공전 차폐 구현!
      const ox = cx + Math.cos(ang) * (sz * 0.58);
      const oy = cy + Math.sin(ang) * (sz * 0.16) - sz * 0.04;
      const orbR = Math.max(4, sz * 0.09);
      targetCtx.save();
      const grd = targetCtx.createRadialGradient(ox, oy, 0, ox, oy, orbR * 2.2);
      grd.addColorStop(0, '#ffffff');
      grd.addColorStop(0.45, skinId === 2 ? 'rgba(56,189,248,0.95)' : 'rgba(251,146,60,0.95)');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      targetCtx.fillStyle = grd;
      targetCtx.beginPath();
      targetCtx.arc(ox, oy, orbR * 2.2, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.restore();
    }
  }
}

function renderShinsuStagePreviewCanvas(tSec) {
  const stgCv = document.getElementById('shinsu-live-stage-canvas');
  if (!stgCv) return;
  const spId = Number(stgCv.dataset.species || 0);
  const skId = Number(stgCv.dataset.skin || 0);
  const pImg = petImages[spId];
  const g = stgCv.getContext('2d');
  if (!g) return;
  const cw = stgCv.width;
  const ch = stgCv.height;
  g.clearRect(0, 0, cw, ch);
  if (!pImg?.complete || !pImg.naturalWidth) return;

  const breath = Math.sin(tSec * 3.4);
  const baseSz = skId === 4 ? 92 : 96;
  const cy = skId === 4 ? ch - 68 : ch - 82 + breath * 2.2;
  drawEvolvedCompanionRig(
    g,
    pImg,
    spId,
    skId,
    cw * 0.5,
    cy,
    baseSz,
    -1, // 단상 위에서는 좌측 정면 3/4 시선!
    1.0,
    1.0,
    0,
    skId === 4, // 명마 기승 시 8프레임 입체 질주 모션 상시 시연!
    tSec,
    0,
    false,
  );
}

await loadWasmEngine();
updateHudAndMonitor(60, 0.05);
window.addEventListener('beforeunload', () => saveProgress());
window.addEventListener('pagehide', () => saveProgress());
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') saveProgress();
});
window.__petRpgDebug = {
  getUi: () => uiState,
  wasm: () => wasm,
  save: () => saveProgress(),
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
    const tNow = performance.now() * 0.001;
    renderBattlefield(tNow, 0.016);
    renderShinsuStagePreviewCanvas(tNow);
  },
};
requestAnimationFrame(mainLoop);
