'use strict';
/* ---------- Đọc đề ---------- */
const MON = [], CAU = new Map();
const TEN_LOAI = { tn: 'Trắc nghiệm', ds: 'Đúng sai', ngan: 'Trả lời ngắn', tl: 'Tự luận' };
const KY_HIEU = { '': 'tn', '?': 'ds', '=': 'ngan', '~': 'tl' };

function themMon(thongTin, vanBan) {
  const mon = { ...thongTin, muc: [] };
  let muc = null, cau = null;
  vanBan.split('\n').forEach((dong, i) => {
    dong = dong.trim();
    if (!dong) return;
    const loi = m => { throw new Error(`Đề ${mon.id}, dòng ${i + 1}: ${m}`); };
    const d = dong[0], sau = dong.slice(1).trim();
    if (d === '#') { muc = { ten: sau, nho: [], doc: [], cau: [] }; mon.muc.push(muc); cau = null; return; }
    if (!muc) loi('chưa có mục (#)');
    if (d === '!') return void muc.nho.push(sau);
    if (d === '%') return void muc.doc.push(sau);
    if (d === '?') {
      const m = dong.match(/^\?([?=~]?)(\S+)\s+(.+)$/) || loi('câu hỏi sai mẫu');
      const loai = KY_HIEU[m[1]];
      cau = { id: `${mon.id}-${loai}-${m[2]}`, so: m[2], loai, hoi: m[3], y: [], giai: '', luuY: '', mon, muc };
      if (CAU.has(cau.id)) loi('trùng số câu ' + cau.id);
      CAU.set(cau.id, cau); muc.cau.push(cau); return;
    }
    if (!cau) loi('dòng không thuộc câu nào');
    if (d === '>') return void (cau.giai = sau);
    if (d === '@') return void (cau.luuY = sau);
    if (d === '+' || d === '-') return void cau.y.push({ chu: sau, dung: d === '+' });
    if (d === 'Đ' || d === 'S') { const [chu, vi] = sau.split(' :: '); return void cau.y.push({ chu, vi, dung: d === 'Đ' }); }
    if (d === '*') return void cau.y.push({ chu: sau });
    if (d === '=') return void (cau.y = sau.split(' | ').map(chu => ({ chu })));
    loi('không hiểu dòng này');
  });
  for (const c of mon.muc.flatMap(m => m.cau)) {
    if (!c.y.length) throw new Error(c.id + ': thiếu đáp án');
    if (c.loai === 'tn' && c.y.filter(y => y.dung).length !== 1) throw new Error(c.id + ': phải có đúng một đáp án đúng');
  }
  MON.push(mon);
}

/* ---------- Tiện ích ---------- */
const $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)];
const thoat = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tron = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const soVN = n => String(Math.round(n * 100) / 100).replace('.', ',');
const cauCua = (g, loai) => (g.muc ? g.muc.flatMap(m => m.cau) : g.cau).filter(c => !loai || c.loai === loai);
const CHU = 'ABCDEFGH';

