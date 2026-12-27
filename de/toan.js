/* Hình không gian vẽ lại từ đề: khoi({điểm: [x, y]}, 'nét liền', 'nét đứt') */
const khoi = (d, net, dut) => {
  const ds = Object.entries(d), g = [0, 1].map(i => ds.reduce((s, [, p]) => s + p[i], 0) / ds.length);
  const duong = s => s.split(' ').map(c => { const [a, b] = c.split('-'); return `M${d[a]}L${d[b]}`; }).join('');
  const chu = ds.map(([t, [x, y]]) => { const l = Math.hypot(x - g[0], y - g[1]) || 1; return `<text x="${(x + (x - g[0]) / l * 14).toFixed(1)}" y="${(y + (y - g[1]) / l * 14 + 5).toFixed(1)}" text-anchor="middle">${t}</text>`; }).join('');
  return `<svg class="dothi" style="max-width:300px" viewBox="-20 -14 310 225" role="img" aria-label="Hình ${ds.map(p => p[0]).join('')}"><path stroke-width="1.5" d="${duong(net)}"/><path stroke-width="1.5" stroke-dasharray="6 5" d="${duong(dut)}"/>${chu}</svg>`;
};
const tuDien = (t, l, r, b) => () => khoi({ [t]: [90, 10], [l]: [25, 110], [r]: [255, 108], [b]: [92, 185] }, `${t}-${l} ${t}-${b} ${t}-${r} ${l}-${b} ${b}-${r}`, `${l}-${r}`);
const chopBH = (a, b, c, d) => () => khoi({ S: [140, 10], [a]: [15, 125], [b]: [190, 118], [c]: [255, 180], [d]: [85, 182] }, `S-${a} S-${d} S-${c} ${a}-${d} ${d}-${c}`, `S-${b} ${a}-${b} ${b}-${c} ${a}-${c} ${b}-${d}`);
const chopTG = (l, r, p, q) => () => khoi({ S: [100, 10], [l]: [15, 95], [r]: [265, 90], [p]: [200, 180], [q]: [70, 180] }, `S-${l} S-${q} S-${p} S-${r} ${l}-${q} ${q}-${p} ${p}-${r}`, `${l}-${r}`);
const chopLech = (l, r, p, q) => () => khoi({ S: [155, 10], [l]: [15, 115], [r]: [265, 105], [p]: [215, 160], [q]: [110, 182] }, `S-${l} S-${q} S-${p} S-${r} ${l}-${q} ${q}-${p} ${p}-${r}`, `${l}-${r}`);
const chopDung = (b, c, d) => () => khoi({ S: [80, 10], A: [80, 135], [b]: [25, 182], [c]: [190, 182], [d]: [255, 135] }, `S-${b} S-${c} S-${d} ${b}-${c} ${c}-${d}`, `S-A A-${b} A-${d}`);
const langTru = m => () => khoi({ ['A' + m]: [70, 10], ['B' + m]: [160, 45], ['C' + m]: [260, 14], A: [15, 145], B: [105, 185], C: [205, 150] }, `A${m}-B${m} B${m}-C${m} A${m}-C${m} A-A${m} B-B${m} C-C${m} A-B B-C`, 'A-C');
Object.assign(HINH, {
  t39: tuDien('O', 'B', 'D', 'C'), t46: tuDien('S', 'B', 'D', 'C'), t49: tuDien('B', 'C', 'F', 'E'), d3: tuDien('A', 'B', 'D', 'C'),
  t40: chopBH('A', 'B', 'C', 'D'), d5: chopBH('A', 'B', 'E', 'F'), d9: chopBH('B', 'C', 'E', 'F'),
  t42: chopTG('A', 'D', 'C', 'B'), t50: chopTG('A', 'B', 'C', 'D'), d2: chopLech('A', 'B', 'C', 'D'), d4: chopLech('A', 'D', 'C', 'B'),
  t45: chopDung('B', 'C', 'D'), d1: chopDung('D', 'C', 'B'), t51: langTru("'"), t52: langTru('₁'),
  t41: () => khoi({ "A'": [70, 15], "D'": [255, 10], "B'": [20, 65], "C'": [205, 62], A: [70, 125], D: [255, 122], B: [20, 180], C: [205, 178] }, "A'-D' A'-B' B'-C' C'-D' B'-B C'-C D'-D B-C C-D", "A-A' A-B A-D"),
  t72: () => {
    const X = x => 50 + x * 40, Y = y => 110 - y * 30; let p = '', luoi = '', so = '';
    for (let i = 0; i <= 40; i++) { const x = -.236 + 2.236 * i / 40; p += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y((x - 2) ** 2 - 2).toFixed(1); }
    for (let x = -1; x <= 5; x++) { luoi += `M${X(x)} ${Y(-3)}V${Y(3)}`; if (x) so += `<text x="${X(x) + 3}" y="${Y(0) + 15}">${String(x).replace('-', '–')}</text>`; }
    for (let y = -3; y <= 3; y++) { luoi += `M${X(-1)} ${Y(y)}H${X(5)}`; if (y) so += `<text x="${X(0) - 4}" y="${Y(y) + 5}" text-anchor="end">${String(y).replace('-', '–')}</text>`; }
    return `<svg class="dothi" style="max-width:320px" viewBox="0 0 280 210" role="img" aria-label="Đồ thị hàm số trên lưới toạ độ, gồm một đường cong và một đoạn thẳng"><path class="luoi" d="${luoi}"/><path class="truc" d="M${X(0)} ${Y(-3)}V4m-4 7 4-7 4 7M${X(-1)} ${Y(0)}H270m-7-4 7 4-7 4"/><path class="song" d="${p}M${X(2)} ${Y(3)}L${X(5)} ${Y(1.5)}"/><circle cx="${X(2)}" cy="${Y(-2)}" r="4"/><circle cx="${X(2)}" cy="${Y(3)}" r="4" style="fill:#fff;stroke:currentColor;stroke-width:1.5"/>${so}<text x="${X(0) + 8}" y="14">y</text><text x="266" y="${Y(0) - 8}">x</text></svg>`;
  }
});
themMon({
  id: 'toan', ten: 'Toán', lop: '11', mau: '#6a4aa0', dam: '#452e70',
  thi: { tn: [12, 3], ds: [2, 2], ngan: [4, 2], tl: [3, 3] }
}, String.raw`
# Công thức lượng giác
! Góc đối: chỉ cos giữ nguyên, sin, tan, cot đổi dấu.
! Góc bù (π – α): chỉ sin giữ nguyên. Góc hơn π (π + α): tan, cot giữ nguyên, sin, cos đổi dấu.
! Góc phụ ([[π|2]] – α): sin đổi thành cos, tan đổi thành cot.
! Công thức cộng: cos(a ± b) = cosa·cosb ∓ sina·sinb; sin(a ± b) = sina·cosb ± cosa·sinb.
! Nhân đôi: sin2a = 2sina·cosa; cos2a = 2cos²a – 1 = 1 – 2sin²a; tan2a = [[2tana|1 – tan²a]].
! Tổng thành tích: cosu – cosv = –2sin[[u + v|2]]sin[[u – v|2]]; sinu – sinv = 2cos[[u + v|2]]sin[[u – v|2]].

?1 Cho a là góc lượng giác. Tìm khẳng định đúng trong các khẳng định sau.
- cos(–a) = sina.
- tan(–a) = cota.
- sin(–a) = sina.
+ sin(–a) = –sina.
> Góc đối: sin đổi dấu, chỉ cos giữ nguyên.
?2 Cho β là góc lượng giác. Tìm khẳng định đúng trong các khẳng định sau.
- cos(π – β) = cosβ.
+ cos(π – β) = –cosβ.
- sin(π – β) = –sinβ.
- tan(π – β) = cotβ.
> Góc bù: "sin bù", chỉ sin giữ nguyên, cos đổi dấu.
?3 Cho 4β là góc lượng giác. Tìm khẳng định đúng trong các khẳng định sau.
- sin([[π|2]] – 4β) = sin4β.
- cos([[π|2]] – 4β) = –cos4β.
- tan([[π|2]] – 4β) = tan4β.
+ tan([[π|2]] – 4β) = cot4β.
> Góc phụ thì "phụ chéo": sin thành cos, tan thành cot, không đổi dấu.
?4 Cho β là góc lượng giác. Tìm khẳng định đúng trong các khẳng định sau.
+ cos(π + β) = –cosβ.
- cos(π + β) = sinβ.
- cot(π + β) = tanβ.
- sin(π + β) = sinβ.
> Hơn kém π: sin và cos đổi dấu, tan và cot giữ nguyên.
?5 Cho x là góc lượng giác. Tìm khẳng định đúng trong các khẳng định sau.
- sin(–x) = cosx.
- cot([[π|2]] – x) = –cotx.
+ tan(–x) = –tanx.
- cos(π + x) = cosx.
> Góc đối: tan đổi dấu.
?6 Cho a là góc lượng giác. Tìm khẳng định đúng trong các khẳng định sau.
- sin2a = sina·cosa.
- tan2a = [[2tana|1 + tan²a]].
- cos2a = sin²a – cos²a.
+ cos2a = 1 – 2sin²a.
> sin2a thiếu số 2, tan2a sai dấu ở mẫu, cos2a = cos²a – sin²a chứ không phải ngược lại.
?7 Cho a, b là các góc lượng giác. Tìm khẳng định đúng trong các khẳng định sau.
- cos(a – b) = cosa·cosb – sina·sinb.
+ cos(a – b) = cosa·cosb + sina·sinb.
- tan(a – b) = [[tana – tanb|1 – tana·tanb]].
- sin(a – b) = sina·cosb + cosa·sinb.
> cos thì "cos cos sin sin, trái dấu". tan(a – b) có mẫu là 1 + tana·tanb.
?8 Cho u, v là các góc lượng giác. Tìm khẳng định đúng trong các khẳng định sau.
- cosu – cosv = –sin[[u + v|2]]sin[[u – v|2]].
+ cosu – cosv = –2sin[[u + v|2]]sin[[u – v|2]].
- sinu + sinv = 2cos[[u + v|2]]sin[[u – v|2]].
- sinu – sinv = 2sin[[u + v|2]]cos[[u – v|2]].
> "Cos trừ cos bằng trừ hai sin sin". Hai công thức sin trong đề bị tráo cho nhau.

# Hàm số lượng giác
! Mẫu khác 0. tanu xác định khi u ≠ [[π|2]] + kπ, cotu xác định khi u ≠ kπ.
! –1 ≤ sinu ≤ 1, –1 ≤ cosu ≤ 1, còn 0 ≤ sin²u ≤ 1.
! a·sinx + b·cosx nằm trong đoạn từ –√(a² + b²) đến √(a² + b²).
! cosx là hàm chẵn. sinx, tanx, cotx là hàm lẻ.
! Chẵn + chẵn = chẵn, lẻ + lẻ = lẻ, chẵn + lẻ thường không chẵn không lẻ.

?9 Tìm tập xác định của hàm số y = [[3cosx + 5|sin2x]].
- D = ℝ\{[[π|2]] + kπ, k ∈ ℤ}.
- D = ℝ\{kπ, k ∈ ℤ}.
+ D = ℝ\{[[kπ|2]], k ∈ ℤ}.
- D = ℝ\{[[1|4]]π + <span class="lien">k[[π|2]]</span>, k ∈ ℤ}.
> sin2x ≠ 0 nên 2x ≠ kπ, tức x ≠ [[kπ|2]].
?10 Tìm tập xác định của hàm số y = tan(2x + 5π).
- D = ℝ\{–2π + <span class="lien">k[[1|2]]π</span>}.
- D = ℝ\{<span class="lien">–[[9|2]]π</span> + <span class="lien">k[[1|2]]π</span>}.
- D = ℝ\{–1π + <span class="lien">k[[1|2]]π</span>}.
+ D = ℝ\{<span class="lien">–[[9|4]]π</span> + <span class="lien">k[[1|2]]π</span>}.
> 2x + 5π ≠ [[π|2]] + kπ nên 2x ≠ <span class="lien">–[[9π|2]]</span> + kπ, chia 2 được x ≠ <span class="lien">–[[9π|4]]</span> + <span class="lien">k[[π|2]]</span>.
?11 Tìm giá trị lớn nhất của hàm số y = 2cos2x + 10.
- 8.
+ 12.
- 19.
- –3.
> cos2x lớn nhất bằng 1: y = 2 + 10 = 12.
?12 Tìm giá trị nhỏ nhất của hàm số y = 9sin²2x – 10.
+ –10.
- <span class="lien">–[[29|10]]</span>.
- <span class="lien">–[[77|10]]</span>.
- <span class="lien">–[[7|2]]</span>.
> sin²2x nhỏ nhất bằng 0 (không phải –1) nên y = –10.
?13 Tìm giá trị lớn nhất của hàm số y = 3sinx – 2cosx.
- –√13.
+ √13.
- <span class="lien">–[[397|128]]</span>.
- [[77|256]].
> Giá trị lớn nhất là √(3² + 2²) = √13.
?14 Tập giá trị của hàm số y = 1 – 5sin(5x + [[π|4]]) là
- [–4; 8].
- [–6; 7].
- [–7; 6].
+ [–4; 6].
> 5sin(…) chạy từ –5 đến 5 nên y chạy từ 1 – 5 = –4 đến 1 + 5 = 6.
?15 Hàm số nào sau đây là hàm số chẵn?
- y = tan³x.
- y = cotx + cosx.
+ y = cos²x + cosx.
- y = tanx + cosx.
> Chỉ chứa cos nên thay x bằng –x không đổi gì.
?16 Hàm số nào sau đây là hàm số lẻ?
- y = sinx + cosx.
+ y = tanx.
- y = cos²x + cosx.
- y = cotx + cosx.
> tan(–x) = –tanx. Có lẫn cosx (hàm chẵn) là hết lẻ.

# Phương trình lượng giác
! sinu = sinv: u = v + k2π hoặc u = π – v + k2π.
! cosu = cosv: u = v + k2π hoặc u = –v + k2π.
! tanu = tanv hay cotu = cotv: u = v + kπ.
! Đặc biệt: sinu = ±1: u = ±[[π|2]] + k2π. cosu = 1: u = k2π. cosu = 0: u = [[π|2]] + kπ.
! Khác tên thì đổi về cùng tên bằng góc phụ: sinu = cos([[π|2]] – u).
! Chia hệ số của x thì phải chia luôn cả k2π.

?17 Nghiệm của phương trình sinx = –1 là
+ x = <span class="lien">–[[π|2]]</span> + k2π, k ∈ ℤ.
- x = [[π|2]] + kπ, k ∈ ℤ.
- x = k2π, k ∈ ℤ.
- x = π + kπ, k ∈ ℤ.
> Điểm có sin bằng –1 là điểm thấp nhất của đường tròn lượng giác.
?18 Nghiệm của phương trình cosx = 1 là
- x = π + kπ, k ∈ ℤ.
- x = kπ, k ∈ ℤ.
- x = [[π|2]] + k2π, k ∈ ℤ.
+ x = k2π, k ∈ ℤ.
> x = kπ có lẫn cả cosx = –1 nên sai.
?19 Nghiệm của phương trình cos7x = 0 là
- x = π + k2π, k ∈ ℤ.
- x = [[π|2]] + k2π, k ∈ ℤ.
- x = <span class="lien">k[[2π|7]]</span>, k ∈ ℤ.
+ x = [[π|14]] + [[kπ|7]], k ∈ ℤ.
> 7x = [[π|2]] + kπ, chia 7 cả hai số hạng.
?20 Nghiệm của phương trình sin7x = 1 là
- x = k2π, k ∈ ℤ.
- x = <span class="lien">k[[π|7]]</span>, k ∈ ℤ.
+ x = [[π|14]] + <span class="lien">k[[2π|7]]</span>, k ∈ ℤ.
- x = <span class="lien">–[[π|2]]</span> + k2π, k ∈ ℤ.
> 7x = [[π|2]] + k2π, chia 7.
?21 Tổng các nghiệm của phương trình sin(πsin3x) = 1 trên đoạn [0; 2π] bằng
+ 5π.
- 10π.
- [[17π|6]].
- 6π.
> πsin3x = [[π|2]] + k2π nên sin3x = [[1|2]] + 2k. Vì |sin3x| ≤ 1 nên sin3x = [[1|2]]. // x = [[π|18]] + <span class="lien">k[[2π|3]]</span> hoặc x = [[5π|18]] + <span class="lien">k[[2π|3]]</span>, k = 0, 1, 2. Cộng 6 nghiệm: π + 4π = 5π.
?22 Nghiệm của phương trình cos(4x – [[π|3]]) = sin(–x + [[3π|2]]) là
- x = <span class="lien">–[[2π|9]]</span> + <span class="lien">k[[π|5]]</span>, x = [[4π|15]] + <span class="lien">k[[π|3]]</span> (k ∈ ℤ).
+ x = <span class="lien">–[[2π|9]]</span> + <span class="lien">k[[2π|3]]</span>, x = [[4π|15]] + <span class="lien">k[[2π|5]]</span> (k ∈ ℤ).
- x = <span class="lien">–[[π|3]]</span> + <span class="lien">k[[2π|3]]</span>, x = [[2π|9]] + <span class="lien">k[[2π|5]]</span> (k ∈ ℤ).
- x = <span class="lien">–[[π|3]]</span> + k2π, x = [[2π|9]] + k2π (k ∈ ℤ).
> Vế phải = cos([[π|2]] + x – [[3π|2]]) = cos(x – π). // 4x – [[π|3]] = x – π + k2π cho x = <span class="lien">–[[2π|9]]</span> + <span class="lien">k[[2π|3]]</span>. // 4x – [[π|3]] = –x + π + k2π cho x = [[4π|15]] + <span class="lien">k[[2π|5]]</span>.
?23 Nghiệm của phương trình cos(3x – [[π|5]]) = cos(2x + [[2π|3]]) là
+ x = [[13π|15]] + k2π, x = <span class="lien">–[[7π|75]]</span> + <span class="lien">k[[2π|5]]</span> (k ∈ ℤ).
- x = [[13π|15]] + <span class="lien">k[[π|5]]</span>, x = <span class="lien">–[[7π|75]]</span> + kπ (k ∈ ℤ).
- x = [[4π|75]] + k2π, x = <span class="lien">–[[13π|15]]</span> + k2π (k ∈ ℤ).
- x = [[4π|75]] + k2π, x = <span class="lien">–[[13π|15]]</span> + <span class="lien">k[[2π|5]]</span> (k ∈ ℤ).
> Bằng nhau: x = [[2π|3]] + [[π|5]] = [[13π|15]] + k2π. // Đối nhau: 5x = [[π|5]] – [[2π|3]] = <span class="lien">–[[7π|15]]</span> + k2π, chia 5.
?24 Nghiệm của phương trình sin(4x + [[π|4]]) = sin(3x + [[2π|3]]) là
- x = [[5π|12]] + <span class="lien">k[[π|7]]</span>, x = [[π|84]] + kπ (k ∈ ℤ).
- x = [[5π|12]] + k2π, x = <span class="lien">–[[11π|84]]</span> + k2π (k ∈ ℤ).
+ x = [[5π|12]] + k2π, x = [[π|84]] + <span class="lien">k[[2π|7]]</span> (k ∈ ℤ).
- x = [[5π|12]] + k2π, x = <span class="lien">–[[11π|84]]</span> + <span class="lien">k[[2π|7]]</span> (k ∈ ℤ).
> Bằng nhau: x = [[2π|3]] – [[π|4]] = [[5π|12]] + k2π. // Bù nhau: 7x = π – [[2π|3]] – [[π|4]] = [[π|12]] + k2π, chia 7.
?25 Nghiệm của phương trình tan(4x – [[π|5]]) = tan(2x + [[3π|4]]) là
- x = <span class="lien">–[[19π|40]]</span> + <span class="lien">k[[π|2]]</span> (k ∈ ℤ).
- x = [[19π|40]] + kπ (k ∈ ℤ).
+ x = [[19π|40]] + <span class="lien">k[[π|2]]</span> (k ∈ ℤ).
- x = <span class="lien">–[[19π|40]]</span> + kπ (k ∈ ℤ).
> 2x = [[3π|4]] + [[π|5]] + kπ = [[19π|20]] + kπ, chia 2 cả kπ.
?26 Nghiệm của phương trình cot(5x + π) = cot(2x – π) là
+ x = <span class="lien">–[[2π|3]]</span> + <span class="lien">k[[π|3]]</span> (k ∈ ℤ).
- x = <span class="lien">–[[2π|3]]</span> + <span class="lien">k[[2π|3]]</span> (k ∈ ℤ).
- x = <span class="lien">–[[2π|7]]</span> + <span class="lien">k[[π|3]]</span> (k ∈ ℤ).
- x = <span class="lien">–[[2π|7]]</span> + <span class="lien">k[[2π|3]]</span> (k ∈ ℤ).
> 3x = –2π + kπ, chia 3.
@ Xét kĩ điều kiện thì phải bỏ các nghiệm làm cot không xác định (ví dụ x = –π, k = –1). Đề bỏ qua chi tiết này, đáp án vẫn chọn theo công thức.
?27 Nghiệm của phương trình tan(6x + [[π|4]]) = cot(–3x – [[π|4]]) là
- x = [[π|6]] + <span class="lien">k[[2π|3]]</span> (k ∈ ℤ).
- x = <span class="lien">–[[π|9]]</span> + <span class="lien">k[[π|3]]</span> (k ∈ ℤ).
- x = <span class="lien">–[[π|9]]</span> + <span class="lien">k[[2π|3]]</span> (k ∈ ℤ).
+ x = [[π|6]] + <span class="lien">k[[π|3]]</span> (k ∈ ℤ).
> cot(–3x – [[π|4]]) = tan([[π|2]] + 3x + [[π|4]]). Suy ra 3x = [[π|2]] + kπ, x = [[π|6]] + <span class="lien">k[[π|3]]</span>.

?=1 Số nghiệm thuộc khoảng (–4π; 4π) của phương trình sin(3x – π) = 1 là bao nhiêu?
= 12
> 3x – π = [[π|2]] + k2π nên x = [[π|2]] + <span class="lien">k[[2π|3]]</span>. Cho –4 < [[1|2]] + [[2k|3]] < 4 được –6,75 < k < 5,25, tức k từ –6 đến 5: 12 giá trị.
?=2 Số nghiệm thuộc khoảng (–10π; 10π) của phương trình cos(4x + [[π|4]]) = –1 là bao nhiêu?
= 40
> 4x + [[π|4]] = π + k2π nên x = [[3π|16]] + <span class="lien">k[[π|2]]</span>. Suy ra –20,4 < k < 19,6, k từ –20 đến 19: 40 giá trị.
?=3 Tìm số nghiệm thuộc khoảng (–3π; 3π) của phương trình cos5x – sinx = 0.
= 30
> cos5x = cos([[π|2]] – x). Họ 1: x = [[π|12]] + <span class="lien">k[[π|3]]</span>, k từ –9 đến 8: 18 nghiệm. Họ 2: x = <span class="lien">–[[π|8]]</span> + <span class="lien">k[[π|2]]</span>, k từ –5 đến 6: 12 nghiệm. Hai họ không trùng nhau nên có 30.
?=4 Tìm số nghiệm của phương trình sin2x = –sin[[π|6]] trong khoảng (–2π; 3π).
= 10
> x = <span class="lien">–[[π|12]]</span> + kπ hoặc x = [[7π|12]] + kπ. Khoảng dài 5π, mỗi họ có 5 nghiệm.
?=5 Tìm số nghiệm của phương trình cos2x = –cos[[π|6]] trong khoảng (–3π; π).
= 8
> cos2x = cos[[5π|6]] nên x = ±[[5π|12]] + kπ. Khoảng dài 4π, mỗi họ có 4 nghiệm.

?~1 Giải phương trình lượng giác: cos(2x – [[π|3]]) = [[√3|2]].
* cos(2x – [[π|3]]) = cos[[π|6]].
* 2x – [[π|3]] = [[π|6]] + k2π hoặc 2x – [[π|3]] = <span class="lien">–[[π|6]]</span> + k2π.
* x = [[π|4]] + kπ hoặc x = [[π|12]] + kπ.
* Kết luận nghiệm, ghi đủ k ∈ ℤ.
> [[√3|2]] là cos của [[π|6]]. Chia 2 thì k2π thành kπ.
?~2 Giải phương trình lượng giác: sin(2x – [[π|6]]) = sin(x + [[π|3]]).
* Viết đủ hai trường hợp: 2x – [[π|6]] = x + [[π|3]] + k2π hoặc 2x – [[π|6]] = π – (x + [[π|3]]) + k2π.
* Trường hợp 1: x = [[π|2]] + k2π.
* Trường hợp 2: 3x = [[5π|6]] + k2π.
* x = [[5π|18]] + <span class="lien">k[[2π|3]]</span>.
* Kết luận hai họ nghiệm, k ∈ ℤ.
> Nhớ đóng ngoặc khi viết π – (x + [[π|3]]), quên ngoặc là sai dấu.

# Dãy số, cấp số cộng, cấp số nhân
! Cấp số cộng: u<sub>n</sub> = u₁ + (n – 1)d; S<sub>n</sub> = [[n(2u₁ + (n – 1)d)|2]].
! Cấp số nhân: u<sub>n</sub> = u₁·q<sup>n – 1</sup>; S<sub>n</sub> = [[u₁(1 – q<sup>n</sup>)|1 – q]] (q ≠ 1).
! u<sub>n</sub> có dạng an + b thì là cấp số cộng, công sai a.
! Bài thực tế: giảm 5% mỗi năm là nhân 0,95 mỗi năm.

?28 Cho cấp số cộng (u<sub>n</sub>) có số hạng đầu u₁ = –3 và công sai d = 3. Tìm số hạng thứ 40 của cấp số cộng đã cho.
- u₄₀ = 117.
- u₄₀ = 120.
- u₄₀ = 111.
+ u₄₀ = 114.
> u₄₀ = –3 + 39·3 = 114. Nhân với 39, không phải 40.
?29 Cho cấp số cộng (u<sub>n</sub>) có u₆ = 7 và u₇ = 8. Công sai d của cấp số cộng đã cho là
- 2.
- –1.
+ 1.
- 15.
> d = u₇ – u₆ = 1.
?30 Cho cấp số cộng (u<sub>n</sub>) có u₂ = –9 và u₃ = –6. Số hạng u₄ là
- 3.
- –18.
+ –3.
- –15.
> d = –6 + 9 = 3 nên u₄ = –6 + 3 = –3.
?31 Cho cấp số cộng (u<sub>n</sub>) có số hạng đầu u₁ = –9 và công sai d = 2. Tính tổng của 26 số hạng đầu tiên.
+ S₂₆ = 416.
- S₂₆ = 533.
- S₂₆ = 832.
- S₂₆ = 442.
> S₂₆ = [[26(2·(–9) + 25·2)|2]] = 13·32 = 416.
?32 Trong các dãy số (u<sub>n</sub>) được cho bởi số hạng tổng quát u<sub>n</sub> sau, dãy nào là cấp số cộng?
- u<sub>n</sub> = 4<sup>n + 1</sup>.
- u<sub>n</sub> = n³ – 2.
- u<sub>n</sub> = 5<sup>n</sup>.
+ u<sub>n</sub> = –2n – 6.
> Bậc nhất theo n là cấp số cộng, ở đây d = –2.
?33 Cho cấp số nhân (u<sub>n</sub>) có số hạng đầu u₁ = 2 và công bội q = 3. Tìm số hạng u₃.
- u₃ = 8.
- u₃ = 162.
- u₃ = 54.
+ u₃ = 18.
> u₃ = 2·3² = 18.
?34 Cho cấp số nhân (u<sub>n</sub>) có u₂ = –3 và u₃ = 5. Tìm công bội q của cấp số nhân đã cho.
- q = 8.
- q = –8.
+ q = <span class="lien">–[[5|3]]</span>.
- q = <span class="lien">–[[3|5]]</span>.
> q = [[u₃|u₂]] = <span class="lien">–[[5|3]]</span>. Số sau chia số trước.
?35 Cho cấp số nhân (u<sub>n</sub>) có số hạng đầu u₁ = –3 và công bội q = 2. Tính tổng của 5 số hạng đầu tiên của cấp số nhân đã cho.
- 5.
+ –93.
- –3.
- –96.
> S₅ = –3·[[1 – 2⁵|1 – 2]] = –3·31 = –93.

?=6 Cho cấp số cộng (u<sub>n</sub>) có u₉ = –12, u₁₇ = 36. Tính u₂₁.
= 60
> 8d = 36 + 12 = 48 nên d = 6. u₂₁ = u₁₇ + 4d = 36 + 24 = 60.
?=7 Cho cấp số cộng (u<sub>n</sub>) thoả mãn –2u₅ + 6u₄ = 166 và –4u₂ + 8u₇ = 540. Tính tổng S₁₈.
= 1935
> Đưa về u₁ và d: 4u₁ + 10d = 166; 4u₁ + 44d = 540. Trừ nhau: 34d = 374, d = 11, u₁ = 14. S₁₈ = 9(2·14 + 17·11) = 1935.
?=8 Cho cấp số nhân (u<sub>n</sub>) có u₁ = 2, q = 2. Số 1024 là số hạng thứ mấy?
= 10
> u<sub>n</sub> = 2·2<sup>n – 1</sup> = 2<sup>n</sup>. 1024 = 2¹⁰ nên n = 10.
?=9 Cho cấp số nhân (u<sub>n</sub>) có u₁ + u₄ = [[252|5]], u₂ + u₅ = 252. Số 781250 là số hạng thứ mấy?
= 10
> u₂ + u₅ = q(u₁ + u₄) nên q = 5. u₁(1 + 125) = [[252|5]] nên u₁ = [[2|5]]. 5<sup>n – 1</sup> = 1953125 = 5⁹ nên n = 10.
?=10 Ban đầu, một quả lắc đồng hồ dao động theo một cung tròn dài 40 cm. Sau mỗi lần đu liên tiếp, độ dài của cung tròn bằng 0,96 độ dài cung tròn ở ngay lần trước đó. Sau 10 lần dao động, quả lắc sẽ đi được quãng đường tổng cộng là bao nhiêu? (Kết quả tính theo centimét và làm tròn đến chữ số hàng đơn vị)
= 335 | 335 cm
> S₁₀ = 40·[[1 – 0,96¹⁰|1 – 0,96]] ≈ 335,2, làm tròn 335 cm.
?=11 Các bệnh truyền nhiễm có thể lây lan rất nhanh. Giả sử có 6 người bị bệnh trong tuần đầu tiên của một đợt dịch, và mỗi người bị bệnh sẽ lây bệnh cho 5 người vào cuối tuần tiếp theo. Tính đến hết tuần thứ 10 của đợt dịch, có tổng cộng bao nhiêu người đã bị lây bởi căn bệnh này (đơn vị tính: triệu người, kết quả làm tròn đến hàng phần mười)?
= 14,6
> Số ca mới mỗi tuần là cấp số nhân u₁ = 6, q = 5. S₁₀ = 6·[[5¹⁰ – 1|5 – 1]] = 14 648 436 ≈ 14,6 triệu.
@ Hiểu theo cách thường gặp: mỗi người chỉ lây một đợt cho 5 người ở tuần kế tiếp.
?=12 Một gia đình mua một chiếc ô tô giá 707 triệu đồng. Trung bình sau mỗi năm sử dụng, giá trị còn lại của ô tô giảm đi 5% (so với năm trước đó). Sau 14 năm, giá trị của ô tô ước tính còn bao nhiêu triệu đồng? (kết quả làm tròn đến hàng đơn vị)
= 345
> 707·0,95¹⁴ ≈ 344,8, làm tròn 345. Sau 14 năm là nhân 14 lần.

# Thống kê, mẫu số liệu ghép nhóm
! Mốt: M<sub>o</sub> = a + [[m – m<sub>trước</sub>|(m – m<sub>trước</sub>) + (m – m<sub>sau</sub>)]]·h, nhóm có tần số lớn nhất.
! Tứ phân vị: tìm nhóm chứa giá trị thứ [[n|4]], [[n|2]], [[3n|4]] bằng tần số tích luỹ.
! Q = a + [[vị trí – tích luỹ trước nhóm|tần số nhóm]]·h, với a là đầu trái, h là độ dài nhóm.
! Trung vị M<sub>e</sub> chính là Q₂.

?36 Cho mẫu số liệu ghép nhóm về doanh thu (triệu đồng) và số ngày như bảng sau. Tìm mốt của mẫu số liệu ghép nhóm đã cho. <span class="khung"><table class="bang"><tr><th>Doanh thu (triệu đồng)</th><td>[5; 10)</td><td>[10; 15)</td><td>[15; 20)</td><td>[20; 25)</td><td>[25; 30)</td><td>[30; 35)</td></tr><tr><th>Số ngày</th><td>12</td><td>4</td><td>3</td><td>2</td><td>11</td><td>6</td></tr></table></span>
- 7,14.
- 6,58.
+ 8,00.
- 6,88.
> Nhóm [5; 10) có tần số lớn nhất, trước nó không có nhóm nào (tần số 0). M<sub>o</sub> = 5 + [[12 – 0|(12 – 0) + (12 – 4)]]·5 = 8.
?37 Cho mẫu số liệu ghép nhóm về thời gian tự học (phút) và số học sinh như bảng sau. Tìm tứ phân vị thứ nhất Q₁ của mẫu số liệu ghép nhóm đã cho. <span class="khung"><table class="bang"><tr><th>Thời gian tự học (phút)</th><td>[20; 40)</td><td>[40; 60)</td><td>[60; 80)</td><td>[80; 100)</td><td>[100; 120)</td><td>[120; 140)</td></tr><tr><th>Số học sinh</th><td>16</td><td>13</td><td>3</td><td>17</td><td>20</td><td>8</td></tr></table></span>
- 47,00.
+ 45,00.
- 87,65.
- 108,75.
> n = 77, [[n|4]] = 19,25 rơi vào nhóm [40; 60). Q₁ = 40 + [[19,25 – 16|13]]·20 = 45.
?38 Cho mẫu số liệu ghép nhóm về số giờ ngủ mỗi đêm (giờ) và số người như bảng sau. Tìm tứ phân vị thứ ba Q₃ của mẫu số liệu ghép nhóm đã cho. <span class="khung"><table class="bang"><tr><th>Số giờ ngủ mỗi đêm (giờ)</th><td>[5; 6)</td><td>[6; 7)</td><td>[7; 8)</td><td>[8; 9)</td><td>[9; 10)</td><td>[10; 11)</td></tr><tr><th>Số người</th><td>9</td><td>13</td><td>1</td><td>17</td><td>10</td><td>3</td></tr></table></span>
- 8,21.
- 6,33.
+ 8,99.
- 8,33.
> n = 53, [[3n|4]] = 39,75 rơi vào nhóm [8; 9) (tích luỹ trước là 23). Q₃ = 8 + [[39,75 – 23|17]]·1 ≈ 8,99.

?~6 Thời gian (đơn vị: phút) sử dụng điện thoại mỗi ngày của 50 học sinh khối 11 được thống kê trong bảng tần số ghép nhóm sau: <span class="khung"><table class="bang"><tr><th>Thời gian (phút)</th><td>[30; 60)</td><td>[60; 90)</td><td>[90; 120)</td><td>[120; 150)</td><td>[150; 180)</td></tr><tr><th>Số học sinh</th><td>6</td><td>14</td><td>16</td><td>10</td><td>4</td></tr></table></span> Tính số trung vị M<sub>e</sub> và tứ phân vị thứ ba Q₃ của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến hàng phần trăm).
* n = 50, tần số tích luỹ: 6; 20; 36; 46; 50.
* [[n|2]] = 25 nên trung vị thuộc nhóm [90; 120).
* M<sub>e</sub> = 90 + [[25 – 20|16]]·30 = 99,375 ≈ 99,38 phút.
* [[3n|4]] = 37,5 nên Q₃ thuộc nhóm [120; 150).
* Q₃ = 120 + [[37,5 – 36|10]]·30 = 124,5 phút.
> Lập hàng tần số tích luỹ trước, cả hai câu đều dùng.
?~7 Bảng dưới đây thống kê thời gian tự học mỗi ngày (đơn vị: phút) của 40 học sinh lớp 11A: nhóm [30; 45) có 6 học sinh; nhóm [45; 60) có 14 học sinh; nhóm [60; 75) có 12 học sinh; nhóm [75; 90) có 8 học sinh. Hãy tính trung vị M<sub>e</sub> và tứ phân vị thứ ba Q₃ của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến hàng phần mười).
* n = 40, tần số tích luỹ: 6; 20; 32; 40.
* [[n|2]] = 20: M<sub>e</sub> = 45 + [[20 – 6|14]]·15 = 60 phút.
* [[3n|4]] = 30 nên Q₃ thuộc nhóm [60; 75).
* Q₃ = 60 + [[30 – 20|12]]·15 = 72,5 phút.
> Vị trí 20 trùng đúng cuối nhóm [45; 60) nên trung vị là 60, tính theo nhóm sau cũng ra 60.

# Đường thẳng và mặt phẳng trong không gian
! Hai điểm của đường thẳng nằm trong mặt phẳng thì cả đường thẳng nằm trong mặt phẳng.
! Giao tuyến: tìm hai điểm chung phân biệt của hai mặt phẳng.
! Giao điểm của d với (P): tìm đường thẳng a trong (P) đồng phẳng với d, lấy giao điểm của d và a.
! Ba điểm cùng thuộc hai mặt phẳng phân biệt thì thẳng hàng (nằm trên giao tuyến).
! Hai đường thẳng chéo nhau thì không có điểm chung, đừng lấy giao điểm.

?39 Cho tứ diện OBCD. Gọi P là trung điểm của cạnh CD. Gọi G là trọng tâm của tam giác BCD. Tìm khẳng định đúng trong các khẳng định sau. [hinh:t39]
+ GP ⊂ (BCD).
- OG ⊂ (OCD).
- D ∈ (OBG).
- B ∈ OP.
> G và P đều thuộc (BCD). Mặt phẳng (OBG) chính là (OBP), chỉ cắt CD tại P nên không chứa D.
?40 Cho hình chóp S.ABCD có đáy là hình bình hành tâm I. Gọi K là điểm thuộc đoạn SI sao cho K khác điểm S và điểm I. Tìm khẳng định sai trong các khẳng định sau. [hinh:t40]
+ KI ⊂ (SAD).
- SK ⊂ (SAC).
- KD ⊂ (SBD).
- K ∈ (SID).
> KI là đường thẳng SI, nằm trong (SAC) và (SBD). I không thuộc (SAD).
?41 Cho hình lập phương ABCD.A'B'C'D'. Gọi O = AC ∩ BD, O' = A'C' ∩ B'D'. Giao tuyến của hai mặt phẳng (ACC'A') và (CB'D') là đường thẳng nào sau đây? [hinh:t41]
- CA'.
- B'D'.
- CO.
+ CO'.
> C là điểm chung thứ nhất. O' thuộc A'C' và B'D' nên là điểm chung thứ hai.
?42 Cho hình chóp S.ABCD có đáy là hình thang ABCD (AD /&#47; BC). Gọi M là trung điểm CD. Giao tuyến của hai mặt phẳng (MSB) và (SAC) là [hinh:t42]
- SP (P là giao điểm của AB và CD).
+ SI (I là giao điểm của AC và BM).
- SJ (J là giao điểm của AM và BD).
- SO (O là giao điểm của AC và BD).
> S chung. Trong đáy, (MSB) có BM, (SAC) có AC, giao nhau tại I.
?43 Trong không gian cho đường thẳng a nằm trong mặt phẳng (β), điểm N thuộc mặt phẳng (β), đường thẳng Δ và mặt phẳng (β) không có điểm chung. Tìm khẳng định sai trong các khẳng định sau.
- Điểm N và a cùng nằm trong một mặt phẳng.
+ Có vô số đường thẳng đi qua N và song song với Δ.
- Điểm N không thuộc đường thẳng Δ.
- Có duy nhất một mặt phẳng chứa điểm N và đường thẳng Δ.
> Qua một điểm ngoài đường thẳng chỉ có đúng một đường thẳng song song với nó.
?44 Trong không gian cho đường thẳng d nằm trong mặt phẳng (R), d qua hai điểm A, D phân biệt. Đường thẳng n cắt mặt phẳng (R) tại điểm M và M không thuộc d. Gọi N là điểm bất kì thuộc n và không trùng với điểm M. Tìm khẳng định đúng trong các khẳng định sau.
+ ND không nằm trong mặt phẳng (R).
- N thuộc mặt phẳng (R).
- d và n trùng nhau.
- d và n song song.
> n chỉ có một điểm chung với (R) là M nên N nằm ngoài (R), kéo theo ND không nằm trong (R).

??1 Cho hình chóp S.ABCD có đáy là hình bình hành. Gọi O = AC ∩ BD. Lấy điểm H thuộc đoạn OC, điểm M thuộc đoạn SA. Gọi N = MH ∩ SO, E = SB ∩ (MHD). Xét tính đúng sai của các khẳng định sau: [hinh:d1]
Đ Điểm H thuộc mặt phẳng (SAC). :: H thuộc AC.
Đ MH chứa trong mặt phẳng (SAC). :: M thuộc SA, H thuộc AC.
S Gọi I = HD ∩ AB. Khi đó MI ⊂ (SBC). :: M thuộc SA, I thuộc AB nên MI ⊂ (SAB).
S Ba điểm D, E, N không thẳng hàng. :: Cả ba cùng thuộc (MHD) và (SBD) nên thẳng hàng.
??2 Cho hình chóp S.ABCD có AB ∩ CD = N, AC ∩ BD = J. Xét tính đúng sai của các khẳng định sau: [hinh:d2]
Đ Đường thẳng SN nằm trong mặt phẳng (SAB). :: N thuộc AB.
Đ Giao tuyến của mặt phẳng (SAB) và mặt phẳng (ACD) là đường thẳng AB. :: (ACD) chính là mặt đáy.
S Giao tuyến của mặt phẳng (SAB) và mặt phẳng (SCD) là đường thẳng SJ. :: Là SN, vì N = AB ∩ CD.
Đ Gọi F = NJ ∩ AD. Khi đó (SNJ) ∩ (SAD) = SF. :: S và F là hai điểm chung.
??3 Cho tứ diện ABCD. Gọi I, M lần lượt là trung điểm của AD, BC, G là một điểm trên cạnh AB, J là một điểm trên cạnh AC. Xét tính đúng sai của các khẳng định sau: [hinh:d3]
Đ IM ⊂ (IBC). :: M thuộc BC.
S (GJD) ∩ (ABD) = AI. :: Hai điểm chung là G và D nên giao tuyến là GD.
Đ (BCI) ∩ (ABD) = BI. :: B và I đều thuộc cả hai mặt phẳng.
Đ Giao điểm của đường thẳng GD và mặt phẳng (IBC) là giao điểm của GD và IB. :: GD và IB cùng nằm trong (ABD), mà IB ⊂ (IBC).
??4 Cho hình chóp S.ABCD có AC ∩ BD = F. Trên đoạn SC lấy một điểm N không trùng với S và C. Gọi M là giao điểm của hai đường thẳng AN và SF. Xét tính đúng sai của các khẳng định sau: [hinh:d4]
S CD là giao tuyến của hai mặt phẳng (SBD) và (ABCD). :: Giao tuyến là BD.
Đ SF là giao tuyến của hai mặt phẳng (SAC) và (SBD). :: S và F là hai điểm chung.
S Giao điểm của đường thẳng SF với mặt phẳng (ABN) là giao điểm của SF và AB. :: SF và AB chéo nhau. Giao điểm đúng là M = SF ∩ AN.
S Giao điểm của đường thẳng SD với mặt phẳng (ABN) là giao điểm của SD và BN. :: SD và BN chéo nhau. Phải lấy SD ∩ BM, vì BM nằm trong (SBD).

?~4 Cho tứ diện ABCD. Gọi M là trung điểm của cạnh AB, N là điểm thuộc cạnh AC sao cho AN = 2NC, và P là điểm thuộc cạnh AD sao cho AP = 2PD. Tìm giao tuyến của hai mặt phẳng (MNP) và (BCD).
* Trong (ABC): [[AM|MB]] = 1 ≠ [[AN|NC]] = 2 nên MN cắt BC. Gọi E = MN ∩ BC.
* E là điểm chung của (MNP) và (BCD).
* Ta có [[AN|AC]] = [[AP|AD]] = [[2|3]] nên NP /&#47; CD.
* NP ⊂ (MNP), CD ⊂ (BCD), NP /&#47; CD nên giao tuyến song song với CD.
* Kết luận: giao tuyến là đường thẳng qua E và song song với CD.
> Cách khác: gọi F = MP ∩ BD thì giao tuyến là EF.

# Quan hệ song song
! Đường trung bình và định lí Thalès là cách tìm song song nhanh nhất.
! d /&#47; (P) khi d không nằm trong (P) và d /&#47; một đường thẳng nằm trong (P).
! Hai mặt phẳng chứa hai đường thẳng song song thì giao tuyến song song với hai đường đó.
! (P) /&#47; (Q) khi (P) chứa hai đường thẳng cắt nhau cùng song song với (Q).
! Trọng tâm chia trung tuyến theo tỉ lệ 2 : 1 kể từ đỉnh.

?45 Cho hình chóp S.ABCD có đáy là hình thoi. Gọi P và K lần lượt là trung điểm của các cạnh SC và SD. Tìm khẳng định đúng. [hinh:t45]
- PK /&#47; AC.
- PK /&#47; BC.
+ PK /&#47; AB.
- PK /&#47; SA.
> PK là đường trung bình của tam giác SCD nên PK /&#47; CD, mà CD /&#47; AB.
?46 Cho tứ diện SBCD. Gọi I, J, Q lần lượt là trung điểm của các cạnh SB, BC và SD. Gọi P là điểm thuộc cạnh CD sao cho PC = 2PD. Tìm khẳng định sai trong các khẳng định sau. [hinh:t46]
- SD và BC chéo nhau.
+ BJ và PQ song song.
- QP và SC cắt nhau.
- SI và CJ cắt nhau.
> PQ nằm trong (SCD), BJ là đường BC, hai đường chéo nhau. QP cắt SC vì Q là trung điểm còn P thì không. SI và CJ cắt nhau tại B.
?47 Cho các đường thẳng n, d và các mặt phẳng (γ), (R). Khẳng định nào sau đây là khẳng định đúng?
+ Cho n song song với mặt phẳng (γ). Nếu mặt phẳng (R) chứa n cắt (γ) theo giao tuyến m thì m song song với n.
- Nếu hai đường thẳng phân biệt n, d cùng song song với mặt phẳng (γ) thì n, d song song nhau.
- Nếu n song song với d và d song song với mặt phẳng (γ) thì n song song với mặt phẳng (γ).
- Nếu đường thẳng n song song với một đường thẳng d nào đó nằm trong (γ) thì n song song với (γ).
> Hai khẳng định cuối sai vì n có thể nằm ngay trong (γ). Cùng song song với một mặt phẳng thì hai đường vẫn có thể cắt hoặc chéo.
?48 Trong không gian cho đường thẳng Δ nằm trong mặt phẳng (Q), đường thẳng d song song với mặt phẳng (Q) và điểm N thuộc mặt phẳng (Q). Tìm khẳng định đúng trong các khẳng định sau.
- Δ và d song song.
+ Có duy nhất một mặt phẳng chứa đường thẳng d và song song với (Q).
- Δ và d chéo nhau.
- Có duy nhất một mặt phẳng chứa điểm N và song song với d.
> d /&#47; (Q) thì có đúng một mặt phẳng chứa d và song song với (Q). Δ và d có thể song song, cũng có thể chéo nhau.
@ Đáp án B trong đề in là "chứa điểm d và song song với Δ", in như vậy thì cả 4 ý đều không luôn đúng. Ở đây đã sửa lại theo ý hợp lí nhất. Nên hỏi lại thầy cô.
?49 Cho tứ diện BCEF. Gọi N, I, P lần lượt là trung điểm của BC, CE, CF. Khẳng định nào sau đây là khẳng định đúng? [hinh:t49]
- BI /&#47; (NEF).
- BC /&#47; (NIP).
+ NP /&#47; (BEF).
- BP /&#47; (CEF).
> NP là đường trung bình của tam giác BCF nên NP /&#47; BF, mà BF ⊂ (BEF).
?50 Cho hình chóp S.ABCD có đáy là hình thang đáy lớn AB. Gọi G và Q lần lượt là trung điểm của các cạnh AD và SA. Tìm khẳng định đúng. [hinh:t50]
- GQ /&#47; (SBC).
- GQ /&#47; (ABCD).
- GQ /&#47; (SAC).
+ GQ /&#47; (SCD).
> GQ là đường trung bình của tam giác SAD nên GQ /&#47; SD, mà SD ⊂ (SCD).
?51 Cho hình lăng trụ ABC.A'B'C'. Gọi D, H và M lần lượt là trung điểm của các cạnh AA', BB' và CC'. Tìm khẳng định đúng. [hinh:t51]
- (DHM) /&#47; (ACC'A').
+ (DHM) /&#47; (ABC).
- (DHM) /&#47; (AB'C').
- (DHM) /&#47; (B'AC).
> DH /&#47; AB và HM /&#47; BC nên hai mặt phẳng song song.
?52 Cho hình lăng trụ ABC.A₁B₁C₁. Gọi E, G và K lần lượt là trung điểm của các cạnh AA₁, BB₁ và CC₁. Tìm khẳng định đúng. [hinh:t52]
- (EBC) /&#47; (EB₁C₁).
+ (EBC) /&#47; (A₁GK).
- (EBC) /&#47; (BC₁A₁).
- (EBC) /&#47; (B₁AC).
> A₁E và GB song song, bằng nhau nên EB /&#47; A₁G. Tương tự EC /&#47; A₁K.
?53 Tìm mệnh đề sai trong các mệnh đề sau.
- Cho đường thẳng a và mặt phẳng (α) song song với nhau. Khi đó tồn tại duy nhất một mặt phẳng (β) chứa a và song song với (α).
+ Cho đường thẳng a song song với mặt phẳng (α). Khi đó tồn tại duy nhất một đường thẳng nằm trong (α) và song song với a.
- Cho hai đường thẳng a và b chéo nhau. Khi đó tồn tại duy nhất mặt phẳng (α) chứa a và song song với b.
- Hai mặt phẳng phân biệt cùng song song với mặt phẳng thứ ba thì song song với nhau.
> Trong (α) có vô số đường thẳng song song với a, không phải duy nhất một.
?54 Cho hai mặt phẳng (P) và (Q) song song với nhau. Mệnh đề nào sau đây sai?
- Mọi đường thẳng đi qua điểm A ∈ (P) và song song với (Q) đều nằm trong (P).
- Nếu đường thẳng Δ cắt (P) thì Δ cũng cắt (Q).
+ Nếu đường thẳng d ⊂ (P) và d' ⊂ (Q) thì d /&#47; d'.
- Nếu đường thẳng a ⊂ (Q) thì a /&#47; (P).
> d và d' không có điểm chung nhưng vẫn có thể chéo nhau.
?55 Cho hình hộp ABCD.A'B'C'D'. Mặt phẳng (A'BD) song song với mặt phẳng nào trong các mặt phẳng sau đây? [hinh:t41]
- (AB'D').
- (BCD').
+ (CB'D').
- (ACC').
> BD /&#47; B'D' và A'B /&#47; CD' nên (A'BD) /&#47; (CB'D').

??5 Cho hình chóp S.ABEF có đáy là hình chữ nhật tâm O. Gọi N, G lần lượt là trung điểm của SA, SB. Xét tính đúng sai của các khẳng định sau: [hinh:d5]
Đ OF và AB cắt nhau. :: Đường thẳng OF chính là BF, cắt AB tại B.
Đ NG và AB song song. :: NG là đường trung bình của tam giác SAB.
S SB và AF song song. :: Hai đường này chéo nhau.
S Giao điểm của SA và mặt phẳng (GEF) là giao điểm giữa SA và EF. :: SA và EF chéo nhau. Vì NG /&#47; AB /&#47; EF nên giao điểm là N.
??6 Cho hình chóp S.ABEF có đáy là hình thoi tâm O. Gọi P là điểm tuỳ ý thuộc cạnh SA không trùng với S và A. Gọi K, G là các điểm lần lượt thuộc AB, BE sao cho BK = 3KA, BG = [[3|4]]BE. Xét tính đúng sai của các khẳng định sau: [hinh:d5]
S Giao tuyến của (SKG) và (SAF) là đường thẳng qua SH với H = KG ∩ BF. :: H phải là giao điểm của KG với AF, không phải với BF.
Đ KG và AF cắt nhau. :: [[BK|BA]] = [[BG|BE]] = [[3|4]] nên KG /&#47; AE. AE cắt AF nên KG cũng cắt AF.
S Giao điểm của AF và (PKG) là điểm J với J = AF ∩ PK. :: AF và PK chéo nhau. Đúng ra J = AF ∩ KG.
Đ Giao tuyến của (SAF) và (SBE) là đường thẳng qua S và song song với AF. :: Vì AF /&#47; BE.
??7 Cho hình chóp S.ABCD có đáy là hình thang đáy lớn AB. Gọi G, J, N lần lượt là trung điểm của AD, BC, SB. Gọi O = AC ∩ BD. Xét tính đúng sai của các khẳng định sau: [hinh:t50]
S Giao tuyến của mặt phẳng (GJN) với mặt phẳng (SBC) là SJ. :: J và N là hai điểm chung nên giao tuyến là JN.
Đ Giao tuyến của mặt phẳng (SAB) và (SCD) là Sx thoả mãn điều kiện song song với AB. :: Vì AB /&#47; CD.
Đ Giao tuyến của mặt phẳng (SAB) và (GJN) là NI với I là trung điểm của SA. :: GJ /&#47; AB nên giao tuyến qua N song song với AB, đi qua trung điểm SA.
S Điểm O thuộc mặt phẳng (GJN). :: (GJN) cắt đáy theo GJ. Vì AB > CD nên O nằm gần CD hơn, không thuộc GJ.
??8 Cho hình chóp S.ABCD có đáy là hình chữ nhật tâm O. Gọi P, L lần lượt là các trung điểm của AB, CD và M, K lần lượt là trọng tâm các tam giác SAB, SCD. Xét tính đúng sai của các khẳng định sau: [hinh:t40]
Đ AD /&#47; PL. :: PL nối trung điểm hai cạnh đối của hình chữ nhật.
Đ MK /&#47; (ABCD). :: [[SM|SP]] = [[SK|SL]] = [[2|3]] nên MK /&#47; PL.
Đ M ∉ (SAC). :: M thuộc SP mà P không thuộc AC.
Đ Giao điểm của PC và (SAD) là giao điểm của PC và AD. :: PC và AD cùng nằm trong đáy và cắt nhau.
??9 Cho hình chóp S.BCEF có đáy là hình thoi tâm I. Gọi N, H lần lượt là các trung điểm của BC, EF và G, L lần lượt là trọng tâm các tam giác SBC, SEF. Xét tính đúng sai của các khẳng định sau: [hinh:d9]
Đ CL và NH chéo nhau. :: CL chỉ gặp đáy tại C, mà C không thuộc NH.
S CG /&#47; (SEF). :: CG đi qua trung điểm SB, kéo dài sẽ cắt (SEF).
Đ CL ⊂ (SCH). :: L thuộc SH.
Đ (GCE) ∩ (SBF) = MP với M, P lần lượt là trung điểm của SB, SF. :: CG đi qua M. CE /&#47; BF nên giao tuyến qua M song song với BF, đi qua P.
??10 Cho hình lăng trụ ABC.A'B'C'. Gọi K, I, P lần lượt là trọng tâm các tam giác ABC, A'B'C', ACC'. Xét tính đúng sai của các khẳng định sau: [hinh:t51]
Đ (AKC) /&#47; (A'IB'). :: Đó chính là hai mặt đáy.
S Hai đáy của hình lăng trụ là các tam giác đều. :: Đề không cho điều này.
Đ A'K ⊂ (AA'I). :: KI /&#47; AA' nên K thuộc (AA'I).
S Đường thẳng KI cắt mặt phẳng (A'B'B). :: KI /&#47; AA' nên KI song song với (A'B'B).
??11 Cho hình hộp ABCD.A'B'C'D' có đường chéo AC' = 12 cm. Xét tính đúng sai của các khẳng định sau: [hinh:t41]
S (ABB'A') /&#47; (BCC'B'). :: Hai mặt này cắt nhau theo BB'.
S (AB'D') /&#47; (A'BD). :: AB' và A'B cắt nhau nên hai mặt phẳng cắt nhau.
Đ Đường thẳng AC' cắt mặt phẳng (A'BD) tại I với AI = 4 cm. :: (A'BD) cắt AC' tại điểm cách A một đoạn bằng [[1|3]]AC'.
S Giao tuyến của (ACC'A') và (A'B'C'D') là đường thẳng B'D'. :: Giao tuyến là A'C'.

?~3 Cho hình chóp S.ABCD có đáy ABCD là hình thang với đáy lớn AB thoả mãn AB = 2CD. Gọi M là trung điểm của cạnh SA và I là giao điểm của AC và BD. // a) Tìm giao tuyến của hai mặt phẳng (SAC) và (SBD); tìm giao điểm của đường thẳng MC với mặt phẳng (SBD). // b) Gọi E là trung điểm của cạnh AB. Chứng minh rằng đường thẳng DE song song với mặt phẳng (SBC).
* a) S là điểm chung. I ∈ AC, I ∈ BD nên I là điểm chung. Vậy (SAC) ∩ (SBD) = SI.
* a) Trong (SAC), gọi K = MC ∩ SI. Vì SI ⊂ (SBD) nên K = MC ∩ (SBD).
* b) EB = [[1|2]]AB = CD và EB /&#47; CD nên EBCD là hình bình hành.
* b) Suy ra DE /&#47; BC.
* b) BC ⊂ (SBC), DE ⊄ (SBC) nên DE /&#47; (SBC).
> Đừng quên ghi DE ⊄ (SBC), thiếu là dễ mất điểm.
?~5 Cho hình chóp S.ABCD có đáy ABCD là hình bình hành. Gọi G là trọng tâm tam giác SAD và M là điểm thuộc cạnh AB sao cho AM = [[1|3]]AB. Chứng minh rằng đường thẳng GM song song với mặt phẳng (SBC).
* Gọi I là trung điểm AD. G là trọng tâm tam giác SAD nên [[IG|IS]] = [[1|3]].
* Trong (ABCD), gọi K = IM ∩ BC. Vì AI /&#47; BK nên [[IM|MK]] = [[AM|MB]] = [[1|2]], suy ra [[IM|IK]] = [[1|3]].
* Tam giác ISK có [[IG|IS]] = [[IM|IK]] = [[1|3]] nên GM /&#47; SK (Thalès đảo).
* SK ⊂ (SBC), GM ⊄ (SBC) nên GM /&#47; (SBC).
> Mấu chốt là kéo dài IM cắt BC để có tam giác chứa cả G và M.

# Giới hạn
! Dãy phân thức: chia cả tử và mẫu cho luỹ thừa cao nhất. Bậc tử nhỏ hơn mẫu thì giới hạn 0.
! lim q<sup>n</sup> = 0 khi |q| < 1.
! Thay số được thì thay. Ra dạng [[0|0]] thì phân tích nhân tử hoặc nhân liên hợp.
! Khi x → ±∞, tỉ số hai đa thức cùng bậc bằng tỉ số hệ số cao nhất.
! Giới hạn tại x₀ tồn tại khi giới hạn trái bằng giới hạn phải.

?56 Cho hai dãy số (u<sub>n</sub>) và (v<sub>n</sub>) có lim u<sub>n</sub> = –1 và lim v<sub>n</sub> = –7. Tính giới hạn lim(u<sub>n</sub> + v<sub>n</sub>).
- –6.
- 6.
- 7.
+ –8.
> –1 + (–7) = –8.
?57 Cho hai dãy số (u<sub>n</sub>) và (v<sub>n</sub>) có lim u<sub>n</sub> = –4 và lim v<sub>n</sub> = –6. Tính giới hạn lim(<span class="lien">–[[2v<sub>n</sub> – 1|3u<sub>n</sub>]]</span>).
- <span class="lien">–[[1|2]]</span>.
+ <span class="lien">–[[13|12]]</span>.
- <span class="lien">–[[4|9]]</span>.
- <span class="lien">–[[145|18]]</span>.
> <span class="lien">–[[2·(–6) – 1|3·(–4)]]</span> = <span class="lien">–[[–13|–12]]</span> = <span class="lien">–[[13|12]]</span>.
?58 Cho hai dãy số không âm (u<sub>n</sub>) và (v<sub>n</sub>) với lim u<sub>n</sub> = 1 và lim v<sub>n</sub> = 5. Khi đó lim √(2u<sub>n</sub> + 4v<sub>n</sub>) bằng
- √23.
+ √22.
- 22.
- √14.
> √(2·1 + 4·5) = √22.
?59 Biết <span class="lim">lim<span>x → –5</span></span> f(x) = –2 và <span class="lim">lim<span>x → –5</span></span> g(x) = –3. Tính giới hạn <span class="lim">lim<span>x → –5</span></span> [f(x)g(x)].
+ 6.
- [[2|3]].
- –5.
- [[3|2]].
> (–2)·(–3) = 6.
?60 Tính giới hạn <span class="lim">lim<span>x → 5</span></span> [[–5x – 2|5x – 1]].
- +∞.
+ <span class="lien">–[[9|8]]</span>.
- [[31|8]].
- <span class="lien">–[[41|8]]</span>.
> Mẫu khác 0 nên thay thẳng: [[–27|24]] = <span class="lien">–[[9|8]]</span>.
?61 Tính giới hạn <span class="lim">lim<span>x → 4</span></span> [[–4x² – 6x + 88|9x – 36]].
- <span class="lien">–[[4|9]]</span>.
- [[1|9]].
- <span class="lien">–[[22|9]]</span>.
+ <span class="lien">–[[38|9]]</span>.
> Dạng [[0|0]]. Tử = –(x – 4)(4x + 22), mẫu = 9(x – 4). Rút gọn rồi thay: <span class="lien">–[[38|9]]</span>.
?62 Tính giới hạn <span class="lim">lim<span>x → –4</span></span> [[–2x – 8|–3x² + 3x + 60]].
- [[2|3]].
- <span class="lien">–[[83|27]]</span>.
- [[79|27]].
+ <span class="lien">–[[2|27]]</span>.
> Tử = –2(x + 4), mẫu = –3(x + 4)(x – 5). Còn [[2|3(x – 5)]] = [[2|3·(–9)]] = <span class="lien">–[[2|27]]</span>.
?63 Với a là một số thực bất kỳ, giới hạn <span class="lim">lim<span>x → 2</span></span> (x² + 4x + a) bằng
- 12.
- a + 4.
- 12 – a.
+ a + 12.
> 4 + 8 + a = a + 12.
?64 Tính giới hạn <span class="lim">lim<span>x → –∞</span></span> [[3x² + 2x + 6|–4x² + x + 5]].
+ <span class="lien">–[[3|4]]</span>.
- <span class="lien">–[[4|3]]</span>.
- [[6|5]].
- <span class="lien">–[[3|2]]</span>.
> Cùng bậc 2: tỉ số hệ số cao nhất là <span class="lien">–[[3|4]]</span>.
?65 Tính giới hạn <span class="lim">lim<span>x → +∞</span></span> (x² – 2x + 1).
- 1.
- 2.
- –∞.
+ +∞.
> x² chi phối, hệ số dương nên ra +∞.

??12 Cho hai dãy số (u<sub>n</sub>) và (v<sub>n</sub>) có u<sub>n</sub> = –4n² + 4n – 5, v<sub>n</sub> = –3n² – 2n – 5. Xét tính đúng sai của các khẳng định sau.
Đ lim [[u<sub>n</sub>|v<sub>n</sub>]] = [[4|3]]. :: [[–4|–3]] = [[4|3]].
S lim [[u<sub>n</sub>|(v<sub>n</sub>)²]] = <span class="lien">–[[4|9]]</span>. :: Tử bậc 2, mẫu bậc 4 nên giới hạn bằng 0.
S lim [[u<sub>n</sub>|v<sub>n</sub> + 2n²]] = [[2|3]]. :: Mẫu còn –n² nên giới hạn bằng 4.
Đ Với m = 6 thì lim [[u<sub>n</sub> + mn² + 4|v<sub>n</sub> – 1]] = <span class="lien">–[[2|3]]</span>. :: Tử còn 2n², mẫu –3n².
??13 Xét tính đúng sai của các khẳng định sau.
S lim (16n⁵) = –16. :: Giới hạn là +∞.
S lim (<span class="lien">–[[7|8]]</span>)<sup>n</sup> = [[7|8]]. :: |q| < 1 nên giới hạn bằng 0.
S lim [[n + 1|–5n² – 8n + 6]] = [[1|6]]. :: Bậc tử nhỏ hơn bậc mẫu nên bằng 0.
S lim [[–3·10<sup>n</sup> + 4<sup>n</sup>|3·10<sup>n</sup> + 6<sup>n</sup>]] = 1. :: Chia cho 10<sup>n</sup> được –1.
??14 Cho hàm số f(x) = <span class="he"><span>–8x – 1 khi x ≥ 5</span><span>4x² + 8x + 8 khi x < 5</span></span>. Xét tính đúng sai của các khẳng định sau.
S Giới hạn <span class="lim">lim<span>x → 8</span></span> f(x) = 328. :: 8 ≥ 5 nên dùng –8x – 1 = –65.
S Giới hạn <span class="lim">lim<span>x → –1</span></span> f(x) = 7. :: 4 – 8 + 8 = 4.
Đ Giới hạn <span class="lim">lim<span>x → 5⁺</span></span> f(x) = –41. :: –8·5 – 1 = –41.
Đ Hàm số không tồn tại giới hạn tại 5. :: Bên trái là 100 + 40 + 8 = 148, khác –41.
??15 Cho hàm số f(x) = [[x² – 2x – 8|16 – 4x]]. Xét tính đúng sai của các khẳng định sau:
S <span class="lim">lim<span>x → 6</span></span> [[x² – 2x – 8|16 – 4x]] = 0. :: [[16|–8]] = –2.
Đ <span class="lim">lim<span>x → 4</span></span> [[x² – 2x – 8|16 – 4x]] = <span class="lien">–[[3|2]]</span>. :: Rút gọn còn <span class="lien">–[[x + 2|4]]</span>, thay x = 4.
S <span class="lim">lim<span>x → +∞</span></span> [[x² – 2x – 8|16 – 4x]] = +∞. :: <span class="lien">–[[x + 2|4]]</span> tiến tới –∞.
Đ Biết <span class="lim">lim<span>x → 2</span></span> ( [[x² – 2x – 8|16 – 4x]] – a) = 2. Khi đó a + 2 = –1. :: –1 – a = 2 nên a = –3, a + 2 = –1.

?~8 Tính giới hạn: // a) L = <span class="lim">lim<span>x → 3</span></span> [[√(x + 1) – 2|x² – 9]] // b) M = <span class="lim">lim<span>x → 1</span></span> [[x³ – 3x + 2|x² – 1]]
* a) Nhân liên hợp: tử thành (x + 1) – 4 = x – 3.
* a) L = <span class="lim">lim<span>x → 3</span></span> [[1|(x + 3)(√(x + 1) + 2)]].
* a) L = [[1|6·4]] = [[1|24]].
* b) x³ – 3x + 2 = (x – 1)²(x + 2); x² – 1 = (x – 1)(x + 1).
* b) M = <span class="lim">lim<span>x → 1</span></span> [[(x – 1)(x + 2)|x + 1]] = 0.
> Còn chữ x thì phải viết "lim", bỏ sớm là bị trừ điểm.

# Hàm số liên tục
! f liên tục tại x₀ khi <span class="lim">lim<span>x → x₀</span></span> f(x) = f(x₀).
! Đa thức liên tục trên ℝ. Phân thức, căn thức liên tục trên tập xác định.
! Hàm cho bởi nhiều công thức: xét giới hạn trái, giới hạn phải và giá trị tại điểm nối.
! f liên tục trên [a; b] và f(a).f(b) < 0 thì phương trình f(x) = 0 có ít nhất một nghiệm thuộc (a; b).

?66 Cho hàm số y = f(x) xác định trên D và 4 ∈ D. Hàm số y = f(x) liên tục tại x = 4 khi
- <span class="lim">lim<span>x → 4</span></span> f(4) = f(x).
+ <span class="lim">lim<span>x → 4</span></span> f(x) = f(4).
- <span class="lim">lim<span>x → 4</span></span> f(x) = +∞.
- <span class="lim">lim<span>x → –∞</span></span> f(x) = f(4).
> Đúng định nghĩa: giới hạn bằng giá trị.
?67 Cho hàm số y = √(–x – 7). Tìm khẳng định đúng.
+ Hàm số liên tục tại điểm x = –10.
- Hàm số gián đoạn tại điểm x = –19.
- Hàm số liên tục tại điểm x = 3.
- Hàm số liên tục tại điểm x = –4.
> Tập xác định là x ≤ –7. –10 và –19 đều nằm trong đó nên hàm liên tục tại cả hai, 3 và –4 thì nằm ngoài.
?68 Cho hàm số y = [[4x + 6|x – 5]]. Hàm số gián đoạn tại điểm nào sau đây?
+ x = 5.
- x = 16.
- x = 8.
- x = –10.
> Mẫu bằng 0 tại x = 5.
?69 Cho hàm số y = [[4x – 1|–3x² + 21x – 18]]. Hàm số gián đoạn tại điểm nào sau đây?
+ x = 1.
- x = 4.
- x = 9.
- x = 5.
> Mẫu bằng 0 khi x = 1 hoặc x = 6.
?70 Hàm số nào sau đây gián đoạn tại điểm x = 3?
- y = 5x² + 3x + 1.
- y = [[4x – 1|x² + 1]].
+ y = [[5x + 5|3 – x]].
- y = [[2 – x|–x – 3]].
> 3 – x = 0 tại x = 3. Còn –x – 3 = 0 tại x = –3, dễ nhìn nhầm.
?71 Hàm số nào sau đây không liên tục tại x = 2?
- y = |x – 2|.
+ y = [[3|(x – 2)²]].
- y = [[x|x + 5]].
- y = x + 3.
> Không xác định tại x = 2 thì không liên tục tại đó.
?72 Cho hàm số y = f(x) có đồ thị như hình vẽ. Hàm số gián đoạn tại điểm x₀ bằng [hinh:t72]
- 3.
- 4.
- 1.
+ 2.
> Đồ thị bị đứt tại x = 2.
?73 Cho hàm số f(x) = <span class="he"><span>x² – 3x – 3 khi x ≥ –4</span><span>5 – 4x khi x < –4</span></span>. Tìm khẳng định đúng.
- Hàm số liên tục tại mọi x ∈ ℝ.
- Hàm số liên tục tại x = –4.
+ Hàm số không liên tục tại x = –4.
- Hàm số không liên tục tại x = –3.
> Bên phải: 16 + 12 – 3 = 25. Bên trái: 5 + 16 = 21. Khác nhau nên gián đoạn tại –4.

??16 Cho hàm số f(x) = <span class="he"><span>[[x² – 5x – 6|2x + 2]] khi x ≠ –1</span><span>–2mx – 1 khi x = –1</span></span>. Xét tính đúng sai của các khẳng định sau:
S Tập xác định của hàm số là ℝ\{–1}. :: Tại x = –1 đã có công thức riêng nên tập xác định là ℝ.
S <span class="lim">lim<span>x → –1</span></span> f(x) = <span class="lien">–[[3|2]]</span>. :: Rút gọn còn [[x – 6|2]], thay –1 được <span class="lien">–[[7|2]]</span>.
S f(–1) = 2m. :: f(–1) = 2m – 1.
Đ Hàm số liên tục trên ℝ khi m = <span class="lien">–[[5|4]]</span>. :: 2m – 1 = <span class="lien">–[[7|2]]</span> nên m = <span class="lien">–[[5|4]]</span>.
??17 Cho hàm số f(x) = <span class="he"><span>4x² – 3 khi x ≥ –1</span><span>(–3m – 2)x² + x khi x < –1</span></span>. Xét tính đúng sai của các khẳng định sau:
S f(–1) = 6. :: f(–1) = 4 – 3 = 1.
Đ <span class="lim">lim<span>x → 0</span></span> f(x) = –3. :: 0 ≥ –1 nên dùng 4x² – 3.
S <span class="lim">lim<span>x → –1⁺</span></span> f(x) = –3m – 3. :: Đó là giới hạn trái. Giới hạn phải bằng 1.
S Hàm số f(x) liên tục với mọi x ∈ ℝ khi m = <span class="lien">–[[1|3]]</span>. :: –3m – 3 = 1 nên m = <span class="lien">–[[4|3]]</span>.
??18 Cho hàm số y = f(x) = <span class="he"><span>[[x² – 225|x – 15]] khi x ≠ 15</span><span>3m + 21 khi x = 15</span></span> (m là tham số). Xét tính đúng sai của các khẳng định sau:
Đ Tập xác định của hàm số là D = ℝ. :: Tại x = 15 đã có giá trị riêng.
S <span class="lim">lim<span>x → 15</span></span> f(x) = 15. :: Rút gọn còn x + 15 nên giới hạn là 30.
S Hàm số không liên tục tại x = 12 với mọi m. :: Quanh x = 12 hàm bằng x + 15 nên liên tục.
S Hàm số liên tục trên ℝ khi m = 4. :: 3m + 21 = 30 nên m = 3.

?=13 Tìm giá trị của tham số m để hàm số f(x) = <span class="he"><span>[[–2x² – 2x + 24|–2x – 8]] khi x ≠ –4</span><span>–3mx – 4 khi x = –4</span></span> liên tục tại x = –4 (kết quả làm tròn đến hàng phần mười).
= -0,3 | -0,25 | –0,3 | –0,25
> Rút gọn: x – 3, giới hạn bằng –7. f(–4) = 12m – 4 = –7 nên m = –0,25, làm tròn thành –0,3.
?=14 Cho hàm số f(x) = <span class="he"><span>4 khi x ≥ –1</span><span>(m + 4)x² – 3 khi x < –1</span></span>. Tìm giá trị của tham số m để hàm số liên tục tại x = –1.
= 3
> (m + 4) – 3 = 4 nên m = 3.
?=15 Cho hàm số f(x) = <span class="he"><span>4x³ – 2x + 1 khi x ≥ –2</span><span>(4m + 2)x² + 3 khi x < –2</span></span>. Tìm giá trị của tham số m để hàm số liên tục tại mọi x ∈ ℝ (kết quả làm tròn đến hàng phần mười).
= -2,4 | -2,375 | –2,4 | –2,375
> f(–2) = –32 + 4 + 1 = –27. Bên trái: 4(4m + 2) + 3 = 16m + 11 = –27 nên m = –2,375 ≈ –2,4.
?=16 Một hãng taxi đưa ra giá cước dựa trên quãng đường di chuyển cho bởi hàm T(x) (đồng) khi đi quãng đường x (km) như sau: T(x) = <span class="he"><span>15000 khi 0 < x ≤ 1</span><span>a + (x – 1)·13000 khi 1 < x ≤ 15</span><span>b + (x – 15)·11000 khi x > 15</span></span>. Biết rằng tiền cước được cho bởi hàm liên tục, khi đó [[b|a]] bằng bao nhiêu? (làm tròn kết quả đến hàng phần mười)
= 13,1
> Tại x = 1: a = 15000. Tại x = 15: b = 15000 + 14·13000 = 197000. [[b|a]] ≈ 13,1.
?=17 Cho hàm số f(x) = <span class="he"><span>2ax² + 4bx + 6 khi x ≤ 1</span><span>3ax + 2b khi x > 1</span></span> liên tục trên ℝ. Tính giá trị của biểu thức P = a – 2b.
= 6
> Tại x = 1: 2a + 4b + 6 = 3a + 2b nên a – 2b = 6.
?=18 Khi nung nóng một lò nung, nhiệt độ tăng từ 20 °C, mỗi phút tăng 6 °C trong 50 phút, sau đó giảm mỗi phút 2 °C trong 40 phút. Hàm số biểu thị nhiệt độ (độ C) theo thời gian t (phút) có dạng T(t) = <span class="he"><span>20 + 6t khi 0 ≤ t ≤ 50</span><span>a – 2t khi 50 < t ≤ 90</span></span>. Biết rằng quá trình tăng giảm nhiệt độ diễn ra liên tục. Khi đó giá trị của a bằng bao nhiêu?
= 420
> Tại t = 50: 20 + 300 = a – 100 nên a = 420.

?~9 Chứng minh rằng phương trình x⁵ – 3x² + 1 = 0 có ít nhất hai nghiệm phân biệt thuộc khoảng (0; 2).
* Đặt f(x) = x⁵ – 3x² + 1. f là đa thức nên liên tục trên ℝ, do đó liên tục trên [0; 1] và [1; 2].
* f(0) = 1; f(1) = –1; f(2) = 21.
* f(0).f(1) < 0 nên có ít nhất một nghiệm thuộc (0; 1).
* f(1).f(2) < 0 nên có ít nhất một nghiệm thuộc (1; 2).
* Hai khoảng không giao nhau nên có ít nhất hai nghiệm phân biệt thuộc (0; 2).
> Câu "f liên tục" bắt buộc phải có.
?~10 Chứng minh rằng phương trình x⁵ – 5x³ + 4x – 1 = 0 luôn có ít nhất ba nghiệm thực phân biệt thuộc khoảng (–2; 2).
* Đặt f(x) = x⁵ – 5x³ + 4x – 1, là đa thức nên liên tục trên ℝ.
* f(–2) = –1; f(–1,5) ≈ 2,28 > 0; f(0) = –1; f(0,5) ≈ 0,41 > 0.
* f(–2).f(–1,5) < 0 nên có nghiệm thuộc (–2; –1,5).
* f(–1,5).f(0) < 0 nên có nghiệm thuộc (–1,5; 0).
* f(0).f(0,5) < 0 nên có nghiệm thuộc (0; 0,5). Ba khoảng rời nhau nên có ít nhất ba nghiệm phân biệt.
> Các số nguyên –2, –1, 0, 1, 2 đều cho f = –1, nên phải thử thêm –1,5 và 0,5 mới thấy đổi dấu.
`);
