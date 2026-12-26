// Hai mục riêng: học sketch và học màu nước. Mỗi bài: [kỹ năng, bài tập].
window.EXTRA = {
  sketch: [
    ["Ba loại nét: dựng, chính, nhấn", "Vẽ 5 cái bình, mỗi bình đủ 3 loại nét"],
    ["Nhìn ra khối lớn trước chi tiết", "Chọn 5 ảnh decor, tóm mỗi ảnh thành 5 hình khối"],
    ["Đo tỷ lệ bằng bút chì", "Vẽ 3 cổng hoa từ ảnh, sai lệch không quá một nửa ngón tay"],
    ["Vẽ khoảng trống quanh vật", "Vẽ 2 cái ghế chỉ bằng khoảng trống"],
    ["Đậm nhạt bằng nét gạch", "1 thang 5 mức và 3 quả cầu"],
    ["Độ dày nét tạo gần xa", "Đi nét lại 1 phòng tiệc với 3 độ dày"],
    ["Sketch nhanh 2 phút", "10 sketch trong 20 phút, có bấm giờ"],
    ["Sketch ý tưởng lên ảnh địa điểm", "1 ảnh phòng trống, 3 ý tưởng khác nhau"]],
  nuoc: [
    ["Tỷ lệ nước và màu", "1 bảng 3 độ đậm cho 6 màu"],
    ["Tô mảng phẳng và mảng chuyển", "3 ô phẳng, 3 ô chuyển"],
    ["Ướt trên ướt, ướt trên khô", "2 trang thử, ghi lại thời gian đợi khô"],
    ["Chồng lớp từ nhạt đến đậm", "4 dải màu, mỗi dải 3 lớp"],
    ["Hoa hồng loang", "12 bông trên một trang"],
    ["Lá bằng một nét cọ", "3 cành, mỗi cành 7 lá"],
    ["Vải rủ và bóng nếp", "2 dải vải khác màu"],
    ["Nến và ánh sáng", "1 góc bàn tiệc buổi tối"],
    ["Tô một backdrop hoàn chỉnh", "1 backdrop khổ A5, 3 lớp màu"]]
};
(() => {
const { n, p, l, c, e, q, r, txt, rep, dot, bl, leaf, cloth, seat, persp, W, PINK, ROSE, BUT, GR, RED, BLU, LIL, LP } = PEN, S = SAMPLES;
const w = (k, s, o = 1) => `<g style="stroke-width:${k};opacity:${o}">${s}</g>`;
// nét tay: hai nét gần trùng, hơi cong
const sk = (a, b, x, y, k = 1.6) => { const dx = x - a, dy = y - b, L = Math.hypot(dx, dy), u = -dy / L * k, v = dx / L * k, m = (a + x) / 2, h = (b + y) / 2, t = 4 / L;
  return p(`M${n(a - dx * t)} ${n(b - dy * t)}Q${n(m + u)} ${n(h + v)} ${n(x + dx * t)} ${n(y + dy * t)}`) + p(`M${n(a + u)} ${n(b + v)}Q${n(m - u)} ${n(h - v)} ${n(x + dx * t * 1.6 + u)} ${n(y + dy * t * 1.6 + v)}`); };
const box = (x, y, a, b) => sk(x, y, x + a, y) + sk(x + a, y, x + a, y + b) + sk(x + a, y + b, x, y + b) + sk(x, y + b, x, y);
let id = 0;
const hatch = (shape, gap, ang = 45, k = 1) => { const i = "h" + (++id); return `<clipPath id="${i}">${shape}</clipPath><g clip-path="url(#${i})" style="stroke-width:${k}"><g transform="rotate(${ang} 120 90)">${rep(Math.ceil(360 / gap), j => l(-60 + j * gap, -100, -60 + j * gap, 280))}</g></g>`; };

/* 1. Ba loại nét */
{ const V = "M98 40Q104 62 88 86Q66 130 100 156H140Q174 130 152 86Q136 62 142 40";
S.sketch1 = [{ t: "Một cái bình, ba loại nét", s: [
  ["Nét dựng: cầm bút xa đầu chì, vẽ rất nhẹ, tìm trục và bề rộng.", w(.9, sk(120, 22, 120, 168) + sk(92, 40, 148, 40) + sk(72, 118, 168, 118) + sk(94, 156, 146, 156) + e(120, 116, 47, 42) + e(120, 116, 45, 44))],
  ["Nét chính: chọn đường đúng nhất, đi lại bằng một nét liền.", p(V) + e(120, 40, 22, 5)],
  ["Nét nhấn: ấn mạnh ở chỗ tối, chỗ gấp và chỗ chạm đất.", w(3.4, p("M142 40Q136 62 152 86Q168 116 158 138") + l(98, 156, 142, 156))],
  ["Thêm vài nét gạch bên tối. Dừng ở đây, đừng tô kín.", p("M104 74Q120 80 138 74") + hatch(p("M138 60Q140 76 150 90Q170 130 140 154H122Q150 110 138 60Z"), 7, 30)]] }]; }

/* 2. Khối lớn */
S.sketch2 = [{ t: "Từ khung lớn đến chi tiết", s: [
  ["Nheo mắt lại. Vẽ một khung bao trọn cả cụm decor.", w(1, box(30, 22, 180, 130))],
  ["Chia khung thành 4 đến 5 khối: cổng, rèm, bục, cụm hoa.", w(1, box(82, 48, 76, 92) + box(36, 24, 34, 116) + box(170, 24, 34, 116) + box(26, 140, 188, 14))],
  ["Bẻ các khối thành dáng thật. Hoa vẫn chỉ là mảng.", p("M84 140V86A36 36 0 0 1 156 86V140") + p("M70 78Q66 46 98 44Q126 36 118 56Q92 58 90 92Q74 98 70 78Z", W) + p("M144 112Q172 108 170 140H140Q136 124 144 112Z", W)],
  ["Chỉ vẽ chi tiết ở điểm nhấn. Phần còn lại để thoáng.", p("M84 140V86A36 36 0 0 1 156 86V140") + p("M36 24V140M46 24Q43 80 46 140M57 24Q60 80 57 140M70 24V140") + p("M170 24V140M181 24Q178 80 181 140M193 24Q196 80 193 140M204 24V140") + r(26, 140, 188, 14, W) + [[82, 82, 13], [92, 62, 13], [112, 50, 10], [76, 100, 8], [156, 130, 13], [144, 136, 8], [170, 136, 8]].map(a => bl(...a)).join("") + leaf(74, 70, 22, 200) + leaf(124, 46, 22, -20), "only"]] }];

/* 3. Đo tỷ lệ */
{ const arch = "M80 158V84A40 40 0 0 1 160 84V158";
S.sketch3 = [{ t: "Dùng bút chì làm thước", s: [
  ["Duỗi thẳng tay, nhắm một mắt. Lấy bề rộng cổng làm 1 đơn vị.", p(arch) + l(80, 166, 160, 166, "r hot") + txt(120, 177, "1 đơn vị") , "only"],
  ["Xoay bút, đếm chiều cao: ở đây gần 1,5 đơn vị.", p(arch) + l(180, 158, 180, 78, "r") + l(180, 78, 180, 44, "r") + dot(180, 158) + dot(180, 78) + dot(180, 44) + txt(192, 122, "1", "start") + txt(192, 64, "gần 0,5", "start"), "only"],
  ["Trên giấy: kẻ hộp đúng tỷ lệ 1 x 1,5 trước, chia đôi bằng trục giữa.", w(1, box(80, 44, 80, 114) + sk(120, 36, 120, 166)), "only"],
  ["Vẽ cổng vừa khít hộp. Kiểm tra lại bằng cách lật ngược tờ giấy.", p(arch) + p("M92 158V84A28 28 0 0 1 148 84V158")]] }]; }

/* 4. Khoảng âm */
{ const frame = r(60, 14, 120, 154), gaps = [r(60, 14, 22, 154), r(158, 14, 22, 154), r(82, 14, 76, 10), r(92, 34, 24, 40), r(124, 34, 24, 40), r(92, 104, 56, 64)], F = f => gaps.map(g => g.replace('fill="none"', `fill="${f}"`)).join("");
S.sketch4 = [{ t: "Vẽ cái ghế bằng những chỗ không phải ghế", s: [
  ["Vẽ khung bao quanh ghế.", frame],
  ["Quên cái ghế đi. Vẽ hình của từng khoảng trống: hai bên, giữa nan, dưới chỗ ngồi.", gaps.join("")],
  ["Gạch kín các khoảng trống. Cái ghế tự hiện ra.", gaps.map(g => hatch(g, 5, 45, .9)).join("")],
  ["So với ghế thật. Khoảng nào khác hình thì sửa khoảng đó.", p("M82 24H158V168H148V104H92V168H82Z", W) + r(92, 34, 24, 40) + r(124, 34, 24, 40) + r(78, 84, 84, 14, W) + l(82, 74, 158, 74), "only"]] }]; }

/* 5. Đậm nhạt */
{ const sq = i => r(12 + i * 44, 60, 40, 60), ball = c(120, 82, 50);
S.sketch5 = [{ t: "Thang đậm nhạt", s: [
  ["Kẻ 5 ô. Ô đầu để trắng.", rep(5, sq)],
  ["Gạch một chiều, khoảng cách hẹp dần.", hatch(sq(1), 9) + hatch(sq(2), 5) + hatch(sq(3), 5) + hatch(sq(4), 3)],
  ["Hai ô cuối gạch thêm chiều chéo. Nheo mắt: 5 ô phải tách nhau rõ.", hatch(sq(3), 5, -45) + hatch(sq(4), 3, -45) + hatch(sq(4), 4, 0)]] },
  { t: "Quả cầu", s: [
  ["Vẽ hình tròn, đánh dấu chỗ sáng nhất.", ball + e(100, 62, 10, 7, "none", -35, "r")],
  ["Gạch thưa cả vùng không nhận sáng.", hatch(p("M150 42A50 50 0 1 1 74 102Q130 110 150 42Z"), 6)],
  ["Gạch chéo dải tối nhất. Chừa một viền hơi sáng sát mép, đó là ánh phản chiếu.", hatch(p("M160 60Q170 96 138 118Q110 130 90 116Q142 116 160 60Z"), 5, -45)],
  ["Thêm bóng đổ. Bóng sát vật là chỗ đậm nhất.", hatch(e(150, 138, 56, 9), 5, 80) + hatch(e(130, 135, 26, 5), 3, 45)]] }]; }

/* 6. Độ dày nét */
{ const A = persp(120, 78, 170), tb = (x, z, k) => { const s = 170 / (170 + z), [a, b] = A(x, 122, z); return w(k, cloth(+n(a), +n(b), +n(32 * s), +n(8 * s), +n(40 * s))); };
  const arch = p("M100 118V80A20 20 0 0 1 140 80V118"), wall = r(68, 36, 104, 84);
S.sketch6 = [{ t: "Cùng một phòng, ba độ dày", s: [
  ["Nét đều nhau: mọi thứ dính vào một mặt phẳng.", wall + arch + tb(50, 150, 1.6) + tb(190, 150, 1.6) + tb(45, 0, 1.6) + tb(196, 0, 1.6), "only"],
  ["Phía xa: nét mảnh và nhẹ, ít chi tiết.", w(.7, wall + arch, .75), "only"],
  ["Ở giữa: nét vừa.", tb(50, 150, 1.5) + tb(190, 150, 1.5)],
  ["Gần mình: nét dày và đậm. Căn phòng có chiều sâu ngay.", w(.7, wall + arch, .75) + tb(50, 150, 1.4) + tb(190, 150, 1.4) + tb(45, 0, 3.2) + tb(196, 0, 3.2), "only"]] }]; }

/* 7. Sketch 2 phút */
S.sketch7 = [{ t: "Chia 120 giây thế nào", s: [
  ["15 giây: khung nhỏ cỡ tấm danh thiếp, đường chân trời, trục chính.", w(1, box(24, 18, 192, 140)) + l(24, 96, 216, 96, "r") + l(120, 18, 120, 158, "r")],
  ["35 giây: 3 khối lớn nhất. Không nhấc tay nhiều.", sk(88, 134, 88, 78) + sk(152, 134, 152, 78) + p("M87 80Q90 44 121 43Q151 44 153 80") + p("M88 78Q92 46 120 46Q148 46 152 78") + sk(56, 134, 184, 134) + p("M34 122Q52 112 74 122Q54 132 34 122Z") + p("M166 122Q186 112 206 122Q186 132 166 122Z") + sk(34, 124, 32, 152) + sk(74, 124, 76, 152) + sk(166, 124, 164, 152) + sk(206, 124, 208, 152)],
  ["50 giây: hoa là các vòng xoắn, vải là vài đường cong.", [[86, 74], [92, 58], [104, 46], [84, 90], [154, 122], [146, 130], [54, 112], [186, 112]].map(([x, y]) => p(`M${x} ${y}q4 -5 7 0q1 8 -7 7q-10 -2 -7 -10q5 -8 14 -3q7 8 0 14`)).join("") + p("M24 22Q70 58 120 22Q170 58 216 22") + p("M24 26Q70 72 120 26Q170 72 216 26")],
  ["20 giây: nhấn đậm điểm chính và chân vật. Hết giờ thì dừng.", w(3.4, p("M88 134V84") + l(56, 135, 184, 135) + p("M36 153Q54 160 74 153") + p("M166 153Q186 160 206 153") + p("M84 78Q84 56 104 44"))]] }];

/* 8. Trên ảnh địa điểm */
{ const A = persp(120, 80, 150), K = [[8, 8], [232, 8], [232, 172], [8, 172]], P = (a, f, o) => q(a.map(x => A(...x)), f, "", o);
  const venue = r(8, 8, 224, 164) + P(K.map(k => [...k, 190])) + K.map(k => l(...k, ...A(...k, 190))).join("") + P([[8, 130, 40], [8, 40, 40], [8, 40, 110], [8, 130, 110]]) + P([[232, 172, 50], [232, 50, 50], [232, 50, 110], [232, 172, 110]]);
  const idea = P([[70, 172, 170], [170, 172, 170], [170, 40, 170], [70, 40, 170]], LP) + p("M104 121V92A16 16 0 0 1 136 92V121", W) + [[104, 98, 6], [107, 86, 6], [116, 78, 5], [137, 117, 6]].map(a => bl(...a, ROSE)).join("") + cloth(58, 118, 22, 5, 28, BUT) + cloth(182, 118, 22, 5, 28, BUT) + bl(58, 110, 7, PINK) + bl(182, 110, 7, PINK);
S.sketch8 = [{ t: "Vẽ ý tưởng lên phòng thật", s: [
  ["In mờ ảnh địa điểm, hoặc đặt giấy can lên màn hình.", venue],
  ["Kéo dài các cạnh trần và sàn để tìm điểm tụ của ảnh.", K.map(k => l(...k, 120, 80, "r")).join("") + dot(120, 80)],
  ["Vẽ decor theo đúng điểm tụ đó. Lấy cửa cao khoảng 2 m làm thước.", idea],
  ["Ghi chú ngắn để người khác hiểu mà không cần bạn giải thích.", `<g class="old">${venue}</g>` + idea + l(136, 66, 160, 34, "hot") + l(182, 104, 196, 62, "hot") + `<g>${txt(168, 30, "Vải voan")}${txt(190, 56, "Hoa thấp")}</g>`, "only"]] }]; }

/* ===== Màu nước ===== */
const R = "#d9476f", Y = "#eeb52e", G = "#5b9a5e", B = "#5b93cf", V = "#6d55b5", DK = "#3c2f6e";
const ws = (d, col, o = .6, f = "wc") => `<g class="wash" filter="url(#${f})" style="opacity:${o}"><path d="${d}" fill="${col}"/></g>`;
const br = (d, col, k, o = .7, f = "wc") => `<g filter="url(#${f})" style="opacity:${o};mix-blend-mode:multiply"><path class="brush" d="${d}" style="stroke:${col};stroke-width:${k}"/></g>`;
const pc = s => s.replaceAll("<path", '<path class="pencil"').replaceAll("<circle", '<circle class="pencil"').replaceAll("<ellipse", '<ellipse class="pencil"');
const rc = (x, y, a, b) => `M${x} ${y}H${x + a}V${y + b}H${x}Z`, ov = (x, y, a, b) => `M${x - a} ${y}A${a} ${b} 0 1 1 ${x + a} ${y}A${a} ${b} 0 1 1 ${x - a} ${y}Z`;
const lf = (x, y, L, a, col = G, o = .7) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${a})">` + ws(`M0 0Q${L * .4} ${-L * .3} ${L} 0Q${L * .45} ${L * .28} 0 0Z`, col, o) + "</g>";
// hoa hồng loang: nét cong đậm ở tâm, nhạt dần ra ngoài, chừa kẽ trắng
const rs = (x, y, k, col, part = 3) => `<g transform="translate(${x} ${y}) scale(${k})">` + br("M-5 2Q-4 -6 4 -5M6 -1Q7 6 -1 7", col, 5, .95) + (part > 1 ? br("M-15 4Q-16 -14 1 -16M10 -13Q19 -4 14 9M8 16Q-4 21 -13 12", col, 8, .65) : "") + (part > 2 ? br("M-31 8Q-34 -20 -10 -31M3 -33Q28 -30 32 -6M31 7Q27 30 4 33M-9 32Q-25 28 -30 18", col, 12, .38) : "") + "</g>";

S.nuoc1 = [{ t: "Ba độ đậm", full: 1, s: [
  ["Loãng như trà: nhiều nước, ít màu. Dùng cho lớp đầu.", ws(rc(20, 40, 58, 100), R, .28)],
  ["Đặc như sữa: nước và màu ngang nhau. Dùng cho hình chính.", ws(rc(91, 40, 58, 100), R, .62)],
  ["Sệt như mật: rất ít nước. Chỉ dùng cho điểm nhấn cuối.", ws(rc(162, 40, 58, 100), "#a81f49", 1)],
  ["Làm bảng như vậy cho 6 màu. Màu khô sẽ nhạt hơn lúc ướt.", [R, Y, G, B, V, "#b5713a"].map((k, i) => [.28, .6, 1].map((o, j) => ws(ov(28 + i * 37, 42 + j * 48, 14, 17), k, o)).join("")).join(""), "only"]] }];

S.nuoc2 = [{ t: "Mảng phẳng", full: 1, s: [
  ["Kê bảng nghiêng nhẹ. Kéo một dải ngang, để đọng giọt màu ở mép dưới.", pc(r(40, 25, 160, 130)) + ws(rc(40, 25, 160, 28), B, .55) + br("M44 53H196", B, 4, .7)],
  ["Dải tiếp theo chạm vào giọt đọng rồi kéo nó xuống. Đi liền tay.", ws(rc(40, 53, 160, 50), B, .55) + br("M44 103H196", B, 4, .7)],
  ["Hết ô thì vắt khô cọ, hút giọt thừa. Không quay lại sửa.", pc(r(40, 25, 160, 130)) + ws(rc(40, 25, 160, 130), B, .55), "only"]] },
  { t: "Mảng chuyển", full: 1, s: [
  ["Bắt đầu bằng màu đậm ở trên.", pc(r(40, 25, 160, 130)) + ws(rc(40, 25, 160, 34), R, .75)],
  ["Mỗi dải sau thêm nước, bớt màu.", ws(rc(40, 57, 160, 34), R, .42)],
  ["Dải cuối chỉ còn nước. Hợp vẽ phông nền và bầu trời.", pc(r(40, 25, 160, 130)) + ws(rc(40, 25, 160, 130), "url(#fade)", .85), "only"]] }];

S.nuoc3 = [{ t: "Ướt trên ướt: mềm, loang", full: 1, s: [
  ["Quét nước sạch lên giấy. Giấy bóng nhẹ, không đọng vũng.", ws(ov(120, 90, 80, 55), B, .14) + pc(e(120, 90, 80, 55))],
  ["Chấm màu vào, màu tự lan ra.", ws(ov(95, 80, 26, 22), R, .75, "wet")],
  ["Thêm màu thứ hai bên cạnh, để chúng tự gặp nhau.", ws(ov(143, 98, 26, 20), Y, .85, "wet")]] },
  { t: "Ướt trên khô: viền rõ", full: 1, s: [
  ["Tô một mảng nhạt, đợi khô hẳn.", ws(ov(105, 90, 62, 48), R, .32)],
  ["Tô mảng thứ hai đè lên. Viền sắc, chỗ chồng đậm hơn.", ws(ov(150, 90, 56, 42), B, .42)],
  ["Làm mềm một bên viền bằng cọ ướt sạch khi màu còn ẩm.", ws(ov(105, 90, 62, 48), R, .32) + ws("M150 48A56 42 0 0 1 150 132Z", B, .42) + ws(ov(140, 90, 30, 42), B, .4, "wet"), "only"]] }];

S.nuoc4 = [{ t: "Ba lớp cho một bàn tiệc", full: 1, s: [
  ["Vẽ chì nhẹ. Lớp 1 loãng, phủ cả vật, chừa mặt bàn trắng.", pc(p("M60 60L56 140A64 16 0 0 0 184 140L180 60") + e(120, 60, 60, 13)) + ws("M60 62L56 140A64 16 0 0 0 184 140L180 62A60 13 0 0 1 60 62Z", Y, .4)],
  ["Khô rồi mới đi lớp 2, chỉ ở phía tối.", ws("M125 74L128 155Q170 154 184 140L180 62Q160 74 125 74Z", Y, .55)],
  ["Lớp 3 hẹp hơn nữa: nếp gấp và sát mép.", ws("M150 72L154 152Q164 150 168 148L160 70Z", "#b5713a", .55) + ws("M172 66L176 145L184 140L180 62Z", "#b5713a", .55) + ws("M92 73L88 152L97 154Z", "#b5713a", .4)],
  ["Bóng đổ màu tím loãng, không dùng màu đen.", ws(ov(180, 152, 48, 9), V, .45)]] }];

S.nuoc5 = [{ t: "Hoa hồng bằng nét chữ C", full: 1, s: [
  ["Màu đặc, đầu cọ nhỏ: hai nét chữ C ôm nhau ở tâm.", rs(120, 82, 1.7, R, 1)],
  ["Thêm nước. Các nét C to hơn, đặt lệch, chừa kẽ trắng.", rs(120, 82, 1.7, R, 2), "only"],
  ["Gần như chỉ còn nước. Ấn cả bụng cọ cho cánh ngoài.", rs(120, 82, 1.7, R, 3), "only"],
  ["Đặt lá khi mép hoa còn hơi ẩm để hai màu quyện vào nhau.", lf(72, 122, 56, 150) + lf(166, 124, 56, 30) + lf(150, 134, 44, 62, G, .5) + rs(120, 82, 1.7, R, 3), "only"]] }];

{ const LV = [[58, 146, 40, -95], [84, 131, 44, 15], [106, 114, 42, -100], [130, 93, 40, 5], [150, 74, 34, -105], [170, 52, 32, -5], [186, 34, 30, -55]], stem = br("M36 160Q120 118 188 32", G, 2.5, .9);
S.nuoc6 = [{ t: "Chạm, ấn, nhấc", full: 1, s: [
  ["Chạm đầu cọ, kéo một nét mảnh làm cuống.", br("M40 92H86", G, 2.5, .9)],
  ["Ấn bụng cọ xuống cho lá phình ra.", ws("M82 92Q104 60 140 72Q150 92 140 110Q104 122 82 92Z", G, .7)],
  ["Vừa kéo vừa nhấc cọ lên để có đầu lá nhọn.", br("M40 92H86", G, 2.5, .9) + ws("M82 92Q118 46 204 92Q118 134 82 92Z", G, .7), "only"],
  ["Ghép thành cành. Đổi lượng nước mỗi lá cho có lá gần, lá xa.", stem + LV.map(([x, y, L, a], i) => lf(x, y, L, a, i % 3 === 1 ? B : G, [.8, .4, .6][i % 3])).join(""), "only"]] }]; }

{ const top = "M24 32Q120 60 216 32", bot = "Q120 168 24 32Z";
S.nuoc7 = [{ t: "Dải vải rủ", full: 1, s: [
  ["Vẽ chì mép vải và 3 đường nếp.", pc(p(top + bot) + p("M24 32Q120 86 216 32") + p("M24 32Q120 114 216 32") + p("M24 32Q120 140 216 32"))],
  ["Phủ lớp hồng loãng toàn bộ, chừa một vệt trắng trên mỗi nếp.", ws("M24 32Q120 60 216 32Q120 82 24 32Z", R, .28) + ws("M24 32Q120 90 216 32Q120 110 24 32Z", R, .28) + ws("M24 32Q120 118 216 32" + bot, R, .28)],
  ["Khô rồi, kẻ bóng ngay dưới mỗi nếp. Đậm ở hai đầu treo.", br("M32 37Q120 86 208 37", R, 5, .5) + br("M32 39Q120 114 208 39", R, 5, .5) + br("M34 42Q120 141 206 42", R, 5, .45)],
  ["Nhấn vài chỗ tối nhất ở điểm treo, thêm nơ hoa.", br("M27 34Q42 48 58 58", DK, 3, .45) + br("M213 34Q198 48 182 58", DK, 3, .45) + rs(26, 34, .55, R) + rs(214, 34, .55, R)]] }]; }

{ const can = pc(p("M108 150V88A12 3 0 0 1 132 88V150Z") + p("M120 86Q111 70 120 52Q129 70 120 86Z"));
S.nuoc8 = [{ t: "Ánh sáng là chỗ không tô", full: 1, s: [
  ["Vẽ chì cây nến, khoanh nhẹ vùng phải để trắng quanh lửa.", can + c(120, 70, 24, "none", "r")],
  ["Quét nước sạch, thả vàng loãng thành quầng. Đừng tô vào tâm.", ws("M120 14A56 56 0 1 1 119.9 14ZM120 46A24 24 0 1 0 120.1 46Z", Y, .6, "wet")],
  ["Khi còn ẩm, thả tím xanh từ ngoài mép vào. Càng xa lửa càng đậm.", ws("M4 4H236V176H4ZM120 0A72 72 0 1 0 120.1 0Z", V, .75, "wet") + ws("M4 4H60V46H4ZM180 4H236V46H180ZM4 150H236V176H4Z", DK, .4, "wet")],
  ["Khô hẳn mới tô lửa, thân nến và mặt bàn.", ws("M120 86Q111 70 120 52Q129 70 120 86Z", Y, .95) + ws("M120 85Q116 77 120 69Q124 77 120 85Z", R, .7) + ws("M122 90V150H132V88Z", V, .3) + ws(rc(8, 150, 224, 24), DK, .55)]] }]; }

{ const line = p("M82 142V80A38 38 0 0 1 158 80V142") + p("M20 16H64V142H20Z") + p("M176 16H220V142H176Z") + r(10, 142, 220, 14), F = [[84, 72, .5, R], [98, 52, .5, R], [116, 40, .4, Y], [78, 92, .38, Y], [158, 126, .5, R], [144, 135, .36, Y], [172, 136, .36, R]];
  const base = ws("M64 16H176V142H158V80A38 38 0 0 0 82 80V142H64Z", B, .3) + ws("M20 16H64V142H20Z", R, .26) + ws("M176 16H220V142H176Z", R, .26) + ws(rc(10, 142, 220, 14), Y, .22);
  const flo = [[70, 70, 26, 205], [84, 42, 26, 240], [122, 34, 26, -10], [70, 98, 24, 120], [166, 114, 24, -50], [180, 138, 26, 5]].map(a => lf(...a)).join("") + F.map(a => rs(...a)).join("");
S.nuoc9 = [{ t: "Backdrop 3 lớp", full: 1, s: [
  ["Vẽ chì thật nhẹ. Quyết định trước chỗ nào để trắng.", pc(line)],
  ["Lớp 1: nền và rèm, màu loãng như trà. Đợi khô.", base],
  ["Lớp 2: hoa và lá, màu đặc hơn. Đặt hoa trước, lá sau.", flo],
  ["Lớp 3: bóng rèm, bóng dưới bục, vài nét bút line. Xong thì dừng.", [[31, 1], [44, 1], [56, 1], [188, 1], [201, 1], [212, 1]].map(([x]) => br(`M${x} 18V140`, R, 3.5, .35)).join("") + br("M60 158H226", V, 5, .4) + br("M86 100V140", V, 4, .3) + `<g style="stroke-width:1">${p("M82 142V96M82 62Q92 44 104 42M130 43A38 38 0 0 1 158 80V112M10 142H230M10 156H230")}</g>`]] }]; }
})();
