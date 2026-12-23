// Chạy: node kiemtra.js  (soát đề và cách chấm)
const fs = require('fs'), vm = require('vm'), assert = require('assert');
const ngu = vm.createContext({ console, Intl, Date, Math });
const ten = [...fs.readFileSync('index.html', 'utf8').matchAll(/src="(de\/[^"]+)"/g)].map(m => m[1]);
const ma = [fs.readFileSync('app.js', 'utf8'), ...ten.map(f => fs.readFileSync(f, 'utf8'))].join('\n') + '\n;({MON,CAU,raDe,diemCau,tinhDiem,dungNgan,cauCua,dep,HINH})';
const A = vm.runInContext(ma, ngu);
for (const m of A.MON) {
  const dem = l => A.cauCua(m, l).length;
  console.log(m.ten, { tn: dem('tn'), ds: dem('ds'), ngan: dem('ngan'), tl: dem('tl') });
  for (const c of A.cauCua(m)) {
    if (c.loai !== 'tl') assert(c.giai || c.loai === 'ds', c.id + ' thiếu giải thích');
    for (const h of c.hoi.matchAll(/\[hinh:(\w+)\]/g)) assert(A.HINH[h[1]], c.id + ' thiếu hình');
    const s = A.dep([c.hoi, c.giai, ...c.y.map(y => y.chu)].join(' ')); assert(!/\[\[|\]\]|NaN|undefined/.test(s), c.id + ' lỗi công thức');
    if (c.loai === 'ngan') assert(A.dungNgan(c, c.y[0].chu), c.id);
    if (c.loai === 'tn') assert.equal(new Set(c.y.map(y => y.chu)).size, 4, c.id + ' phải có 4 đáp án khác nhau');
  }
  const canDiem = Object.entries(m.thi).filter(([k]) => k !== 'chia').reduce((s, [, v]) => s + v[1], 0); assert.equal(canDiem, 10);
  for (let i = 0; i < 200; i++) {
    const d = A.raDe(m), b = { ...d, tich: {}, xin: {} };
    for (const l of ['tn', 'ds', 'ngan', 'tl']) assert.equal(d.bo.filter(q => A.CAU.get(q.id).loai === l).length, m.thi[l]?.[0] || 0, m.id + l);
    assert.equal(new Set(d.bo.map(q => q.id)).size, d.bo.length);
    assert.equal(A.tinhDiem(b).tong, 0);
    d.bo.forEach((q, k) => { const c = A.CAU.get(q.id); if (c.loai === 'tn') b.tra[k] = c.y.findIndex(y => y.dung); if (c.loai === 'ds') b.tra[k] = Object.fromEntries(q.tt.map(v => [v, c.y[v].dung ? 1 : 0])); if (c.loai === 'ngan') b.tra[k] = c.y[0].chu; if (c.loai === 'tl') b.tich[k] = c.y.map((_, j) => j); });
    assert(Math.abs(A.tinhDiem(b).tong - 10) < 1e-9);
  }
}
const n = [...A.CAU.values()].find(c => c.id === 'ly-ngan-4'); assert(A.dungNgan(n, '3.75') && A.dungNgan(n, ' 3,75 ') && !A.dungNgan(n, '375'));
const w = A.CAU.get('anh-ngan-W14'); assert(A.dungNgan(w, 'checking the sea dyke the villagers noticed several new cracks in the concrete'));
console.log('Tổng', A.CAU.size, 'câu. Ổn.');