function dep(s) {
  const phan = t => t.replace(/\[\[(.+?)\|(.+?)\]\]/g, '<span class="ps"><span>$1</span><span>$2</span></span>');
  return phan(s.replace(/√\((\[\[.+?\]\])\)/g, '<span class="can"><span>$1</span></span>'))
    .replace(/\s*\[hinh:(\w+)\]/g, (_, h) => HINH[h] ? HINH[h]() : '')
    .replace(/\s*\/\/\s*/g, '<br>').replace(/_{4,}/g, '<span class="trong"></span>');
}
const chuan = s => s.toLowerCase().normalize('NFC').replace(/[’‘`]/g, "'").replace(/₂/g, '2').replace(/[.?!,;]+(?=\s|$)/g, '').replace(/,(?=\D)/g, '').replace(/\s+/g, ' ').trim();
function dungNgan(cau, tra) {
  const la = s => /^[-+]?\d+([.,]\d+)?$/.test(s) ? parseFloat(s.replace(',', '.')) : null;
  const t = chuan(tra || ''), n = la(t);
  return !!t && cau.y.some(y => { const d = chuan(y.chu), m = la(d); return m !== null && n !== null ? Math.abs(m - n) < 1e-6 : d === t; });
}

/* Đồ thị vẽ lại từ đề gốc */
function doThi({ A, T, pha, het, vach, mocX, cham = [] }) {
  const W = 420, H = 190, x0 = 46, y0 = 92, kx = (W - x0 - 40) / het, ky = 62 / A;
  const X = t => x0 + t * kx, Y = x => y0 - x * ky;
  let p = '';
  for (let i = 0; i <= 160; i++) { const t = het * i / 160; p += (i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(A * Math.cos(2 * Math.PI * t / T + pha)).toFixed(1); }
  const doc = mocX.map(([t, n]) => `<path class="luoi" d="M${X(t)} 24V160"/><text x="${X(t) + 3}" y="${y0 + 16}">${n}</text>`).join('');
  const ngang = vach.map(([x, n]) => `<path class="luoi" d="M${x0} ${Y(x)}H${W - 40}"/><text x="${x0 - 7}" y="${Y(x) + 5}" text-anchor="end">${n}</text>`).join('');
  return `<svg class="dothi" viewBox="0 0 ${W} ${H}" role="img" aria-label="Đồ thị li độ x theo thời gian t">${doc}${ngang}<path class="truc" d="M${x0} 172V10m-4 8 4-8 4 8M${x0 - 8} ${y0}H${W - 14}m-8-4 8 4-8 4"/><path class="song" d="${p}"/>${cham.map(([t, x]) => `<circle cx="${X(t)}" cy="${Y(x)}" r="4"/>`).join('')}<text x="${x0 + 9}" y="16">x (cm)</text><text x="${W - 34}" y="${y0 - 9}">t (s)</text></svg>`;
}
const HINH = {
  l3: () => doThi({ A: 4, T: 4, pha: 0, het: 6, vach: [[4, '4'], [2, '2'], [-2, '–2'], [-4, '–4']], mocX: [1, 2, 3, 4, 5, 6].map(t => [t, t]) }),
  l26: () => doThi({ A: 5, T: 10, pha: -Math.PI / 2, het: 18, vach: [[5, '5'], [-5, '–5']], mocX: [2.5, 5, 7.5, 10, 12.5, 15, 17.5].map(t => [t, t % 5 ? '' : t]) }),
  l35: () => doThi({ A: 5, T: 1, pha: Math.PI / 3, het: 1.6, vach: [[5, '5'], [2.5, '2,5'], [-5, '–5']], mocX: [[5 / 6, '5/6']], cham: [[0, 2.5], [5 / 6, 5]] }),
  l58: () => doThi({ A: 5, T: .4, pha: Math.PI / 2, het: .36, vach: [[5, ''], [-5, '']], mocX: [[.2, '0,2']], cham: [[.2, 0]] })
};

/* ---------- Lưu tiến độ ---------- */
const KHOA = 'on-thi-11', CACH = [0, 1, 2, 4, 8, 16];
const luu = (() => { try { return JSON.parse(localStorage.getItem(KHOA)) || {}; } catch { return {}; } })();
luu.the ||= {}; luu.thi ||= []; luu.dang ||= null; luu.dangLuc ||= 0;
const ghiMay = () => { try { localStorage.setItem(KHOA, JSON.stringify(luu)); } catch { /* chế độ ẩn danh có thể chặn */ } };
const ghi = () => { ghiMay(); henDay(); };
const homNay = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };

function ghiKetQua(id, dung) {
  const t = luu.the[id] ||= { hop: 0, han: 0, sai: 0 };
  if (dung) { if (t.hop === 0 || t.han <= homNay()) t.hop = Math.min(t.hop + 1, CACH.length - 1); else return ghi(); }
  else { t.hop = 0; t.sai++; }
  t.han = homNay() + CACH[t.hop]; t.l = Date.now(); ghi();
}
const dungRoi = c => (luu.the[c.id]?.hop || 0) > 0;
const denHan = () => [...CAU.values()].filter(c => luu.the[c.id] && luu.the[c.id].han <= homNay());

/* Dọn dữ liệu lấy từ ngoài (kho Claude, chữ dán vào): sai kiểu thì bỏ */
const laO = x => !!x && typeof x === 'object' && !Array.isArray(x), so = x => Number(x) || 0;
function sachBai(b) {
  if (!laO(b) || !MON.some(m => m.id === b.mon) || !Array.isArray(b.bo)) return null;
  const bo = b.bo.map(q => ({ id: String(q?.id), tt: Array.isArray(q?.tt) ? q.tt.map(so) : [] }));
  if (!bo.length || bo.some(q => { const c = CAU.get(q.id); return !c || q.tt.some(v => !c.y[v]); })) return null;
  const tra = {};
  for (const [k, t] of Object.entries(laO(b.tra) ? b.tra : {})) {
    const c = CAU.get(bo[k]?.id); if (!c) continue;
    if (c.loai === 'tn') { if (c.y[t]) tra[k] = so(t); }
    else if (c.loai === 'ds') { if (laO(t)) tra[k] = Object.fromEntries(Object.entries(t).filter(([v]) => c.y[v]).map(([v, x]) => [v, x ? 1 : 0])); }
    else tra[k] = String(t);
  }
  return { mon: b.mon, bo, tra };
}
function sach(d) {
  const the = {}, thi = [];
  for (const [id, t] of Object.entries(laO(d?.the) ? d.the : {})) if (laO(t)) the[id] = { hop: Math.min(CACH.length - 1, Math.max(0, so(t.hop) | 0)), han: so(t.han), sai: so(t.sai), l: so(t.l) };
  for (const b of Array.isArray(d?.thi) ? d.thi : []) {
    const x = sachBai(b); if (!x || !so(b.luc)) continue;
    const tich = {}, xin = {};
    for (const [k, v] of Object.entries(laO(b.tich) ? b.tich : {})) if (x.bo[k] && Array.isArray(v)) tich[k] = v.map(so);
    for (const k of Object.keys(laO(b.xin) ? b.xin : {})) if (x.bo[k]) xin[k] = 1;
    thi.push({ ...x, luc: so(b.luc), phut: so(b.phut), tich, xin, sua: so(b.sua) });
  }
  const g = d?.dang ? sachBai(d.dang) : null;
  return { the, thi, dang: g && so(d.dang.het) ? { ...g, het: so(d.dang.het) } : null, dangLuc: so(d?.dangLuc) };
}
/* Gộp hai bản tiến độ: mỗi câu, mỗi bài thi lấy lần làm mới hơn. Trả về true nếu có gì đổi */
function gop(d) {
  let doi = false;
  for (const [id, t] of Object.entries(d.the)) if (!luu.the[id] || t.l > (luu.the[id].l || 0)) { luu.the[id] = t; doi = true; }
  for (const b of d.thi) {
    const i = luu.thi.findIndex(t => t.luc === b.luc);
    if (i < 0) { luu.thi.push(b); doi = true; } else if (b.sua > (luu.thi[i].sua || 0)) { luu.thi[i] = b; doi = true; }
  }
  luu.thi = luu.thi.sort((a, b) => a.luc - b.luc).slice(-40);
  if (d.dangLuc > luu.dangLuc || (!luu.dangLuc && !luu.dang && d.dang)) { luu.dang = d.dang; luu.dangLuc = d.dangLuc; doi = true; }
  return doi;
}

/* ---------- Kho trong tài khoản Claude (chỉ có khi mở trang trên Claude) ---------- */
let kho = null, daDoc = false, dangDay = false, hen = 0, tinLuu = 'Tiến độ lưu trong trình duyệt này.';
const daGui = {};
const chuoi = v => JSON.stringify(v, (_, x) => laO(x) ? Object.fromEntries(Object.entries(x).sort((a, b) => a[0] < b[0] ? -1 : 1)) : x);
const taiLieu = () => ({ the: { the: luu.the }, dang: { dang: luu.dang, luc: luu.dangLuc }, ...Object.fromEntries(luu.thi.map(b => ['thi-' + b.luc, { bai: b }])) });
function baoLuu(chu) { tinLuu = chu; const o = $('#luu'); if (o) o.textContent = chu; }
function henDay(sau = 1500) { if (kho) { clearTimeout(hen); hen = setTimeout(dayLen, sau); } }
async function dayLen() {
  if (!kho || !daDoc || dangDay) return;
  dangDay = true; let ten = '';
  try {
    for (;;) {
      const viec = Object.entries(taiLieu()).map(([k, v]) => [k, chuoi(v)]).find(([k, v]) => daGui[k] !== v);
      if (!viec) break;
      ten = viec[0]; baoLuu('Đang lưu vào tài khoản Claude…');
      await kho.doc(ten).set(JSON.parse(viec[1])); daGui[ten] = viec[1];
    }
    baoLuu('Tiến độ đã lưu vào tài khoản Claude, mở máy nào cũng có.');
  } catch (e) {
    delete daGui[ten]; baoLuu('Chưa lưu được vào tài khoản Claude. Tiến độ vẫn còn trong trình duyệt này.');
    if (['unavailable', 'resource_exhausted'].includes(e?.code)) henDay(20000);
  } finally { dangDay = false; }
}
async function noiKho() {
  if (!window.claude?.use) return;
  baoLuu('Đang mở tiến độ trong tài khoản Claude…');
  const mat = () => baoLuu('Chưa nối được với tài khoản Claude. Tiến độ đang lưu tạm trong trình duyệt này.');
  const cho = setTimeout(mat, 10000);
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]), id = await user?.id();
    if (!db || !id) { clearTimeout(cho); return mat(); }
    kho = db.collection('data/users/' + id);
    kho.onSnapshot(s => {
      const d = { thi: [] };
      s.docs.forEach(x => { const v = x.data(); if (x.id === 'the') d.the = v.the; else if (x.id === 'dang') { d.dang = v.dang; d.dangLuc = v.luc; } else if (v.bai) d.thi.push(v.bai); });
      if (!s.metadata.fromCache) {
        clearTimeout(cho); daDoc = true;
        daGui.the = chuoi({ the: {} }); daGui.dang = chuoi({ dang: null, luc: 0 });
        s.docs.forEach(x => { daGui[x.id] = chuoi(x.data()); });
      }
      const truoc = luu.dang;
      if (gop(sach(d))) {
        ghiMay(); const ten = location.hash.slice(1).split('--')[0];
        if (['', 'nha', 'mon'].includes(ten) || (ten === 'thi' && truoc !== luu.dang)) { const y = scrollY; duong(); scrollTo(0, y); }
      }
      if (daDoc) dayLen();
    }, () => { kho = null; clearTimeout(cho); mat(); });
  } catch { clearTimeout(cho); mat(); }
  document.addEventListener('visibilitychange', () => { if (document.hidden) dayLen(); });
}

/* ---------- Khung trang ---------- */
let don = () => {};
function ve(html, mon) {
  don(); don = () => {};
  const t = $('#trang');
  t.innerHTML = html;
  t.style.setProperty('--mon', mon?.mau || '#3d2c8d'); t.style.setProperty('--dam', mon?.dam || '#2a1d66');
  scrollTo(0, 0); t.focus({ preventScroll: true });
  return t;
}
function hoiLai(chu, nut, lam) {
  const h = document.createElement('dialog'); h.className = 'to hoilai'; h.setAttribute('aria-label', chu);
  h.innerHTML = `<p>${chu}</p><div class="hang"><button class="nut" value="1">${nut}</button><button class="nut vien" value="">Làm tiếp</button></div>`;
  $('#trang').append(h); $$('button', h).forEach(b => { b.onclick = () => { h.close(); if (b.value) lam(); }; });
  h.onclose = () => h.remove(); h.showModal();
}
const veDau = (chu, ve = '#nha') => `<nav class="lui"><a href="${ve}">${chu}</a></nav>`;

function trangChu() {
  const han = denHan().length;
  const vo = MON.map(m => {
    const tat = cauCua(m), xong = tat.filter(dungRoi).length;
    return `<li><a class="vo" href="#mon--${m.id}" style="--mon:${m.mau};--dam:${m.dam}"><span class="nhan"><span class="mon">${m.ten}</span><span class="dong">Lớp <b>${m.lop}</b></span><span class="dong">Làm đúng <b>${xong}/${tat.length}</b></span></span><span class="muc-day" style="--p:${xong / tat.length * 100}%"></span></a></li>`;
  }).join('');
  ve(`<header class="dau"><h1>Ôn cuối kì 1</h1><p>${MON.length} môn, ${CAU.size} câu lấy từ đề cương của lớp. Mở một quyển để học theo mục.</p></header>
  <ul class="ke">${vo}</ul>
  <div class="hai">
    <section class="to"><h2>Ôn lại hôm nay</h2>${han
      ? `<p>Có <b>${han} câu</b> đến lượt ôn lại, gồm câu từng sai và câu sắp quên.</p><a class="nut" href="#on">Ôn ${han} câu</a>`
      : `<p>Chưa có câu nào đến lượt. Làm bài trong vở trước, câu sai sẽ tự về đây.</p>`}
      <p class="nhe">Câu sai ôn lại ngay trong ngày. Câu đúng quay lại sau 1, 2, 4, 8 rồi 16 ngày.</p></section>
    <section class="to"><h2>Thi thử 60 phút</h2>${luu.dang ? `<p>Đang thi dở môn <b>${MON.find(m => m.id === luu.dang.mon)?.ten || ''}</b>.</p><a class="nut" href="#thi">Làm tiếp</a>`
      : `<p>Mỗi lần là một đề mới, hết giờ tự nộp.</p><div class="hang">${MON.map(m => `<a class="nut vien" style="--mon:${m.mau};--dam:${m.dam}" href="#truocthi--${m.id}">${m.ten}</a>`).join('')}</div>`}</section>
  </div>
  <p class="nhe chan"><span id="luu" role="status">${tinLuu}</span> <a href="#chuyen">Chuyển tiến độ</a></p>`);
}

function chuyenTienDo() {
  ve(`${veDau('Tất cả các môn')}<section class="to truocthi"><h1>Chuyển tiến độ</h1>
    <p>Dùng khi muốn mang tiến độ và các bài thi thử từ trang này sang trang khác.</p>
    <h2>Lấy ra</h2><p>Ở trang cũ, chép đoạn mã rồi mở trang mới để dán vào.</p>
    <div class="hang"><button class="nut" id="chep">Chép mã tiến độ</button></div>
    <h2>Đưa vào</h2><label for="ma">Dán mã tiến độ vào đây. Câu nào làm ở cả hai nơi thì giữ lần làm mới hơn.</label>
    <textarea class="viet" id="ma" rows="5" spellcheck="false" autocomplete="off"></textarea>
    <div class="hang"><button class="nut" id="nhap">Đưa tiến độ vào</button></div><p id="baochuyen" role="status"></p></section>`);
  const bao = c => { $('#baochuyen').textContent = c; };
  $('#chep').onclick = async () => {
    const ma = JSON.stringify(luu), n = Object.keys(luu.the).length;
    try { await navigator.clipboard.writeText(ma); bao(`Đã chép: ${n} câu đã làm, ${luu.thi.length} bài thi thử.`); }
    catch { const o = $('#ma'); o.value = ma; o.focus(); o.select(); bao('Máy không cho chép tự động. Mã đang được chọn trong ô, chép bằng tay giúp nhé.'); }
  };
  $('#nhap').onclick = () => {
    let d; try { d = JSON.parse($('#ma').value.trim()); } catch { /* báo ở dưới */ }
    if (!laO(d) || !laO(d.the)) return bao('Mã này không đúng hoặc bị thiếu. Chép lại từ trang cũ rồi dán đủ cả đoạn.');
    d = sach(d); const doi = gop(d); if (doi) ghi();
    $('#ma').value = ''; bao(doi ? `Đã đưa vào ${Object.keys(d.the).length} câu và ${d.thi.length} bài thi thử.` : 'Không có gì mới, trang này đã có đủ tiến độ đó.');
  };
}

function trangMon(id) {
  const m = MON.find(x => x.id === id); if (!m) return trangChu();
  const thi = luu.thi.filter(t => t.mon === id);
  ve(`${veDau('Tất cả các môn')}<header class="bia"><h1>${m.ten} ${m.lop}</h1><a class="nut sang" href="#truocthi--${id}">Thi thử 60 phút</a></header>
  <div class="cacmuc">${m.muc.map((k, i) => {
    const xong = k.cau.filter(dungRoi).length;
    return `<section class="to muc"><div class="tenmuc"><h2>${k.ten}</h2><span class="dem">Đúng ${xong}/${k.cau.length}</span></div>
      <div class="thanh" role="img" aria-label="Đã làm đúng ${xong} trên ${k.cau.length} câu"><i style="width:${xong / k.cau.length * 100}%"></i></div>
      <details><summary>Ghi nhớ trước khi làm</summary><ul class="nho">${k.nho.map(n => `<li>${dep(n)}</li>`).join('')}</ul></details>
      <div class="hang">${Object.keys(TEN_LOAI).map(l => { const n = cauCua(k, l).length; return n ? `<a class="nut vien" href="#hoc--${id}--${i}--${l}">${TEN_LOAI[l]} <span>${n}</span></a>` : ''; }).join('')}</div></section>`;
  }).join('')}</div>
  ${thi.length ? `<section class="to"><h2>Các lần thi thử</h2><ol class="lichsu">${thi.map(t => `<li><a href="#ketqua--${t.luc}">${new Date(t.luc).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })}</a><b class="do">${soVN(tinhDiem(t).tong)}</b></li>`).reverse().join('')}</ol></section>` : ''}`, m);
}

/* ---------- Vẽ một câu (dùng chung cho luyện và thi) ---------- */
const thuTu = c => { const i = c.y.map((_, k) => k); return c.loai !== 'tn' || c.y.some(y => /đáp án trên|^Cả /.test(y.chu)) ? i : tron(i); };
function veHoi(c, tt, k = '') {
  const ten = `q${k}`;
  if (c.loai === 'tn') return `<div class="chon">${tt.map((v, i) => `<label><input type="radio" name="${ten}" value="${v}"><span class="o">${CHU[i]}</span><span class="chu">${dep(c.y[v].chu)}</span></label>`).join('')}</div>`;
  if (c.loai === 'ds') return `<div class="dungsai">${tt.map((v, i) => `<div class="y" data-y="${v}"><span class="chu">${'abcdef'[i]}) ${dep(c.y[v].chu)}</span><span class="cap" role="radiogroup" aria-label="Ý ${'abcdef'[i]}">${[['1', 'Đ', 'Đúng'], ['0', 'S', 'Sai']].map(([g, n, t]) => `<label title="${t}"><input type="radio" name="${ten}-${v}" value="${g}" aria-label="${t}"><span class="o">${n}</span></label>`).join('')}</span></div>`).join('')}</div>`;
  if (c.loai === 'ngan') return `<input class="dien" type="text" name="${ten}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Viết đáp án" aria-label="Đáp án">`;
  return `<textarea class="viet" name="${ten}" rows="7" placeholder="Viết như làm bài thật, hoặc nhẩm trong đầu rồi xem ý chính" aria-label="Bài làm"></textarea>`;
}
const nhac = c => (c.giai ? `<p>${dep(c.giai)}</p>` : '') + (c.luuY ? `<p class="luuy"><b>Lưu ý:</b> ${dep(c.luuY)}</p>` : '');
function chamTN(g, c, chon) { $$('.chon label', g).forEach(l => { const v = +l.firstChild.value, d = c.y[v].dung; l.classList.toggle('dung', d); l.classList.toggle('sai', !d && v === chon); l.firstChild.disabled = true; }); }
function chamDS(g, c, tra) {
  $$('.dungsai .y', g).forEach(r => {
    const y = c.y[+r.dataset.y], t = tra[+r.dataset.y], ok = t === (y.dung ? 1 : 0);
    r.classList.add(ok ? 'dung' : 'sai'); $$('input', r).forEach(i => { i.disabled = true; i.nextElementSibling.classList.toggle('chuan', +i.value === (y.dung ? 1 : 0)); });
    r.insertAdjacentHTML('beforeend', `<span class="vi"><b>${y.dung ? 'Đúng.' : 'Sai.'}</b> ${dep(y.vi || '')}</span>`);
  });
}
const yChinh = (c, tich = []) => `<fieldset class="ychinh"><legend>Ý chính. Tích vào ý đã viết được</legend>${c.y.map((y, i) => `<label><input type="checkbox" value="${i}" ${tich.includes(i) ? 'checked' : ''}><span>${dep(y.chu)}</span></label>`).join('')}</fieldset>`;
const baiDoc = m => m.doc.length ? `<div class="baidoc" lang="en">${m.doc.map(d => `<p>${dep(d)}</p>`).join('')}</div>` : '';

/* ---------- Luyện từng câu ---------- */
function luyen(ds, tieuDe, ve_, mon) {
  if (!ds.length) return void ve(`${veDau('Về lại', ve_)}<section class="to"><h2>Không có câu nào</h2><p>Mở một quyển vở để làm bài mới.</p></section>`, mon);
  const hang = [...ds], tong = ds.length, lanDau = new Map();
  let i = 0;
  const cau = () => {
    if (i >= hang.length) return xong();
    const c = hang[i], tt = thuTu(c), lai = lanDau.has(c.id);
    ve(`${veDau('Nghỉ, về lại', ve_)}<div class="tienbo"><span>${tieuDe}</span><span>${lai ? 'Làm lại câu sai' : `Câu ${lanDau.size + 1}/${tong}`}</span></div>
      <div class="thanh"><i style="width:${lanDau.size / tong * 100}%"></i></div>${baiDoc(c.muc)}
      <form class="to cau"><div class="hoi">${dep(c.hoi)}</div>${veHoi(c, tt)}
      <div class="cham" aria-live="polite"></div>
      <div class="hang cuoi">${c.loai === 'tn' ? '' : `<button class="nut" type="submit">${c.loai === 'tl' ? 'Xem ý chính' : 'Chấm'}</button>`}</div></form>`, mon || c.mon);
    const f = $('form.cau'), kq = $('.cham', f), cuoi = $('.cuoi', f);
    let daCham = false, ketQua = null;
    const qua = () => { if (!lanDau.has(c.id)) lanDau.set(c.id, ketQua); if (!ketQua) hang.push(c); ghiKetQua(c.id, ketQua); i++; cau(); };
    const hien = (dung, them = '', phu = '') => {
      daCham = true; ketQua = dung;
      kq.innerHTML = `<p class="phe ${dung ? 'tot' : ''}">${dung ? 'Đúng rồi' : 'Chưa đúng'}</p>${them}${nhac(c)}`;
      cuoi.innerHTML = `<button class="nut tiep" type="button">Câu tiếp</button>${phu}`;
      $('.tiep', cuoi).onclick = qua; $('.tiep', cuoi).focus({ preventScroll: true });
      const doi = $('.doi', cuoi); if (doi) doi.onclick = () => { ketQua = !ketQua; qua(); };
      cuoi.scrollIntoView({ block: 'nearest' });
    };
    const DOAN = '<button class="nut vien doi" type="button">Đoán mò, cho làm lại</button>', TINH = '<button class="nut vien doi" type="button">Viết đúng ý, tính là đúng</button>';
    const chamCau = () => {
      if (daCham) return;
      if (c.loai === 'tn') { const v = $('input:checked', f); if (!v) return; chamTN(f, c, +v.value); hien(c.y[+v.value].dung, '', c.y[+v.value].dung ? DOAN : ''); }
      else if (c.loai === 'ds') {
        const tra = {}; tt.forEach(v => { const r = $(`input[name="q-${v}"]:checked`, f); if (r) tra[v] = +r.value; });
        if (Object.keys(tra).length < tt.length) { kq.innerHTML = '<p class="nhe">Chọn Đ hoặc S cho tất cả các ý rồi chấm.</p>'; return; }
        chamDS(f, c, tra); const n = tt.filter(v => tra[v] === (c.y[v].dung ? 1 : 0)).length;
        hien(n === tt.length, `<p>Đúng ${n}/${tt.length} ý.</p>`);
      } else if (c.loai === 'ngan') {
        const o = $('.dien', f); if (!o.value.trim()) return o.focus();
        const d = dungNgan(c, o.value); o.disabled = true; hien(d, `<p>Đáp án: <b>${dep(c.y[0].chu)}</b></p>`, d ? '' : TINH);
      } else {
        daCham = true; kq.innerHTML = yChinh(c) + nhac(c);
        cuoi.innerHTML = '<button class="nut tiep" type="button">Ghi kết quả, câu tiếp</button><span class="nhe">Được từ 3/4 số ý là đạt. Chưa đạt thì cuối lượt làm lại.</span>';
        $('.tiep', cuoi).onclick = () => { ketQua = $$('.ychinh input:checked', f).length >= c.y.length * .75; qua(); };
        kq.scrollIntoView({ block: 'nearest' });
      }
    };
    f.onsubmit = e => { e.preventDefault(); chamCau(); };
    f.onchange = () => { if (c.loai === 'tn') chamCau(); };
    const phim = e => {
      if (e.ctrlKey || e.altKey || e.metaKey || c.loai !== 'tn' || daCham) return;
      const n = '1234'.includes(e.key) ? +e.key - 1 : 'abcd'.indexOf(e.key.toLowerCase());
      const o = $$('.chon input', f)[n]; if (o) { e.preventDefault(); o.checked = true; chamCau(); }
    };
    document.addEventListener('keydown', phim); don = () => document.removeEventListener('keydown', phim);
    if (c.loai === 'ngan') $('.dien', f).focus({ preventScroll: true });
  };
  const xong = () => {
    const dung = [...lanDau.values()].filter(Boolean).length, sai = ds.filter(c => !lanDau.get(c.id));
    ve(`${veDau('Về lại', ve_)}<section class="to ketluot"><h1>Xong ${tong} câu</h1><p>Đúng ngay lần đầu <b>${dung}/${tong}</b>.${sai.length ? ` ${sai.length} câu còn lại đã làm lại và sẽ quay về phần ôn vào ngày mai.` : ' Không sai câu nào.'}</p>
      ${sai.length ? `<h2>Câu từng sai</h2><ul class="dssai">${sai.map(c => `<li>${dep(c.hoi)}</li>`).join('')}</ul>` : ''}
      <div class="hang"><a class="nut" href="${ve_}">Học mục khác</a></div></section>`, mon);
  };
  cau();
}
function hoc(id, i, loai) {
  const m = MON.find(x => x.id === id), k = m?.muc[+i]; if (!k) return trangChu();
  const ds = cauCua(k, loai);
  const uu = c => { const t = luu.the[c.id]; return !t ? 1 : t.han <= homNay() ? 0 : 2; };
  luyen(k.doc.length ? ds : tron(ds).sort((a, b) => uu(a) - uu(b)), `${k.ten}, ${TEN_LOAI[loai]?.toLowerCase()}`, '#mon--' + id, m);
}

/* ---------- Thi thử ---------- */
const PHUT = 60;
const PHAN = { tn: 'Chọn một phương án đúng', ds: 'Chọn đúng hoặc sai cho từng ý', ngan: 'Trả lời ngắn', tl: 'Tự luận' };
const phanCua = m => Object.keys(TEN_LOAI).filter(l => m.thi[l]);
function truocThi(id) {
  const m = MON.find(x => x.id === id); if (!m) return trangChu();
  ve(`${veDau('Về vở ' + m.ten, '#mon--' + id)}<section class="to truocthi"><h1>Thi thử ${m.ten}</h1>
    <table><thead><tr><th>Phần</th><th>Số câu</th><th>Điểm</th></tr></thead><tbody>${phanCua(m).map(l => `<tr><td>${TEN_LOAI[l]}</td><td>${m.thi[l][0]}</td><td>${m.thi[l][1]}</td></tr>`).join('')}</tbody></table>
    <p>Làm trong ${PHUT} phút, không hiện đáp án cho đến khi nộp. Lỡ tắt trang vẫn làm tiếp được nhưng đồng hồ vẫn chạy.</p>
    ${luu.dang ? '<p><b>Đang có một bài thi dở.</b> Bắt đầu đề mới sẽ bỏ bài đó.</p>' : ''}
    <div class="hang"><button class="nut" id="batdau">Bắt đầu tính giờ</button>${luu.dang ? '<a class="nut vien" href="#thi">Làm tiếp bài dở</a>' : ''}</div></section>`, m);
  $('#batdau').onclick = () => { luu.dang = raDe(m); luu.dangLuc = Date.now(); ghi(); location.hash = '#thi'; };
}
function raDe(m) {
  const bo = [];
  for (const l of phanCua(m)) {
    const can = m.thi[l][0], chia = m.thi.chia;
    let lay = [];
    if (chia) for (const k of m.muc) { const ds = cauCua(k, l), n = chia[k.ten] || 0; lay.push(...(k.doc.length ? ds.slice(0, n) : tron(ds).slice(0, n))); }
    else { const o = tron(m.muc.map(k => tron(cauCua(k, l))).filter(a => a.length)); while (lay.length < can && o.some(a => a.length)) for (const a of o) if (a.length && lay.length < can) lay.push(a.pop()); }
    for (const c of lay.slice(0, can)) bo.push({ id: c.id, tt: l === 'ds' ? tron(thuTu(c)).slice(0, 4).sort((a, b) => a - b) : thuTu(c) });
  }
  return { mon: m.id, het: Date.now() + PHUT * 6e4, bo, tra: {} };
}
function deThi(m, bo, veCau) {
  let html = '', so = 0, truoc = null, docTruoc = null;
  bo.forEach((b, k) => {
    const c = CAU.get(b.id); if (!c) return;
    if (c.loai !== truoc) { so = 0; truoc = c.loai; html += `<h2 class="phan">Phần ${['I', 'II', 'III', 'IV'][phanCua(m).indexOf(c.loai)]}. ${PHAN[c.loai]} <span>${m.thi[c.loai][1]} điểm</span></h2>`; }
    if (c.muc !== docTruoc) { docTruoc = c.muc; html += baiDoc(c.muc); }
    html += veCau(c, b, k, ++so);
  });
  return html;
}
function daLam(b, t) { return t !== undefined && (typeof t === 'object' ? Object.keys(t).length === b.tt.length : String(t).trim() !== ''); }
function phongThi() {
  const d = luu.dang; if (!d) return void (location.hash = '#nha');
  const m = MON.find(x => x.id === d.mon);
  const bangSo = () => { let so = 0, tr = ''; return d.bo.map((b, k) => { const l = CAU.get(b.id).loai, moi = l !== tr; if (moi) { so = 0; tr = l; } return `${moi ? `<b>${TEN_LOAI[l]}</b>` : ''}<a href="#c${k}" data-k="${k}">${++so}</a>`; }).join(''); };
  ve(`<div class="dongho"><b>${m.ten}</b><span id="gio" role="timer"></span><button class="nut" id="nop">Nộp bài</button></div>
    <div class="phongthi"><form class="to de">${deThi(m, d.bo, (c, b, k, so) => `<div class="cauthi" id="c${k}" data-k="${k}"><div class="hoi"><b>Câu ${so}.</b> ${dep(c.hoi)}</div>${veHoi(c, b.tt, k)}</div>`)}</form>
    <aside class="to phieu"><h2>Phiếu trả lời</h2><div class="so">${bangSo()}</div><p class="nhe" id="con"></p></aside></div>`, m);
  const f = $('form.de');
  $$('.cauthi', f).forEach(g => {
    const k = g.dataset.k, t = d.tra[k]; if (t === undefined) return;
    if (typeof t === 'object') Object.entries(t).forEach(([v, x]) => { $(`input[name="q${k}-${v}"][value="${x}"]`, g).checked = true; });
    else { const r = $(`input[type=radio][value="${t}"]`, g); if (r) r.checked = true; else $('.dien,.viet', g).value = t; }
  });
  const dem = () => { let n = 0; d.bo.forEach((b, k) => { const x = daLam(b, d.tra[k]); n += x; $(`.so a[data-k="${k}"]`).classList.toggle('to-kin', x); }); $('#con').textContent = n === d.bo.length ? 'Đã làm hết.' : `Còn ${d.bo.length - n} câu chưa làm.`; return d.bo.length - n; };
  f.oninput = e => {
    const k = e.target.closest('.cauthi').dataset.k, c = CAU.get(d.bo[k].id);
    if (c.loai === 'ds') (d.tra[k] ||= {})[e.target.name.split('-')[1]] = +e.target.value;
    else d.tra[k] = c.loai === 'tn' ? +e.target.value : e.target.value;
    luu.dangLuc = Date.now(); ghi(); dem();
  };
  f.onsubmit = e => e.preventDefault();
  $('.so').onclick = e => { const a = e.target.closest('a'); if (a) { e.preventDefault(); $('#c' + a.dataset.k).scrollIntoView({ block: 'center' }); } };
  const nop = () => {
    clearInterval(dh); const luc = Date.now();
    const bai = { mon: d.mon, luc, phut: Math.min(PHUT, Math.max(1, Math.round(PHUT - (d.het - luc) / 6e4))), bo: d.bo, tra: d.tra, tich: {}, xin: {} };
    d.bo.forEach((b, k) => { const c = CAU.get(b.id); if (c.loai !== 'tl' && d.tra[k] !== undefined) ghiKetQua(c.id, diemCau(bai, k) === 1); });
    luu.thi.push(bai); luu.thi = luu.thi.slice(-40); luu.dang = null; luu.dangLuc = luc; ghi(); location.replace('#ketqua--' + luc);
  };
  $('#nop').onclick = () => { const n = dem(); hoiLai(n ? `Còn ${n} câu chưa làm. Nộp luôn?` : 'Nộp bài?', 'Nộp bài', nop); };
  const gio = () => { const s = Math.max(0, Math.ceil((d.het - Date.now()) / 1000)); $('#gio').textContent = `${String(s / 60 | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; $('#gio').classList.toggle('gap', s <= 300); if (!s) nop(); };
  const dh = setInterval(gio, 500); don = () => clearInterval(dh); dem(); gio();
}
/* Mức điểm 0..1 của một câu */
function diemCau(b, k) {
  const { id, tt } = b.bo[k], c = CAU.get(id), t = b.tra[k]; if (!c) return 0;
  if (c.loai === 'tn') return t !== undefined && c.y[t].dung ? 1 : 0;
  if (c.loai === 'ds') return [0, .1, .25, .5, 1][tt.filter(v => t && t[v] === (c.y[v].dung ? 1 : 0)).length];
  if (c.loai === 'ngan') return b.xin[k] || dungNgan(c, t) ? 1 : 0;
  return (b.tich[k]?.length || 0) / c.y.length;
}
function tinhDiem(b) {
  const m = MON.find(x => x.id === b.mon), phan = {}, muc = new Map();
  b.bo.forEach((q, k) => {
    const c = CAU.get(q.id); if (!c) return;
    const p = phan[c.loai] ||= { d: 0, n: 0 }, x = diemCau(b, k), u = muc.get(c.muc.ten) || { d: 0, n: 0 };
    p.d += x; p.n++; if (c.loai !== 'tl') { u.d += x; u.n++; muc.set(c.muc.ten, u); }
  });
  let tong = 0; for (const l in phan) { phan[l].diem = phan[l].d / phan[l].n * m.thi[l][1]; tong += phan[l].diem; }
  return { m, phan, tong, muc: [...muc].map(([ten, u]) => ({ ten, ti: u.d / u.n })).sort((a, b) => a.ti - b.ti) };
}
function ketQua(luc) {
  const b = luu.thi.find(t => t.luc === +luc); if (!b) return trangChu();
  const m = MON.find(x => x.id === b.mon);
  const bang = () => {
    const r = tinhDiem(b), yeu = r.muc.filter(x => x.ti < .7).slice(0, 2).map(x => x.ten);
    const chuaTich = b.bo.some((q, k) => CAU.get(q.id)?.loai === 'tl' && !b.tich[k]);
    $('#diem').innerHTML = `<div class="odiem"><span>Điểm</span><b>${soVN(r.tong)}</b></div><div class="ophe"><span>Lời phê</span><p>${yeu.length ? 'Cần ôn lại: ' + yeu.join('; ') + '.' : 'Nắm chắc các mục trong đề này.'}</p></div>
      <p class="chitiet">${Object.entries(r.phan).map(([l, p]) => `${TEN_LOAI[l]} <b>${soVN(p.diem)}</b>/${m.thi[l][1]}`).join(', ')}. Làm trong ${b.phut} phút.${chuaTich ? ' <b>Phần tự luận chưa tính:</b> kéo xuống, so với ý chính rồi tích ý viết được để cộng điểm.' : ''}</p>`;
  };
  ve(`${veDau('Về vở ' + m.ten, '#mon--' + m.id)}<section class="to baikt"><h1>Bài thi thử ${m.ten}</h1><div id="diem"></div></section>
    <div class="to de xemlai">${deThi(m, b.bo, (c, q, k, so) => `<div class="cauthi" data-k="${k}"><div class="hoi"><b>Câu ${so}.</b> ${dep(c.hoi)}</div>${c.loai === 'tl' ? `<div class="bailam">${thoat(b.tra[k]) || '<i>Bỏ trống</i>'}</div>${yChinh(c, b.tich[k])}` : veHoi(c, q.tt, k)}<div class="cham"></div></div>`)}</div>`, m);
  $$('.xemlai .cauthi').forEach(g => {
    const k = +g.dataset.k, c = CAU.get(b.bo[k].id), t = b.tra[k], kq = $('.cham', g), dat = diemCau(b, k) === 1;
    if (c.loai === 'tn') { const o = $(`input[value="${t}"]`, g); if (o) o.checked = true; chamTN(g, c, t); }
    if (c.loai === 'ds') { Object.entries(t || {}).forEach(([v, x]) => { const o = $(`input[name="q${k}-${v}"][value="${x}"]`, g); if (o) o.checked = true; }); chamDS(g, c, t || {}); }
    if (c.loai === 'ngan') { const o = $('.dien', g); o.value = t || ''; o.placeholder = 'Bỏ trống'; o.disabled = true; }
    if (c.loai !== 'tl') kq.innerHTML = `<p class="phe ${dat ? 'tot' : ''}">${dat ? 'Đúng' : t === undefined || t === '' ? 'Bỏ trống' : 'Chưa đúng'}</p>${c.loai === 'ngan' ? `<p>Đáp án: <b>${dep(c.y[0].chu)}</b></p>${!dat && t ? '<button class="nut vien xin" type="button">Viết đúng ý, tính là đúng</button>' : ''}` : ''}${nhac(c)}`;
    else kq.innerHTML = nhac(c);
    const x = $('.xin', g); if (x) x.onclick = () => { b.xin[k] = 1; luu.the[c.id] = { ...luu.the[c.id], hop: 1, han: homNay() + 1, l: Date.now() }; b.sua = Date.now(); ghi(); $('.phe', g).textContent = 'Tính là đúng'; $('.phe', g).classList.add('tot'); x.remove(); bang(); };
    if (c.loai === 'tl') g.onchange = () => { b.tich[k] = $$('.ychinh input:checked', g).map(i => +i.value); b.sua = Date.now(); ghiTuLuan(c, b.tich[k].length); bang(); };
  });
  bang();
}
/* Tự chấm tự luận trong bài thi: chỉ đặt lịch ôn, không cộng dồn mỗi lần tích */
function ghiTuLuan(c, n) { const dat = n >= c.y.length * .75; luu.the[c.id] = { sai: 0, ...luu.the[c.id], hop: dat ? 1 : 0, han: homNay() + (dat ? 1 : 0), l: Date.now() }; ghi(); }

/* ---------- Chuyển trang ---------- */
function duong() {
  const [, ten, ...a] = ('/' + location.hash.slice(1)).replace(/--/g, '/').split('/');
  ({ mon: trangMon, hoc, truocthi: truocThi, thi: phongThi, ketqua: ketQua, chuyen: chuyenTienDo, on: () => luyen(tron(denHan()).slice(0, 40), 'Ôn lại hôm nay', '#nha') }[ten] || trangChu)(...a);
}
function batDau() { addEventListener('hashchange', duong); duong(); noiKho(); }
