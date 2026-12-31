// 해외연수 새 화면 (2026-12-10~) — index.html 에서 옮겨 온 코드. 위 큰 스크립트의 settings · categories · items 등을 그대로 써요
// ───────── 2026-12-10 새 첫 화면 (g2) ─────────
// 위 큰 스크립트의 settings · categories · items · sortSchedule 을 그대로 읽어요 (관리자가 일정을 고치면 저절로 바뀌어요)
// 4일 요약: 아래 G2_DAY 에 날짜별 이름 · 핵심이 있으면 그걸, 없으면 일정에서 시간 있는 일 · 들르는 곳을 골라요
(function () {
  const $ = function (id) { return document.getElementById(id); };
  const esc = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  const G2_DAY = {
    '2027-02-20': { h: '나가사키 · 사세보', st: ['나가사키공항', '하우스텐보스'], key: [['06:00', '인천공항 집결'], ['09:30', '나가사키 도착'], ['', '하우스텐보스'], ['', '전체 만찬']] },
    '2027-02-21': { h: '야나가와 · 후쿠오카', st: ['야나가와', '모모치해변'], key: [['', '야나가와 뱃놀이'], ['', '모모치해변'], ['', '라라포트']] },
    '2027-02-22': { h: '후쿠오카 자유 일정', st: ['후쿠오카'], key: [['', '하루 종일 자유일정'], ['', '저녁식사']] },
    '2027-02-23': { h: '다자이후 · 귀국', st: ['다자이후', '후쿠오카공항'], key: [['', '다자이후 텐만구'], ['', '캐널시티'], ['21:05', '후쿠오카 출발']] }
  };
  // 🍽 날짜별 식사 (2026-12-29 문쌤: 밥이 더 잘 보이게 · B안 = 식사 줄만 그림 + 주황 글씨 + 오른쪽 꼬리표)
  //   re: 일정(관리자 화면) 글에서 찾을 낱말 · ic: 그림(tabler) · c: 그림 색 · tag: 오른쪽 꼬리표 · pl: 장소 덧말 바꾸기
  //   일정에 그 식사 줄이 없으면 after 낱말이 있는 줄 다음에 끼워 넣어 보여요 (x: 넣을 글)
  const ML = { plane: '#d97b1c', coffee: '#9a5b1f', lunch: '#d97b1c', wine: '#7a1f3d' };
  const G2_MEAL = {
    '2027-02-20': [
      { re: /기내식/, ic: 'plane', c: ML.plane, tag: '기내식', x: '기내식', pl: '인천 → 나가사키 비행기 안', after: /출발/ },
      { re: /점심|중식/, ic: 'tools-kitchen-2', c: ML.lunch, tag: '제공' },
      { re: /저녁|만찬|석식/, ic: 'glass-full', c: ML.wine, tag: '호텔 만찬', pl: '사세보 유미하리노오카 호텔 · 전체 만찬', plForce: 1 }],
    '2027-02-21': [
      { re: /조식/, ic: 'coffee', c: ML.coffee, tag: '조식 뷔페' },
      { re: /점심|중식/, ic: 'tools-kitchen-2', c: ML.lunch, tag: '제공', x: '점심식사', after: /뱃놀이|뱃돌이|야나가와\s*뱃/ },
      { re: /저녁|만찬|석식/, ic: 'glass-full', c: ML.wine, tag: '제공' }],
    '2027-02-22': [
      { re: /조식/, ic: 'coffee', c: ML.coffee, tag: '조식 뷔페' },
      { re: /저녁|만찬|석식/, ic: 'glass-full', c: ML.wine, tag: '제공', pl: '하카타역 주변 식당' }],
    '2027-02-23': [
      { re: /조식/, ic: 'coffee', c: ML.coffee, tag: '조식 뷔페' },
      { re: /점심|중식/, ic: 'tools-kitchen-2', c: ML.lunch, tag: '제공', x: '점심식사', after: /다자이후/ }]   // 저녁은 주지 않아서 줄을 아예 빼요 (2026-12-31 문쌤: '각자'라고 쓰면 식비를 준다고 오해할 수 있어요)
  };
  // 📝 장소 칸이 빈 일정 줄에 붙일 설명 한 줄 (하우스텐보스처럼 · 2026-12-29 문쌤) — 관리자 화면에서 장소를 적으면 그 글이 먼저 보여요
  const G2_DESC = [[/다자이후\s*텐만구/, '학문의 신(스가와라노 미치자네)을 모신 신사 · 2월 하순은 매화가 한창이에요'],
    [/난조인/, '길이 41m 청동 와불상(누운 부처님)으로 이름난 절 · 후쿠오카 사사구리 산자락'],
    [/캐널\s*시티/, '운하가 흐르는 큰 쇼핑몰 · GAP, 산리오 캐릭터즈 등 여러 상점을 구경해요'],
    [/야나가와\s*뱃/, '물의 도시 야나가와 수로를 뱃사공이 젓는 나룻배로 둘러봐요 · 겨울엔 발을 데우는 고타쓰 배를 타요'],
    [/모모치/, '후쿠오카타워가 보이는 도심 바닷가 · 모래사장을 걸으며 노을을 구경해요']];   // 2026-12-31 문쌤: 일요일이라 교육기관 시찰 대신
  // 🧭 자유일정 추천 코스 (2026-12-29 문쌤: 여행사처럼 비워 두지 말고 참고용 코스를 소개) — at 낱말이 있는 첫 줄 아래에 붙여 보여요
  //   저녁 모이는 시간은 아직 정해지지 않아서 적지 않아요 (정해지면 관리자 화면 일정에 시간을 넣으면 돼요)
  const G2_FREE = {
    '2027-02-22': { at: /자유/, c: [ // 구시다 신사가 든 '시내 산책'은 뺐어요 (2026-12-29 문쌤: 명성황후 시해 칼 보관 신사) · 2026-12-31 문쌤: 선호가 큰 A · 시내만 남기고 이토시마는 반일투어로, 세 코스
      { n: '유후인 · 벳푸 · 히타 버스투어', ic: 'bus', badge: '미리예약/종일투어', how: '한국인 가이드 동행 · 1인 5만 원대 · 하카타에서 출발 · 하루 종일', go: ['하카타역', '유후인 온천 마을 · 긴린코 호수', '유후다케 (유후인을 품은 산) 풍경', '벳푸 온천', '히타 마메다마치 (옛 거리)', '하카타역'], tip: '자리가 금방 차요. 꼭 미리 예약하고, 돌아오는 시간이 저녁식사에 맞는지 확인해요 · 마지막에 히타 대신 아프리칸 사파리(동물원)에 들르는 투어도 있어요' },
      { n: '이토시마 반일투어', ic: 'beach', badge: '미리예약/반일투어', how: '오후 투어 · 13:40 출발 · 오전엔 쉬거나 시내를 둘러봐요 (직접 가면 JR로 약 1시간)', go: ['하카타역 (13:40 출발)', '마타이치노시오 제염소 · 공방 톳탄 (전통 방식 자연 소금 · 바닷가 공방)', '사쿠라이 후타미가우라 (흰 도리이와 부부바위 · 해 질 녘이 예뻐요)', '하카타역'], tip: '반일투어는 미리 예약해요 · 2월은 바닷바람이 세니 겉옷을 챙겨요 · 직접 가면 버스가 드물어 역에서 택시를 여럿이 타요' },
      { n: '하카타역 · 텐진역 시내 투어', ic: 'shopping-bag', how: '하카타역 ↔ 텐진역 지하철 5분 · 걸어서 약 25분 (캐널시티 · 나카스를 지나요)', go: ['하카타역', 'JR하카타시티 (아뮤플라자 · 한큐백화점 · 옥상 정원)', '지하철로 텐진역', '텐진 백화점 거리 · 지하상가', '나카스 강변', '하카타역'], tip: '멀리 가기 싫은 날 편해요 · 저녁 모이는 하카타역과 가까워 시간 맞추기 좋아요 · 후쿠오카 쇼핑 필수템 정보를 미리 찾아보세요' }],
      note: ['저녁식사(하카타역 주변) 시간에 맞춰 돌아와요 · 시간과 모이는 곳은 추후 안내'] }
  };
  // 카드 네 개씩 한 장 · 옆으로 밀거나 ‹ › 단추로 다음 장 (A~D → E~H)
  function freeCard(c, i) {
    const last = c.go.length - 1;
    return '<div class="fi' + (c.badge ? ' hot' : '') + '"><b><i class="ti ti-' + c.ic + '"></i><span class="fn2">' + 'ABCDEFGH'[i] + '. ' + esc(c.n) + '</span>' + (c.badge ? '<span class="fb">' + esc(c.badge) + '</span>' : '') + '</b>' +
      '<em><i class="ti ti-route"></i><span>' + esc(c.how) + '</span></em>' +
      '<ol class="fr">' + c.go.map(function (g, j) { const se = j === 0 || j === last; return '<li' + (se ? ' class="se"' : '') + '><span>' + (j === 0 ? '출발' : j === last ? '도착' : j) + '</span><p>' + esc(g) + '</p></li>'; }).join('') + '</ol>' +
      '<p class="ft"><i class="ti ti-star"></i><span>' + esc(c.tip) + '</span></p></div>';
  }
  function freeBox(f) {
    const pages = []; for (let k = 0; k < f.c.length; k += 4) pages.push(f.c.slice(k, k + 4));
    const nav = pages.length > 1 ? '<span class="fnav"><button type="button" aria-label="앞 장" onclick="g2FreeGo(this,-1)"><i class="ti ti-chevron-left"></i></button>' +
      pages.map(function (p, k) { return '<button type="button" class="fdot' + (k ? '' : ' on') + '" aria-label="' + (k + 1) + '장" onclick="g2FreeGo(this,' + k + ',1)">' + 'ABCDEFGH'[k * 4] + '~' + 'ABCDEFGH'[k * 4 + p.length - 1] + '</button>'; }).join('') +
      '<button type="button" aria-label="다음 장" onclick="g2FreeGo(this,1)"><i class="ti ti-chevron-right"></i></button></span>' : '';
    return '<div class="fc"><div class="fh"><i class="ti ti-bulb"></i>추천 코스<span>참고용 · 마음에 드는 곳을 골라 자유롭게 다녀오세요' + (pages.length > 1 ? ' · 옆으로 넘기면 ' + (f.c.length - 4) + '가지 더 있어요' : '') + '</span>' + nav + '</div>' +
      '<div class="fs" onscroll="g2FreeDot(this)">' + pages.map(function (p, k) { return '<div class="fg">' + p.map(function (c, i) { return freeCard(c, k * 4 + i); }).join('') + '</div>'; }).join('') + '</div>' +
      f.note.map(function (n) { return '<p class="fn"><i class="ti ti-info-circle"></i>' + esc(n) + '</p>'; }).join('') + '</div>';
  }
  window.g2FreeGo = function (b, n, abs) {
    const s = b.closest('.fc').querySelector('.fs'), w = s.clientWidth, k = Math.round(s.scrollLeft / w);
    s.scrollTo({ left: (abs ? n : k + n) * w, behavior: 'smooth' });
  };
  window.g2FreeDot = function (s) {
    const k = Math.round(s.scrollLeft / s.clientWidth);
    s.closest('.fc').querySelectorAll('.fdot').forEach(function (d, i) { d.classList.toggle('on', i === k); });
  };
  // 날짜 설정이 없는 식사 줄도 낱말로 그림을 골라요 (조식 = 커피잔, 저녁 = 와인잔, 기내식 = 비행기)
  const MEAL_IC = [[/조식|아침/, 'coffee', ML.coffee], [/저녁|만찬|석식/, 'glass-full', ML.wine], [/기내식/, 'plane', ML.plane]];
  const mealIc = function (x) { const k = MEAL_IC.find(function (q) { return q[0].test(x); }); return k ? { ic: k[1], c: k[2] } : { ic: 'tools-kitchen-2', c: ML.lunch }; };
  const MEAL_RE = /식사|만찬|조식|중식|석식|기내식|점심|저녁|도시락/;
  // 하루 일정 줄 + 일정에 없는 식사 끼워 넣기
  function tlRows(d) {
    const M = G2_MEAL[d.d] || [], rows = d.list.map(function (it) { return { tm: F(it, '시간'), x: F(it, '내용'), pl: F(it, '장소') }; });
    M.forEach(function (m) {
      if (!m.after || rows.some(function (r) { return m.re.test(r.x); })) return;
      const k = rows.findIndex(function (r) { return m.after.test(r.x); }); rows.splice(k < 0 ? rows.length : k + 1, 0, { tm: '', x: m.x, pl: '', add: 1 });
    });
    rows.forEach(function (r) { if (r.pl) return; const k = G2_DESC.find(function (q) { return q[0].test(r.x); }); if (k) r.pl = k[1]; });
    const fr = G2_FREE[d.d], fk = fr ? rows.findIndex(function (r) { return fr.at.test(r.x); }) : -1;
    if (fk >= 0) rows[fk].free = fr;
    return rows.map(function (r) { const m = M.find(function (q) { return q.re.test(r.x); }); return Object.assign(r, { meal: !!m || MEAL_RE.test(r.x), m: m }); });
  }
  function tlLi(r) {
    const m = r.m, pl = m && m.pl && (m.plForce || !r.pl) ? m.pl : r.pl, ik = m || mealIc(r.x);
    const dot = r.meal ? '<i class="mi"><i class="ti ti-' + ik.ic + '" style="color:' + ik.c + '"></i></i>' : '<i></i>';
    return '<li class="' + (r.tm ? 'tm' : '') + (r.meal ? ' meal' : '') + (m && m.off ? ' off' : '') + '"><span class="t">' + esc(r.tm) + '</span>' + dot + '<div>' + (m && m.tag ? '<em class="mtag' + (m.off ? ' off' : '') + '">' + esc(m.tag) + '</em>' : '') + '<b>' + esc(r.x) + '</b>' + (pl ? '<small><i class="ti ti-' + (m && m.ic === 'plane' ? 'plane' : 'map-pin') + '"></i>' + esc(pl) + '</small>' : '') + (r.free ? freeBox(r.free) : '') + '</div></li>';
  }
  const CODE = [[/인천/, 'ICN', '인천'], [/나가사키/, 'NGS', '나가사키'], [/후쿠오카/, 'FUK', '후쿠오카'], [/김포/, 'GMP', '김포']];
  const code = function (p) { const c = CODE.find(function (x) { return x[0].test(p || ''); }); return c ? [c[1], c[2]] : ['···', p || '']; };
  const PLANE = '<path d="M-11-1.6H5.5Q10-1.6 11.5 0 10 1.6 5.5 1.6H-11ZM-1-1.6-6-10H-2.6L4-1.6ZM-1 1.6-6 10H-2.6L4 1.6ZM-11-1.6-13.5-6H-11L-7.5-1.6ZM-11 1.6-13.5 6H-11L-7.5 1.6Z"/>';
  // 비행기: 길(path)을 따라 왼쪽 → 오른쪽으로 날아가기를 되풀이 (2026-12-10 문쌤). CSS 움직임 대신 스크립트로 움직여서 '동작 줄이기' 설정이어도 날아가요
  const fly = function (p, dur, delay) { return '<path d="' + p + '" fill="none" stroke="none"/><g class="g2-plane" fill="currentColor" data-dur="' + dur + '" data-delay="' + delay + '" opacity="0">' + PLANE + '</g>'; };
  (function tick(now) {
    document.querySelectorAll('#g2 .g2-plane').forEach(function (g) {
      const path = g.previousElementSibling; if (!path || !path.getTotalLength) return; const L = path.getTotalLength(); if (!L) return;
      const dur = +g.dataset.dur, t = now / 1000 - (+g.dataset.delay); if (t < 0) return;
      const k = (t % dur) / dur, a = path.getPointAtLength(k * L), b = path.getPointAtLength(Math.min(L, k * L + 1)), c = path.getPointAtLength(Math.max(0, k * L - 1));
      const ang = Math.atan2(b.y - c.y, b.x - c.x) * 180 / Math.PI;
      g.setAttribute('transform', 'translate(' + a.x.toFixed(1) + ' ' + a.y.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')');
      g.setAttribute('opacity', k < .08 ? (k / .08).toFixed(2) : k > .9 ? ((1 - k) / .1).toFixed(2) : 1);
    });
    requestAnimationFrame(tick);
  })(performance.now());
  const DOW = ['일', '월', '화', '수', '목', '금', '토'];
  const md = function (s) { const d = parseISODate(s); return d ? (d.getMonth() + 1) + '. ' + d.getDate() : s; };
  const dw = function (s) { const d = parseISODate(s); return d ? DOW[d.getDay()] : ''; };
  const F = function (it, c) { return it ? fieldOf(it, c).trim() : ''; };

  // 일정 카테고리에서 날짜별로 묶기
  function days() {
    const cat = categories.find(function (c) { return c.show !== false && catType(c) === 'schedule'; }); if (!cat) return [];
    const by = {}; sortSchedule(itemsOf(cat.id)).forEach(function (it) { const d = F(it, '날짜'); if (!d) return; (by[d] = by[d] || []).push(it); });
    return Object.keys(by).sort().map(function (d) { return { d: d, list: by[d] }; });
  }
  const DULL = /조식|체크아웃|^이동$|식사$|휴식|로 이동/;
  // AI 가 쓴 날짜별 요약 · 장소 날짜 · 동선 (관리자 [AI로 요약 · 동선 새로 만들기] → gt_settings/ai). 없으면 아래 G2_DAY · 낱말 규칙
  let AIP = null;
  db.collection('gt_settings').doc('ai').onSnapshot(function (d) { AIP = d.exists ? d.data() : null; try { last = ''; pageSig = ''; render(); show(); } catch (e) {} }, function () {});
  function sum(day, i, all) {
    const a = AIP && (AIP.days || []).find(function (x) { return x.d === day.d; });
    const o = a ? { h: a.h, st: a.st && a.st.length ? a.st : null, key: (a.key || []).map(function (k) { return [k.t || '', k.x]; }) } : G2_DAY[day.d], last = i === all.length - 1;
    const inn = day.list.filter(function (it) { return /체크인/.test(F(it, '내용')) && F(it, '장소'); }).map(function (it) { return F(it, '장소'); })[0];
    const end = last ? day.list.filter(function (it) { return /도착/.test(F(it, '내용')) && F(it, '시간'); }).pop() : null;
    const key = o ? o.key : day.list.filter(function (it) { return F(it, '시간') || !DULL.test(F(it, '내용')); }).slice(0, 4).map(function (it) { return [F(it, '시간'), F(it, '내용')]; });
    return { d: day.d, h: o ? o.h : (key[0] ? key[0][1] : ''), st: o && o.st ? o.st : null, key: key, bed: end ? [F(end, '시간') + ' ' + (code(F(end, '장소'))[1] || '') + ' 도착', '도착'] : inn ? [inn, '숙소'] : ['', ''] };
  }
  // 탑승권: 첫날 '출발' · '도착', 마지막 날 '출발' · '도착' 일정에서
  function legs(ds) {
    if (!ds.length) return null;
    const pick = function (l, re) { return l.filter(function (it) { return re.test(F(it, '내용')) && F(it, '시간'); }); };
    const a = ds[0].list, b = ds[ds.length - 1].list;
    const meet = pick(a, /집결/)[0], o1 = pick(a, /출발/)[0], o2 = pick(a, /도착/)[0], r1 = pick(b, /출발/).pop(), r2 = pick(b, /도착/).pop(), go = pick(b, /공항으로/)[0];
    return { d1: ds[0].d, d2: ds[ds.length - 1].d, o1: o1, o2: o2, r1: r1, r2: r2, meet: meet, go: go };
  }
  function legHTML(el, lbl, from, to, chips, delay) {
    const A = code(F(from, '장소') || '인천'), B = code(F(to, '장소'));
    el.innerHTML = '<div class="lbl"><span>' + esc(lbl) + '</span><b>' + esc(dur(F(from, '시간'), F(to, '시간'))) + '</b></div>' +
      '<div class="c"><b>' + A[0] + '</b><small>' + esc(A[1]) + '</small><div class="tm">' + esc(F(from, '시간')) + '</div></div><div class="g2-sky"></div>' +
      '<div class="c r"><b>' + B[0] + '</b><small>' + esc(B[1]) + '</small><div class="tm">' + esc(F(to, '시간')) + '</div></div><div class="g2-chips">' + chips + '</div>';
    const s = el.querySelector('.g2-sky'), w = s.clientWidth, h = s.clientHeight, p = 'M4 ' + (h - 6) + ' Q' + (w / 2) + ' ' + (-h * .6) + ' ' + (w - 4) + ' ' + (h - 6);
    s.innerHTML = '<svg aria-hidden="true" style="color:var(--ink)"><path d="' + p + '" fill="none" stroke="var(--line)" stroke-width="1.8" stroke-dasharray="3 4"/><circle cx="4" cy="' + (h - 6) + '" r="3.5" fill="var(--accent)"/><circle cx="' + (w - 4) + '" cy="' + (h - 6) + '" r="3.5" fill="none" stroke="var(--accent)" stroke-width="2"/>' + fly(p, 3.6, delay) + '</svg>';
  }
  function dur(a, b) { const m = function (t) { const x = /^(\d{1,2}):(\d{2})/.exec(t || ''); return x ? +x[1] * 60 + +x[2] : null; }; const x = m(a), y = m(b); if (x == null || y == null || y <= x) return ''; const d = y - x; return (d >= 60 ? Math.floor(d / 60) + '시간 ' : '') + (d % 60 ? d % 60 + '분' : '').trim(); }

  // 노선: 날짜별 들르는 곳을 왼쪽 → 오른쪽으로. 비행기는 오른쪽으로만
  function route(S) {
    const r = $('g2Route'), W = r.clientWidth, H = r.clientHeight; if (!W || !S.length) { r.innerHTML = ''; return; }
    const col = W / S.length, st = [];
    S.forEach(function (x, i) { (x.st || x.h.split(/\s*·\s*/).filter(Boolean)).forEach(function (n, k, arr) { st.push([n, col * i + col * (arr.length > 1 ? (k ? .72 : .28) : .5)]); }); });
    const pts = st.map(function (s, i) { const amp = Math.min(20, H * .2); return [s[1], H / 2 + (i % 2 ? -amp : amp)]; });
    let d = 'M' + pts[0][0] + ' ' + pts[0][1]; for (let i = 1; i < pts.length; i++) { const p0 = pts[i - 1], p1 = pts[i], mx = (p0[0] + p1[0]) / 2; d += ' C' + mx + ' ' + p0[1] + ' ' + mx + ' ' + p1[1] + ' ' + p1[0] + ' ' + p1[1]; }
    r.innerHTML = '<svg aria-hidden="true" style="color:var(--ink)"><path d="' + d + '" fill="none" stroke="var(--line)" stroke-width="9" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" style="stroke-dasharray:1600;animation:g2draw 2.2s .3s ease-out both"/>' +
      pts.map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5.5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.6"/><text x="' + p[0] + '" y="' + (i % 2 ? p[1] - 12 : p[1] + 22) + '" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)" style="paint-order:stroke;stroke:var(--surface);stroke-width:4px;font-family:Pretendard,sans-serif">' + esc(st[i][0]) + '</text>'; }).join('') + fly(d, 8, 2.4) + '</svg>';
  }

  // 에어드롭처럼 퍼지는 숫자 판
  function orb(el, k, n) {
    const s = el.querySelector('svg'), W = el.clientWidth, H = el.clientHeight, cx = W / 2, cy = H / 2, R = Math.min(W, H) / 2 - 6; if (!W) return;
    let g = [R * .55, R * .78, R].map(function (r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="var(--line)"/>'; }).join('');
    g += [0, 1.2, 2.4].map(function (dl) { return '<circle class="g2-wave" cx="' + cx + '" cy="' + cy + '" r="' + R * .6 + '" style="animation-delay:' + dl + 's"/>'; }).join('');
    if (k === 'ppl') { let c = 0; const t = Math.max(1, n); [[R * .78, Math.min(t, 15)], [R, Math.max(0, t - 15)]].forEach(function (ring) { for (let j = 0; j < ring[1]; j++) { const a = j / ring[1] * Math.PI * 2 - Math.PI / 2; c++; g += '<circle class="g2-pop" cx="' + (cx + Math.cos(a) * ring[0]) + '" cy="' + (cy + Math.sin(a) * ring[0]) + '" r="4.2" fill="' + (c % 9 === 0 ? 'var(--accent)' : 'var(--accent-soft)') + '" stroke="var(--accent)" stroke-opacity=".35" style="animation-delay:' + (.3 + c * .025) + 's"/>'; } }); }
    if (k === 'map') { g += '<g class="g2-spin" style="transform-origin:' + cx + 'px ' + cy + 'px"><path d="M' + cx + ' ' + cy + 'L' + cx + ' ' + (cy - R) + 'A' + R + ' ' + R + ' 0 0 1 ' + (cx + R * Math.sin(.9)) + ' ' + (cy - R * Math.cos(.9)) + 'Z" fill="var(--accent)" opacity=".16"/></g>';
      for (let j = 0; j < Math.min(n, 12); j++) { const a = j * 2.4, rr = R * (.45 + (j * 37 % 50) / 100); g += '<circle cx="' + (cx + Math.cos(a) * rr) + '" cy="' + (cy + Math.sin(a) * rr) + '" r="3.6" fill="var(--accent)" opacity="' + (j % 2 ? .45 : .9) + '"/>'; } }
    if (k === 'wx') { const a0 = Math.PI * .8, a1 = Math.PI * 2.2, v = Math.max(0, Math.min(1, n / 25)), arc = function (r, f, t) { return 'M' + (cx + Math.cos(f) * r) + ' ' + (cy + Math.sin(f) * r) + 'A' + r + ' ' + r + ' 0 ' + (t - f > Math.PI ? 1 : 0) + ' 1 ' + (cx + Math.cos(t) * r) + ' ' + (cy + Math.sin(t) * r); };
      g += '<path d="' + arc(R * .86, a0, a1) + '" fill="none" stroke="var(--line)" stroke-width="8" stroke-linecap="round"/>' + (v ? '<path d="' + arc(R * .86, a0, a0 + (a1 - a0) * v) + '" fill="none" stroke="var(--accent)" stroke-width="8" stroke-linecap="round" style="stroke-dasharray:1600;animation:g2draw 1.8s .3s ease-out both"/>' : ''); }
    if (k === 'fx') { g += '<g class="g2-spin" style="transform-origin:' + cx + 'px ' + cy + 'px;animation-duration:24s">'; for (let j = 0; j < 60; j++) { const a = j / 60 * Math.PI * 2, l = j % 5 ? .06 : .12; g += '<line x1="' + (cx + Math.cos(a) * R) + '" y1="' + (cy + Math.sin(a) * R) + '" x2="' + (cx + Math.cos(a) * R * (1 - l)) + '" y2="' + (cy + Math.sin(a) * R * (1 - l)) + '" stroke="' + (j % 15 ? 'var(--line)' : 'var(--accent)') + '" stroke-width="' + (j % 5 ? 1 : 2) + '"/>'; } g += '</g>'; }
    s.innerHTML = g;
  }
  function countUp(b, to, suf) { const t0 = performance.now(); (function f(t) { const k = Math.min(1, (t - t0) / 1200); b.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(f); })(t0); }

  // 메뉴 · 숫자 판에서 카테고리 열기 (예전 카드를 연 것과 같아요)
  function openCat(id) { openCategoryId = id; const c = categories.find(function (x) { return x.id === id; }); if (c) addLog('open', c.name); renderCategories(); $('g2More').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  const goEl = function (id) { const e = $(id); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'center' }); };

  let last = '', shown = false;
  function render() {
    const vis = categories.filter(function (c) { return c.show !== false; }), ds = days(), S = ds.map(sum), L = legs(ds);
    S.forEach(function (x, i) { if (!x.bed[0] && i && S[i - 1].bed[1] === '숙소') x.bed = S[i - 1].bed.slice(); });   // 체크인이 없는 날은 전날 숙소 그대로
    const people = vis.find(function (c) { return catType(c) === 'people'; }), map = vis.find(function (c) { return catType(c) === 'map'; });
    const nP = people ? itemsOf(people.id).length : 0, nM = map ? itemsOf(map.id).length : 0;
    const wx = parseInt(($('wxTemp') || {}).textContent, 10), fx = fxRate ? Math.round(fxRate * 100) : null;
    const sig = JSON.stringify([packStat().pc, settings.packList || '', settings.flight || 0, vis.map(function (c) { return [c.id, c.name, itemsOf(c.id).length]; }), S, settings.title, settings.ddayDate, wx, fx, (($('jpText') || {}).textContent || ''), innerWidth > 640, innerWidth > 860]);
    if (sig === last) return; last = sig;
    $('g2Title').textContent = String(settings.title || '').replace(/\s*\([^()]*\)\s*$/, '') || '개교 50주년 교직원 해외연수';
    // 메뉴
    const ic = { schedule: 'calendar-event', people: 'users', map: 'map-pin', table: 'list-details' };
    $('g2Side').innerHTML = '<h6>여행</h6><button type="button" data-route=""><i class="ti ti-home"></i>한눈에 보기</button>' +
      vis.map(function (c) { return '<button type="button" data-route="' + esc(routeOf(c)) + '"><i class="ti ti-' + esc(c.icon || ic[catType(c)]) + '"></i>' + esc(c.name) + '<em>' + itemsOf(c.id).length + '</em></button>'; }).join('') +
      '<button type="button" data-route="rooms"><i class="ti ti-bed"></i>방 배정<em class="new">NEW</em></button>' +
      '<button type="button" data-route="pack"><i class="ti ti-luggage"></i>준비물<em class="pk-n">' + packStat().pc + '%</em></button>' +
      '<button type="button" data-route="photos"><i class="ti ti-photo"></i>사진첩</button>' +
      '<h6>현지</h6><button type="button" data-route="weather"><i class="ti ti-sun"></i>후쿠오카 날씨</button><button type="button" data-route="exchange"><i class="ti ti-currency-yen"></i>환율 계산</button><button type="button" data-route="japanese"><i class="ti ti-language"></i>일본어 한마디</button>' +
      '<h6>도움</h6><button type="button" data-route="guide"><i class="ti ti-book-2"></i>설명서</button><button type="button" data-route="emergency"><i class="ti ti-urgent"></i>비상 연락</button><button type="button" data-route="ask"><i class="ti ti-message-chatbot"></i>물어보기</button><a class="g2-ext" href="/gt/terms/" target="_blank" rel="noopener"><i class="ti ti-file-text"></i>이용약관<i class="ti ti-external-link"></i></a><a class="g2-ext" href="/gt/privacy/" target="_blank" rel="noopener"><i class="ti ti-shield-lock"></i>개인정보 처리방침<i class="ti ti-external-link"></i></a>';
    markSide();
    // 탑승권
    if (L) {
      const FL = settings.flight || {}, ob = FL.out || {}, bk = FL.back || {}, air = FL.air || '대한항공';
      const fake = function (it, t, pl) { return t || pl ? { fields: { 시간: t || F(it, '시간'), 장소: pl || F(it, '장소') } } : it; };
      const fno = function (x) { return '<span class="g2-chip m"><i class="ti ti-plane"></i>' + esc(air) + ' ' + (x.no ? esc(x.no) : '편명 추후 안내') + '</span>'; };
      L.o1 = fake(L.o1, ob.dep, ob.from); L.o2 = fake(L.o2, ob.arr, ob.to); L.r1 = fake(L.r1, bk.dep, bk.from); L.r2 = fake(L.r2, bk.arr, bk.to);
      legHTML($('g2Leg1'), '가는 편 · ' + md(L.d1) + ' (' + dw(L.d1) + ')', L.o1, L.o2, (L.meet ? '<span class="g2-chip m"><i class="ti ti-clock"></i>' + esc(F(L.meet, '시간')) + ' 집결</span>' : '') + '<span class="g2-chip">' + esc(F(L.meet || L.o1, '장소')) + '</span>' + fno(ob), 0);
      legHTML($('g2Leg2'), '오는 편 · ' + md(L.d2) + ' (' + dw(L.d2) + ')', L.r1, L.r2, (L.go ? '<span class="g2-chip m"><i class="ti ti-clock"></i>' + esc(F(L.go, '시간')) + ' 공항 이동</span>' : '') + '<span class="g2-chip">' + esc(F(L.r1, '장소')) + '</span>' + fno(bk), 0);   // 두 비행기가 똑같이: 시간 · 공항 · 편명 순서 (2026-12-10 · 12-11 문쌤)
    }
    const dv = ddayValue(), open = new Date(2026, 8, 24), dep = parseISODate(settings.ddayDate);
    const pc = dep ? Math.min(100, Math.max(3, Math.round((Date.now() - open) / (dep - open) * 100))) : 0;
    if (dv !== null && shown) $('g2Dd').textContent = 'D-' + Math.max(0, dv);
    if (dv !== null && !shown) { const b = $('g2Dd'); const t = Math.max(0, dv), t0 = performance.now(); (function f(x) { const k = Math.min(1, (x - t0) / 1200); b.textContent = 'D-' + Math.round(t * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0); }
    const pk = packStat(); $('g2PctT').textContent = pk.n ? pk.pc + '%' : '0%'; $('g2PctS').textContent = pk.done ? pk.done + ' / ' + pk.n + '개 챙겼어요 ›' : '눌러서 체크하기 ›';
    requestAnimationFrame(function () { $('g2Pct').style.width = (pk.n ? pk.pc : 0) + '%'; });
    // 4일 여정
    const inns = S.filter(function (x) { return x.bed[1] === '숙소'; }).map(function (x) { return x.bed[0]; }), cnt = {};
    inns.forEach(function (b) { const k = /후쿠오카/.test(b) ? '후쿠오카' : /사세보/.test(b) ? '사세보' : b; cnt[k] = (cnt[k] || 0) + 1; });
    $('g2Nights').textContent = Object.keys(cnt).map(function (k) { return k + ' ' + cnt[k] + '박'; }).join(' · ');
    const today = new Date(), tk = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
    $('g2Days').innerHTML = S.map(function (x, i) { return '<button type="button" class="g2-day' + (x.d === tk ? ' today' : '') + '" data-day="' + i + '"><div class="no">' + (i + 1) + '일째 <span>' + md(x.d) + ' ' + dw(x.d) + '</span></div><div class="h">' + esc(x.h) + '</div><ul>' +
      x.key.map(function (k) { return '<li>' + (k[0] ? '<b>' + esc(k[0]) + '</b>' : '<i></i>') + esc(k[1]) + '</li>'; }).join('') + '</ul><div class="bed"><i class="ti ti-' + (x.bed[1] === '도착' ? 'plane-arrival' : 'bed') + '"></i><span>' + esc(x.bed[1]) + '<br><b>' + esc(x.bed[0]) + '</b></span></div></button>'; }).join('');
    route(S);
    // 숫자 판
    const st = [['명단', people ? esc(people.name) : '', 'ppl', nP, '명 함께 가요', '<span class="g2-chip">이름은 가려서</span>', people && people.id],
      ['지도', '들르는 곳', 'map', nM, '곳을 들러요', '<span class="g2-chip">누르면 지도</span>', map && map.id],
      ['후쿠오카 날씨', '지금', 'wx', isNaN(wx) ? null : wx, (($('wxDesc') || {}).textContent || '').trim() || '불러오는 중', '<span class="g2-chip m">' + esc((($('wxTip') || {}).textContent || '').replace('옷차림: ', '').trim() || '2월 평균 4~12°') + '</span>', 'wxCard'],
      ['엔화 환율', (($('fxDate') || {}).textContent || '').trim(), 'fx', fx, '원 · 100엔', fx ? '<span class="g2-chip">1,000엔 ' + Math.round(fxRate * 1000).toLocaleString() + '원</span><span class="g2-chip">10,000엔 ' + Math.round(fxRate * 10000).toLocaleString() + '원</span>' : '', 'fxCard']];
    $('g2Stats').innerHTML = st.map(function (x, i) { return '<article class="g2-card g2-st" style="animation-delay:' + (.15 + i * .08) + 's" data-route="' + ({ ppl: 'people', map: 'map', wx: 'weather', fx: 'exchange' })[x[2]] + '"><header>' + x[0] + '<span>' + x[1] + '</span></header><div class="g2-orb" data-k="' + x[2] + '" data-n="' + (x[3] == null ? '' : x[3]) + '"><svg aria-hidden="true"></svg><div class="num"><b>' + (x[3] == null ? '…' : x[3] + (x[2] === 'wx' ? '°' : '')) + '</b><small>' + esc(x[4]) + '</small></div></div><div class="foot">' + x[5] + '</div></article>'; }).join('');
    const jt = (($('jpText') || {}).textContent || '').trim(), jr = (($('jpRead') || {}).textContent || '').trim(), jm = (($('jpMean') || {}).textContent || '').trim();
    $('g2Stats').insertAdjacentHTML('beforeend', '<article class="g2-card g2-st g2-jp" style="animation-delay:.47s" data-route="japanese"><header>일본어 한마디<span>오늘의 표현</span></header><div class="jpb"><div class="ja" lang="ja">' + esc(jt || 'ありがとう') + '</div><div class="rd">' + esc(jr) + '</div><div class="mn">' + esc(jm) + '</div></div><div class="foot"><span class="g2-chip m"><i class="ti ti-volume"></i>듣기 · 더 보기</span></div></article>');
    $('g2Stats').querySelectorAll('.g2-orb').forEach(function (o) { const n = o.dataset.n === '' ? null : +o.dataset.n; orb(o, o.dataset.k, n || 0); if (n != null && !shown) countUp(o.querySelector('b'), n, o.dataset.k === 'wx' ? '°' : ''); });
    shown = true;
  }

  // ── 쪽 나누기 (2026-12-10 문쌤): 주소마다 한 쪽. 폴더 안 짧은 페이지(gt/schedule/index.html 등)가 여기로 넘겨 줘요
  const TYPE_ROUTE = { schedule: 'schedule', people: 'people', map: 'map' };
  function routeOf(c) { const t = catType(c), same = categories.filter(function (x) { return x.show !== false && catType(x) === t; }); return TYPE_ROUTE[t] && same[0] === c ? TYPE_ROUTE[t] : 'c-' + c.id; }
  function catOf(r) { return categories.find(function (c) { return c.show !== false && routeOf(c) === r; }); }
  const routeFromPath = function () { const m = /\/gt\/([^/?#]+)/.exec(location.pathname); return m && m[1] !== 'index.html' ? decodeURIComponent(m[1]) : ''; };
  let ROUTE = routeFromPath();
  try { const r = sessionStorage.getItem('gtRoute'); if (r !== null) { sessionStorage.removeItem('gtRoute'); ROUTE = r; history.replaceState(null, '', '/gt/' + (r ? r + '/' : '') + location.search); } } catch (e) {}
  function go(r) { if (r !== ROUTE) { closePanel(); ROUTE = r; history.pushState(null, '', '/gt/' + (r ? r + '/' : '')); pageSig = ''; show(); } scrollTo(0, 0); }   // 쪽을 열면 늘 창 맨 위(헤더)부터 (2026-12-10 문쌤)
  addEventListener('popstate', function () { ROUTE = routeFromPath(); pageSig = ''; show(); scrollTo(0, 0); });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  function markSide() { $('g2Side').querySelectorAll('[data-route]').forEach(function (b) { b.classList.toggle('on', b.dataset.route === ROUTE); }); requestAnimationFrame(fitSide); }
  let pageSig = '', roomH = 0, roomPick = '';
  // 방 배정 짝 (관리자가 넣어요, 누구나 읽어요)
  let ROOMS = null, SEATS = {}, RLOG = [], unLog = null;
  db.collection('gt_settings').doc('rooms').onSnapshot(function (d) { ROOMS = d.exists ? d.data() : null; if (ROUTE === 'rooms') { pageSig = ''; show(); } }, function () {});
  // 짝 자리는 누구나 넣고 · 고치고 · 지워요 (2026-12-23 문쌤: 관리자에게 부탁하면 번거로워요). gt_rooms/main = { seats }
  db.collection('gt_rooms').doc('main').onSnapshot(function (d) { SEATS = (d.exists && d.data().seats) || {}; if (ROUTE === 'rooms') { pageSig = ''; show(); } }, function () {});
  // 바뀐 기록 (관리자만 읽어요): 잘못 지운 것을 되돌려요
  function watchLog() { if (unLog) { unLog(); unLog = null; } RLOG = []; if (!isAdmin) return;
    unLog = db.collection('gt_rooms_log').orderBy('at', 'desc').limit(30).onSnapshot(function (q) { RLOG = q.docs.map(function (x) { const v = x.data(); return { id: x.id, k: v.k, from: v.from || '', to: v.to || '', at: v.at && v.at.toDate ? v.at.toDate() : null }; }); if (ROUTE === 'rooms') { pageSig = ''; show(); } }, function () {}); }
  let logFor = null;
  function parkCards() { const box = $('infoCards'); ['wxCard', 'fxCard', 'jpCard'].forEach(function (id) { const c = $(id); if (c && c.parentNode !== box) box.appendChild(c); }); }
  function show() {
    if (!({ weather: 1, exchange: 1, japanese: 1 })[ROUTE]) parkCards();
    const home = !ROUTE; document.querySelectorAll('#g2 .g2-home').forEach(function (el) { el.hidden = !home; el.style.display = home ? '' : 'none'; });
    $('g2Page').hidden = home; markSide();
    document.body.classList.toggle('on-ask', ROUTE === 'ask'); nowSig = ''; try { today(); } catch (e) {}
    if (home) { document.title = settings.title || document.title; if (pageSig) { pageSig = ''; last = ''; render(); } return; }
    // 현지 정보 쪽: 예전 카드를 이 쪽으로 옮겨 보여 줘요 (떠나면 제자리로)
    const LOCAL = { weather: ['wxCard', '후쿠오카 날씨'], exchange: ['fxCard', '엔화 환율'], japanese: ['jpCard', '일본어 한마디'] };
    if (LOCAL[ROUTE]) {
      if (pageSig === ROUTE + (fxRate ? 1 : 0) + (wxData() ? 1 : 0)) return; pageSig = ROUTE + (fxRate ? 1 : 0) + (wxData() ? 1 : 0);
      $('g2Page').innerHTML = '<div class="pg-h"><a href="/gt/" data-route="">← 한눈에 보기</a></div><div class="pg-h"><h2>' + LOCAL[ROUTE][1] + '</h2></div><div id="g2Local"></div>';
      localPage(ROUTE, $('g2Local')); document.title = LOCAL[ROUTE][1] + ' · ' + (settings.title || ''); return;
    }
    if (ROUTE === 'ask') {
      if (pageSig !== 'ask') { pageSig = 'ask'; closePanel(); $('g2Page').innerHTML = chatHTML(); document.title = '물어보기 · ' + (settings.title || ''); bindChat(); }
      return;
    }
    if (ROUTE === 'pack') { const sg = 'pk' + (settings.packList || '') + JSON.stringify(packMarks()); if (pageSig === sg) return; pageSig = sg; const y = scrollY; $('g2Page').innerHTML = packHTML(); document.title = '준비물 · ' + (settings.title || ''); scrollTo(0, y); return; }
    if (ROUTE === 'guide') { if (pageSig !== 'guide') { pageSig = 'guide'; $('g2Page').innerHTML = guideHTML(); document.title = '설명서 · ' + (settings.title || ''); } return; }
    if (ROUTE === 'emergency') { const sg = 'em' + JSON.stringify(settings.contacts || ''); if (pageSig === sg) return; pageSig = sg; $('g2Page').innerHTML = emergencyHTML(); document.title = '비상 연락 · ' + (settings.title || ''); return; }
    if (ROUTE === 'photos') { if (pageSig !== 'photos') { pageSig = 'photos'; $('g2Page').innerHTML = '<div class="pg-h"><a href="/gt/" data-route="">← 한눈에 보기</a></div><div class="pg-h"><h2>사진첩</h2><span class="pg-n">보기는 누구나 · 올리기는 로그인</span></div><div id="phBox"></div>'; document.title = '사진첩 · ' + (settings.title || ''); photos(); } return; }
    if (ROUTE === 'rooms') {
      // 방 배정 (2026-12-23 문쌤: 관리자가 짝을 넣고 빼고 바꿔요). 1박 호텔 · 2박 호텔마다 따로.
      // 교장 · 교감 선생님은 1인실, 안 가는 분(행정실장님)은 빼고 남 · 여 2인 1실로 방 수를 정해요.
      // 저장: gt_settings/rooms = { seats: { 'h0_M_3_1': 명단 항목ID }, role: { 항목ID: 'solo' | 'out' | 'pair' } }
      const S = days().map(sum), pc = categories.find(function (c) { return c.show !== false && catType(c) === 'people'; });
      const ppl = (pc ? itemsOf(pc.id) : []).map(function (it) {
        const f = it.fields || {}, sx = String(f['성별'] || '').trim();
        return { id: it.id, raw: String(f['이름'] || '').trim(), nm: (isAdmin && privateNames[it.id]) || String(f['이름'] || '').trim() || '이름 없음', grp: String(f['구분'] || '').trim(), note: String(f['비고'] || '').trim(),
          sex: /^(남|남자|M)$/i.test(sx) ? 'M' : /^(여|여자|F)$/i.test(sx) ? 'F' : '' };
      });
      if (logFor !== isAdmin) { logFor = isAdmin; watchLog(); }
      const R = ROOMS || {}, seats = SEATS || {}, roleSet = R.role || {};
      // 처음 정해 둔 것: 교장 · 교감 = 1인실, 행정실장님 = 안 감. 관리자가 아래 '1인실 · 빠지는 분'에서 바꿀 수 있어요
      const roleOf = function (p) {
        if (roleSet[p.id]) return roleSet[p.id];
        if (/교장|교감/.test(p.grp)) return 'solo';
        if (/실장/.test(p.grp + ' ' + p.note) || (p.grp === '행정실' && /^김.식$/.test(p.raw))) return 'out';      // 명단에 '실장'이 없어서 행정실 김*식 = 실장님
        return 'pair';
      };
      ppl.forEach(function (p) { p.role = roleOf(p); });
      const pair = { M: ppl.filter(function (p) { return p.role === 'pair' && p.sex === 'M'; }), F: ppl.filter(function (p) { return p.role === 'pair' && p.sex === 'F'; }) };
      const byId = {}; ppl.forEach(function (p) { byId[p.id] = p; });
      const rsig = 'rooms' + roomH + JSON.stringify([S.map(function (x) { return x.bed; }), ppl, R, seats, RLOG, isAdmin, roomPick]);
      if (pageSig === rsig) return; pageSig = rsig;
      const H = [[S[0] && S[0].bed[1] === '숙소' ? S[0].bed[0] : '1박 호텔', '1박 · ' + (S[0] ? md(S[0].d) + ' (' + dw(S[0].d) + ')' : '')], [S[1] && S[1].bed[1] === '숙소' ? S[1].bed[0] : '2박 호텔', '2박 · ' + (S[1] ? md(S[1].d) + ' (' + dw(S[1].d) + ') ~ ' + (S[2] ? md(S[2].d) + ' (' + dw(S[2].d) + ')' : '') : '')]];
      const key = function (g, r, k) { return 'h' + roomH + '_' + g + '_' + r + '_' + k; };
      // 방 수가 줄면 화면에 없는 방(예: 10번 방)에 남은 이름은 '아직 방이 없는 분'으로 보여요 (2026-12-31)
      const kOf = { M: Math.max(1, Math.ceil(pair.M.length / 2)), F: Math.max(1, Math.ceil(pair.F.length / 2)) };
      const used = {}; Object.keys(seats).forEach(function (k) { const m = /^h\d_([MF])_(\d+)_/.exec(k); if (k.indexOf('h' + roomH + '_') === 0 && byId[seats[k]] && m && +m[2] <= kOf[m[1]]) used[seats[k]] = k; });
      const seatHTML = function (g, r, k) {
        const kk = key(g, r, k), id = seats[kk], p = id && byId[id];
        if (isAdmin && roomPick === kk) {
          const free = pair[g].filter(function (x) { return !used[x.id] || x.id === id; });
          return '<div class="seat pick"><select data-seat="' + kk + '" aria-label="이 자리에 넣을 선생님"><option value="">— ' + (p ? '빼기' : '선생님 고르기') + ' —</option>' +
            free.map(function (x) { return '<option value="' + esc(x.id) + '"' + (x.id === id ? ' selected' : '') + '>' + esc(x.nm) + (x.grp ? ' · ' + esc(x.grp) : '') + '</option>'; }).join('') + '</select><button type="button" class="rm-x" data-cancel title="닫기">✕</button></div>';
        }
        if (p) return '<div class="seat f"' + (isAdmin ? ' data-pick="' + kk + '" role="button" tabindex="0" title="눌러서 바꾸기"' : '') + '><i class="ti ti-user"></i><span>' + esc(p.nm) + '</span>' + (isAdmin ? '<button type="button" class="rm-x" data-del="' + kk + '" title="빼기" aria-label="' + esc(p.nm) + ' 빼기">✕</button>' : '') + '</div>';
        return '<div class="seat e"' + (isAdmin ? ' data-pick="' + kk + '" role="button" tabindex="0"' : '') + '><i class="ti ti-user-plus"></i>' + (isAdmin ? '눌러서 넣기' : '빈 자리') + '</div>';
      };
      const grid = function (title, g) {
        const n = pair[g].length, k = Math.ceil(n / 2), left = pair[g].filter(function (x) { return !used[x.id]; });
        return '<section class="g2-card rmg"><h3>' + title + '<span>' + n + '명 · 2인실 ' + k + '개</span></h3><div class="rooms">' +
          Array.from({ length: Math.max(1, k) }, function (_, r) { return '<div class="room pair"><h4>방 ' + (r + 1) + '</h4>' + seatHTML(g, r + 1, 0) + seatHTML(g, r + 1, 1) + '</div>'; }).join('') + '</div>' +
          (left.length ? '<p class="rm-alone mut"><b>아직 방이 없는 분 ' + left.length + '명</b> · ' + left.map(function (x) { return esc(x.nm); }).join(', ') + '</p>' : (n ? '<p class="rm-alone ok">모두 방이 정해졌어요</p>' : '')) + '</section>';
      };
      // 관리자: 구글 시트처럼 칸에 이름을 치면 저장 (Enter · Tab 으로 다음 칸, 지우면 빼기). 2026-12-23 문쌤
      const rowsMax = Math.max(Math.ceil(pair.M.length / 2), Math.ceil(pair.F.length / 2), 1);
      const sheet = function (title, g) {
        const n = pair[g].length, k = Math.max(1, Math.ceil(n / 2)), left = pair[g].filter(function (x) { return !used[x.id]; });
        const cell = function (r, c) { const kk = key(g, r, c), p = byId[seats[kk]]; return '<td><input data-cell="' + kk + '" data-g="' + g + '" value="' + (p ? esc(p.nm) : '') + '" placeholder="이름" autocomplete="off">' + (p ? '<button type="button" class="cx" data-del="' + kk + '" title="이름 빼기" aria-label="' + esc(p.nm) + ' 빼기">✕</button>' : '') + '</td>'; };      // 잘못 넣으면 ✕ 로 빼요
        return '<section class="g2-card rmg"><h3>' + title + '<span>' + n + '명 · 2인실 ' + k + '개</span></h3>' +
          '<table class="rmsheet"><thead><tr><th>방</th><th>자리 1</th><th>자리 2</th></tr></thead><tbody>' +
          Array.from({ length: k }, function (_, r) { return '<tr><th>' + (r + 1) + '</th>' + cell(r + 1, 0) + cell(r + 1, 1) + '</tr>'; }).join('') +
          Array.from({ length: Math.max(0, rowsMax - k) }, function () { return '<tr class="fill" aria-hidden="true"><th></th><td class="x"></td><td class="x"></td></tr>'; }).join('') + '</tbody></table>' +      // 남 · 여 표 높이를 맞춰 아래 칸이 같은 높이에서 시작해요
          (left.length ? '<p class="rm-alone mut"><b>아직 방이 없는 분 ' + left.length + '명</b> · ' + left.map(function (x) { return '<button type="button" class="rmchip" data-put="' + esc(x.id) + '" data-g="' + g + '" title="빈 칸에 넣기">' + esc(x.nm) + '</button>'; }).join(' ') + '</p>' : (n ? '<p class="rm-alone ok">모두 방이 정해졌어요</p>' : '')) + '</section>';
      };
      const solo = ppl.filter(function (p) { return p.role === 'solo'; }), out = ppl.filter(function (p) { return p.role === 'out'; });
      const soloHTML = '<section class="g2-card rmg"><h3>1인실<span>' + solo.length + '명</span></h3><div class="rooms">' + (solo.length ? solo.map(function (p) { return '<div class="room pair solo"><h4>1인실</h4><div class="seat f"><i class="ti ti-user"></i><span>' + esc(p.nm) + (p.grp ? ' · ' + esc(p.grp) : '') + '</span></div></div>'; }).join('') : '<p class="lmut">없어요</p>') + '</div>' +
        (isAdmin && out.length ? '<p class="rm-alone mut"><b>이번에 빠지는 분</b> · ' + out.map(function (p) { return esc(p.nm); }).join(', ') + '</p>' : '') + '</section>';
      const roleHTML = isAdmin ? '<details class="g2-card rmg rmrole"><summary>관리자 · 1인실 · 빠지는 분 정하기</summary><p class="lmut">기본: 교장 · 교감 선생님 1인실, 행정실장님 빠짐. 바꾸면 방 수가 다시 계산돼요.</p><div class="rmrl">' +
        ppl.map(function (p) { return '<label><span>' + esc(p.nm) + ' <small>' + esc(p.grp) + ' · ' + (p.sex === 'M' ? '남' : p.sex === 'F' ? '여' : '성별 없음') + '</small></span><select data-role="' + esc(p.id) + '"><option value="pair"' + (p.role === 'pair' ? ' selected' : '') + '>2인실</option><option value="solo"' + (p.role === 'solo' ? ' selected' : '') + '>1인실</option><option value="out"' + (p.role === 'out' ? ' selected' : '') + '>안 감</option></select></label>'; }).join('') + '</div></details>' : '';
      const nm = function (id) { return id && byId[id] ? byId[id].nm : ''; };
      // 같은 자리 · 같은 내용이 잇달아 남은 기록은 하나로 (예전에 한 번 누르면 여러 번 남던 것)
      const RL = RLOG.filter(function (l, i) { const q = RLOG[i - 1]; return !q || q.k !== l.k || q.from !== l.from || q.to !== l.to; }).slice(0, 15);
      const logHTML = isAdmin && RL.length ? '<details class="g2-card rmg rmrole"><summary>관리자 · 최근 바뀐 것 ' + RL.length + '개 (잘못 바뀌면 ↩ 되돌리기)</summary><div class="rmlog">' + RL.map(function (l) {
          const m = /^h(\d)_([MF])_(\d+)_(\d)$/.exec(l.k || ''), where = m ? H[+m[1]][0].slice(0, 12) + ' · ' + (m[2] === 'M' ? '남' : '여') + ' 방 ' + m[3] : l.k;
          return '<div><small>' + (l.at ? fmtDateTime(l.at) : '') + '</small><span>' + esc(where) + '</span><span>' + (nm(l.from) ? esc(nm(l.from)) : '빈 칸') + ' → ' + (nm(l.to) ? esc(nm(l.to)) : '빈 칸') + '</span><button type="button" class="rmchip" data-undo="' + esc(l.id) + '">↩ 되돌리기</button></div>'; }).join('') + '</div></details>' : '';
      const tools = isAdmin ? '<div class="rmtools"><button type="button" class="btn" data-copy>' + (roomH ? '1박 짝을 여기에 그대로 넣기' : '이 짝을 2박에도 그대로 넣기') + '</button><button type="button" class="btn" data-clear>이 호텔 짝 모두 비우기</button></div>' : '';
      const ae = document.activeElement, keep = ae && ae.dataset && ae.dataset.cell ? { k: ae.dataset.cell, v: ae.value, a: ae.selectionStart, b: ae.selectionEnd, dirty: ae.dataset.dirty } : null;
      // 감지 장치는 매번 새로 만드는 .rmwrap 에 달아요 (g2Page 에 달면 다시 그릴 때마다 쌓여서 한 번 누르면 여러 번 저장 · 번쩍여요, 2026-12-23)
      $('g2Page').innerHTML = '<div class="rmwrap"><div class="pg-h"><a href="/gt/" data-route="">← 한눈에 보기</a></div><div class="pg-h"><h2>방 배정</h2><span class="pg-n">' + (isAdmin ? '칸에 이름을 치면 저장 · 지우면 빼기' : '2인 1실') + '</span></div>' +
        '<section class="g2-card rmn"><i class="ti ti-bed"></i><div><b>호텔마다 같이 쓸 선생님(짝)을 따로 정해요.</b><p>남 · 여 2인 1실이에요. 누구나 칸에 이름을 넣고 · 고치고 · 지울 수 있어요 (목록에서 고르거나 이름을 쳐요). 다른 선생님 자리는 함께 정한 뒤에 바꿔 주세요. 방 번호는 호텔 배정표를 받으면 알려 드려요.</p></div></section>' +
        '<div class="rm-tabs rmt">' + H.map(function (x, i) { return '<button type="button" data-rh="' + i + '" class="' + (roomH === i ? 'on' : '') + '"><b>' + esc(x[0]) + '</b><small>' + esc(x[1]) + '</small></button>'; }).join('') + '</div>' + tools +
        '<div class="rmgs">' + sheet('남자 선생님', 'M') + sheet('여자 선생님', 'F') + '</div>' + logHTML +      // '1인실 · 빠지는 분 정하기'도 숨김 (2026-12-23 문쌤, 다른 창에서 정해요)
             // 1인실 칸은 보이지 않게 (2026-12-23 문쌤)
        '<div class="rmpop" hidden role="listbox"></div></div>';
      const pg = $('g2Page').querySelector('.rmwrap'), ref = db.collection('gt_settings').doc('rooms'), DEL = firebase.firestore.FieldValue.delete();
      const save = function (data, msg) { ref.set(data, { merge: true }).then(function () { toast(msg); }).catch(function (err) { toast('저장하지 못했어요 (' + (err.code || err.message) + ')', true); }); };
      // 자리 저장 (누구나) + 바뀐 기록 남기기
      const sref = db.collection('gt_rooms').doc('main');
      const saveSeats = function (o, msg) {
        const TS = firebase.firestore.FieldValue.serverTimestamp();
        sref.set({ seats: o }, { merge: true }).then(function () {
          toast(msg);
          Object.keys(o).forEach(function (k) { db.collection('gt_rooms_log').add({ k: k, from: seats[k] || '', to: typeof o[k] === 'string' ? o[k] : '', at: TS }).catch(function () {}); });
        }).catch(function (err) { toast('저장하지 못했어요 (' + (err.code || err.message) + ')', true); });
      };
      pg.querySelector('.rmt').addEventListener('click', function (e) { const b = e.target.closest('[data-rh]'); if (b) { roomH = +b.dataset.rh; roomPick = ''; pageSig = ''; show(); } });
      if (keep) { const i = pg.querySelector('input[data-cell="' + keep.k + '"]'); if (i) { if (keep.dirty) { i.value = keep.v; i.dataset.dirty = 1; } i.focus(); try { i.setSelectionRange(keep.a, keep.b); } catch (e) {} } }
      {
        // 시트 칸: 이름 찾기 (똑같은 이름 → 하나만 들어 있는 이름)
        const find = function (g, v) { v = v.replace(/\s+/g, ''); if (!v) return null; const L = pair[g], same = L.filter(function (x) { return x.nm.replace(/\s+/g, '') === v; }); if (same.length) return same[0];
          const part = L.filter(function (x) { return x.nm.replace(/\s+/g, '').indexOf(v) > -1; }); if (part.length === 1) return part[0];
          // 화면에는 가린 이름(이*호)이라 전체 이름(이민호)을 쳐도 찾아요
          const mk = L.filter(function (x) { const n = x.nm.replace(/\s+/g, ''); if (n.indexOf('*') < 0) return false; try { return new RegExp('^' + n.split('*').map(function (t) { return t.replace(/[.?+^$()[\]{}|\\]/g, '\\$&'); }).join('.+') + '$').test(v); } catch (e) { return false; } });
          return mk.length === 1 ? mk[0] : null; };
        const putCell = function (inp) {
          const kk = inp.dataset.cell, g = inp.dataset.g, v = inp.value.trim(), cur = seats[kk]; delete inp.dataset.dirty;
          if (!v) { if (cur) { const o = {}; o[kk] = DEL; saveSeats(o, '뺐어요'); } return; }
          const p = find(g, v);
          if (!p) { toast('명단에서 "' + v + '" 을(를) 찾지 못했어요. 목록에서 골라 주세요', true); inp.value = cur && byId[cur] ? byId[cur].nm : ''; return; }
          if (p.id === cur) { inp.value = p.nm; return; }
          const o = {}; o[kk] = p.id; if (used[p.id] && used[p.id] !== kk) o[used[p.id]] = DEL;     // 다른 방에 있던 분이면 그 자리는 비워요 (옮기기)
          inp.value = p.nm; saveSeats(o, used[p.id] ? p.nm + ' 선생님을 옮겼어요' : '넣었어요');
        };
        // 고르기 목록 (한 줄에 한 분: 이름 · 구분, 방 없는 분 먼저). 2026-12-23 문쌤: 기본 목록은 칸이 두꺼워요
        const pop = pg.querySelector('.rmpop'); let popFor = null, popAt = 0, popList = [];
        const match = function (x, v) { v = v.replace(/\s+/g, ''); if (!v) return true; const n = x.nm.replace(/\s+/g, ''); if (n.indexOf(v) > -1 || (x.grp || '').indexOf(v) > -1) return true;
          if (n.indexOf('*') < 0) return false; const a = n.split('*'); return v.indexOf(a[0]) === 0 && (a[1] === '' || v.slice(-a[1].length) === a[1]) && v.length >= n.length; };
        const drawPop = function () {
          if (!popFor) { pop.hidden = true; return; }
          const g = popFor.dataset.g, cur = seats[popFor.dataset.cell], v = popFor.dataset.dirty ? popFor.value : '';
          popList = pair[g].filter(function (x) { return match(x, v); }).sort(function (a, b) { return (used[a.id] ? 1 : 0) - (used[b.id] ? 1 : 0); });
          if (popAt >= popList.length) popAt = 0;
          pop.innerHTML = popList.length ? popList.map(function (x, i) { return '<div class="ro' + (i === popAt ? ' on' : '') + (x.id === cur ? ' cur' : '') + '" data-i="' + i + '" role="option"><b>' + esc(x.nm) + '</b><span>' + esc(x.grp) + '</span>' + (used[x.id] && x.id !== cur ? '<em>방 ' + used[x.id].split('_')[2] + '</em>' : '') + '</div>'; }).join('') : '<div class="ro none">명단에 없는 이름이에요</div>';
          const r = popFor.getBoundingClientRect(), pr = pg.getBoundingClientRect();
          pop.style.left = (r.left - pr.left) + 'px'; pop.style.top = (r.bottom - pr.top + 2) + 'px'; pop.style.minWidth = Math.max(220, r.width) + 'px'; pop.hidden = false;
          const on = pop.querySelector('.ro.on'); if (on) on.scrollIntoView({ block: 'nearest' });
        };
        const choose = function (i) { const x = popList[i]; if (!x || !popFor) return; const inp = popFor; inp.value = x.nm; inp.dataset.dirty = 1; popFor = null; pop.hidden = true;
          const all = Array.from(pg.querySelectorAll('input[data-cell]')), n = all[all.indexOf(inp) + 1]; putCell(inp); inp.blur(); if (n && !n.value) n.focus(); };
        pop.addEventListener('mousedown', function (e) { e.preventDefault(); const o = e.target.closest('[data-i]'); if (o) choose(+o.dataset.i); });
        pg.addEventListener('focusin', function (e) { if (e.target.dataset && e.target.dataset.cell) { popFor = e.target; popAt = 0; drawPop(); } });
        pg.addEventListener('focusout', function (e) { if (e.target === popFor) { popFor = null; pop.hidden = true; } });
        if (keep) { const i = pg.querySelector('input[data-cell="' + keep.k + '"]'); if (i && document.activeElement === i) { popFor = i; drawPop(); } }
        pg.addEventListener('input', function (e) { if (e.target.dataset.cell) { e.target.dataset.dirty = 1; popAt = 0; drawPop(); } });
        pg.addEventListener('keydown', function (e) {
          const i = e.target; if (!i.dataset || !i.dataset.cell) return;
          if (popFor === i && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); popAt = Math.max(0, Math.min(popList.length - 1, popAt + (e.key === 'ArrowDown' ? 1 : -1))); drawPop(); return; }
          if (popFor === i && e.key === 'Enter' && !e.isComposing && i.dataset.dirty && popList.length) { e.preventDefault(); choose(popAt); return; }
          if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); const all = Array.from(pg.querySelectorAll('input[data-cell]')), n = all[all.indexOf(i) + (e.shiftKey ? -1 : 1)]; i.blur(); if (n) n.focus(); }
          if (e.key === 'Escape') { const cur = seats[i.dataset.cell]; i.value = cur && byId[cur] ? byId[cur].nm : ''; delete i.dataset.dirty; i.blur(); }
        });
        pg.addEventListener('focusout', function (e) { if (e.target.dataset && e.target.dataset.cell && e.target.dataset.dirty) putCell(e.target); });
        pg.addEventListener('change', function (e) { if (e.target.dataset && e.target.dataset.cell && e.target.dataset.dirty && document.activeElement !== e.target) putCell(e.target); });
        pg.addEventListener('click', function (e) {
          const pu = e.target.closest('[data-put]');
          if (pu) { const g = pu.dataset.g, emp = Array.from(pg.querySelectorAll('input[data-cell][data-g="' + g + '"]')).find(function (x) { return !x.value.trim(); });
            if (!emp) { toast('빈 칸이 없어요', true); return; } const o = {}; o[emp.dataset.cell] = pu.dataset.put; saveSeats(o, '넣었어요'); return; }
          const d = e.target.closest('[data-del]'); if (d) { e.stopPropagation(); const o = {}; o[d.dataset.del] = DEL; roomPick = ''; saveSeats(o, '뺐어요'); return; }
          if (e.target.closest('[data-cancel]')) { roomPick = ''; pageSig = ''; show(); return; }
          const pk = e.target.closest('[data-pick]'); if (pk) { roomPick = pk.dataset.pick; pageSig = ''; show(); const sl = pg.querySelector('select[data-seat]'); if (sl) sl.focus(); return; }
          const ud = e.target.closest('[data-undo]');
          if (ud && isAdmin) { const l = RLOG.find(function (x) { return x.id === ud.dataset.undo; }); if (!l) return; const o = {}; o[l.k] = l.from || DEL; if (l.from && used[l.from] && used[l.from] !== l.k) o[used[l.from]] = DEL; saveSeats(o, '되돌렸어요'); return; }
          if (!isAdmin) return;
          if (e.target.closest('[data-copy]')) {
            const from = 0, to = 1, o = {};      // 늘 1박 → 2박
            Object.keys(seats).forEach(function (k) { if (k.indexOf('h' + to + '_') === 0) o[k] = DEL; });
            Object.keys(seats).forEach(function (k) { if (k.indexOf('h' + from + '_') === 0) o['h' + to + k.slice(2)] = seats[k]; });
            if (!confirm(H[to][0] + ' 짝을 ' + H[from][0] + ' 짝과 똑같이 바꿀까요?')) return;
            saveSeats(o, H[to][0] + '에 그대로 넣었어요'); return;
          }
          if (e.target.closest('[data-clear]')) { if (!confirm(H[roomH][0] + ' 짝을 모두 비울까요?')) return; const o = {}; Object.keys(seats).forEach(function (k) { if (k.indexOf('h' + roomH + '_') === 0) o[k] = DEL; }); saveSeats(o, '모두 비웠어요'); }
        });
        pg.addEventListener('change', function (e) {
          const sl = e.target.closest('select[data-seat]');
          if (sl) { const o = {}; o[sl.dataset.seat] = sl.value || DEL; roomPick = ''; saveSeats(o, sl.value ? '넣었어요' : '뺐어요'); return; }
          const rl = e.target.closest('select[data-role]');
          if (rl && isAdmin) { const o = {}; o[rl.dataset.role] = rl.value; save({ role: o }, '바꿨어요'); }
        });
      }
      document.title = '방 배정 · ' + (settings.title || ''); return;
    }
    if (ROUTE === 'policy') {
      if (pageSig === 'policy') return; pageSig = 'policy';
      $('g2Page').innerHTML = '<div class="pg-h"><a href="/gt/" data-route="">← 한눈에 보기</a></div><div class="pg-h"><h2>이용약관 · 개인정보 처리방침</h2></div><div class="pol-page">' + document.querySelector('.policy-foot .pol').innerHTML + '</div>';
      document.title = '이용약관 · 개인정보 처리방침 · ' + (settings.title || ''); return;
    }
    const c = catOf(ROUTE);
    if (!c) { if (!categories.length) { $('g2Page').innerHTML = '<div class="loading">불러오는 중입니다...</div>'; return; } $('g2Page').innerHTML = '<div class="pg-h"><a href="/gt/" data-route="">← 한눈에 보기</a></div><p>이 쪽을 찾지 못했어요.</p>'; pageSig = ''; return; }
    const sig = JSON.stringify([ROUTE, c.name, c.icon, itemsOf(c.id).map(function (i) { return i.fields; }), isAdmin]); if (sig === pageSig) return; pageSig = sig;
    const n = itemsOf(c.id).length, t = catType(c), unit = { schedule: '개 일정', people: '명', map: '곳' }[t] || '개';
    $('g2Page').innerHTML = '<div class="pg-h"><a href="/gt/" data-route="">← 한눈에 보기</a></div><div class="pg-h"><h2>' + esc(c.name) + '</h2><span class="pg-n">' + n + unit + '</span></div><div id="g2Panel"></div>';
    buildPage(c, $('g2Panel')); document.title = c.name + ' · ' + (settings.title || '');
    addLog('open', c.name);
  }
  $('g2Page').addEventListener('click', function (e) {
    const a = e.target.closest('a[data-route]'); if (a) { e.preventDefault(); return; }   // 위 click 이 go() 를 불러요
    if (e.target.closest('[data-copy]')) { const u = location.origin + location.pathname; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { toast('주소를 복사했어요: ' + u); }, function () { prompt('이 주소를 복사하세요', u); }); }
  });
  // ── 쪽 안 화면 (2026-12-10 새 디자인): 일정 = 날짜별 카드 + 시간 줄, 명단 = 구분별 이름 타일, 지도 = 목록 | 지도
  function buildPage(c, box) {
    const t = catType(c), list = itemsOf(c.id); window.__mapInstances = [];
    if (!list.length) { box.innerHTML = '<div class="g2-card pg-empty">아직 내용이 없어요.</div>'; return adminBtn(c, box); }
    if (t === 'schedule') {
      const ds = days(), S = ds.map(sum); S.forEach(function (x, i) { if (!x.bed[0] && i && S[i - 1].bed[1] === '숙소') x.bed = S[i - 1].bed.slice(); });
      box.innerHTML = '<nav class="pg-days">' + S.map(function (x, i) { return '<button type="button" data-jump="d' + i + '"><b>' + (i + 1) + '일째</b>' + md(x.d) + ' ' + dw(x.d) + '</button>'; }).join('') + '</nav>' +
        ds.map(function (d, i) { const x = S[i]; return '<section class="g2-card pg-day" id="d' + i + '" style="animation-delay:' + (i * .06) + 's"><header><div class="dn"><small>' + (i + 1) + '일째</small><b>' + md(d.d) + '</b><span>' + dw(d.d) + '요일</span></div><div class="dt"><h3>' + esc(x.h) + '</h3>' + (x.bed[0] ? '<p><i class="ti ti-' + (x.bed[1] === '도착' ? 'plane-arrival' : 'bed') + '"></i>' + esc(x.bed[1]) + ' · ' + esc(x.bed[0]) + '</p>' : '') + '</div></header><ol class="tl">' + tlRows(d).map(tlLi).join('') + '</ol></section>'; }).join('');
      // 날짜 칩: 누른 칩에 표시, 손으로 내리면 지금 보이는 날을 따라가요 (2026-12-11 문쌤)
      const nav = box.querySelector('.pg-days'), chips = nav.querySelectorAll('[data-jump]'); let held = false;
      const mark = function (i) { chips.forEach(function (c, k) { c.classList.toggle('on', k === i); c.setAttribute('aria-current', k === i ? 'true' : 'false'); }); };
      nav.addEventListener('click', function (e) { const b = e.target.closest('[data-jump]'); if (b) { held = true; mark([].indexOf.call(chips, b)); const el = $(b.dataset.jump); scrollTo({ top: el.getBoundingClientRect().top + scrollY - 70, behavior: 'smooth' }); } });
      const spy = function () { if (held || !nav.isConnected) return; const y = nav.getBoundingClientRect().bottom + 24; let k = 0; chips.forEach(function (c, i) { const el = $(c.dataset.jump); if (el && el.getBoundingClientRect().top <= y) k = i; }); mark(k); };
      const free = function () { held = false; };
      if (!window.__pgSpy) { window.__pgSpy = 1; addEventListener('wheel', function () { window.__pgFree && window.__pgFree(); }, { passive: true }); addEventListener('touchmove', function () { window.__pgFree && window.__pgFree(); }, { passive: true }); addEventListener('keydown', function () { window.__pgFree && window.__pgFree(); }); addEventListener('scroll', function () { window.__pgSpyFn && window.__pgSpyFn(); }, { passive: true }); }
      window.__pgFree = free; window.__pgSpyFn = spy; mark(0); spy();
    } else if (t === 'people') { peoplePage(list, box);
    } else if (t === 'map') { routeMap(list, box);
    } else { box.innerHTML = '<div class="g2-card pg-tbl"></div>'; box.firstChild.appendChild(buildTable(c.columns || [], list)); }
    adminBtn(c, box);
  }
  function adminBtn(c, box) { if (!isAdmin) return; const b = document.createElement('button'); b.className = 'panel-edit-btn'; b.innerHTML = '<i class="ti ti-pencil"></i> 관리자: 이 카테고리 내용 입력'; b.addEventListener('click', function () { dashItemCatId = c.id; openDashboard('items'); }); box.appendChild(b); }
  // 현지 쪽 오른쪽 칸 (2026-12-10 문쌤: 칸이 너무 많이 남아요)
  function localSide(r) {
    if (r === 'japanese') return '<h3>표현 모두 보기 <span>' + JP_PHRASES.length + '개</span></h3><div class="jpall">' + JP_PHRASES.map(function (x, i) { return '<button type="button" data-jp="' + i + '"><b lang="ja">' + esc(x.ja) + '</b><small>' + esc(x.read) + '</small><span>' + esc(x.ko) + (x.must ? ' <em>필수</em>' : '') + '</span></button>'; }).join('') + '</div>';
    if (r === 'exchange') { if (!fxRate) return '<h3>바로 보는 환율표</h3><p class="lmut">환율을 불러오는 중이에요…</p>';
      const w = function (n) { return Math.round(n).toLocaleString(); };
      return '<h3>바로 보는 환율표 <span>100엔 = ' + w(fxRate * 100) + '원</span></h3><table class="fxt"><tr><th>엔</th><th>원</th></tr>' + [100, 500, 1000, 2000, 3000, 5000, 10000, 20000, 50000].map(function (y) { return '<tr><td>' + w(y) + '엔</td><td>' + w(y * fxRate) + '원</td></tr>'; }).join('') + '</table>' +
        '<h3 style="margin-top:14px">원 → 엔</h3><table class="fxt">' + [10000, 50000, 100000, 300000].map(function (k) { return '<tr><td>' + w(k) + '원</td><td>약 ' + w(k / fxRate) + '엔</td></tr>'; }).join('') + '</table><p class="lmut">편의점 · 자판기 · 버스는 동전을 많이 써요. 1,000엔 지폐를 넉넉히 바꿔 가세요.</p>'; }
    const tips = [['ti-jacket', '겉옷', '얇은 패딩이나 코트 하나. 낮 12° · 아침저녁 4° 안팎'], ['ti-umbrella', '우산', '2월에도 비가 자주 와요. 접는 우산 하나'], ['ti-shoe', '신발', '하우스텐보스 · 다자이후는 많이 걸어요. 편한 운동화'], ['ti-plug', '돼지코', '일본은 110V · 11자 콘센트. 멀티 어댑터 챙기기'], ['ti-pill', '상비약', '감기약 · 소화제 · 밴드 (현지 약은 이름이 낯설어요)']];
    return '<h3>2월 후쿠오카 · 챙길 것</h3><ul class="pack">' + tips.map(function (x) { return '<li><i class="ti ' + x[0] + '"></i><div><b>' + x[1] + '</b><small>' + x[2] + '</small></div></li>'; }).join('') + '</ul>';
  }
  document.addEventListener('click', function (e) { const b = e.target.closest('[data-jp]'); if (b) { showPhrase(+b.dataset.jp); scrollTo({ top: 0, behavior: 'smooth' }); } });
  // 맨 위 '50 진선여자고등학교' = 홈 단추 (2026-12-10)
  $('brandHome').addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); go(''); });
  // ── 명단 쪽 (2026-12-10 문쌤): 원래 표현(○○○ 선생님 · 부장선생님 · 교감선생님 · 행정실장님) + 탭 셋
  let pplTab = 'all';
  function peoplePage(list, box) {
    const P = []; let lead = true;
    list.forEach(function (it) { const p = peopleFields(it.fields); if (!p.구분 && !p.이름) return;
      if (['교장', '교감', '행정실', '행정실장'].indexOf(p.구분) === -1) lead = false; const chief = lead && p.구분 === '행정실'; if (chief) lead = false;
      const sx = String((it.fields || {})['성별'] || '').trim();
      P.push({ g: p.구분, nm: maskName(p.이름), note: p.비고, label: peopleLabel(p.구분, p.이름, chief), sex: /^(남|남자|M)$/i.test(sx) ? '남' : /^(여|여자|F)$/i.test(sx) ? '여' : '' }); });
    const card = function (x, i) { return '<div class="pp"><span class="av">' + esc(Array.from(x.nm)[0] || '·') + '</span><div><span class="lb">' + x.label + '</span>' + (x.note ? '<small>' + esc(x.note) + '</small>' : '') + '</div>' + (i != null ? '<em>' + (i + 1) + '</em>' : '') + '</div>'; };
    const grp = function (title, l, k) { return '<section class="g2-card pg-grp" style="animation-delay:' + (k * .04) + 's"><h3>' + esc(title) + '<span>' + l.length + '명</span></h3><div class="pg-ppl">' + l.map(function (x) { return card(x); }).join('') + '</div></section>'; };
    const by = function (f) { const g = {}, o = []; P.forEach(function (x) { const k = f(x); if (!g[k]) { g[k] = []; o.push(k); } g[k].push(x); }); return o.map(function (k) { return [k, g[k]]; }); };
    const hasSex = P.some(function (x) { return x.sex; });
    const body = pplTab === 'all' ? '<section class="g2-card pg-grp"><h3>전체 명단<span>' + P.length + '명</span></h3><div class="pg-ppl all">' + P.map(card).join('') + '</div></section>'
      : pplTab === 'sex' ? (hasSex ? by(function (x) { return x.sex || '미정'; }).map(function (e, k) { return grp(e[0] === '남' ? '남자 선생님' : e[0] === '여' ? '여자 선생님' : '성별 미정', e[1], k); }).join('') : '<section class="g2-card pg-empty"><b>성별로 나눠 보기는 준비 중이에요.</b><br><small>관리자 화면 › 명단에 \'성별\' 칸(남 · 여)을 채우면 여기에서 나뉘어 보여요.</small></section>')
      : by(function (x) { return x.g || '함께'; }).map(function (e, k) { return grp(({ 교장: '교장선생님', 교감: '교감선생님', 부장: '부장선생님' })[e[0]] || e[0], e[1], k); }).join('');   // 구분 제목은 호칭으로 (2026-12-11 문쌤)
    box.innerHTML = '<div class="ptabs">' + [['all', '전체 명단', P.length], ['sex', '성별', hasSex ? '남 ' + P.filter(function (x) { return x.sex === '남'; }).length + ' · 여 ' + P.filter(function (x) { return x.sex === '여'; }).length : '준비 중'], ['g', '구분', by(function (x) { return x.g; }).length + '묶음']].map(function (x) { return '<button type="button" data-pt="' + x[0] + '" class="' + (pplTab === x[0] ? 'on' : '') + '"><b>' + x[1] + '</b><small>' + x[2] + '</small></button>'; }).join('') + '<span class="pg-lock"><i class="ti ti-lock"></i>이름은 가려서 보여요</span></div>' + body;
    box.querySelector('.ptabs').addEventListener('click', function (e) { const b = e.target.closest('[data-pt]'); if (b) { pplTab = b.dataset.pt; peoplePage(list, box); } });
  }
  // ── 지도 쪽 (2026-12-10 문쌤: 일정과 이어서 날짜 탭 넷 + 이동 동선)
  // 장소를 날짜에 넣는 규칙: 장소 이름에 아래 낱말이 있으면 그 날. 4일째는 전날 호텔에서 출발. 3일째(자유)는 추천 장소라 선 없이 점만
  const DAY_PLACE = [/나가사키\s*공항|하우스텐보스|사세보|유미하리/, /야나가와|전당포|모모치|라라포트|아고라/, /하카타역|텐진|한큐|다이마루|파르코|유후인|긴린|벳푸|가마도/, /아고라|다자이후|텐만구|캐널|후쿠오카\s*공항/];
  let mapDay = 0, rmap = null, rlayer = null;
  // 구글 · OSRM 동선 글(encoded polyline, 정밀도 5) → [[위도, 경도], …]
  function decodePoly(str) { const out = []; let i = 0, lat = 0, lng = 0; while (i < str.length) { let b, sh = 0, r = 0; do { b = str.charCodeAt(i++) - 63; r |= (b & 31) << sh; sh += 5; } while (b >= 32); lat += r & 1 ? ~(r >> 1) : r >> 1; sh = 0; r = 0; do { b = str.charCodeAt(i++) - 63; r |= (b & 31) << sh; sh += 5; } while (b >= 32); lng += r & 1 ? ~(r >> 1) : r >> 1; out.push([lat / 1e5, lng / 1e5]); } return out; }
  function routeMap(list, box) {
    const P = list.map(function (it, i) { const m = mapFields(it.fields); return { id: it.id, dayf: String((it.fields || {})['날짜'] || '').trim(), n: i + 1, name: m.장소명, desc: m.설명, lat: m.lat, lng: m.lng, ok: m.ok, link: m.링크 || (m.ok ? gmapLink(m.lat, m.lng) : '') }; });
    const ds0 = days(), S = ds0.map(sum), nD = Math.max(S.length, 1);
    const fromField = function (v) { const m = /(\d{1,2})[./-](\d{1,2})\s*$/.exec(v) || /^\d{4}-(\d{2})-(\d{2})/.exec(v); if (m) { const k = S.findIndex(function (x) { return +x.d.slice(5, 7) === +m[1] && +x.d.slice(8, 10) === +m[2]; }); if (k > -1) return k + 1; } const n = /^(\d)\s*일?/.exec(v); return n ? +n[1] : 0; };
    const useAI = !!(AIP && AIP.mapDay), anyField = P.some(function (p) { return p.dayf; });
    let byDay;
    if (useAI || anyField) {
      byDay = Array.from({ length: nD }, function () { return []; });
      P.forEach(function (p) { const d = fromField(p.dayf) || (useAI ? AIP.mapDay[p.id] : 0) || 0; if (d >= 1 && d <= nD) byDay[d - 1].push(p); });
      (AIP && AIP.route || []).forEach(function (r) { const l = byDay[r.day - 1]; if (!l) return; const ord = r.stops.map(function (id) { return P.find(function (p) { return p.id === id; }); }).filter(Boolean); byDay[r.day - 1] = ord.concat(l.filter(function (p) { return ord.indexOf(p) < 0; })); });
    } else {
      byDay = DAY_PLACE.map(function (re, d) { return P.filter(function (p) { return re.test(p.name || ''); }); });
      if (byDay[3].length && /아고라/.test(byDay[3][0].name || '') === false) { const h = byDay[1].find(function (p) { return /아고라/.test(p.name); }); if (h) byDay[3].unshift(h); }
    }
    // 날짜가 잘 보이게: 위에 'n일째', 가운데 큰 글씨로 '2. 20 (토)', 아래 갈 곳 (2026-12-31 문쌤)
    const tabs = [['', '전체', P.length + '곳']].concat(byDay.map(function (l, d) { return [(d + 1) + '일째', S[d] ? md(S[d].d) + ' (' + dw(S[d].d) + ')' : '', S[d] ? S[d].h : '']; }));
    box.innerHTML = '<div class="rm-tabs">' + tabs.map(function (x, i) { return '<button type="button" data-md="' + (i - 1) + '">' + (x[0] ? '<em>' + esc(x[0]) + '</em>' : '') + '<b>' + esc(x[1]) + '</b><small>' + esc(x[2]) + '</small></button>'; }).join('') + '</div>' +
      '<div class="rm"><section class="g2-card rm-list" id="rmList"></section><section class="g2-card rm-map"><div id="rmMap"></div><div class="rm-legend" id="rmLeg"></div></section></div>';
    rmap = L.map('rmMap', { scrollWheelZoom: false }); addBaseTiles(rmap); rlayer = L.layerGroup().addTo(rmap); window.__mapInstances = [rmap];
    const draw = function () {
      box.querySelectorAll('[data-md]').forEach(function (b) { b.classList.toggle('on', +b.dataset.md === mapDay); });
      const aiDay = AIP && AIP.days && S[mapDay] ? AIP.days.find(function (x) { return x.d === S[mapDay].d; }) : null;
      const stops = (mapDay < 0 ? P : byDay[mapDay] || []).filter(function (p) { return p.ok; }), free = aiDay ? aiDay.route === false : mapDay === 2;
      rlayer.clearLayers(); const ac = getComputedStyle(document.body).getPropertyValue('--accent').trim();
      if (free && mapDay >= 0) return freeDraw(stops, ac);
      const ms = stops.map(function (p, i) { return L.marker([p.lat, p.lng], { icon: numIcon(mapDay < 0 ? p.n : i + 1) }).bindPopup('<b>' + escapeHtml(p.name) + '</b>' + (p.desc ? '<br>' + escapeHtml(p.desc) : '')).addTo(rlayer); });
      if (ms.length > 1) rmap.fitBounds(L.featureGroup(ms).getBounds().pad(.18)); else if (ms.length) rmap.setView(ms[0].getLatLng(), 13); else rmap.setView(FUKUOKA, 10);
      const listHTML = function (legs) { return '<h3>' + (mapDay < 0 ? '모든 장소' : (mapDay + 1) + '일째 · ' + esc(S[mapDay] ? S[mapDay].h : '')) + '<span>' + stops.length + '곳</span></h3>' + (free ? '<p class="lmut">자유 일정 날이라 정해진 길은 없어요. 가 볼 만한 곳이에요.</p>' : '') +
        '<ol class="rm-st">' + stops.map(function (p, i) { const lg = legs && legs[i - 1]; return (lg ? '<li class="leg"><i class="ti ti-car"></i>' + lg + '</li>' : '') + '<li class="st" data-pi="' + i + '"><span class="no">' + (mapDay < 0 ? p.n : i + 1) + '</span><div><b>' + esc(p.name) + '</b>' + (p.desc ? '<small>' + esc(p.desc) + '</small>' : '') + '</div>' + (p.link ? '<a href="' + esc(p.link) + '" target="_blank" rel="noopener">길찾기</a>' : '') + '</li>'; }).join('') + '</ol>'; };
      $('rmList').innerHTML = listHTML(null); $('rmLeg').textContent = ''; $('rmLeg').dataset.src = '';
      $('rmList').querySelectorAll('[data-pi]').forEach(function (li) { li.addEventListener('click', function (e) { if (e.target.closest('a')) return; const m = ms[+li.dataset.pi]; if (m) { rmap.setView(m.getLatLng(), 14); m.openPopup(); } }); });
      if (mapDay < 0 || free || stops.length < 2) return;
      // 동선: 차로 가는 길 (OSRM 길찾기, 이 기기에 하루 동안 담아 둬요). 못 받으면 점선 직선
      const key = 'gtRoute_' + stops.map(function (p) { return p.lat.toFixed(4) + ',' + p.lng.toFixed(4); }).join(';'), day = mapDay;
      const paint = function (geo, legs) { if (day !== mapDay) return;
        if (geo) { L.polyline(geo, { color: '#fff', weight: 9, opacity: .9 }).addTo(rlayer); const ln = L.polyline(geo, { color: ac, weight: 5, opacity: .95 }).addTo(rlayer); ms.forEach(function (m) { m.bringToFront && m.bringToFront(); }); rmap.fitBounds(ln.getBounds().pad(.15)); }
        else L.polyline(stops.map(function (p) { return [p.lat, p.lng]; }), { color: ac, weight: 3, dashArray: '6 8' }).addTo(rlayer);
        ms.forEach(function (m) { m.remove(); m.addTo(rlayer); });
        if (legs) { $('rmList').innerHTML = listHTML(legs.map(function (l) { return '차로 약 ' + Math.max(1, Math.round(l.duration / 60)) + '분 · ' + (l.distance / 1000).toFixed(1) + 'km'; }));
          $('rmList').querySelectorAll('[data-pi]').forEach(function (li) { li.addEventListener('click', function (e) { if (e.target.closest('a')) return; const m = ms[+li.dataset.pi]; if (m) { rmap.setView(m.getLatLng(), 14); m.openPopup(); } }); });
          const tot = legs.reduce(function (a, l) { return [a[0] + l.duration, a[1] + l.distance]; }, [0, 0]); $('rmLeg').textContent = '하루 이동 · 차로 약 ' + Math.round(tot[0] / 60) + '분 · ' + (tot[1] / 1000).toFixed(0) + 'km' + ($('rmLeg').dataset.src === 'google' ? ' · 구글 길찾기, 그날 오전 예상 교통' : ' (교통 상황에 따라 달라요)'); } };
      const pre = AIP && (AIP.route || []).find(function (r) { return r.day === mapDay + 1; });
      if (pre && pre.poly && pre.stops.length === stops.length) { $('rmLeg').dataset.src = pre.src; return paint(decodePoly(pre.poly), pre.legs.map(function (l) { return { duration: l.s, distance: l.m }; })); }
      let c = null; try { c = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
      if (c && Date.now() - c.t < 864e5) return paint(c.g, c.l);
      fetch('https://router.project-osrm.org/route/v1/driving/' + stops.map(function (p) { return p.lng + ',' + p.lat; }).join(';') + '?overview=full&geometries=geojson')
        .then(function (r) { return r.json(); }).then(function (j) { const rt = j.routes && j.routes[0]; if (!rt) throw 0; const g = rt.geometry.coordinates.map(function (x) { return [x[1], x[0]]; }), l = rt.legs.map(function (x) { return { duration: x.duration, distance: x.distance }; });
          try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), g: g, l: l })); } catch (e) {} paint(g, l); }).catch(function () { paint(null, null); });
    };
    // ── 자유 일정 날: 내 동선 (2026-12-11 문쌤) — 가 볼 곳을 체크 · 내 장소 추가 → 체크한 순서대로 지도에 동선. 이 기기에만 저장
    const FREE_KEY = 'gtMyFree';
    const freeLoad = function () { try { const v = JSON.parse(localStorage.getItem(FREE_KEY) || 'null'); if (v && Array.isArray(v.pick) && Array.isArray(v.mine)) return v; } catch (e) {} return { pick: [], mine: [] }; };
    const freeSave = function (v) { try { localStorage.setItem(FREE_KEY, JSON.stringify(v)); } catch (e) {} };
    let freeHits = [], freeMsg = '', freeMk = {};
    function freeDraw(base, ac) {
      const st = freeLoad(), day = mapDay;
      const all = base.map(function (p) { return { k: 'p:' + p.id, name: p.name, desc: p.desc, lat: p.lat, lng: p.lng, link: p.link }; })
        .concat(st.mine.map(function (m) { return { k: m.k, name: m.name, desc: '내가 넣은 곳', lat: m.lat, lng: m.lng, link: gmapLink(m.lat, m.lng), mine: true }; }));
      st.pick = st.pick.filter(function (k) { return all.some(function (a) { return a.k === k; }); });
      const pick = st.pick.map(function (k) { return all.find(function (a) { return a.k === k; }); });
      rlayer.clearLayers();
      const grey = function () { return L.divIcon({ className: '', html: '<div class="num-marker free-dot"></div>', iconSize: [18, 18] }); };
      const mk = freeMk = {};
      all.forEach(function (a) { const i = st.pick.indexOf(a.k); mk[a.k] = L.marker([a.lat, a.lng], { icon: i > -1 ? numIcon(i + 1) : grey(), zIndexOffset: i > -1 ? 500 : 0 }).bindPopup('<b>' + escapeHtml(a.name) + '</b>' + (a.desc ? '<br>' + escapeHtml(a.desc) : '')).addTo(rlayer); });
      const pts = (pick.length ? pick : all).map(function (a) { return [a.lat, a.lng]; });
      if (pts.length > 1) rmap.fitBounds(L.latLngBounds(pts).pad(.18)); else if (pts.length) rmap.setView(pts[0], 13); else rmap.setView(FUKUOKA, 11);
      const html = function (legs) {
        return '<h3>' + (day + 1) + '일째 · ' + esc(S[day] ? S[day].h : '자유 일정') + '<span>' + all.length + '곳</span></h3>' +
          '<p class="lmut">가고 싶은 곳을 체크하면 <b>체크한 순서대로 내 동선</b>이 지도에 그려져요. 이 기기에만 저장돼요.</p>' +
          '<div class="fr-my"><h4><i class="ti ti-route"></i>내 동선' + (pick.length ? ' <small>' + pick.length + '곳</small>' : '') + (pick.length ? '<button type="button" class="fr-clr" data-fclr>비우기</button>' : '') + '</h4>' +
          (pick.length ? '<ol class="rm-st">' + pick.map(function (a, i) { const lg = legs && legs[i - 1];
            return (lg ? '<li class="leg"><i class="ti ti-car"></i>' + lg + '</li>' : '') + '<li class="st on" data-fk="' + esc(a.k) + '"><span class="no">' + (i + 1) + '</span><div><b>' + esc(a.name) + '</b></div>' +
              '<span class="fr-mv"><button type="button" data-fup="' + i + '" aria-label="앞으로"' + (i ? '' : ' disabled') + '><i class="ti ti-chevron-up"></i></button><button type="button" data-fdn="' + i + '" aria-label="뒤로"' + (i < pick.length - 1 ? '' : ' disabled') + '><i class="ti ti-chevron-down"></i></button><button type="button" data-ftg="' + esc(a.k) + '" aria-label="동선에서 빼기"><i class="ti ti-x"></i></button></span></li>'; }).join('') + '</ol>'
            : '<p class="fr-none">아래에서 갈 곳을 체크해 보세요.</p>') + '</div>' +
          '<h4 class="fr-h">가 볼 만한 곳</h4><ul class="rm-st fr-all">' + all.map(function (a) { const on = st.pick.indexOf(a.k) > -1;
            return '<li class="st' + (on ? ' on' : '') + '" data-fk="' + esc(a.k) + '"><button type="button" class="fr-ck" data-ftg="' + esc(a.k) + '" aria-pressed="' + on + '" aria-label="' + esc(a.name) + ' 동선에 넣기"><i class="ti ti-check"></i></button><div><b>' + esc(a.name) + '</b>' + (a.desc ? '<small>' + esc(a.desc) + '</small>' : '') + '</div>' +
              (a.mine ? '<button type="button" class="fr-del" data-fdel="' + esc(a.k) + '">지우기</button>' : '') + (a.link ? '<a href="' + esc(a.link) + '" target="_blank" rel="noopener">길찾기</a>' : '') + '</li>'; }).join('') + '</ul>' +
          '<form class="fr-add" id="frAdd"><input id="frQ" placeholder="내 장소 넣기 · 예: 오호리 공원, 이치란 본점" autocomplete="off" aria-label="장소 이름으로 찾기"><button type="submit">찾기</button></form>' +
          (freeMsg ? '<p class="lmut">' + esc(freeMsg) + '</p>' : '') +
          (freeHits.length ? '<ul class="fr-hits">' + freeHits.map(function (h, i) { return '<li><div><b>' + esc(h.name) + '</b><small>' + esc(h.addr) + '</small></div><button type="button" data-fadd="' + i + '">넣기</button></li>'; }).join('') + '</ul>' : '');
      };
      const put = function (legs) { $('rmList').innerHTML = html(legs); };
      put(null); $('rmLeg').textContent = pick.length > 1 ? '내 동선 그리는 중…' : '';
      if (pick.length < 2) return;
      const key = 'gtRoute_' + pick.map(function (a) { return a.lat.toFixed(4) + ',' + a.lng.toFixed(4); }).join(';');
      const paint = function (g, l) { if (day !== mapDay || !$('rmList')) return;
        if (g) { L.polyline(g, { color: '#fff', weight: 9, opacity: .9 }).addTo(rlayer); L.polyline(g, { color: ac, weight: 5, opacity: .95 }).addTo(rlayer); }
        else L.polyline(pick.map(function (a) { return [a.lat, a.lng]; }), { color: ac, weight: 3, dashArray: '6 8' }).addTo(rlayer);
        pick.forEach(function (a) { const m = mk[a.k]; m.remove(); m.addTo(rlayer); });
        if (l) { put(l.map(function (x) { return '차로 약 ' + Math.max(1, Math.round(x.duration / 60)) + '분 · ' + (x.distance / 1000).toFixed(1) + 'km'; }));
          const tot = l.reduce(function (a, x) { return [a[0] + x.duration, a[1] + x.distance]; }, [0, 0]); $('rmLeg').textContent = '내 동선 · 차로 약 ' + Math.round(tot[0] / 60) + '분 · ' + (tot[1] / 1000).toFixed(0) + 'km (전철 · 걸어서는 더 걸려요)'; }
        else $('rmLeg').textContent = '내 동선 (길을 못 받아 곧은 선으로 그렸어요)'; };
      let c = null; try { c = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
      if (c && Date.now() - c.t < 864e5) return paint(c.g, c.l);
      fetch('https://router.project-osrm.org/route/v1/driving/' + pick.map(function (a) { return a.lng + ',' + a.lat; }).join(';') + '?overview=full&geometries=geojson')
        .then(function (r) { return r.json(); }).then(function (j) { const rt = j.routes && j.routes[0]; if (!rt) throw 0; const g = rt.geometry.coordinates.map(function (x) { return [x[1], x[0]]; }), l = rt.legs.map(function (x) { return { duration: x.duration, distance: x.distance }; });
          try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), g: g, l: l })); } catch (e) {} paint(g, l); }).catch(function () { paint(null, null); });
    }
    // 자유 일정 칸의 단추들 (목록은 그릴 때마다 새로 만들어서 상자에 한 번만 걸어요)
    box.addEventListener('click', function (e) {
      const t = e.target; if (!t.closest || !t.closest('#rmList') || t.closest('a')) return;
      const st = freeLoad(), redraw = function () { freeSave(st); draw(); };
      const tg = t.closest('[data-ftg]'); if (tg) { const k = tg.dataset.ftg, i = st.pick.indexOf(k); if (i > -1) st.pick.splice(i, 1); else st.pick.push(k); return redraw(); }
      const up = t.closest('[data-fup]'), dn = t.closest('[data-fdn]');
      if (up || dn) { const i = +(up || dn).dataset[up ? 'fup' : 'fdn'], j = up ? i - 1 : i + 1; const x = st.pick[i]; st.pick[i] = st.pick[j]; st.pick[j] = x; return redraw(); }
      if (t.closest('[data-fclr]')) { st.pick = []; return redraw(); }
      const dl = t.closest('[data-fdel]'); if (dl) { const k = dl.dataset.fdel; st.mine = st.mine.filter(function (m) { return m.k !== k; }); st.pick = st.pick.filter(function (x) { return x !== k; }); return redraw(); }
      const ad = t.closest('[data-fadd]'); if (ad) { const h = freeHits[+ad.dataset.fadd]; if (h) { const k = 'm:' + Date.now().toString(36); st.mine.push({ k: k, name: h.name.slice(0, 40), lat: h.lat, lng: h.lng }); st.pick.push(k); freeHits = []; freeMsg = h.name + ' 을(를) 넣고 내 동선에 더했어요.'; } return redraw(); }
      const li = t.closest('[data-fk]'); if (li && !t.closest('button')) { const m = freeMk[li.dataset.fk]; if (m) { rmap.setView(m.getLatLng(), 14); m.openPopup(); } }   // 줄을 누르면 지도에서 그곳으로
    });
    box.addEventListener('submit', function (e) {
      if (e.target.id !== 'frAdd') return; e.preventDefault(); const q = $('frQ').value.trim(); if (!q) return;
      freeMsg = '찾는 중…'; freeHits = []; draw();
      fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&countrycodes=jp&accept-language=ko&viewbox=129.9,34.1,131.2,33.0&q=' + encodeURIComponent(q))
        .then(function (r) { return r.json(); }).then(function (j) { freeHits = (j || []).map(function (x) { const parts = String(x.display_name || '').split(','); return { name: (x.name || parts[0] || q).trim(), addr: parts.slice(1, 4).join(',').trim(), lat: +x.lat, lng: +x.lon }; }).filter(function (h) { return isFinite(h.lat) && isFinite(h.lng); });
          freeMsg = freeHits.length ? '' : '찾지 못했어요. 다른 이름(일본어 · 영어)으로 찾아보세요.'; draw(); })
        .catch(function () { freeMsg = '지금은 찾을 수 없어요. 잠시 뒤 다시 해 주세요.'; draw(); });
    });
    box.querySelector('.rm-tabs').addEventListener('click', function (e) { const b = e.target.closest('[data-md]'); if (b) { mapDay = +b.dataset.md; freeHits = []; freeMsg = ''; draw(); } });
    setTimeout(function () { rmap.invalidateSize(); draw(); }, 60);
  }
  // ── 현지 쪽 (2026-12-10 문쌤: 웹에서 꽉 찬 화면) 날씨 · 환율 · 일본어
  function wxData() { try { const c = JSON.parse(localStorage.getItem('gtWx') || 'null'); return c && c.d; } catch (e) { return null; } }
  let jpCur = 0;
  function speakJa(t) { if (!('speechSynthesis' in window)) return; const u = new SpeechSynthesisUtterance(t); u.lang = 'ja-JP'; u.rate = .85; const v = speechSynthesis.getVoices().find(function (x) { return /^ja/i.test(x.lang); }); if (v) u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u); }
  function localPage(r, box) {
    const w = function (n) { return Math.round(n).toLocaleString(); };
    if (r === 'weather') {
      const d = wxData(), cur = d && d.current, dl = d && d.daily;
      const wi = cur ? wxInfo(cur.weather_code) : ['불러오는 중', 'loader'], t = cur ? Math.round(cur.temperature_2m) : null, f = cur ? Math.round(cur.apparent_temperature) : null;
      const trip = ds2();
      const dayCard = function (k, mark) { const x = wxInfo(dl.weather_code[k]), dd = parseISODate(dl.time[k]), rain = dl.precipitation_probability_max ? dl.precipitation_probability_max[k] : null;
        return '<div class="wd' + (mark ? ' trip' : '') + '"><small>' + (mark ? esc(mark) : (dd.getMonth() + 1) + '/' + dd.getDate() + ' ' + DOW[dd.getDay()]) + '</small><i class="ti ti-' + x[1] + '"></i><b>' + Math.round(dl.temperature_2m_max[k]) + '° <span>/ ' + Math.round(dl.temperature_2m_min[k]) + '°</span></b><em>' + x[0] + (rain != null ? ' · 비 ' + rain + '%' : '') + '</em></div>'; };
      let days = '';
      if (dl) { const tIdx = trip.map(function (x) { return dl.time.indexOf(x.d); }); if (tIdx.every(function (k) { return k >= 0; })) days = tIdx.map(function (k, i) { return dayCard(k, (i + 1) + '일째 ' + md(trip[i].d)); }).join(''); else days = dl.time.slice(0, 7).map(function (_, k) { return dayCard(k); }).join(''); }
      const inTrip = days && trip.length && dl && dl.time.indexOf(trip[0].d) >= 0;
      const tips = [['ti-jacket', '겉옷', '얇은 패딩이나 코트. 낮 12° · 아침저녁 4° 안팎'], ['ti-umbrella', '우산', '2월에도 비가 자주 와요. 접는 우산 하나'], ['ti-shoe', '신발', '하우스텐보스 · 다자이후는 많이 걸어요'], ['ti-plug', '돼지코', '일본은 110V · 11자 콘센트'], ['ti-pill', '상비약', '감기약 · 소화제 · 밴드']];
      climBox = box; const now = new Date(), todayT = (now.getMonth() + 1) + '/' + now.getDate() + '(' + DOW[now.getDay()] + ')';
      box.innerHTML = '<p class="lw-today"><i class="ti ti-map-pin"></i>오늘 <b>' + todayT + '</b> 후쿠오카 지금 날씨예요 · 연수 날 날씨는 아래 \'연수 날 날씨 예상\'</p><section class="g2-card lw-now"><div class="big"><i class="ti ti-' + wi[1] + '"></i><b>' + (t == null ? '--' : t) + '°</b><div><strong>' + wi[0] + '</strong><span>체감 ' + (f == null ? '--' : f) + '° · 오늘 ' + todayT + ' 후쿠오카 지금</span></div></div>' +
        '<div class="wtip"><i class="ti ti-shirt"></i><div><small>오늘 후쿠오카 옷차림</small><b>' + (f == null ? '불러오는 중' : clothesTip(f)) + '</b></div></div>' +
        '<div class="avg"><small>2월 후쿠오카 평균</small><div class="bar"><i style="left:' + (4 / 20 * 100) + '%;right:' + (100 - 12 / 20 * 100) + '%"></i>' + (t != null ? '<u style="left:' + Math.max(0, Math.min(100, t / 20 * 100)) + '%"></u>' : '') + '</div><div class="ax"><span>0°</span><span>최저 4°</span><span>최고 12°</span><span>20°</span></div></div></section>' +
        '<h3 class="lh">연수 날 날씨 예상<small>' + (trip.length ? md(trip[0].d) + ' ~ ' + md(trip[trip.length - 1].d) : '') + ' · 날마다 그날 가는 곳</small></h3>' + climHTML() +
        '<h3 class="lh">' + (inTrip ? '연수 기간 예보' : '오늘부터 7일 예보') + (inTrip ? '' : '<small>지금 후쿠오카 날씨 · 연수 날 아님</small>') + '</h3><div class="wds">' + (days || '<p class="lmut">예보를 불러오는 중이에요…</p>') + '</div>' +
        '<h3 class="lh">챙길 것</h3><div class="packs">' + tips.map(function (x) { return '<div class="g2-card pk"><i class="ti ' + x[0] + '"></i><b>' + x[1] + '</b><small>' + x[2] + '</small></div>'; }).join('') + '</div><p class="lmut">날씨: Open-Meteo · 30분마다 새로 받아요</p>';
      return;
    }
    if (r === 'exchange') {
      if (!fxRate) { box.innerHTML = '<p class="lmut">환율을 불러오는 중이에요…</p>'; return; }
      box.innerHTML = '<section class="g2-card lx"><div class="rate"><small>100엔은 지금</small><b>' + w(fxRate * 100) + '<span>원</span></b><em>' + esc((($('fxDate') || {}).textContent || '').trim()) + ' · ExchangeRate-API</em></div>' +
        '<div class="calc"><label><input id="lxY" inputmode="numeric" value="1,000"><span>엔</span></label><i class="ti ti-arrows-left-right"></i><label><input id="lxW" inputmode="numeric"><span>원</span></label></div>' +
        '<div class="qk">' + [100, 500, 1000, 3000, 5000, 10000].map(function (y) { return '<button type="button" data-y="' + y + '">' + w(y) + '엔</button>'; }).join('') + '</div></section>' +
        '<div class="lx2"><section class="g2-card"><h3>엔 → 원</h3><table class="fxt">' + [100, 500, 1000, 2000, 3000, 5000, 10000, 20000, 50000].map(function (y) { return '<tr><td>' + w(y) + '엔</td><td>' + w(y * fxRate) + '원</td></tr>'; }).join('') + '</table></section>' +
        '<section class="g2-card"><h3>원 → 엔</h3><table class="fxt">' + [10000, 30000, 50000, 100000, 200000, 300000, 500000].map(function (k) { return '<tr><td>' + w(k) + '원</td><td>약 ' + w(k / fxRate) + '엔</td></tr>'; }).join('') + '</table></section>' +
        '<section class="g2-card"><h3>쓸 때 알아 두기</h3><ul class="pack"><li><i class="ti ti-coins"></i><div><b>동전</b><small>편의점 · 자판기 · 버스는 동전을 많이 써요. 동전 지갑 하나</small></div></li><li><i class="ti ti-credit-card"></i><div><b>카드</b><small>큰 가게는 카드가 되지만, 작은 가게 · 신사는 현금만 받는 곳이 있어요</small></div></li><li><i class="ti ti-receipt"></i><div><b>환율 차이</b><small>실제 환전 · 카드 결제 환율과는 조금 달라요</small></div></li></ul></section></div>';
      const Y = $('lxY'), W = $('lxW'), num = function (v) { return +String(v).replace(/[^0-9.]/g, '') || 0; };
      const fromY = function () { W.value = w(num(Y.value) * fxRate); }, fromW = function () { Y.value = w(num(W.value) / fxRate); };
      Y.addEventListener('input', fromY); W.addEventListener('input', fromW); fromY();
      box.querySelector('.qk').addEventListener('click', function (e) { const b = e.target.closest('[data-y]'); if (b) { Y.value = w(+b.dataset.y); fromY(); } });
      return;
    }
    // 일본어
    const P = JP_PHRASES, draw = function () { const x = P[jpCur];
      box.querySelector('.jf').innerHTML = '<small>' + (jpCur + 1) + ' / ' + P.length + (x.must ? ' · <em>필수</em>' : '') + '</small><b lang="ja">' + esc(x.ja) + '</b><span class="rd">' + esc(x.read) + '</span><span class="ko">' + esc(x.ko) + '</span><p><i class="ti ti-bulb"></i>' + esc(x.tip || '') + '</p>' +
        '<div class="jb"><button type="button" data-j="-1"><i class="ti ti-chevron-left"></i>이전</button><button type="button" class="pl" data-j="0"><i class="ti ti-volume"></i>듣기</button><button type="button" data-j="1">다음<i class="ti ti-chevron-right"></i></button></div>';
      box.querySelectorAll('[data-jp2]').forEach(function (b) { b.classList.toggle('on', +b.dataset.jp2 === jpCur); }); };
    box.innerHTML = '<div class="lj"><section class="g2-card jf"></section><section class="g2-card jl"><h3>표현 모두 보기 <span>' + P.length + '개</span></h3><div class="jg">' + P.map(function (x, i) { return '<button type="button" data-jp2="' + i + '"><b lang="ja">' + esc(x.ja) + '</b><small>' + esc(x.read) + '</small><span>' + esc(x.ko) + '</span></button>'; }).join('') + '</div></section></div><p class="lmut">듣기는 이 기기에 들어 있는 일본어 음성으로 읽어요.</p>';
    box.addEventListener('click', function (e) { const a = e.target.closest('[data-j]'), b = e.target.closest('[data-jp2]');
      if (a) { const k = +a.dataset.j; if (k) { jpCur = (jpCur + k + P.length) % P.length; draw(); } else speakJa(P[jpCur].ja); }
      if (b) { jpCur = +b.dataset.jp2; draw(); speakJa(P[jpCur].ja); } });
    draw();
  }
  function ds2() { return days(); }
  // ── 연수 날 날씨 예상 (2026-12-11 문쌤): 날마다 그날 가는 곳의 지난 10여 년 같은 날 실제 날씨(Open-Meteo 과거 관측) 평균,
  // 출발 16일 전부터는 그 장소의 실제 예보로 바꿔요. 이 기기에 7일 담아 둬요 (예보는 3시간)
  const CLIM_LOC = [['사세보 · 하우스텐보스', 33.08, 129.79], ['야나가와 · 후쿠오카', 33.16, 130.40], ['후쿠오카 시내', 33.59, 130.40], ['다자이후', 33.52, 130.53]];
  let climBusy = false, climBox = null;
  function climGet() { try { const c = JSON.parse(localStorage.getItem('gtClim3') || 'null'); if (c && Date.now() - c.t < (c.fc ? 3 * 3600e3 : 7 * 864e5)) return c; } catch (e) {} return null; }
  function climLoad() {
    if (climBusy || climGet()) return; climBusy = true;
    const trip = ds2(); if (!trip.length) { climBusy = false; return; }
    const d0 = parseISODate(trip[0].d), left = Math.round((d0 - new Date()) / 864e5), fc = left <= 15;
    const y1 = new Date().getFullYear() - (new Date().getMonth() < 2 ? 1 : 0);   // 올해 2월이 지났으면 올해까지
    Promise.all(trip.map(function (x, i) { const L = CLIM_LOC[Math.min(i, CLIM_LOC.length - 1)];
      const u = fc ? 'https://api.open-meteo.com/v1/forecast?latitude=' + L[1] + '&longitude=' + L[2] + '&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&timezone=Asia%2FTokyo&start_date=' + x.d + '&end_date=' + x.d
        : 'https://archive-api.open-meteo.com/v1/archive?latitude=' + L[1] + '&longitude=' + L[2] + '&start_date=' + (y1 - 10) + '-02-01&end_date=' + y1 + '-03-10&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,snowfall_sum&timezone=Asia%2FTokyo';
      return fetch(u).then(function (r) { return r.json(); }).then(function (j) { const D = j.daily; if (!D) throw 0;
        if (fc) return { loc: L[0], fc: true, hi: Math.round(D.temperature_2m_max[0]), lo: Math.round(D.temperature_2m_min[0]), rain: D.precipitation_probability_max[0], code: D.weather_code[0] };
        const mdKey = x.d.slice(5), rows = D.time.map(function (t, k) { return t.slice(5) === mdKey ? k : -1; }).filter(function (k) { return k >= 0 && D.temperature_2m_max[k] != null; });
        const avg = function (a) { return a.reduce(function (s, v) { return s + v; }, 0) / a.length; }, hi = rows.map(function (k) { return D.temperature_2m_max[k]; }), lo = rows.map(function (k) { return D.temperature_2m_min[k]; });
        return { loc: L[0], n: rows.length, y0: +D.time[rows[0]].slice(0, 4), y1: +D.time[rows[rows.length - 1]].slice(0, 4), hi: Math.round(avg(hi)), lo: Math.round(avg(lo)), hiMin: Math.round(Math.min.apply(null, hi)), hiMax: Math.round(Math.max.apply(null, hi)), loMin: Math.round(Math.min.apply(null, lo)),
          wet: rows.filter(function (k) { return D.precipitation_sum[k] >= 1; }).length, snow: rows.filter(function (k) { return D.snowfall_sum[k] > 0; }).length }; }); }))
      .then(function (days) { try { localStorage.setItem('gtClim3', JSON.stringify({ t: Date.now(), fc: fc, days: days })); } catch (e) {} climBusy = false; if (climBox && climBox.isConnected && ROUTE === 'weather') localPage('weather', climBox); })
      .catch(function () { climBusy = false; });
  }
  function climHTML() {
    const c = climGet(), trip = ds2(); climLoad();
    if (!c || !trip.length) return '<p class="lmut">연수 날 날씨를 모으는 중이에요…</p>';
    const all = c.days, hi = Math.round(all.reduce(function (s, x) { return s + x.hi; }, 0) / all.length), lo = Math.round(all.reduce(function (s, x) { return s + x.lo; }, 0) / all.length);
    const wetP = c.fc ? Math.max.apply(null, all.map(function (x) { return x.rain || 0; })) : Math.round(all.reduce(function (s, x) { return s + x.wet / x.n; }, 0) / all.length * 100);
    const sum = '<section class="g2-card cl-sum"><i class="ti ti-' + (wetP >= 50 ? 'cloud-rain' : 'cloud-sun') + '"></i><div><small>' + (c.fc ? '연수 날 예보' : '연수 날 날씨 예상 · 지난 ' + all[0].n + '년 같은 날 기준') + '</small><b>낮 ' + hi + '° · 아침저녁 ' + lo + '° 안팎' + (c.fc ? ' · 비 올 확률 최고 ' + wetP + '%' : ' · 하루에 비 올 확률 ' + wetP + '% 정도') + '</b>' +
      '<span>' + clothesTip(Math.round((hi + lo) / 2)) + (wetP >= 25 ? ' 접는 우산도 꼭 챙겨요.' : '') + '</span></div></section>';
    const cards = all.map(function (x, i) { const t = trip[i]; if (!t) return '';
      const p = c.fc ? x.rain : Math.round(x.wet / x.n * 100), ic = c.fc ? wxInfo(x.code)[1] : (p >= 50 ? 'cloud-rain' : p >= 25 ? 'cloud' : 'sun');
      return '<div class="g2-card cl-d"><header><b>' + (i + 1) + '일째 ' + md(t.d) + ' ' + dw(t.d) + '</b><small>' + esc(x.loc) + '</small></header><i class="ti ti-' + ic + '"></i>' +
        '<p class="t"><b>' + x.hi + '°</b> / ' + x.lo + '°</p>' +
        (c.fc ? '<p>' + esc(wxInfo(x.code)[0]) + ' · 비 ' + (x.rain == null ? '-' : x.rain + '%') + '</p>'
          : '<p>비 온 해 <b>' + x.wet + ' / ' + x.n + '</b>' + (x.snow ? ' · 눈 ' + x.snow + '번' : '') + '</p><small>낮 최고 ' + x.hiMin + '~' + x.hiMax + '° · 가장 추운 아침 ' + x.loMin + '°</small>') + '</div>'; }).join('');
    return sum + '<div class="cl-ds">' + cards + '</div><p class="lmut">' + (c.fc ? '그날 가는 곳의 실제 예보예요 (Open-Meteo, 3시간마다 새로).' : '날마다 그날 가는 곳의 ' + all[0].y0 + '~' + all[0].y1 + '년 같은 날 실제 날씨를 평균 낸 값이에요 (Open-Meteo 과거 관측). 출발 16일 전부터는 실제 예보로 바뀌어요.') + '</p>';
  }

  // 위 새로고침 단추 = 강력 새로고침: 저장된 화면 · 날씨 · 환율 담아 둔 것을 비우고 서버에서 새로 받아요 (질문 기록 · 고른 디자인은 그대로)
  $('hardRefresh').addEventListener('click', function () {
    this.classList.add('spin');
    try { ['gtWx', 'gtFx', 'gtFx2'].forEach(function (k) { localStorage.removeItem(k); }); Object.keys(localStorage).filter(function (k) { return k.indexOf('gtRoute_') === 0; }).forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
    const done = function () { location.reload(); };
    Promise.all([fetch(location.pathname, { cache: 'reload' }).catch(function () {}), fetch('/gt/', { cache: 'reload' }).catch(function () {}), (window.caches ? caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }) : null)]).then(done, done);
  });
  // ── 준비물 체크리스트 (2026-12-10 문쌤): 목록은 관리자가 고칠 수 있고(settings.packList), 체크는 이 기기에만 (gtPack)
  const GT_PACK_DEFAULT = window.GT_PACK_DEFAULT = ['# 서류 · 돈',
    '여권 | 만료일이 2027년 8월 이후인지 확인', '여권 사본 · 사진 | 휴대폰 사진첩에도 한 장', '엔화 현금 | 1,000엔 지폐 · 동전 지갑', '해외 결제 되는 카드',
    '# 전자기기',
    '휴대폰 · 충전기', '보조 배터리 | 비행기는 기내 가방에만', '돼지코 (110V · 11자 콘센트)', '일본 유심 · 이심 또는 로밍 신청',
    '# 옷 · 날씨',
    '얇은 패딩 · 코트 | 2월 후쿠오카 4 ~ 12°', '목도리 · 장갑', '접는 우산', '편한 운동화 | 하우스텐보스 · 다자이후는 많이 걸어요', '잠옷 · 속옷 · 양말 (3박)',
    '# 건강 · 세면',
    '상비약 (감기약 · 소화제 · 밴드)', '평소 먹는 약', '세면도구 · 화장품 | 액체는 100mL 이하로 기내에', '마스크',
    '# 마지막 확인',
    '06:00 인천공항 집결 시각 확인', '단톡방 · 비상 연락 번호 저장', '휴대폰에 이 사이트 홈 화면에 추가'].join('\n');
  function packItems() { let g = '준비물'; const out = []; String(settings.packList || GT_PACK_DEFAULT).split('\n').forEach(function (l) { l = l.trim(); if (!l) return; if (l[0] === '#') { g = l.replace(/^#+\s*/, '') || '준비물'; return; } const p = l.split('|'); out.push({ g: g, t: p[0].trim(), d: (p[1] || '').trim(), k: p[0].trim().replace(/\s+/g, ' ') }); }); return out; }
  function packMarks() { try { return JSON.parse(localStorage.getItem('gtPack') || '{}') || {}; } catch (e) { return {}; } }
  function packStat() { const it = packItems(), m = packMarks(), done = it.filter(function (x) { return m[x.k]; }).length; return { n: it.length, done: done, pc: it.length ? Math.round(done / it.length * 100) : 0 }; }
  function packHTML() {
    const it = packItems(), m = packMarks(), st = packStat(), groups = [];
    it.forEach(function (x) { let g = groups.find(function (y) { return y.g === x.g; }); if (!g) groups.push(g = { g: x.g, l: [] }); g.l.push(x); });
    return '<div class="pg-h"><a href="/gt/" data-route="">← 한눈에 보기</a></div><div class="pg-h"><h2>준비물 체크리스트</h2><span class="pg-n">이 기기에만 저장</span></div>' +
      '<section class="g2-card pk-top"><div class="pk-ring" style="--p:' + st.pc + '"><b>' + st.pc + '<small>%</small></b></div><div><b>' + (st.done === st.n ? '다 챙겼어요! 즐거운 연수 되세요' : st.n - st.done + '개 남았어요') + '</b><p>' + st.done + ' / ' + st.n + '개 챙김 · 첫 화면 탑승권의 \'준비물 체크\'에도 보여요</p><div class="pk-bar"><i style="width:' + st.pc + '%"></i></div></div><button type="button" class="cp" id="pkReset">체크 모두 지우기</button></section>' +
      '<div class="pk-gs">' + groups.map(function (g) { const d = g.l.filter(function (x) { return m[x.k]; }).length;
        return '<section class="g2-card pk-g"><h3>' + esc(g.g) + '<span>' + d + ' / ' + g.l.length + '</span></h3>' + g.l.map(function (x) { return '<label class="pk-i' + (m[x.k] ? ' on' : '') + '"><input type="checkbox" data-pk="' + esc(x.k) + '"' + (m[x.k] ? ' checked' : '') + '><span class="bx"><i class="ti ti-check"></i></span><span><b>' + esc(x.t) + '</b>' + (x.d ? '<small>' + esc(x.d) + '</small>' : '') + '</span></label>'; }).join('') + '</section>'; }).join('') + '</div>' +
      '<p class="lmut">체크는 이 기기(브라우저)에만 남고 서버로 보내지 않아요. 목록은 관리자가 바꿀 수 있어요.</p>';
  }
  document.addEventListener('change', function (e) { const k = e.target.dataset && e.target.dataset.pk; if (k == null) return; const m = packMarks(); if (e.target.checked) m[k] = 1; else delete m[k]; try { localStorage.setItem('gtPack', JSON.stringify(m)); } catch (x) {} pageSig = ''; last = ''; show(); render(); });
  document.addEventListener('click', function (e) { if (e.target.id === 'pkReset' && confirm('이 기기의 준비물 체크를 모두 지울까요?')) { try { localStorage.removeItem('gtPack'); } catch (x) {} pageSig = ''; last = ''; show(); render(); } });
  // ── 비상 연락 (2026-12-10): 일본 긴급번호 · 영사관(외교부 주후쿠오카 총영사관 안내, 2026-12 확인) + 관리자가 넣는 인솔 · 여행사 · 호텔
  const SOS = [
    ['일본 경찰', '110', '사건 · 도난 · 분실 신고', 'shield'], ['구급 · 화재', '119', '다치거나 아플 때, 불이 났을 때', 'ambulance'],
    ['주후쿠오카 대한민국 총영사관', '+81-92-771-0461', '평일 9:00 ~ 17:30 (점심 12:00 ~ 13:30)', 'building-embassy'],
    ['총영사관 · 업무시간 밖 사건 · 사고', '+81-80-8588-2806', '밤 · 주말 긴급할 때', 'alert-triangle'],
    ['총영사관 · 업무시간 밖 여권 분실', '+81-80-2956-6736', '여권을 잃어버렸을 때', 'id'],
    ['영사콜센터 (24시간, 한국어)', '+82-2-3210-0404', '해외 어디서나 사건 · 사고 상담', 'headset']];
  // ── 설명서 (2026-12-11 문쌤: 웹에 설명서 넣는 걸 좋아함, 빠릿빠릿한 분도 봄 → 맨 위 30초 요약 + 메뉴마다 짧은 카드 · 바로 가기)
  function guideHTML() {
    const Q = [['calendar-event', '일정은 <b>일정(가안)</b>', '날짜 칩을 누르면 그날로 가요'], ['message-chatbot', '모르면 <b>물어보기</b>', 'AI가 연수 자료를 보고 답해요'], ['luggage', '짐은 <b>준비물</b>', '체크하면 탑승권에 %로 보여요'], ['photo', '사진은 <b>사진첩</b>', '보기는 누구나 · 올리기는 구글 로그인'], ['urgent', '급하면 <b>비상 연락</b>', '누르면 바로 전화']];
    const C = [
      ['home', '한눈에 보기', '', '탑승권(가는 편 · 오는 편), 4일 여정, 명단 · 지도 · 날씨 · 환율 숫자를 한 화면에 모았어요. 연수 날에는 맨 위에 <b>지금 · 다음 일정</b>이 떠요.'],
      ['calendar-event', '일정(가안)', 'schedule', '날짜별 카드에 시간 순서로 적혀 있어요. 위 <b>날짜 칩</b>을 누르면 그날로 가고, 내리면 칩이 따라와요. 아직 가안이라 바뀔 수 있어요.'],
      ['users', '명단', 'people', '함께 가는 선생님이에요. <b>전체 · 성별 · 구분</b>으로 나눠 봐요. 이름은 "이*호"처럼 가려서 보여요.'],
      ['map-pin', '지도', 'map', '들르는 곳을 날짜별로 지도에 찍었어요. 목록에서 장소를 누르면 지도에서 바로 보여요. <b>3일째 자유 일정</b>은 갈 곳을 체크하거나 내 장소를 넣으면 <b>내 동선</b>이 그려져요.'],
      ['bed', '방 배정', 'rooms', '호텔마다 같이 쓸 짝을 따로 정해요. <b>칸을 눌러 이름을 넣으면</b> 바로 저장돼요. 지우면 빠지고, 다른 방 분 이름을 치면 옮겨요.'],
      ['luggage', '준비물', 'pack', '챙긴 것을 체크하면 첫 화면 탑승권에 %로 보여요. 체크는 <b>이 기기에만</b> 남아요.'],
      ['photo', '사진첩', 'photos', '<b>보기는 누구나</b>, 올리기는 [사진 올리기] → 구글 로그인(처음 한 번) → 사진 고르기 → 장소 · 제목. 사진을 누르면 크게 보고 <b>양옆 ‹ ›</b>로 넘겨요. 얼굴 나온 사진은 동의를 받고 올려 주세요.'],
      ['sun', '날씨 · 환율 · 일본어', 'weather', '후쿠오카 지금 날씨와 옷차림, 엔화 계산기, 여행 일본어 한마디(소리 듣기)를 모았어요.'],
      ['message-chatbot', '물어보기', 'ask', '"첫날 몇 시까지 어디로 가요?"처럼 물으면 AI(Claude)가 연수 자료로 답해요. 한 기기 하루 20번, 대화는 <b>이 기기에만</b> 남아요.'],
      ['urgent', '비상 연락', 'emergency', '인솔 선생님 · 여행사 · 호텔, 일본 긴급 번호와 영사관이에요. 번호를 누르면 바로 전화해요.']
    ];
    const T = [
      ['device-mobile', '휴대폰 홈 화면에 앱처럼', '아이폰 사파리: 아래 공유 단추 › <b>홈 화면에 추가</b>. 안드로이드 크롬: 오른쪽 위 ⋮ › <b>홈 화면에 추가</b>.'],
      ['wifi-off', '인터넷이 없어도', '한 번 열어 본 화면은 기기에 담아 둬서 비행기 · 데이터 없는 곳에서도 열려요.'],
      ['refresh', '내용이 예전 그대로일 때', '맨 위 <b>새로고침</b> 단추를 눌러 주세요. 새 공지 · 일정을 다시 받아요.'],
      ['palette', '색 · 글꼴 바꾸기', '맨 위 동그라미 셋은 디자인(매화 · 야타이의 밤 · 겨울 바다), 오른쪽 "가"는 글꼴이에요. 이 기기에만 기억해요.']
    ];
    const go = function (r) { return r === '' ? '<button type="button" class="gd-go" data-route="">바로 가기 ›</button>' : r ? '<button type="button" class="gd-go" data-route="' + r + '">바로 가기 ›</button>' : ''; };
    return '<div class="pg-h"><a href="/gt/" data-route="">← 한눈에 보기</a></div><div class="pg-h"><h2>설명서</h2><span class="pg-n">처음 오셨다면 30초만</span></div>' +
      '<section class="g2-card gd-quick"><h3><i class="ti ti-bolt"></i>30초 요약</h3><ol>' + Q.map(function (q) { return '<li><i class="ti ti-' + q[0] + '"></i><span>' + q[1] + '</span><small>' + q[2] + '</small></li>'; }).join('') + '</ol></section>' +
      '<h3 class="lh">메뉴마다</h3><div class="gd-grid">' + C.map(function (c) { return '<section class="g2-card gd-card"><header><i class="ti ti-' + c[0] + '"></i><b>' + c[1] + '</b></header><p>' + c[3] + '</p>' + go(c[2]) + '</section>'; }).join('') + '</div>' +
      '<h3 class="lh">알아 두면 좋아요</h3><div class="gd-grid">' + T.map(function (t) { return '<section class="g2-card gd-card"><header><i class="ti ti-' + t[0] + '"></i><b>' + t[1] + '</b></header><p>' + t[2] + '</p></section>'; }).join('') + '</div>' +
      '<p class="lmut">더 궁금한 건 <b>물어보기</b>에 물어보시거나, 맨 아래 관리자에게 알려 주세요.</p>';
  }
  function emergencyHTML() {
    const tel = function (n) { return 'tel:' + String(n).replace(/[^+0-9]/g, ''); };
    const card = function (x) { return '<a class="g2-card sos" href="' + tel(x[1]) + '"><i class="ti ti-' + x[3] + '"></i><div><small>' + esc(x[0]) + '</small><b>' + esc(x[1]) + '</b><span>' + esc(x[2]) + '</span></div><em><i class="ti ti-phone"></i></em></a>'; };
    const mine = String(settings.contacts || '').split('\n').map(function (l) { return l.split('|').map(function (x) { return x.trim(); }); }).filter(function (x) { return x[0] && x[1]; });
    return '<div class="pg-h"><a href="/gt/" data-route="">← 한눈에 보기</a></div><div class="pg-h"><h2>비상 연락</h2><span class="pg-n">누르면 전화</span></div>' +
      '<h3 class="lh">우리 연수</h3>' + (mine.length ? '<div class="soss">' + mine.map(function (x) { return card([x[0], x[1], x[2] || '', 'user-star']); }).join('') + '</div>' : '<p class="lmut">인솔 선생님 · 여행사 · 호텔 번호는 출발 전에 관리자가 넣어 드려요.</p>') +
      '<h3 class="lh">일본 · 영사관</h3><div class="soss">' + SOS.map(card).join('') + '</div>' +
      '<p class="lmut">해외에서 한국 번호로 걸 때는 앞에 +82, 일본 번호는 일본 안에서 0으로 시작해 걸어도 돼요 (예: 092-771-0461). 번호는 외교부 주후쿠오카 총영사관 안내를 옮겼어요.</p>';
  }
  // ── 연수 당일 (2026-12-10): 연수 날짜면 첫 화면 맨 위에 '지금 · 다음'. 미리 보기: 주소 끝 ?now=2027-02-20T07:30
  let nowSig = '';
  function nowDate() { const q = /[?&]now=([0-9T:-]+)/.exec(location.search); if (q) try { sessionStorage.setItem('gtNow', q[1]); } catch (e) {} let v = null; try { v = sessionStorage.getItem('gtNow'); } catch (e) {} if (v) { const m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(v); if (m) return new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 9), +(m[5] || 0)); } return new Date(); }
  function today() {
    const box = $('g2Today'); if (!box) return; const n = nowDate(), key = n.getFullYear() + '-' + String(n.getMonth() + 1).padStart(2, '0') + '-' + String(n.getDate()).padStart(2, '0');
    const ds = days(), i = ds.findIndex(function (d) { return d.d === key; });
    if (i < 0 || ROUTE) { box.hidden = true; if (i < 0) { box.innerHTML = ''; nowSig = ''; } return; }
    const hm = n.getHours() * 60 + n.getMinutes(), mOf = function (t) { const x = /^(\d{1,2}):(\d{2})/.exec(t || ''); return x ? +x[1] * 60 + +x[2] : null; };
    let eff = -1; const rows = ds[i].list.map(function (it) { const m = mOf(F(it, '시간')); if (m != null) eff = m; return { it: it, m: m, eff: eff }; });
    let cur = -1; rows.forEach(function (r, k) { if (r.eff > -1 && r.eff <= hm) cur = k; });
    const nx = rows.find(function (r, k) { return k > cur && r.m != null && r.m > hm; });
    const left = nx ? nx.m - hm : null, S = ds.map(sum)[i];
    const sg = key + cur + (nx ? nx.m : '') + (left != null ? Math.floor(left / 5) : ''); if (sg === nowSig) return; nowSig = sg;
    box.hidden = false;
    box.innerHTML = '<div class="td-h"><span class="live"><i></i>오늘 ' + (i + 1) + '일째</span><b>' + esc(S.h) + '</b><small>' + md(key) + ' (' + dw(key) + ') · ' + String(n.getHours()).padStart(2, '0') + ':' + String(n.getMinutes()).padStart(2, '0') + '</small></div>' +
      '<div class="td-g"><div class="td-now"><small>지금</small><b>' + (cur > -1 ? esc(F(rows[cur].it, '내용')) : rows.some(function (r) { return r.m != null; }) ? '하루를 시작해요' : '오늘은 시간 없이 차례대로 다녀요') + '</b>' + (cur > -1 && F(rows[cur].it, '장소') ? '<span><i class="ti ti-map-pin"></i>' + esc(F(rows[cur].it, '장소')) + '</span>' : '') + '</div>' +
      '<div class="td-next"><small>다음</small>' + (nx ? '<b><em>' + esc(F(nx.it, '시간')) + '</em> ' + esc(F(nx.it, '내용')) + '</b><span>' + (left < 60 ? left + '분 남았어요' : Math.floor(left / 60) + '시간 ' + (left % 60) + '분 남았어요') + '</span>' : (rows.some(function (r) { return r.m != null; }) ? '<b>오늘 정해진 시간 일정은 끝났어요</b>' : '<b>오른쪽 차례대로 움직여요</b><span>인솔 선생님 안내를 따라 주세요</span>')) + '</div>' +
      '<ol class="td-l">' + rows.map(function (r, k) { return '<li class="' + (k < cur ? 'past' : k === cur ? 'cur' : '') + '"><em>' + esc(F(r.it, '시간') || '·') + '</em>' + esc(F(r.it, '내용')) + '</li>'; }).join('') + '</ol></div>';
  }
  // ── 사진첩 (2026-12-10, 12-11 문쌤 시안 A): 보기는 누구나 · 올리기는 구글 로그인, 고치기 · 지우기는 올린 분과 관리자
  // 칩 = 최신순 · 등록순 · 장소별 (날짜별은 뺌). 사진을 누르면 크게 보기 + 제목 · 올린 분, 양쪽 화살표 · 키보드 ← → · 밀어서 넘기기
  // 관리자 로그인(기본 앱)이 바뀌지 않게 이름 붙은 앱 'gtPhotos' 로 로그인해요 (AGENTS 규칙)
  const PH_PLACES = ['하우스텐보스', '야나가와', '모모치해변', '라라포트', '후쿠오카 시내', '다자이후', '캐널시티', '호텔 · 식사', '공항 · 이동', '기타'];
  let PH = null, phUser = null, phList = [], phSort = 'new', phBusy = '', phRead = false, phPick = null, phView = [];
  function phApp() {
    if (PH) return PH;
    const a = firebase.initializeApp(firebaseConfig, 'gtPhotos'); PH = { auth: a.auth(), db: a.firestore(), st: a.storage() };
    PH.auth.onAuthStateChanged(function (u) { phUser = u; photos(); });
    PH.db.collection('gt_photos').orderBy('at', 'desc').limit(500).onSnapshot(function (sn) { phRead = true; phList = sn.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }); photos(); },
      function (e) { phRead = true; phBusy = '사진을 읽지 못했어요 (' + (e.code || e.message) + ')'; photos(); });
    return PH;
  }
  const phAdmin = function () { return phUser && isAdminEmail(phUser.email); };
  const phWho = function (p) { return p.name ? maskName(p.name) + ' 선생님' : '선생님'; };   // 누구나 보는 화면이라 이름은 명단처럼 가려요
  const phTime = function (p) { return p.at && p.at.toMillis ? p.at.toMillis() : Date.now(); };
  const phWhen = function (p) { const d = new Date(phTime(p)); return (d.getMonth() + 1) + '. ' + d.getDate() + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  const phTile = function (p) { return '<button type="button" class="ph" data-pid="' + esc(p.id) + '"><img src="' + esc(p.url) + '" alt="' + esc(p.cap || '연수 사진') + '" loading="lazy"></button>'; };
  const phEmpty = function (n) { let h = ''; for (let i = 0; i < n; i++) h += '<span class="ph ph-e"><i class="ti ti-photo"></i></span>'; return h; };
  function photos() {
    const box = $('phBox'); if (!box) return; phApp();
    const old = phList.slice().sort(function (a, b) { return phTime(a) - phTime(b); }), L = phSort === 'old' ? old : old.slice().reverse();
    const up = phUser ? '<span class="ph-me">' + esc(maskName(phUser.displayName || '') || '로그인') + ' 선생님<button type="button" class="cp" id="phOut">로그아웃</button></span><label class="ph-up"><i class="ti ti-upload"></i>사진 올리기<input type="file" id="phFile" accept="image/*" multiple hidden></label>'
      : '<button type="button" class="ph-up" id="phIn"><i class="ti ti-upload"></i>사진 올리기</button>';
    const chips = [['new', '최신순'], ['old', '등록순'], ['place', '장소별']].map(function (c) { return '<button type="button" data-ps="' + c[0] + '" class="' + (phSort === c[0] ? 'on' : '') + '">' + c[1] + '</button>'; }).join('');
    let body = '';
    if (phSort === 'place') {
      phView = [];
      body = PH_PLACES.map(function (pl) { const l = L.filter(function (p) { return (p.place || '기타') === pl; }); phView = phView.concat(l);
        return (l.length || !phList.length) ? '<section class="ph-day"><header><b>' + esc(pl) + '</b><small>' + l.length + '장</small></header><div class="ph-grid">' + (l.length ? l.map(phTile).join('') : phEmpty(7)) + '</div></section>' : ''; }).join('');
    } else { phView = L; body = '<div class="ph-grid">' + (L.length ? L.map(phTile).join('') : phEmpty(14)) + '</div>'; }
    box.innerHTML = '<div class="ph-bar"><div class="ph-chips">' + chips + '</div><span class="ph-n">' + phList.length + '장</span>' + up + '</div>' +
      (phBusy ? '<p class="note">' + esc(phBusy) + '</p>' : '') +
      (!phList.length && phRead ? '<p class="ph-none"><b>아직 올린 사진이 없어요.</b> 연수 중 찍은 사진을 [사진 올리기]로 모아 주세요. 사진을 누르면 크게 보고 양옆으로 넘길 수 있어요.</p>' : '') + body +
      '<p class="lmut">사진은 누구나 볼 수 있어요. 다른 선생님 얼굴이 나온 사진은 미리 동의를 받고 올려 주세요. 올리기는 구글 로그인이 필요해요.</p>';
  }
  function phShrink(f) { return new Promise(function (ok, no) { const img = new Image(), u = URL.createObjectURL(f); img.onload = function () { const k = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(function (b) { b ? ok({ b: b, w: c.width, h: c.height }) : no(new Error('blob')); }, 'image/jpeg', .85); }; img.onerror = no; img.src = u; }); }
  // 고른 사진 → 장소 · 제목 고르기 창 → 올리기 (사진을 새로 그려 올려서 찍은 위치 같은 정보는 따라가지 않아요)
  function phAsk(files) {
    phPick = files.slice(0, 20);
    document.body.insertAdjacentHTML('beforeend', '<div class="ph-lb" id="phAskBox"><div class="ph-ask"><b>' + phPick.length + '장 올리기' + (files.length > 20 ? ' (한 번에 20장까지)' : '') + '</b><p class="lmut">어디서 찍었나요?</p><div class="ph-chips" id="phPl">' +
      PH_PLACES.map(function (p, i) { return '<button type="button" data-pl="' + esc(p) + '" class="' + (i === PH_PLACES.length - 1 ? 'on' : '') + '">' + esc(p) + '</button>'; }).join('') + '</div>' +
      '<label>제목 <small>(한 줄, 안 적어도 돼요 · 나중에 고칠 수 있어요)</small><input id="phAskCap" maxlength="100" placeholder="예: 모모치해변 해 질 녘"></label><div class="ph-act"><button type="button" class="btn-p" id="phGo">올리기</button><button type="button" class="cp" id="phNo">그만두기</button></div></div></div>');
  }
  async function phUpload(files, place, cap) {
    const P = phApp(), u = phUser; let n = 0;
    for (const f of files) {
      phBusy = '올리는 중… ' + (++n) + ' / ' + files.length; photos();
      try { const r = await phShrink(f), path = 'gt/photos/' + u.uid + '/' + Date.now() + '_' + Math.random().toString(36).slice(2, 8) + '.jpg', ref = P.st.ref(path);
        await ref.put(r.b, { contentType: 'image/jpeg' }); const url = await ref.getDownloadURL();
        await P.db.collection('gt_photos').add({ uid: u.uid, name: String(u.displayName || '').slice(0, 30), path: path, url: url, cap: cap, place: place, w: r.w, h: r.h, at: firebase.firestore.FieldValue.serverTimestamp() });
      } catch (e) { phBusy = '올리지 못한 사진이 있어요 (' + (e.code || e.message) + ')'; photos(); return; }
    }
    phBusy = ''; photos();
  }
  // 크게 보기: 제목 · 올린 분 · 장소, 양쪽 ‹ › (지금 보이는 순서대로)
  function phOpen(id) {
    const old = $('phLb'); if (old) old.remove();
    const i = phView.findIndex(function (x) { return x.id === id; }), p = phView[i]; if (!p) return;
    const mine = phUser && (p.uid === phUser.uid || phAdmin()), n = phView.length;
    document.body.insertAdjacentHTML('beforeend', '<div class="ph-lb" id="phLb" data-i="' + i + '"><div class="ph-lbi"><div class="ph-stage"><img src="' + esc(p.url) + '" alt="' + esc(p.cap || '연수 사진') + '">' +
      (n > 1 ? '<button type="button" class="ph-nav l" data-pnav="-1" aria-label="이전 사진"><i class="ti ti-chevron-left"></i></button><button type="button" class="ph-nav r" data-pnav="1" aria-label="다음 사진"><i class="ti ti-chevron-right"></i></button>' : '') +
      '<span class="ph-cnt">' + (i + 1) + ' / ' + n + '</span></div><div class="ph-side"><button type="button" class="cp ph-x" data-phx aria-label="닫기"><i class="ti ti-x"></i></button>' +
      '<h3>' + esc(p.cap || '제목 없음') + '</h3><p class="ph-by"><i class="ti ti-user"></i>' + esc(phWho(p)) + '</p><p class="ph-by"><i class="ti ti-map-pin"></i>' + esc(p.place || '기타') + ' · ' + esc(phWhen(p)) + ' 올림</p>' +
      (mine ? '<hr><label>제목<input id="phCap" maxlength="100" value="' + esc(p.cap || '') + '" placeholder="예: 야나가와 뱃놀이"></label><label>장소<select id="phPlace">' + PH_PLACES.map(function (x) { return '<option' + ((p.place || '기타') === x ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select></label><div class="ph-act"><button type="button" class="btn-p" data-phs>저장</button><button type="button" class="cp" data-phdel>지우기</button></div>' : '') +
      '<a class="cp ph-dl" href="' + esc(p.url) + '" target="_blank" rel="noopener"><i class="ti ti-download"></i>원본 열기</a></div></div></div>');
  }
  const phStep = function (d) { const lb = $('phLb'); if (!lb || phView.length < 2) return; const i = (+lb.dataset.i + d + phView.length) % phView.length; phOpen(phView[i].id); };
  document.addEventListener('click', function (e) {
    const t = e.target;
    if (t.closest('#phIn')) { const pv = new firebase.auth.GoogleAuthProvider(); pv.setCustomParameters({ prompt: 'select_account' }); phApp().auth.signInWithPopup(pv).then(function () { phBusy = '로그인했어요. 이제 [사진 올리기]를 눌러 사진을 골라 주세요.'; photos(); setTimeout(function () { phBusy = ''; photos(); }, 6000); }).catch(function (er) { if (!/popup-closed|cancelled/.test(er.code || '')) alert('로그인하지 못했어요 (' + (er.code || er.message) + ')'); }); }
    if (t.closest('#phOut')) phApp().auth.signOut();
    const s = t.closest('[data-ps]'); if (s) { phSort = s.dataset.ps; photos(); }
    const pl = t.closest('[data-pl]'); if (pl) pl.parentNode.querySelectorAll('[data-pl]').forEach(function (b) { b.classList.toggle('on', b === pl); });
    if (t.closest('#phGo')) { const box = $('phAskBox'), on = box.querySelector('[data-pl].on'), cap = $('phAskCap').value.trim().slice(0, 100), f = phPick; box.remove(); phPick = null; phUpload(f, on ? on.dataset.pl : '기타', cap); }
    if (t.closest('#phNo') || t.id === 'phAskBox') { $('phAskBox').remove(); phPick = null; }
    const ph = t.closest('[data-pid]'); if (ph) phOpen(ph.dataset.pid);
    const lb = $('phLb'); if (!lb || !lb.contains(t)) return;
    const nv = t.closest('[data-pnav]'); if (nv) return phStep(+nv.dataset.pnav);
    if (t === lb || t.closest('[data-phx]')) return lb.remove();
    const p = phView[+lb.dataset.i];
    if (t.closest('[data-phs]')) PH.db.collection('gt_photos').doc(p.id).update({ cap: $('phCap').value.trim().slice(0, 100), place: $('phPlace').value }).then(function () { lb.remove(); }, function (er) { alert('저장하지 못했어요 (' + (er.code || er.message) + ')'); });
    if (t.closest('[data-phdel]') && confirm('이 사진을 지울까요?')) PH.st.ref(p.path).delete().catch(function () {}).then(function () { return PH.db.collection('gt_photos').doc(p.id).delete(); }).then(function () { lb.remove(); }, function (er) { alert('지우지 못했어요 (' + (er.code || er.message) + ')'); });
  });
  document.addEventListener('keydown', function (e) { if (!$('phLb') || /INPUT|SELECT|TEXTAREA/.test((e.target || {}).tagName || '')) return; if (e.key === 'ArrowLeft') phStep(-1); else if (e.key === 'ArrowRight') phStep(1); else if (e.key === 'Escape') $('phLb').remove(); });
  let phX = null; document.addEventListener('touchstart', function (e) { phX = e.target.closest && e.target.closest('.ph-stage') ? e.touches[0].clientX : null; }, { passive: true });
  document.addEventListener('touchend', function (e) { if (phX === null) return; const dx = e.changedTouches[0].clientX - phX; phX = null; if (Math.abs(dx) > 50) phStep(dx < 0 ? 1 : -1); }, { passive: true });
  document.addEventListener('change', function (e) { if (e.target.id === 'phFile' && e.target.files.length) { phAsk(Array.from(e.target.files)); e.target.value = ''; } });
  // ── 인터넷 없이 보기 (2026-12-10): 한 번 연 화면 · 부품을 이 기기에 담아 둬요 (sw.js). 자료는 Firestore 가 기기에 담아 둬요
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('/gt/sw.js', { scope: '/gt/' }).catch(function () {});
  // 공지 한 줄: 관리자 '메모'에서 보이게 한 것 · 중요한 것 먼저. 여러 개면 [공지 N] 으로 펼쳐요
  let noteOpen = false, noteSig = '';
  function notice() {
    const l = sortedMemos().filter(function (m) { return m.show !== false; }), sh = l.filter(function (m) { return m.important; }).concat(l.filter(function (m) { return !m.important; }));
    const sig = JSON.stringify([sh.map(function (m) { return [m.id, m.content, m.date, m.important]; }), noteOpen]); if (sig === noteSig) return; noteSig = sig;
    const line = function (m) { return '<p class="ln"><b class="' + (m.important ? '' : 'lo') + '">' + (m.important ? '중요' : '공지') + '</b>' + (m.date ? '<time>' + esc(m.date) + '</time>' : '') + '<u>' + esc(m.content || '') + '</u></p>'; };
    $('g2Notice').innerHTML = !sh.length ? '' : line(sh[0]).replace(/<\/p>$/, (sh.length > 1 ? '<button type="button" class="more" id="g2NoteMore">' + (noteOpen ? '접기' : '공지 ' + sh.length) + '</button>' : '') + '</p>') + (noteOpen && sh.length > 1 ? '<div class="rest">' + sh.slice(1).map(line).join('') + '</div>' : '');
  }
  $('g2Notice').addEventListener('click', function (e) { if (e.target.id === 'g2NoteMore') { noteOpen = !noteOpen; notice(); } });
  // 물어보기 (2026-12-10 문쌤: Claude API): 화면에 공개된 연수 자료(일정 · 숙소 · 항공편 · 날씨 · 환율 · 공지)를 moontr 서버 gtAsk 로 보내 Claude 가 답해요.
  // 명단(이름)은 보내지 않아요. 서버가 안 되거나 하루 횟수를 넘으면 아래 규칙 답(ruleAnswer)으로 대신해요
  const SUG = ['첫날 몇 시까지 어디로 가요?', '숙소가 어디예요?', '자유일정은 언제예요?', '옷은 어떻게 입어요?', '귀국 비행기는 몇 시?'];
  $('g2Sug').innerHTML = SUG.map(function (s) { return '<button type="button">' + esc(s) + '</button>'; }).join('');
  let typing = 0;
  function ruleAnswer(q) {
    const ds = days(), S = ds.map(sum), L = legs(ds); let t = '', src = [];
    const line = function (it) { return md(F(it, '날짜')) + ' ' + (F(it, '시간') ? F(it, '시간') + ' ' : '') + F(it, '내용') + (F(it, '장소') ? ' (' + F(it, '장소') + ')' : ''); };
    if (/집결|몇\s*시|첫날|출발/.test(q) && L && L.meet) { t = md(L.d1) + ' ' + F(L.meet, '시간') + '까지 ' + F(L.meet, '장소') + '으로 모여요. ' + (L.o1 ? F(L.o1, '시간') + ' 출발, ' : '') + (L.o2 ? F(L.o2, '시간') + '에 ' + F(L.o2, '장소') + ' 도착이에요.' : ''); src = ['일정 1일째', '탑승권 가는 편']; }
    else if (/귀국|돌아|마지막|비행기/.test(q) && L && L.r1) { t = '마지막 날 ' + md(L.d2) + (L.go ? ' ' + F(L.go, '시간') + '에 공항으로 이동하고, ' : ' ') + F(L.r1, '시간') + ' ' + code(F(L.r1, '장소'))[1] + ' 출발 → ' + (L.r2 ? F(L.r2, '시간') + ' ' + code(F(L.r2, '장소'))[1] + ' 도착이에요.' : ''); src = ['탑승권 오는 편']; }
    else if (/숙소|호텔|자\b|잠/.test(q)) { t = S.filter(function (x) { return x.bed[1] === '숙소'; }).map(function (x) { return md(x.d) + ' ' + x.bed[0]; }).join(', ') + '에서 자요.'; src = ['일정 체크인']; }
    else if (/날씨|옷|추워|추운|입/.test(q)) { t = '후쿠오카는 지금 ' + (($('wxTemp') || {}).textContent || '') + ', ' + (($('wxDesc') || {}).textContent || '') + '이에요. ' + ((($('wxTip') || {}).textContent) || '') + ' 2월 후쿠오카는 평균 4~12°C로 쌀쌀해요.'; src = ['후쿠오카 날씨']; }
    else if (/환전|엔|환율|돈/.test(q) && fxRate) { t = '지금 100엔은 약 ' + Math.round(fxRate * 100) + '원이에요. 1,000엔이면 약 ' + Math.round(fxRate * 1000).toLocaleString() + '원, 10,000엔이면 약 ' + Math.round(fxRate * 10000).toLocaleString() + '원이에요. 실제 환전 · 카드 환율과는 조금 달라요.'; src = ['엔화 환율']; }
    else { const words = q.replace(/[?？!.,]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 1; }).map(function (w) { return w.replace(/(은|는|이|가|을|를|에|에서|으로|로|요|예요|이에요|언제|어디)$/, ''); }).filter(function (w) { return w.length > 1; });
      const hits = [].concat.apply([], ds.map(function (d) { return d.list; })).filter(function (it) { const s = F(it, '내용') + ' ' + F(it, '장소'); return words.some(function (w) { return s.indexOf(w) > -1; }); });
      if (/자유/.test(q) || hits.length) { const h = hits.length ? hits : [].concat.apply([], ds.map(function (d) { return d.list; })).filter(function (it) { return /자유/.test(F(it, '내용')); }); t = h.slice(0, 5).map(line).join(' · ') + (h.length > 5 ? ' 외 ' + (h.length - 5) + '개' : '') + ''; src = ['일정']; }
      else { t = S.map(function (x, i) { return (i + 1) + '일째 ' + x.h; }).join(' → ') + '. 더 자세한 건 왼쪽 메뉴의 일정을 눌러 보세요.'; src = ['4일 여정']; } }
    return { t: t, src: src };
  }
  const ASK_URL = 'https://asia-northeast3-moon-d528d.cloudfunctions.net/gtAsk';
  const askDev = function () { try { let d = localStorage.getItem('gtDev'); if (!d) { d = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); localStorage.setItem('gtDev', d); } return d; } catch (e) { return 'd-nostore-' + Date.now().toString(36); } };
  // Claude 에게 줄 연수 자료: 이 화면에 이미 보이는 것만 (이름 명단은 넣지 않아요)
  function askCtx() {
    const ds = days(), S = ds.map(sum), L = legs(ds), out = [];
    const y0 = ds.length && parseISODate(ds[0].d); if (y0) out.push('[연수 기간] ' + y0.getFullYear() + '년 ' + md(ds[0].d) + '(' + dw(ds[0].d) + ') ~ ' + md(ds[ds.length - 1].d) + '(' + dw(ds[ds.length - 1].d) + '), 요일은 자료가 맞아요');
    const ln = function (it) { return (F(it, '시간') ? F(it, '시간') + ' ' : '') + F(it, '내용') + (F(it, '장소') ? ' (' + F(it, '장소') + ')' : ''); };
    ds.forEach(function (d, i) { out.push('[' + (i + 1) + '일째 ' + md(d.d) + '(' + dw(d.d) + ')] ' + S[i].h); d.list.forEach(function (it) { out.push('  - ' + ln(it)); }); });
    out.push('[숙소] ' + S.filter(function (x) { return x.bed[1] === '숙소'; }).map(function (x) { return md(x.d) + ' ' + x.bed[0]; }).join(', '));
    if (L) out.push('[항공편 · 집결] ' + ['meet', 'o1', 'o2', 'go', 'r1', 'r2'].filter(function (k) { return L[k]; }).map(function (k) { return ({ meet: '집결', o1: '가는 편 출발', o2: '가는 편 도착', go: '공항 이동', r1: '오는 편 출발', r2: '오는 편 도착' })[k] + ' ' + F(L[k], '시간') + ' ' + F(L[k], '장소'); }).join(' / '));
    const wx = ['wxTemp', 'wxDesc', 'wxTip'].map(function (k) { return (($(k) || {}).textContent || '').trim(); }).filter(Boolean).join(', '); if (wx) out.push('[후쿠오카 날씨 지금] ' + wx);
    if (fxRate) out.push('[엔화 환율] 100엔 = 약 ' + Math.round(fxRate * 100) + '원');
    const ns = sortedMemos().filter(function (m) { return m.show !== false; }).map(function (m) { return (m.date ? m.date + ' ' : '') + (m.content || ''); }); if (ns.length) out.push('[공지] ' + ns.join(' / '));
    return out.join('\n').slice(0, 12000);
  }
  let asking = false;
  async function answer(q) {
    q = q.trim(); if (!q || asking) return;   // 질문 · 답은 이 기기에만 남기고, 서버는 숫자만 세요
    asking = true; if (!($('askPanel') || ROUTE === 'ask')) openPanel(false);
    const th = $('chatTh'); if (th) { th.insertAdjacentHTML('beforeend', '<div class="m u wait"><div class="bb">' + esc(q) + '</div></div><div class="m a wait"><span class="cav sm"><i class="ti ti-sparkles"></i></span><div class="bb"><span class="g2-caret"></span> 자료를 보고 있어요…</div></div>'); th.scrollTop = th.scrollHeight; }
    let t = '', src = [];
    try {
      const hist = readLog().slice(-4).map(function (x) { return { q: x.q, a: x.a }; });
      const ctl = new AbortController(), tm = setTimeout(function () { ctl.abort(); }, 60000);
      const r = await fetch(ASK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: q.slice(0, 300), device: askDev(), ctx: askCtx(), history: hist }), signal: ctl.signal });
      clearTimeout(tm); const j = await r.json().catch(function () { return {}; });
      if (r.ok && j.answer) { t = j.answer; src = j.sources || []; } else if (r.status === 429) { const b = ruleAnswer(q); t = (j.message || '오늘 물어볼 수 있는 횟수를 다 썼어요.') + ' 자료에서 찾은 답이에요: ' + b.t; src = b.src; }
    } catch (e) {}
    if (!t) { const b = ruleAnswer(q); t = b.t; src = b.src; }
    asking = false; saveLog(q, t, src);
    if ($('askPanel') || ROUTE === 'ask') drawChat(true); else openPanel(true);
  }
  // ── 물어보기 대화 창 (/gt/ask, 2026-12-10 문쌤: 하나의 창에서 대화). 기록은 위 '내 질문 기록'과 같은 이 기기 저장
  let chatNew = false;
  function chatHTML() { return '<div class="pg-h"><a href="/gt/" data-route="">← 한눈에 보기</a></div><div class="pg-h"><h2>물어보기</h2><span class="pg-n">이 기기에만 기록</span></div>' + chatSection(); }
  function chatSection() {
    return '<section class="g2-card chat"><header><span class="cav"><i class="ti ti-sparkles"></i></span><div><b>AI 연수 도우미</b><small>AI(Claude)가 연수 자료로 답해요 · 대화 기록은 이 기기에만 남고 관리자도 볼 수 없어요</small></div><button type="button" class="cp" id="chatWipe">대화 지우기</button></header>' +
      '<div class="th" id="chatTh" aria-live="polite"></div>' +
      '<div class="cf"><div class="g2-sug" id="chatSug">' + SUG.map(function (x) { return '<button type="button">' + esc(x) + '</button>'; }).join('') + '</div>' +
      '<form class="g2-box" id="chatForm"><i class="ti ti-sparkles" aria-hidden="true"></i><input id="chatQ" placeholder="무엇이든 물어보세요" autocomplete="off" aria-label="질문"><button type="submit">보내기</button></form></div></section>';
  }
  function drawChat(animate) {
    const th = $('chatTh'); if (!th) return; const l = readLog();
    const when = function (at) { const d = new Date(at); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
    th.innerHTML = (l.length ? '' : '<div class="m a"><span class="cav sm"><i class="ti ti-sparkles"></i></span><div class="bb">안녕하세요! 해외연수 일정 · 숙소 · 날씨 · 환율을 물어보세요. 아래 예시를 눌러도 돼요.</div></div>') +
      l.map(function (x, i) { return '<div class="m u"><div class="bb">' + esc(x.q) + '</div><time>' + when(x.at) + '</time></div><div class="m a"><span class="cav sm"><i class="ti ti-sparkles"></i></span><div><div class="bb"' + (animate && i === l.length - 1 ? ' data-type="' + esc(x.a) + '"' : '') + '>' + (animate && i === l.length - 1 ? '<span class="g2-caret"></span>' : esc(x.a)) + '</div>' + ((x.s || []).length ? '<div class="src">' + x.s.map(function (z) { return '<i>근거 · ' + esc(z) + '</i>'; }).join('') + '</div>' : '') + '</div></div>'; }).join('');
    th.scrollTop = th.scrollHeight;
    const el = th.querySelector('[data-type]'); if (el) { const t = el.dataset.type; let i = 0; clearInterval(typing); typing = setInterval(function () { i += 2; el.innerHTML = esc(t.slice(0, i)) + (i < t.length ? '<span class="g2-caret"></span>' : ''); th.scrollTop = th.scrollHeight; if (i >= t.length) clearInterval(typing); }, 20); }
  }
  // 대화 창 단추 잇기 (쪽 · 옆 창 둘 다 같은 모양)
  function bindChat() {
    $('chatForm').addEventListener('submit', function (e) { e.preventDefault(); const q = $('chatQ').value; $('chatQ').value = ''; answer(q); });
    $('chatSug').addEventListener('click', function (e) { const b = e.target.closest('button'); if (b) answer(b.textContent); });
    $('chatWipe').addEventListener('click', function () { if (!confirm('이 기기에 남은 대화를 모두 지울까요?')) return; try { localStorage.removeItem(LOGK); } catch (x) {} drawLog(); drawChat(false); });
    drawChat(chatNew); chatNew = false; setTimeout(function () { $('chatQ') && $('chatQ').focus({ preventScroll: true }); }, 60);
  }
  // 오른쪽 아래 '물어보기' 단추 → 옆 대화 창 (2026-12-10 문쌤 시안 6). 물어보기 쪽에서는 단추를 숨겨요
  function openPanel(fresh) {
    if (ROUTE === 'ask') { $('chatQ') && $('chatQ').focus(); return; }
    if (!$('askPanel')) { document.body.insertAdjacentHTML('beforeend', '<div class="ask-panel" id="askPanel" role="dialog" aria-label="AI 연수 도우미"><button type="button" class="ap-x" id="apX" aria-label="닫기"><i class="ti ti-x"></i></button><a class="ap-full" href="/gt/ask/" id="apFull">크게 보기</a>' + chatSection() + '</div>');
      $('apX').addEventListener('click', closePanel); $('apFull').addEventListener('click', function (e) { e.preventDefault(); go('ask'); }); bindChat(); }
    else if (fresh) drawChat(true);
    document.body.classList.add('ap-on');
  }
  function closePanel() { const p = $('askPanel'); if (p) p.remove(); document.body.classList.remove('ap-on'); }
  addEventListener('keydown', function (e) { if (e.key === 'Escape') closePanel(); });
  document.body.insertAdjacentHTML('beforeend', '<button type="button" class="ask-fab" id="askFab"><i class="ti ti-sparkles"></i><span>AI에게 묻기</span></button>');
  $('askFab').addEventListener('click', function () { if ($('askPanel')) closePanel(); else openPanel(false); });
  // 아래 푸터(관리자 모드 단추)가 보이면 AI 단추를 푸터 위로 올려 가리지 않게 (2026-12-15 문쌤)
  const fabLift = function () { const f = document.querySelector('footer'), b = $('askFab'); if (!f || !b) return; const over = innerHeight - f.getBoundingClientRect().top; b.style.bottom = over > 0 ? 'calc(' + Math.round(over + 12) + 'px + env(safe-area-inset-bottom,0px))' : ''; };
  addEventListener('scroll', fabLift, { passive: true }); addEventListener('resize', fabLift); fabLift();
  try { if (!sessionStorage.getItem('gtFabHi')) { sessionStorage.setItem('gtFabHi', '1'); $('askFab').insertAdjacentHTML('beforeend', '<em class="fab-hi">무엇이든 물어보세요</em>'); setTimeout(function () { const h = document.querySelector('.fab-hi'); if (h) h.remove(); }, 6000); } } catch (e) {}
  const phHero = function () { $('heroQ').placeholder = innerWidth < 640 ? '연수에 대해 물어보세요' : '연수에 대해 물어보세요 · 예: 첫날 몇 시까지 어디로 가요?'; }; phHero(); addEventListener('resize', phHero);
  $('heroAsk').addEventListener('submit', function (e) { e.preventDefault(); const q = $('heroQ').value.trim(); if (!q) { openPanel(false); return; } $('heroQ').value = ''; answer(q); });
  // 내 질문 기록: 이 기기 브라우저에만 (최근 30개). 서버 · 관리자에게 보내지 않아요
  const LOGK = 'gtAskLog';
  const readLog = function () { try { return JSON.parse(localStorage.getItem(LOGK) || '[]'); } catch (e) { return []; } };
  function drawLog() {
    const l = readLog(); $('g2LogN').textContent = l.length;
    const when = function (at) { const d = new Date(at); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
    $('g2LogList').innerHTML = l.length ? l.slice().reverse().map(function (x) { return '<div class="it"><div class="q">' + esc(x.q) + '<small>' + when(x.at) + '</small></div><div class="a">' + esc(x.a) + '</div></div>'; }).join('') +
      '<div class="ft"><span>이 기기에만 저장돼요 · 최근 30개</span><button type="button" id="g2LogDel">모두 지우기</button></div>' : '<div class="empty">아직 질문한 기록이 없어요. 위 칸에 물어보면 여기에 쌓여요.</div>';
  }
  function saveLog(q, a, src) { try { const l = readLog(); l.push({ q: q.slice(0, 200), a: String(a).slice(0, 600), s: src || [], at: Date.now() }); chatNew = true; localStorage.setItem(LOGK, JSON.stringify(l.slice(-30))); } catch (e) {} drawLog(); }
  $('g2LogList').addEventListener('click', function (e) { if (e.target.id !== 'g2LogDel') return; if (!confirm('이 기기에 남은 질문 기록을 모두 지울까요?')) return; try { localStorage.removeItem(LOGK); } catch (x) {} drawLog(); });
  drawLog();
  $('g2Sug').addEventListener('click', function (e) { const b = e.target.closest('button'); if (b) { $('g2Q').value = b.textContent; answer(b.textContent); } });
  $('g2Form').addEventListener('submit', function (e) { e.preventDefault(); answer($('g2Q').value); });
  document.getElementById('g2').addEventListener('click', function (e) {
    const r = e.target.closest('[data-route]'), g = e.target.closest('[data-go]'), d = e.target.closest('[data-day]');
    if (r) { if (r.tagName === 'A') e.preventDefault(); go(r.dataset.route); }
    else if (g) { const k = g.dataset.go; if (k === 'ask') { if (ROUTE) go(''); setTimeout(function () { $('g2Q').focus(); goEl('g2Form'); }, 50); } else goEl(k); }
    else if (d) go('schedule');
  });

  // 위 큰 스크립트가 다시 그릴 때 같이 그려요 (날씨 · 환율은 따로 오니 잠깐씩 다시 봐요)
  const base = renderAll; renderAll = function () { base(); render(); notice(); show(); today(); };
  // 2초마다 다시 보던 것 대신 (2026-12-10): 날씨 · 환율 · 일본어 글이 바뀔 때만 다시 그려요. 당일 '지금 · 다음'은 1분마다
  const mo = new MutationObserver(function () { clearTimeout(mo.t); mo.t = setTimeout(function () { render(); show(); }, 150); });
  ['wxTemp', 'wxDesc', 'fxRate', 'fxDate', 'jpText'].forEach(function (id) { const e = $(id); if (e) mo.observe(e, { childList: true, characterData: true, subtree: true }); });
  setInterval(today, 60000);
  let rt = 0; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { last = ''; render(); }, 200); });
  let rw = 0; new ResizeObserver(function () { const w = $('g2Route').clientWidth; if (w && Math.abs(w - rw) > 4) { rw = w; last = ''; render(); } }).observe($('g2Route'));
  // 왼쪽 메뉴 높이를 오른쪽 내용에 맞춰요 (2026-12-11 문쌤): 한눈에 보기에서 맞춘 높이를 기억해 두고, 다른 메뉴 쪽에서도 같은 높이로
  // (화면이 넓을 때만, 남는 높이는 메뉴 칸 사이 여백으로 나눠요)
  let sideH = 0; try { const v = JSON.parse(localStorage.getItem('gtSideH') || 'null'); if (v && v.w === innerWidth) sideH = v.h; } catch (e) {}
  function fitSide() {
    const s = $('g2Side'), m = document.querySelector('#g2 .g2-main'); if (!s || !m) return;
    s.classList.remove('fit'); s.style.minHeight = '';
    if (innerWidth <= 860) return;
    const nat = s.offsetHeight, home = $('g2Page').hidden;
    if (home) {
      const h = m.offsetHeight;
      if (h > nat + 4 && h < nat * 1.7) { sideH = h; try { localStorage.setItem('gtSideH', JSON.stringify({ w: innerWidth, h: h })); } catch (e) {} } else sideH = 0;   // 너무 길면(긴 답 등) 그대로
    }
    let h = sideH || Math.round(nat * 1.4);   // 한눈에 보기를 아직 안 열었으면 비슷한 높이로
    if (!home) h = Math.min(h, innerHeight - 24);   // 긴 쪽에서 메뉴가 붙어 따라올 때 아래가 잘리지 않게
    if (h > nat + 4) { s.style.minHeight = h + 'px'; s.classList.add('fit'); }
  }
  new ResizeObserver(function () { requestAnimationFrame(fitSide); }).observe(document.querySelector('#g2 .g2-main'));
  addEventListener('resize', fitSide);
  render(); notice(); show(); today(); fitSide();
})();
