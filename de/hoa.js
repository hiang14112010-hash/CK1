HINH.acetic = () => '<svg class="dothi" style="max-width:240px" viewBox="0 0 240 130" role="img" aria-label="Công thức cấu tạo của acetic acid: nhóm CH3 nối với C, C nối đôi với O và nối đơn với OH"><path d="M34 68H56M74 68H106M65 28V56M65 80V104M120 58L143 35M126 63L149 40M122 77L143 97M168 106H190"/><g text-anchor="middle" font-size="18"><text x="24" y="74">H</text><text x="65" y="74">C</text><text x="65" y="22">H</text><text x="65" y="122">H</text><text x="114" y="74">C</text><text x="157" y="36">O</text><text x="156" y="112">O</text><text x="200" y="112">H</text></g></svg>';
themMon({
  id: 'hoa', ten: 'Hoá học', lop: '11', mau: '#b4511a', dam: '#7a3410',
  thi: { tn: [12, 3], ds: [2, 2], ngan: [4, 2], tl: [3, 3] }
}, String.raw`
# Cân bằng hoá học
! K<sub>C</sub> = [nồng độ sản phẩm] chia [nồng độ chất đầu], mỗi nồng độ mũ hệ số của nó.
! K<sub>P</sub> viết giống hệt, thay nồng độ bằng áp suất riêng phần. Luôn là tích, không cộng trừ.
! Le Chatelier: tác động gì thì cân bằng chuyển dịch theo chiều làm giảm tác động đó.
! Tăng nhiệt độ: theo chiều thu nhiệt. ΔH < 0 thì nghịch, ΔH > 0 thì thuận.
! Tăng áp suất: theo chiều giảm số mol khí. Số mol khí hai vế bằng nhau thì không đổi.
! Xúc tác không làm chuyển dịch cân bằng, chỉ giúp đạt cân bằng nhanh hơn.

?1 Cho phản ứng thuận nghịch ở trạng thái cân bằng: N₂(g) + 3H₂(g) ⇌ 2NH₃(g). Công thức biểu diễn hằng số cân bằng theo nồng độ K<sub>C</sub> là
- K<sub>C</sub> = [[[NH₃] | [N₂][H₂] ]]
+ K<sub>C</sub> = [[[NH₃]² | [N₂][H₂]³ ]]
- K<sub>C</sub> = [[[N₂][H₂]³ | [NH₃]² ]]
- K<sub>C</sub> = [NH₃]²[N₂][H₂]³
> Sản phẩm trên tử, chất đầu dưới mẫu, số mũ là hệ số: NH₃ mũ 2, H₂ mũ 3.
?2 Xét phản ứng thuận nghịch: SO₂(g) + NO₂(g) ⇌ SO₃(g) + NO(g). Hằng số cân bằng theo áp suất K<sub>P</sub> được viết là
- K<sub>P</sub> = [[p<sub>SO₃</sub>·p<sub>NO</sub>|p<sub>SO₂</sub> + p<sub>NO₂</sub>]]
+ K<sub>P</sub> = [[p<sub>SO₃</sub>·p<sub>NO</sub>|p<sub>SO₂</sub>·p<sub>NO₂</sub>]]
- K<sub>P</sub> = p<sub>SO₃</sub> + p<sub>NO</sub> – p<sub>SO₂</sub> – p<sub>NO₂</sub>
- K<sub>P</sub> = [[p<sub>SO₂</sub>·p<sub>NO₂</sub>|p<sub>SO₃</sub>·p<sub>NO</sub>]]
> Tích áp suất sản phẩm chia tích áp suất chất đầu. Thấy dấu cộng, dấu trừ là loại.

?~P4.1 Cho các cân bằng hoá học sau trong bình kín: // a) N₂(g) + 3H₂(g) ⇌ 2NH₃(g), Δ<sub>r</sub>H°<sub>298</sub> < 0 // b) H₂(g) + I₂(g) ⇌ 2HI(g), Δ<sub>r</sub>H°<sub>298</sub> > 0 // c) 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), Δ<sub>r</sub>H°<sub>298</sub> < 0 // d) PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), Δ<sub>r</sub>H°<sub>298</sub> > 0 // Cân bằng trên sẽ chuyển dịch theo chiều nào (thuận, nghịch hay không chuyển dịch) khi: (1) tăng nhiệt độ; (2) giảm nồng độ khí O₂; (3) tăng áp suất của hệ; (4) thêm xúc tác V₂O₅?
* (1) Tăng nhiệt độ, chuyển theo chiều thu nhiệt: a nghịch, b thuận, c nghịch, d thuận.
* (2) Giảm nồng độ O₂: c nghịch (chiều tạo thêm O₂). a, b, d không có O₂ nên không chuyển dịch.
* (3) Tăng áp suất, chuyển theo chiều giảm số mol khí: a thuận (4 về 2), c thuận (3 về 2), d nghịch (2 về 1).
* (3) b không chuyển dịch vì hai vế đều 2 mol khí.
* (4) Thêm V₂O₅: cả bốn cân bằng đều không chuyển dịch.
> Làm lần lượt từng tác động cho cả 4 cân bằng thì ít sót. Nhớ viết lí do, không chỉ viết chiều.

# Sự điện li và pH
! Điện li mạnh: acid mạnh, base mạnh, hầu hết muối tan. Viết mũi tên một chiều →.
! Điện li yếu: acid yếu (HF, HClO, CH₃COOH), base yếu, nước. Viết ⇌.
! Brønsted – Lowry: acid cho H⁺, base nhận H⁺, lưỡng tính vừa cho vừa nhận.
! pH = –lg[H⁺]; [H⁺][OH⁻] = 10⁻¹⁴ nên pH = 14 + lg[OH⁻].
! H₂SO₄ cho 2H⁺, Ba(OH)₂ cho 2OH⁻: nhớ nhân đôi nồng độ.

?=2a Tính pH của dung dịch HCl 0,01 M.
= 2
> [H⁺] = 0,01 = 10⁻² M nên pH = 2.
@ Đề cương (phần 3, câu 2) chỉ nêu dạng, không cho số. Số trong câu này là tự đặt để luyện.
?=2b Tính pH của dung dịch H₂SO₄ 0,005 M (coi điện li hoàn toàn).
= 2
> [H⁺] = 2·0,005 = 0,01 M nên pH = 2.
@ Số trong câu này là tự đặt để luyện, đề cương chỉ nêu dạng.
?=2c Tính pH của dung dịch NaOH 0,01 M (ở 25 °C).
= 12
> [OH⁻] = 10⁻² M nên pH = 14 – 2 = 12.
@ Số trong câu này là tự đặt để luyện, đề cương chỉ nêu dạng.
?=2d Tính pH của dung dịch Ba(OH)₂ 0,005 M (ở 25 °C, coi điện li hoàn toàn).
= 12
> [OH⁻] = 2·0,005 = 0,01 M nên pH = 14 – 2 = 12.
@ Số trong câu này là tự đặt để luyện, đề cương chỉ nêu dạng.
?=4a Trộn 100 ml dung dịch HCl 0,01 M với 100 ml dung dịch H₂SO₄ 0,005 M. Tính pH của dung dịch thu được.
= 2
> n(H⁺) = 0,001 + 2·0,0005 = 0,002 mol. Thể tích 0,2 lít nên [H⁺] = 0,01 M, pH = 2.
@ Đề cương (phần 1, câu 4) chỉ nêu dạng, số trong câu này là tự đặt để luyện.
?=4b Trộn 100 ml dung dịch NaOH 0,01 M với 100 ml dung dịch Ba(OH)₂ 0,005 M (ở 25 °C). Tính pH của dung dịch thu được.
= 12
> n(OH⁻) = 0,001 + 2·0,0005 = 0,002 mol. [OH⁻] = 0,002/0,2 = 0,01 M nên pH = 12.
@ Đề cương chỉ nêu dạng, số trong câu này là tự đặt để luyện.
?=4c Trộn 100 ml dung dịch HCl 0,1 M với 100 ml dung dịch NaOH 0,08 M. Tính pH của dung dịch thu được.
= 2
> n(H⁺) = 0,01; n(OH⁻) = 0,008 nên dư 0,002 mol H⁺. [H⁺] = 0,002/0,2 = 0,01 M, pH = 2.
@ Đề cương chỉ nêu dạng, số trong câu này là tự đặt để luyện.

?~P1.4 Nêu cách tính pH của dung dịch đơn acid, đơn base, và khi trộn acid với acid, base với base, acid với base.
* Đơn acid mạnh: tính [H⁺] rồi pH = –lg[H⁺].
* Đơn base mạnh: tính [OH⁻] rồi pH = 14 + lg[OH⁻].
* Trộn acid với acid: cộng số mol H⁺, chia cho tổng thể tích, rồi tính pH.
* Trộn base với base: cộng số mol OH⁻, chia cho tổng thể tích, rồi pH = 14 + lg[OH⁻].
* Trộn acid với base: H⁺ + OH⁻ → H₂O. Xem ion nào dư, lấy số mol dư chia tổng thể tích rồi tính pH. Vừa đủ thì pH = 7.
> Lỗi hay gặp: quên nhân 2 với H₂SO₄, Ba(OH)₂ và quên cộng thể tích sau khi trộn.
?~P1.5 Theo thuyết Brønsted – Lowry, ion nào sau đây có tính acid, base, lưỡng tính: CO₃²⁻; HCO₃⁻; NH₄⁺; Cl⁻; NO₃⁻; Al³⁺; S²⁻?
* Acid: NH₄⁺, Al³⁺.
* Base: CO₃²⁻, S²⁻.
* Lưỡng tính: HCO₃⁻.
* Trung tính: Cl⁻, NO₃⁻.
> Mẹo: gốc acid yếu là base (CO₃²⁻, S²⁻), gốc acid mạnh là trung tính (Cl⁻, NO₃⁻), gốc acid yếu còn H là lưỡng tính.
?~P1.10 Chất nào sau đây thuộc loại chất điện li yếu? Điện li mạnh? Viết phương trình điện li. // NaCl, HF, HNO₃, HClO, NaHCO₃, CH₃COOH, H₂O, NH₄Cl, NaOH, HCl, KOH.
* Điện li yếu: HF, HClO, CH₃COOH, H₂O.
* Điện li mạnh: NaCl, HNO₃, NaHCO₃, NH₄Cl, NaOH, HCl, KOH.
* Yếu, dùng ⇌: HF ⇌ H⁺ + F⁻; HClO ⇌ H⁺ + ClO⁻; CH₃COOH ⇌ CH₃COO⁻ + H⁺; H₂O ⇌ H⁺ + OH⁻.
* Muối, dùng →: NaCl → Na⁺ + Cl⁻; NaHCO₃ → Na⁺ + HCO₃⁻; NH₄Cl → NH₄⁺ + Cl⁻.
* Acid và base mạnh, dùng →: HNO₃ → H⁺ + NO₃⁻; HCl → H⁺ + Cl⁻; NaOH → Na⁺ + OH⁻; KOH → K⁺ + OH⁻.
> NaHCO₃ là muối tan nên điện li mạnh, dù gốc HCO₃⁻ là của acid yếu.
?~P4.3 Nabica là một loại thuốc có thành phần chính là NaHCO₃, được dùng để trung hoà bớt lượng acid HCl dư trong dạ dày. // a) Viết phương trình hoá học của phản ứng trung hoà trên. // b) Giả thiết nồng độ dung dịch HCl trong dạ dày là 0,035 M, tính thể tích dung dịch HCl được trung hoà khi bệnh nhân uống 0,588 g bột NaHCO₃.
* a) NaHCO₃ + HCl → NaCl + CO₂ + H₂O.
* b) n(NaHCO₃) = [[0,588|84]] = 0,007 mol.
* b) Tỉ lệ 1 : 1 nên n(HCl) = 0,007 mol.
* b) V = [[0,007|0,035]] = 0,2 lít = 200 ml.
> M(NaHCO₃) = 23 + 1 + 12 + 48 = 84.

# Nitrogen và hợp chất
! NH₃: tính base yếu (N còn cặp electron chưa liên kết) và tính khử (N có số oxi hoá –3).
! HNO₃ loãng thường tạo NO, HNO₃ đặc tạo NO₂. Fe lên Fe³⁺ khi HNO₃ dư.
! Al, Fe bị thụ động trong HNO₃ đặc nguội và H₂SO₄ đặc nguội.
! NH₃ dư: Al(OH)₃ không tan, Cu(OH)₂ tan do tạo phức.

?=P3.10 Cho 11 gam hỗn hợp Al và Fe vào dung dịch HNO₃ loãng, dư thì có 6,72 lít khí NO bay ra (đktc). Khối lượng Al trong hỗn hợp là bao nhiêu gam?
= 5,4 | 5,4 g | 5,4 gam
> n(NO) = 0,3 mol. Hệ: 27x + 56y = 11 và 3x + 3y = 3·0,3 (bảo toàn electron). Giải ra x = 0,2; y = 0,1. m(Al) = 0,2·27 = 5,4 g.
?=P4.4 Dung dịch X chứa các ion: Al³⁺, Cu²⁺, SO₄²⁻ và NO₃⁻. Để kết tủa hết ion SO₄²⁻ có trong 250 ml dung dịch X cần 50 ml dung dịch BaCl₂ 1 M. Cho 500 ml dung dịch X tác dụng với dung dịch NH₃ dư thì được 7,8 gam kết tủa. Cô cạn 500 ml dung dịch X được 37,3 gam hỗn hợp muối khan. Nồng độ mol/l của NO₃⁻ là x M. Xác định giá trị x.
= 0,6 | 0,6 M
> Tính cho 500 ml: n(SO₄²⁻) = 2·0,05 = 0,1. Kết tủa chỉ có Al(OH)₃ nên n(Al³⁺) = 7,8/78 = 0,1. Gọi n(Cu²⁺) = a, n(NO₃⁻) = b. // Bảo toàn điện tích: 0,3 + 2a = 0,2 + b. Khối lượng: 2,7 + 64a + 9,6 + 62b = 37,3. // Giải ra a = 0,1; b = 0,3. x = 0,3/0,5 = 0,6 M.

?~P1.3 Tính chất hoá học của NH₃ là gì? Viết 3 phương trình minh hoạ cho mỗi tính chất đó.
* Tính base yếu, do N còn một cặp electron chưa liên kết nên nhận được H⁺.
* NH₃ + HCl → NH₄Cl
* 2NH₃ + H₂SO₄ → (NH₄)₂SO₄
* AlCl₃ + 3NH₃ + 3H₂O → Al(OH)₃↓ + 3NH₄Cl
* Tính khử, do N có số oxi hoá thấp nhất là –3.
* 4NH₃ + 3O₂ → 2N₂ + 6H₂O (nhiệt độ)
* 4NH₃ + 5O₂ → 4NO + 6H₂O (Pt, nhiệt độ cao)
* 2NH₃ + 3CuO → N₂ + 3Cu + 3H₂O (nhiệt độ)
> Nêu tính chất kèm lí do trước, rồi mới viết phương trình.
?~P3.1 Viết PTHH xảy ra khi cho Al, Fe, Cu tác dụng lần lượt với HNO₃ loãng tạo khí NO, HNO₃ đặc tạo khí NO₂. Xác định hệ số cân bằng của phản ứng.
* Al + 4HNO₃ (loãng) → Al(NO₃)₃ + NO + 2H₂O
* Fe + 4HNO₃ (loãng) → Fe(NO₃)₃ + NO + 2H₂O
* 3Cu + 8HNO₃ (loãng) → 3Cu(NO₃)₂ + 2NO + 4H₂O
* Al + 6HNO₃ (đặc, nóng) → Al(NO₃)₃ + 3NO₂ + 3H₂O
* Fe + 6HNO₃ (đặc, nóng) → Fe(NO₃)₃ + 3NO₂ + 3H₂O
* Cu + 4HNO₃ (đặc) → Cu(NO₃)₂ + 2NO₂ + 2H₂O
> Cân bằng electron: kim loại nhường 3 hoặc 2, N⁺⁵ về NO nhận 3, về NO₂ nhận 1. Al và Fe thụ động trong HNO₃ đặc nguội nên phải đun nóng.
?~P1.6 Hiện tượng mưa acid, hiện tượng phú dưỡng là gì? Nguyên nhân?
* Mưa acid: nước mưa có pH < 5,6.
* Nguyên nhân mưa acid: khí SO₂ và NO<sub>x</sub> từ đốt than, dầu, khí thải nhà máy, xe cộ, núi lửa. Chúng bị oxi hoá rồi tan vào nước mưa thành H₂SO₄ và HNO₃.
* Phú dưỡng: ao, hồ dư thừa chất dinh dưỡng (chứa N, P) làm tảo và thực vật phù du phát triển quá mức.
* Nguyên nhân phú dưỡng: nước thải sinh hoạt, chăn nuôi, công nghiệp và phân bón dư thừa trôi xuống ao, hồ.
* Hậu quả: mưa acid hại cây, đất, công trình. Phú dưỡng làm nước thiếu oxygen, cá tôm chết, nước ô nhiễm.
> Đề hỏi hai ý cho mỗi hiện tượng: là gì, do đâu. Hậu quả viết thêm nếu còn thời gian.

# Sulfur và hợp chất
! Sulfur: rắn, màu vàng, không tan trong nước, tan nhiều trong benzene, CS₂. Phân tử S₈ mạch vòng.
! SO₂: khí không màu, mùi xốc, độc, tan nhiều trong nước. Là oxide acid, vừa có tính khử vừa có tính oxi hoá.
! H₂SO₄ loãng tác dụng với kim loại đứng trước H, tạo muối hoá trị thấp và H₂.
! H₂SO₄ đặc không tạo H₂. Al, Fe, Cr bị thụ động trong H₂SO₄ đặc nguội.
! CaSO₄·2H₂O: thạch cao. CuSO₄: diệt nấm. Nhận biết SO₄²⁻ bằng Ba²⁺, tạo BaSO₄ trắng.

?7 Muối nào sau đây được dùng làm thạch cao xây dựng?
- Na₂SO₄
- CuSO₄·5H₂O
+ CaSO₄·2H₂O
- FeSO₄·7H₂O
> Thạch cao là muối calcium sulfate ngậm nước.
?8 Muối sulfate nào thường được dùng làm thuốc diệt nấm cho cây trồng?
+ CuSO₄
- BaSO₄
- MgSO₄
- K₂SO₄
> CuSO₄ pha với vôi thành dung dịch Bordeaux, dùng trừ nấm.
?9 Acid H₂SO₄ loãng tác dụng với Fe tạo thành sản phẩm gồm
- Fe₂(SO₄)₃ và H₂.
+ FeSO₄ và H₂.
- FeSO₄ và SO₂.
- Fe₂(SO₄)₃ và SO₂.
> Acid loãng: Fe chỉ lên hoá trị II và giải phóng H₂. Muối Fe(III) và SO₂ là của acid đặc, nóng.
?11 Acid H₂SO₄ loãng tác dụng với Mg tạo thành sản phẩm gồm
- Mg₂(SO₄)₃ và H₂.
+ MgSO₄ và H₂.
- MgSO₄ và SO₂, H₂O.
- Mg₂(SO₄)₃ và SO₂, H₂O.
> Mg chỉ có hoá trị II. Acid loãng tạo H₂, không tạo SO₂.
?12 Dung dịch H₂SO₄ loãng phản ứng được với tất cả các kim loại thuộc dãy nào sau đây?
- Cu, Na, Al.
- Ag, Zn, Mg.
+ Mg, Al, Zn.
- Au, Pt, Fe.
> Cu, Ag, Au, Pt đứng sau H nên không tác dụng với H₂SO₄ loãng.

??1 Trạng thái tự nhiên, tính chất vật lí của sulfur.
Đ Trong tự nhiên, sulfur tồn tại ở dạng hợp chất như: quặng pyrite (FeS₂), quặng gypsum (CaSO₄·2H₂O),… :: Ngoài ra còn có dạng đơn chất ở vùng núi lửa, suối nước nóng.
S Ở điều kiện thường, sulfur là chất rắn, màu vàng, tan tốt trong nước. :: Sulfur không tan trong nước.
Đ Ở dạng phân tử, sulfur gồm 8 nguyên tử liên kết cộng hoá trị với nhau tạo thành mạch vòng. :: Phân tử S₈.
Đ Sulfur tan nhiều trong các dung môi hữu cơ như: benzene, carbon disulfide (CS₂),… :: Phân tử không phân cực nên tan trong dung môi không phân cực.
??2 Tính chất vật lí và hoá học của khí sulfur dioxide (SO₂).
S SO₂ là chất khí không màu, mùi xốc, độc và ít tan trong nước. :: SO₂ tan nhiều trong nước. Ba ý đầu đều đúng, sai ở ý cuối.
Đ Sục khí SO₂ dư làm mất màu dung dịch nước bromine. :: SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr.
Đ Sục khí SO₂ vào dung dịch NaOH dư tạo ra muối trung hoà Na₂SO₃. :: SO₂ + 2NaOH → Na₂SO₃ + H₂O.
Đ SO₂ vừa có tính oxi hoá vừa có tính khử. :: S có số oxi hoá +4, là mức trung gian.
??3 Tính chất hoá học của khí sulfur dioxide (SO₂).
Đ Sulfur dioxide là chất khử khi tác dụng với chất oxi hoá mạnh như: NO₂, KMnO₄,… :: S từ +4 lên +6.
Đ Sulfur dioxide là chất oxi hoá khi tác dụng với chất khử mạnh như: H₂S, Mg,… :: S từ +4 xuống 0: SO₂ + 2H₂S → 3S + 2H₂O.
S SO₂ chỉ có tính oxi hoá. :: Có cả tính khử.
S SO₂ làm quỳ tím ẩm hoá xanh. :: SO₂ là oxide acid nên quỳ tím ẩm hoá đỏ.

?=P3.3 Xác định khối lượng sulfuric acid (tấn) thu được từ 1,6 tấn quặng pyrite chứa 40% tạp chất. Biết hiệu suất cả quá trình phản ứng là 80%. (Fe = 56, S = 32, O = 16, H = 1)
= 1,2544 | 1,25 | 1,254 | 1,3
> m(FeS₂) = 1,6·60% = 0,96 tấn. FeS₂ → 2H₂SO₄, tức 120 tấn cho 196 tấn. m = [[0,96·196|120]]·80% = 1,2544 tấn.

# Đại cương hoá hữu cơ
! Hữu cơ là hợp chất của carbon, trừ CO, CO₂, muối carbonate, cyanide, carbide,…
! Hydrocarbon chỉ có C và H. Dẫn xuất của hydrocarbon có thêm nguyên tố khác (O, N, halogen,…).
! Hợp chất hữu cơ: chủ yếu liên kết cộng hoá trị, dễ bay hơi, dễ cháy, thường ít tan trong nước.
! Phổ IR: O–H khoảng 3600 – 3300, N–H khoảng 3500 – 3300, C=O khoảng 1750 – 1700 cm⁻¹.

?13 Xét các chất HCOOH, CO₂, C₂H₅OH, NaHCO₃, CH₃COONa, C₆H₆. Trong các chất này, số hợp chất hữu cơ là
- 3.
+ 4.
- 5.
- 6.
> HCOOH, C₂H₅OH, CH₃COONa, C₆H₆. Loại CO₂ và muối carbonate NaHCO₃.
?14 Xét các chất CO, CH₃OH, HCHO, NaCl, C₇H₈, HCN, KOH. Trong các chất này, số hợp chất hữu cơ là
+ 3.
- 4.
- 5.
- 6.
> CH₃OH, HCHO, C₇H₈. HCN thuộc nhóm cyanide nên là chất vô cơ, đây là bẫy của câu.
?17 Xét các chất CH₄, CaCO₃, H₂O, C₂H₂, CH₃Cl, Na₂CO₃, C₆H₁₂O₆, CH₃–NH₂, H₂N–CH(CH₃)–COOH. Trong các chất trên có bao nhiêu chất là dẫn xuất của hydrocarbon?
- 3.
+ 4.
- 5.
- 6.
> CH₃Cl, C₆H₁₂O₆, CH₃NH₂, H₂NCH(CH₃)COOH. CH₄ và C₂H₂ là hydrocarbon, còn lại là vô cơ.

??4 Cho các phát biểu sau về hợp chất hữu cơ và hoá học hữu cơ.
Đ Hợp chất của carbon là hợp chất hữu cơ (trừ một số hợp chất như carbon monoxide, carbon dioxide, muối carbonate, cyanide, carbide,…). :: Đúng định nghĩa.
S Hoá học hữu cơ là ngành chuyên nghiên cứu các hợp chất hữu cơ và hợp chất vô cơ. :: Chỉ nghiên cứu hợp chất hữu cơ.
Đ Hydrocarbon là những hợp chất được tạo thành chỉ từ hai nguyên tố carbon và hydrogen. :: Có thêm nguyên tố khác là dẫn xuất.
Đ Nhóm chức là nguyên tử hoặc nhóm nguyên tử trong phân tử gây ra những tính chất hoá học đặc trưng của hợp chất hữu cơ. :: Ví dụ –OH của alcohol, –COOH của carboxylic acid.
??5 Đặc điểm chung của các phân tử hợp chất hữu cơ.
Đ Thành phần nguyên tố chủ yếu là C và H. :: Nhất thiết có C, thường có H, rồi mới đến O, N, halogen,…
Đ Liên kết hoá học chủ yếu là liên kết cộng hoá trị. :: Vì tạo từ các phi kim.
S Liên kết hoá học chủ yếu là liên kết ion. :: Chủ yếu là cộng hoá trị.
S Dễ bay hơi, khó cháy. :: Dễ bay hơi và dễ cháy.

?~P1.18 Khái niệm về hydrocarbon, dẫn xuất của hydrocarbon? Lấy ví dụ minh hoạ.
* Hydrocarbon: hợp chất hữu cơ chỉ gồm hai nguyên tố C và H.
* Ví dụ: CH₄, C₂H₄, C₂H₂, C₆H₆.
* Dẫn xuất của hydrocarbon: ngoài C (thường có H) còn có nguyên tố khác như O, N, halogen,…
* Ví dụ: CH₃Cl, C₂H₅OH, CH₃COOH, CH₃NH₂.
> Dẫn xuất được coi là thay nguyên tử H của hydrocarbon bằng nguyên tử hoặc nhóm nguyên tử khác.
?~P1.23 Dựa vào phổ hồng ngoại (IR), xác định các peak đặc trưng của các nhóm chức. Lấy ví dụ minh hoạ.
* Alcohol, O–H: khoảng 3600 – 3300 cm⁻¹, peak rộng.
* Amine, N–H: khoảng 3500 – 3300 cm⁻¹.
* Aldehyde, ketone, C=O: khoảng 1740 – 1700 cm⁻¹. Aldehyde có thêm C–H ở khoảng 2900 – 2700 cm⁻¹.
* Carboxylic acid: vừa có C=O khoảng 1725 – 1700 cm⁻¹, vừa có O–H rất rộng khoảng 3300 – 2500 cm⁻¹.
* Ester: C=O khoảng 1750 – 1735 cm⁻¹ và C–O khoảng 1300 – 1000 cm⁻¹.
* Ví dụ: phổ có peak rộng quanh 3300 và không có peak quanh 1700 cm⁻¹ là alcohol như C₂H₅OH.
> Nhìn vùng 1700 trước để biết có C=O không, rồi nhìn vùng trên 2500 để biết có O–H hay N–H không.
@ Khoảng số sóng mỗi sách ghi lệch nhau chút ít. Khi thi dùng bảng trong sách hoặc bảng đề cho.

# Tách và tinh chế
! Chưng cất: tách chất lỏng dựa vào nhiệt độ sôi khác nhau. Chất sôi thấp bay hơi trước.
! Chiết: dựa vào độ tan khác nhau trong hai môi trường không trộn lẫn.
! Kết tinh: dựa vào độ tan khác nhau và thay đổi theo nhiệt độ của chất rắn.

?15 Chưng cất là phương pháp tách chất dựa vào sự khác nhau về tính chất vật lí (ở một áp suất nhất định) nào sau đây của các chất trong hỗn hợp?
+ Nhiệt độ sôi.
- Nhiệt độ nóng chảy.
- Độ tan.
- Màu sắc.
> Chưng cất đi với nhiệt độ sôi. Độ tan là của chiết và kết tinh.
?16 Chiết là phương pháp dùng một dung môi thích hợp hoà tan chất cần tách chuyển sang pha lỏng (gọi là dịch chiết) và chất này được tách ra khỏi hỗn hợp các chất còn lại. Tách lấy dịch chiết, giải phóng dung môi sẽ thu được
+ chất cần tách.
- các chất còn lại.
- hỗn hợp ban đầu.
- hợp chất khí.
> Dịch chiết = dung môi + chất cần tách. Bỏ dung môi thì còn chất cần tách.

??6 Chưng cất là một trong các phương pháp dùng để tách và tinh chế chất hữu cơ.
Đ Nguyên tắc của phương pháp dựa trên sự khác nhau về nhiệt độ sôi của các chất trong hỗn hợp ở một áp suất nhất định. :: Đúng nguyên tắc chưng cất.
S Khi đun nóng hỗn hợp chất lỏng, chất nào có nhiệt độ sôi cao hơn sẽ bay hơi trước. :: Sôi thấp hơn thì bay hơi trước.
Đ Ngưng tụ hơi bay ra trước trong phương pháp chưng cất ta thu được chất lỏng có nhiệt độ sôi thấp hơn. :: Hơi bay ra trước giàu chất sôi thấp.
S Phương pháp chưng cất dùng để tách các chất khí ra khỏi hỗn hợp có nhiệt độ sôi khác nhau nhằm thu được chất khí tinh khiết hơn. :: Chưng cất dùng cho hỗn hợp chất lỏng.

# Công thức phân tử
! Số nguyên tử: x = [[%C·M|100·12]], y = [[%H·M|100·1]], z = [[%O·M|100·16]].
! Chưa biết M thì lập tỉ lệ x : y : z = [[%C|12]] : [[%H|1]] : [[%O|16]], ra công thức đơn giản nhất.
! M = d·M(khí so sánh): He là 4, H₂ là 2, CH₄ là 16, không khí là 29.
! Phổ MS: peak ion phân tử [M⁺] cho biết phân tử khối.

?21 Công thức phân tử cho biết thông tin nào sau đây về phân tử hợp chất hữu cơ?
+ Thành phần nguyên tố và số lượng nguyên tử của mỗi nguyên tố.
- Thành phần nguyên tố và tỉ lệ số lượng nguyên tử của mỗi nguyên tố.
- Số lượng nguyên tử mỗi nguyên tố và trật tự liên kết giữa các nguyên tử.
- Tỉ lệ số lượng nguyên tử của mỗi nguyên tố và trật tự liên kết giữa các nguyên tử.
> "Tỉ lệ" là công thức đơn giản nhất, "trật tự liên kết" là công thức cấu tạo.
?22 Công thức phân tử của methyl formate và glucose lần lượt là C₂H₄O₂ và C₆H₁₂O₆. Công thức đơn giản nhất của hai chất này là
+ CH₂O.
- C₂H₄O₂.
- C₄H₈O₄.
- C₆H₁₂O₆.
> Chia C₂H₄O₂ cho 2, C₆H₁₂O₆ cho 6, đều ra CH₂O.

??7 Acetic acid có trong giấm ăn và là chất được sử dụng nhiều trong công nghiệp. Công thức cấu tạo của acetic acid được biểu diễn như sau: [hinh:acetic]
Đ Acetic acid thuộc loại carboxylic acid. :: Có nhóm –COOH.
S Tỉ khối hơi của acetic acid so với hydrogen ở cùng điều kiện (nhiệt độ, áp suất) bằng 60. :: M = 60 nên tỉ khối = 60/2 = 30.
Đ Acetic acid có công thức đơn giản nhất là CH₂O. :: C₂H₄O₂ chia 2.
Đ Phần trăm khối lượng của oxygen trong phân tử acetic acid là 53,33%. :: 32/60 = 53,33%.
??8 Safrol là một chất có trong tinh dầu xá xị (hay gù hương), được dùng làm hương liệu trong thực phẩm. Phổ MS của safrol cho thấy chất này có phân tử khối là 162. Kết quả phân tích nguyên tố cho thấy thành phần phần trăm về khối lượng các nguyên tố carbon, hydrogen và oxygen có trong safrol lần lượt là 74,07%; 6,18% và 19,75%. Xác định công thức đơn giản nhất và công thức phân tử của safrol.
Đ Safrol thuộc loại dẫn xuất của hydrocarbon. :: Có thêm nguyên tố O.
Đ Trên phổ khối lượng của safrol xuất hiện peak ion phân tử [M⁺] tại giá trị m/z = 162. :: Peak ion phân tử ứng với phân tử khối.
S Công thức đơn giản nhất của safrol là CHO₅. :: C : H : O = 10 : 10 : 2 = 5 : 5 : 1 nên là C₅H₅O.
S Công thức phân tử của safrol trùng với công thức đơn giản nhất. :: Công thức phân tử là C₁₀H₁₀O₂, gấp đôi C₅H₅O.

?=P3.4 Một hợp chất hữu cơ X chứa 37,5% C, 3,2% H, 59,3% F về khối lượng. Cho bay hơi 1,00 g chất này tại 90 °C với áp suất 0,50 bar thì thể tích thu được là 0,93 L. Xác định công thức phân tử của X.
= C₂H₂F₂ | C2H2F2
> n = [[pV|RT]] = [[0,5·0,93|0,08314·363]] ≈ 0,0154 mol nên M ≈ 65. Tỉ lệ C : H : F = 3,125 : 3,2 : 3,12 ≈ 1 : 1 : 1, đơn giản nhất là CHF (32). M gấp khoảng 2 lần nên X là C₂H₂F₂ (64).
?=P3.5 Vitamin C (ascorbic acid) chứa 40,92% C, 4,58% H, 54,5% O về khối lượng. Phân tử khối của ascorbic acid là 176. Xác định công thức phân tử của ascorbic acid (nhớ tìm cả công thức thực nghiệm).
= C₆H₈O₆ | C6H8O6
> C : H : O = 3,41 : 4,58 : 3,41 = 1 : 1,34 : 1 = 3 : 4 : 3. Công thức thực nghiệm C₃H₄O₃ (88). 176/88 = 2 nên công thức phân tử là C₆H₈O₆.
?=P3.6 Đốt cháy 20,63 mg hợp chất Y, chỉ chứa C, H, O, bằng lượng dư khí oxygen tạo 57,94 mg CO₂ và 11,85 mg H₂O. Xác định công thức thực nghiệm của Y.
= C₆H₆O | C6H6O
> n(C) = 57,94/44 = 1,317 mmol; n(H) = 2·11,85/18 = 1,317 mmol. m(O) = 20,63 – 15,80 – 1,32 = 3,51 mg nên n(O) = 0,219 mmol. C : H : O = 6 : 6 : 1.
?=P3.7 Một hợp chất hữu cơ A chứa 32% C, 4% H và 64% O về khối lượng. Biết A có tỉ khối hơi so với He là 37,5. Công thức phân tử của A là
= C₄H₆O₆ | C4H6O6
> M = 37,5·4 = 150. C: 150·32%/12 = 4; H: 150·4% = 6; O: 150·64%/16 = 6.
?=P3.8 Một hợp chất hữu cơ A chứa 40% C, 6,67% H, 53,33% O về khối lượng. Biết A có tỉ khối hơi so với He là 45. Công thức phân tử của A là
= C₆H₁₂O₆ | C6H12O6
> M = 45·4 = 180, không phải 90. C: 180·40%/12 = 6; H: 180·6,67% = 12; O: 180·53,33%/16 = 6.
?=P4.5 Caffeine là chất kích thích tự nhiên được tìm thấy trong cây trà, cà phê và cacao. Chúng hoạt động bằng cách kích thích não và hệ thần kinh trung ương, giúp con người tỉnh táo và ngăn ngừa sự mệt mỏi. Thành phần phần trăm về khối lượng của các nguyên tố trong phân tử caffeine như sau: 49,48% C; 5,15% H; 16,49% O; 28,87% N. Tỉ khối hơi của caffeine so với khí methane là 12,125. Lập công thức phân tử của caffeine (viết theo thứ tự C, H, O, N hoặc C, H, N, O).
= C₈H₁₀O₂N₄ | C8H10O2N4 | C8H10N4O2
> M = 12,125·16 = 194. C: 194·49,48%/12 = 8; H: 194·5,15% = 10; O: 194·16,49%/16 = 2; N: 194·28,87%/14 = 4.

# Cấu tạo, đồng đẳng, đồng phân
! Đồng đẳng: tính chất hoá học tương tự, hơn kém nhau một hay nhiều nhóm CH₂.
! Đồng phân: cùng công thức phân tử, khác công thức cấu tạo.
! Đồng phân cấu tạo: mạch carbon, loại nhóm chức, vị trí nhóm chức (hoặc liên kết bội). Ngoài ra có đồng phân hình học (cis, trans).
! Tính chất phụ thuộc vào thành phần, số lượng nguyên tử và thứ tự liên kết.
! Phân tử mạch hở: số liên kết σ = tổng số nguyên tử – 1.

?24 Những hợp chất hữu cơ khác nhau nhưng có cùng công thức phân tử được gọi là các chất
+ đồng phân của nhau.
- đồng đẳng của nhau.
- đồng vị của nhau.
- đồng khối của nhau.
> Cùng công thức phân tử là đồng phân. Câu 31 trong đề hỏi y hệt.
?25 Các chất hữu cơ có tính chất hoá học tương tự nhau và thành phần phân tử hơn kém nhau một hay nhiều nhóm CH₂ được gọi là các chất
- đồng phân của nhau.
+ đồng đẳng của nhau.
- đồng vị của nhau.
- đồng khối của nhau.
> Thấy "hơn kém nhau nhóm CH₂" là đồng đẳng. Câu 32 trong đề hỏi y hệt.
?26 Cặp chất nào dưới đây là đồng đẳng của nhau?
- CH₃CH=CH₂ và CH₃–CH₂–CH₂–CH₃.
- CH₂=CH–CH=CH₂ và CH₃C≡CH.
- CH₃CH₂CH₂CH₃ và (CH₃)₂CHCH₃.
+ CH₂=CH–CH=CH₂ và CH₂=C(CH₃)–CH=CH₂.
> Cùng là diene liên hợp, hơn kém 1 nhóm CH₂. Butane và isobutane là đồng phân. Hai cặp còn lại khác loại liên kết.
?27 Cặp chất nào dưới đây là đồng đẳng của nhau?
+ CH₃OH và CH₃CH₂CH₂CH₂OH.
- CH₃CH₂OH và HOCH₂CH₂OH.
- CH₃CH₂CHO và CH₃COCH₂CH₃.
- CH₃COOH và CH₃COOCH₃.
> Cùng là alcohol no, đơn chức, hơn kém 3 nhóm CH₂. Các cặp kia khác số nhóm chức hoặc khác loại nhóm chức.
?28 Cấu tạo hoá học là … giữa các nguyên tử trong phân tử. Cụm từ thích hợp điền vào chỗ trống là
+ thứ tự liên kết.
- phản ứng.
- liên kết.
- tỉ lệ số lượng.
> Thuyết cấu tạo: các nguyên tử liên kết theo một thứ tự nhất định, thứ tự đó là cấu tạo hoá học.
?29 Có 4 loại cấu tạo mạch phân tử: (a) mạch hở không phân nhánh; (b) mạch hở phân nhánh; (c) mạch vòng không phân nhánh và (d) mạch vòng phân nhánh. Trong phân tử hợp chất hữu cơ, các nguyên tử carbon có thể liên kết với chính nó hình thành bao nhiêu loại mạch?
- 1.
- 2.
- 3.
+ 4.
> Carbon tạo được cả bốn loại mạch nêu trong câu.
?30 Trong các yếu tố: (a) thành phần nguyên tố; (b) số lượng nguyên tử mỗi nguyên tố và (c) thứ tự liên kết của các nguyên tử trong phân tử, thì tính chất của phân tử hợp chất hữu cơ phụ thuộc vào các yếu tố
- (a) và (b).
- (b) và (c).
- (a) và (c).
+ (a), (b) và (c).
> Đổi bất kì yếu tố nào cũng thành chất khác, tính chất khác.
?33 Công thức nào dưới đây là công thức cấu tạo?
+ HOCH₂CH₂OH.
- C₂H₆O₂.
- CH₃O.
- C<sub>n</sub>H<sub>3n</sub>O<sub>n</sub>.
> Công thức cấu tạo cho thấy thứ tự liên kết. Ba cái kia lần lượt là công thức phân tử, đơn giản nhất và tổng quát.
?34 Cặp chất nào dưới đây là đồng phân loại nhóm chức?
- CH₃OCH₃ và CH₃CH₂CH₂OH.
+ CH₃COOH và HCOOCH₃.
- CH₂=CH–CH₃ và CH₂=C(CH₃)CH₃.
- CH₃CH₂CH₂OH và CH₃CH(OH)CH₃.
> Cùng C₂H₄O₂, một chất là acid, một chất là ester. Cặp propanol chỉ khác vị trí nhóm OH, hai cặp còn lại khác công thức phân tử.
?35 Cặp chất nào dưới đây là đồng phân vị trí nhóm chức?
- CH₃OCH₂CH₃ và CH₃CH₂CH₂OH.
- CH₃COCH₃ và CH₃CH₂CH=O.
- CH≡CCH₂CH₃ và CH₃CH₂=CH–CH=CH₂CH₃.
+ CH₃CH₂CH₂OH và CH₃CH(OH)CH₃.
> Cùng là alcohol C₃H₈O, nhóm OH ở carbon số 1 và số 2.
@ Đề in công thức CH₃CH₂=CH–CH=CH₂CH₃ bị sai hoá trị carbon, nhưng không ảnh hưởng đáp án.

?=P3.9a Số liên kết σ (xích ma) trong phân tử C₄H₁₀ là
= 13
> Mạch hở: 14 nguyên tử nên có 14 – 1 = 13 liên kết σ (3 C–C và 10 C–H).
?=P3.9b Số liên kết σ (xích ma) trong phân tử C₃H₆O (mạch hở) là
= 9
> 10 nguyên tử nên có 9 liên kết σ. Liên kết đôi chỉ tính 1 σ, còn lại là π.
?=P3.9c Số liên kết σ (xích ma) trong phân tử C₃H₈O là
= 11
> 12 nguyên tử nên có 11 liên kết σ.
?=P3.9d Số liên kết σ (xích ma) trong phân tử C₄H₈O (mạch hở) là
= 12
> 13 nguyên tử nên có 12 liên kết σ.
?=P3.9e Số liên kết σ (xích ma) trong phân tử C₅H₁₂ là
= 16
> 17 nguyên tử nên có 16 liên kết σ.

?~P1.19 Khái niệm về đồng đẳng? Lấy ví dụ về dãy đồng đẳng của CH₄, C₂H₄, C₂H₂.
* Đồng đẳng: các chất có tính chất hoá học tương tự nhau, thành phần phân tử hơn kém nhau một hay nhiều nhóm CH₂.
* Dãy của CH₄: CH₄, C₂H₆, C₃H₈,… công thức chung C<sub>n</sub>H<sub>2n+2</sub> (n ≥ 1).
* Dãy của C₂H₄: C₂H₄, C₃H₆, C₄H₈,… công thức chung C<sub>n</sub>H<sub>2n</sub> (n ≥ 2).
* Dãy của C₂H₂: C₂H₂, C₃H₄, C₄H₆,… công thức chung C<sub>n</sub>H<sub>2n–2</sub> (n ≥ 2).
> Viết đủ cả ví dụ, công thức chung và điều kiện của n.
?~P1.20 Khái niệm đồng phân? Phân loại đồng phân? Lấy ví dụ minh hoạ.
* Đồng phân: những hợp chất khác nhau có cùng công thức phân tử.
* Đồng phân mạch carbon: CH₃CH₂CH₂CH₃ và (CH₃)₂CHCH₃.
* Đồng phân loại nhóm chức: CH₃CH₂OH và CH₃OCH₃.
* Đồng phân vị trí nhóm chức: CH₃CH₂CH₂OH và CH₃CH(OH)CH₃.
* Đồng phân hình học: cis-but-2-ene và trans-but-2-ene.
> Ba loại đầu là đồng phân cấu tạo, loại cuối là đồng phân không gian.
?~P4.2 Viết đồng phân của hợp chất có công thức phân tử: C₃H₇Cl; C₃H₈O; C₄H₉Cl; C₄H₁₀O (alcohol, nhóm –OH); C₅H₁₂.
* C₃H₇Cl, 2 đồng phân: CH₃CH₂CH₂Cl; CH₃CHClCH₃.
* C₃H₈O, 3 đồng phân: CH₃CH₂CH₂OH; CH₃CH(OH)CH₃; CH₃OCH₂CH₃.
* C₄H₉Cl, 4 đồng phân: CH₃CH₂CH₂CH₂Cl; CH₃CH₂CHClCH₃; (CH₃)₂CHCH₂Cl; (CH₃)₃CCl.
* C₄H₁₀O có nhóm –OH, 4 đồng phân: CH₃CH₂CH₂CH₂OH; CH₃CH₂CH(OH)CH₃; (CH₃)₂CHCH₂OH; (CH₃)₃COH.
* C₅H₁₂, 3 đồng phân: CH₃CH₂CH₂CH₂CH₃; (CH₃)₂CHCH₂CH₃; (CH₃)₄C.
> Làm theo thứ tự: vẽ mạch thẳng rồi mạch nhánh, sau đó đặt nhóm vào từng vị trí khác nhau.
`);
