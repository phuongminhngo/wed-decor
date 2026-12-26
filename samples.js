// Hình mẫu cho từng tuần. Khung 240 x 180.
// Mỗi mẫu: { t: tên, s: [[lời hướng dẫn, nét vẽ thêm, "only" nếu vẽ lại từ đầu], ...] }
(() => {
const n = v => +v.toFixed(1), PI = Math.PI;
const p = (d, f = "none", c = "") => `<path d="${d}" fill="${f}"${c ? ` class="${c}"` : ""}/>`;
const l = (a, b, c, d, k = "") => p(`M${n(a)} ${n(b)}L${n(c)} ${n(d)}`, "none", k);
const c = (x, y, r, f = "none", k = "") => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"${k ? ` class="${k}"` : ""}/>`;
const e = (x, y, a, b, f = "none", r = 0, k = "") => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="${f}" transform="rotate(${n(r)} ${n(x)} ${n(y)})"${k ? ` class="${k}"` : ""}/>`;
const q = (pts, f = "none", k = "", open) => p("M" + pts.map(a => n(a[0]) + " " + n(a[1])).join("L") + (open ? "" : "Z"), f, k);
const r = (x, y, w, h, f = "none", k = "") => q([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], f, k);
const txt = (x, y, s, a = "middle") => `<text x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
const rep = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join("");
const dot = (x, y) => c(x, y, 3, "#c81e2d", "dot");
const W = "#fff", PINK = "#f7a8bd", ROSE = "#ee7f9d", BUT = "#fbe59a", GR = "#a9cf9f", RED = "#d8404d", BLU = "#cfe3f6", LIL = "#d9cff3", WOOD = "#e2bd8f", LP = "#f7c6d3";
const bl = (x, y, R, f = W) => c(x, y, R, f) + p(`M${n(x - R * .5)} ${n(y + R * .1)}A${n(R * .5)} ${n(R * .5)} 0 1 1 ${n(x + R * .2)} ${n(y + R * .45)}`);
const leaf = (x, y, len, rot, f = W) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)})">` + p(`M0 0Q${n(len * .45)} ${n(-len * .38)} ${n(len)} 0Q${n(len * .45)} ${n(len * .38)} 0 0Z`, f) + l(0, 0, len * .8, 0) + "</g>";
const petal = (x, y, len, w, rot, f = W) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)})">` + p(`M0 0C${n(-w)} ${n(-len * .35)} ${n(-w * .8)} ${n(-len * .75)} 0 ${n(-len)}C${n(w * .8)} ${n(-len * .75)} ${n(w)} ${n(-len * .35)} 0 0Z`, f) + "</g>";
// vòng cánh hoa: các cung tròn nối nhau quanh một tâm
const scal = (x, y, R, k, rot, f = "none") => { const a = i => [x + R * Math.cos(rot + i * 2 * PI / k), y + R * Math.sin(rot + i * 2 * PI / k)]; const b = n(R * Math.sin(PI / k) * 1.06); let d = ""; for (let i = 0; i <= k; i++) { const [u, v] = a(i); d += i ? `A${b} ${b} 0 0 1 ${n(u)} ${n(v)}` : `M${n(u)} ${n(v)}`; } return p(d + "Z", f); };
const S = window.SAMPLES = {};

/* Tuần 1 */
S[1] = [
  { t: "Đường thẳng và elip", s: [
    ["Chấm hai đầu, cách nhau khoảng 8 cm.", rep(5, i => dot(30, 30 + i * 30) + dot(210, 30 + i * 30))],
    ["Đưa tay thử trên không, rồi kéo một nét dứt khoát từ chấm này sang chấm kia.", rep(5, i => l(30, 30 + i * 30, 210, 30 + i * 30))],
    ["Kẻ khung và trục chữ thập. Elip chạm đúng 4 đầu trục.", r(40, 45, 160, 90, "none", "r") + l(120, 45, 120, 135, "r") + l(40, 90, 200, 90, "r") + e(120, 90, 80, 45), "only"],
    ["Cùng bề rộng, elip dẹt dần khi lên gần tầm mắt.", l(20, 25, 220, 25, "r") + [[45, 4], [75, 9], [110, 15], [152, 21]].map(([y, b]) => e(120, y, 75, b)).join(""), "only"]] },
  { t: "Hình hộp", s: [
    ["Vẽ cạnh đứng gần mình nhất, rồi hai cạnh đáy xiên lên hai bên.", l(110, 75, 110, 150) + l(110, 150, 40, 125) + l(110, 150, 195, 120)],
    ["Kẻ hai cạnh trên gần như song song với cạnh dưới, hơi chụm lại khi ra xa.", l(110, 75, 40, 60) + l(110, 75, 195, 55)],
    ["Dựng hai cạnh đứng ngoài.", l(40, 60, 40, 125) + l(195, 55, 195, 120)],
    ["Nối mặt trên và tô đậm một mặt bên.", q([[40, 60], [110, 75], [195, 55], [126, 43]], W) + rep(8, i => l(118 + i * 10, 74 - i * 2.3, 118 + i * 10, 146 - i * 3.4))]] },
  { t: "Hình trụ", s: [
    ["Kẻ trục đứng, đánh dấu đỉnh và đáy.", l(120, 25, 120, 160, "r") + l(65, 50, 175, 50, "r") + l(65, 135, 175, 135, "r")],
    ["Vẽ elip trên. Elip đáy cùng bề rộng nhưng tròn hơn một chút.", e(120, 50, 55, 12) + e(120, 135, 55, 18)],
    ["Nối hai bên bằng hai nét thẳng.", l(65, 50, 65, 135) + l(175, 50, 175, 135)],
    ["Vẽ lại sạch, bỏ nửa sau của elip đáy. Đây chính là khối bàn tròn.", p("M65 50V135A55 18 0 0 0 175 135V50Z", W) + e(120, 50, 55, 12, W) + rep(5, i => l(140 + i * 8, 63 - i * 2, 140 + i * 8, 150 - i * 3)), "only"]] }];

/* Phối cảnh 1 điểm tụ */
const persp = (vx, vy, F = 180) => (x, y, z) => { const s = F / (F + z); return [vx + (x - vx) * s, vy + (y - vy) * s]; };
const room = (vx, vy, guides = true) => { const A = persp(vx, vy, 160), k = [[10, 10], [230, 10], [230, 170], [10, 170]];
  return { frame: r(10, 10, 220, 160), h: l(10, vy, 230, vy, "r") + dot(vx, vy), rays: k.map(([x, y]) => l(x, y, vx, vy, "r")).join(""), back: q(k.map(([x, y]) => A(x, y, 240))), edges: k.map(([x, y]) => l(x, y, ...A(x, y, 240))).join(""), A }; };
{ const a = room(120, 85), door = q([a.A(10, 170, 60), a.A(10, 60, 60), a.A(10, 60, 130), a.A(10, 170, 130)]), win = q([a.A(230, 120, 60), a.A(230, 45, 60), a.A(230, 45, 150), a.A(230, 120, 150)]);
S[2] = [
  { t: "Phòng tiệc trống", s: [
    ["Vẽ khung, kẻ đường chân trời, chấm điểm tụ.", a.frame + a.h],
    ["Nối 4 góc khung về điểm tụ bằng nét mờ.", a.rays],
    ["Vẽ tường cuối phòng: 4 góc nằm đúng trên 4 đường mờ. Đồ đậm phần cạnh phòng.", a.back + a.edges],
    ["Thêm cửa và cửa sổ. Cạnh trên và dưới hướng về điểm tụ, cạnh đứng giữ thẳng.", door + win]] },
  { t: "Cùng căn phòng, 3 vị trí điểm tụ", s: [[60, 85, "Điểm tụ lệch trái: thấy nhiều tường phải hơn."], [120, 50, "Điểm tụ cao: nhìn từ trên xuống, thấy nhiều sàn."], [120, 125, "Điểm tụ thấp: như đang ngồi, trần trông rất cao."]].map(([x, y, t]) => { const o = room(x, y); return [t, o.frame + o.h + o.back + o.edges, "only"]; }) }]; }

/* Tuần 3 */
{ const A = persp(120, 45, 150), z = i => i * 75, at = (x, i) => A(x, 170, z(i)), mid = i => at(55, i), L = i => at(20, i), R = i => at(90, i);
  const chair = (x, i) => { const [a, b] = at(x, i), s = 150 / (150 + z(i)); return r(a - 11 * s, b - 24 * s, 22 * s, 8 * s, W) + r(a - 11 * s, b - 52 * s, 22 * s, 28 * s, W) + l(a - 10 * s, b - 16 * s, a - 10 * s, b) + l(a + 10 * s, b - 16 * s, a + 10 * s, b); };
  const row = i => [30, 68, 172, 210].map(x => chair(x, i)).join("");
S[3] = [{ t: "Chia hàng ghế đều nhau theo chiều sâu", s: [
  ["Kẻ dải sàn chạy về điểm tụ, thêm đường giữa. Vẽ hai vạch ngang đầu tiên theo ý bạn.", l(10, 45, 230, 45, "r") + dot(120, 45) + l(...L(0), ...L(6)) + l(...R(0), ...R(6)) + l(...mid(0), 120, 45, "r") + l(...L(0), ...R(0)) + l(...L(1), ...R(1))],
  ["Từ góc trái vạch 1, kẻ chéo qua điểm giữa vạch 2. Nơi nó chạm cạnh phải là vạch 3.", l(...L(0), ...R(2), "r") + dot(...mid(1)) + l(...L(2), ...R(2))],
  ["Lặp lại từ vạch 2, vạch 3 cho đến đủ 6 hàng.", l(...L(1), ...R(3), "r") + l(...L(2), ...R(4), "r") + [3, 4, 5].map(i => l(...L(i), ...R(i))).join("")],
  ["Đặt ghế lên các vạch, vẽ từ hàng xa đến hàng gần. Làm đối xứng bên kia lối đi.", l(10, 45, 230, 45, "r") + dot(120, 45) + q([at(95, 0), at(145, 0), at(145, 6), at(95, 6)], LP) + [5, 4, 3, 2, 1, 0].map(row).join(""), "only"]] }]; }

/* Tuần 4 */
const man = (x, foot, h, f = W) => { const u = h / 7.5; return c(x, foot - h + u * .5, u * .5, f) + p(`M${n(x - u)} ${n(foot - h + u * 1.5)}Q${n(x)} ${n(foot - h + u)} ${n(x + u)} ${n(foot - h + u * 1.5)}L${n(x + u * .8)} ${n(foot - h * .47)}L${n(x + u * .6)} ${n(foot)}H${n(x + u * .1)}L${n(x)} ${n(foot - h * .42)}L${n(x - u * .1)} ${n(foot)}H${n(x - u * .6)}L${n(x - u * .8)} ${n(foot - h * .47)}Z`, f); };
const cloth = (x, y, a, b, h, f = W, top = W) => p(`M${x - a} ${y}L${x - a - 4} ${y + h}A${a + 4} ${b + 3} 0 0 0 ${x + a + 4} ${y + h}L${x + a} ${y}Z`, f) + e(x, y, a, b, top);
const seat = (x, y, s, f = W) => r(x - 13 * s, y - 34 * s, 26 * s, 30 * s, f) + e(x, y, 15 * s, 5 * s, f) + l(x - 13 * s, y + 3 * s, x - 14 * s, y + 28 * s) + l(x + 13 * s, y + 3 * s, x + 14 * s, y + 28 * s);
S[4] = [
  { t: "Bàn tròn và ghế", s: [
    ["Vẽ elip mặt bàn.", e(120, 80, 62, 14)],
    ["Khăn đổ xuống hơi xòe, mép dưới cong cùng chiều với elip.", p("M58 80L54 138A66 18 0 0 0 186 138L182 80")],
    ["Kẻ elip lớn hơn quanh bàn làm vị trí ghế.", e(120, 100, 100, 32, "none", 0, "r")],
    ["Ghế sau vẽ trước, rồi bàn, rồi ghế trước.", seat(75, 72, .8) + seat(120, 66, .8) + seat(165, 72, .8) + cloth(120, 80, 62, 14, 58) + seat(28, 104, 1) + seat(212, 104, 1) + seat(85, 140, 1.1) + seat(155, 140, 1.1), "only"]] },
  { t: "Ghế nhìn nghiêng", s: [
    ["Bắt đầu từ một hình hộp thấp cho phần ngồi.", q([[70, 95], [135, 108], [178, 90], [113, 79]])],
    ["Thả 4 chân thẳng đứng. Chân sau ngắn hơn trên giấy.", l(70, 95, 70, 152) + l(135, 108, 135, 168) + l(178, 90, 178, 146) + l(113, 88, 113, 134)],
    ["Dựng lưng ghế từ cạnh sau, cao gần bằng chân.", q([[113, 79], [113, 20], [178, 28], [178, 90]])],
    ["Thêm độ dày và nan lưng.", l(70, 95, 70, 101) + p("M70 101L135 114L178 96") + l(135, 108, 135, 114) + rep(4, i => l(126 + i * 13, 22 + i * 1.6, 126 + i * 13, 81 + i * 2.2))]] },
  { t: "Tỷ lệ người so với bàn", s: [
    ["Kẻ đường chân trời ngang tầm mắt.", l(10, 50, 230, 50, "r")],
    ["Người cao như bạn: mắt luôn nằm trên đường này, dù đứng gần hay xa.", man(45, 172, 130) + man(110, 128, 83) + man(150, 100, 53)],
    ["Mặt bàn cao gần nửa thân người. Đặt bàn cạnh người để so.", cloth(192, 122, 32, 7, 42) + l(45, 114, 160, 122, "r")]] }];

/* Tuần 5 */
{ const X = (a, b, x) => a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]), VL = [4, 40], VR = [236, 40], T = [120, 95], B = [120, 160], x1 = 62, x2 = 178;
  const cross = (a, b, u, v) => { const m = (b[1] - a[1]) / (b[0] - a[0]), k = (v[1] - u[1]) / (v[0] - u[0]), x = (u[1] - a[1] + m * a[0] - k * u[0]) / (m - k); return [x, a[1] + m * (x - a[0])]; };
  const l1 = [x1, X(T, VL, x1)], l2 = [x1, X(B, VL, x1)], r1 = [x2, X(T, VR, x2)], r2 = [x2, X(B, VR, x2)], bk = cross(l1, VR, r1, VL);
  const tier = (y, a, h, f) => p(`M${120 - a} ${y - h}V${y}A${a} ${a * .22} 0 0 0 ${120 + a} ${y}V${y - h}Z`, f) + e(120, y - h, a, a * .22, f);
S[5] = [{ t: "Bàn bánh cưới nhìn từ góc", s: [
  ["Kẻ đường chân trời, đặt hai điểm tụ sát hai mép. Vẽ cạnh đứng gần nhất.", l(4, 40, 236, 40, "r") + dot(...VL) + dot(...VR) + l(...T, ...B)],
  ["Từ đầu trên và đầu dưới, kẻ về cả hai điểm tụ.", [T, B].map(a => l(...a, ...VL, "r") + l(...a, ...VR, "r")).join("")],
  ["Chọn bề rộng, dựng hai cạnh đứng, khép mặt bàn.", q([l1, T, B, l2]) + q([T, r1, r2, B]) + l(...l1, ...VR, "r") + l(...r1, ...VL, "r") + q([l1, T, r1, bk])],
  ["Đặt bánh 3 tầng ở giữa mặt bàn, tô mặt bên tối hơn.", q([l1, T, B, l2], LP) + q([T, r1, r2, B], ROSE) + q([l1, T, r1, bk], W) + tier(82, 23, 17, W) + tier(64, 16, 15, LP) + tier(48, 10, 14, W) + bl(120, 29, 6, ROSE) + bl(103, 68, 4, ROSE) + bl(134, 50, 4, ROSE), "only"]] }]; }

/* Tuần 6 */
{ const base = (a, b) => cloth(105, 85, 50, 11, 55, a, b);
S[6] = [{ t: "Sáng tối và bóng đổ", s: [
  ["Vẽ khối bàn, đặt mũi tên cho hướng sáng. Cả tranh chỉ dùng một hướng.", base(W, W) + c(28, 24, 9, BUT) + l(40, 33, 62, 52, "r") + p("M52 51L62 52L60 42", "none", "r")],
  ["Để trắng phía gần đèn. Gạch thưa vùng giữa.", rep(7, i => l(98 + i * 9, 97 - i * .8, 98 + i * 9, 153.5 - i * 1.5))],
  ["Gạch dày thêm phía xa đèn nhất.", rep(8, i => l(125 + i * 4.2, 95 - i * 1, 126 + i * 4.4, 153 - i * 1.5))],
  ["Bóng đổ ngả ngược hướng đèn, đậm nhất sát chân bàn rồi nhạt dần.", e(172, 148, 56, 11, LIL) + base(W, W) + p("M118 95.6L120 153.4A54 14 0 0 0 159 140L155 85A50 11 0 0 1 118 95.6Z", LIL) + p("M138 93.3L142 150.2A54 14 0 0 0 159 140L155 85A50 11 0 0 1 138 93Z", "#a99ad6") + c(28, 24, 9, BUT) + l(40, 33, 62, 52, "r"), "only"]] }]; }

/* Tuần 7 */
const rose = (x, y, k, cl) => { const o = [[46, 6, .3], [32, 5, .9], [19, 4, .2], [9, 3, 1]]; return o.map(([R, m, a], i) => scal(x, y, R * k, m, a, cl ? [LP, PINK, ROSE, RED][i] : "none")).join("") + p(`M${n(x - 4 * k)} ${n(y)}a${n(4 * k)} ${n(4 * k)} 0 1 1 ${n(6 * k)} ${n(3 * k)}`); };
const daisy = (x, y, R, k, f) => rep(k, i => { const a = i * 360 / k; return `<g transform="rotate(${n(a)} ${x} ${y})">` + e(x, y - R * .64, R * .15, R * .36, f) + "</g>"; });
const golden = (k, R) => Array.from({ length: k }, (_, i) => { const a = i * 2.39996, d = R * Math.sqrt((i + .4) / k); return [d * Math.cos(a), d * Math.sin(a) * .9]; });
const four = (x, y, s, f, a = 20) => rep(4, i => { const t = (a + i * 90) * PI / 180; return c(x + s * .62 * Math.cos(t), y + s * .62 * Math.sin(t), s * .56, f); }) + c(x, y, s * .16, BUT);
S[7] = [
  { t: "Hoa hồng", s: [
    ["Bắt đầu bằng xoắn ốc nhỏ và 3 cánh ôm lấy nó.", p("M116 85a4 4 0 1 1 6 3") + scal(120, 85, 9, 3, 1)],
    ["Vòng 4 cánh, đặt lệch với vòng trong.", scal(120, 85, 19, 4, .2)],
    ["Thêm hai vòng cánh to dần. Cánh càng ngoài càng rộng.", scal(120, 85, 32, 5, .9) + scal(120, 85, 46, 6, .3)],
    ["Thêm lá, tô đậm ở tâm và nhạt dần ra ngoài.", leaf(75, 118, 48, 150, GR) + leaf(165, 118, 48, 30, GR) + rose(120, 85, 1, 1), "only"]] },
  { t: "Hoa cúc", s: [
    ["Vẽ nhụy tròn và vòng giới hạn đầu cánh.", c(120, 80, 13) + c(120, 80, 60, "none", "r")],
    ["Đặt 4 cánh theo hình chữ thập trước để hoa không bị lệch.", daisy(120, 80, 60, 4, W)],
    ["Chèn cánh vào giữa cho đủ một vòng.", daisy(120, 80, 60, 12, W)],
    ["Vẽ cuống, thêm chấm nhụy, tô màu.", p("M120 90Q128 140 118 174") + leaf(122, 155, 40, -25, GR) + daisy(120, 80, 60, 12, W) + c(120, 80, 13, BUT) + rep(6, i => c(120 + 7 * Math.cos(i), 80 + 7 * Math.sin(i), 1)), "only"]] },
  { t: "Hoa lan", s: [
    ["Kẻ 3 trục, cách đều như chữ Y ngược.", l(120, 88, 120, 20, "r") + l(120, 88, 65, 145, "r") + l(120, 88, 175, 145, "r")],
    ["Đặt 3 cánh thuôn lên 3 trục.", petal(120, 92, 74, 20, 0) + petal(120, 88, 76, 20, 136) + petal(120, 88, 76, 20, -136)],
    ["Hai cánh tròn lớn nằm ngang, đè lên 3 cánh kia.", petal(122, 88, 74, 44, -82) + petal(118, 88, 74, 44, 82)],
    ["Thêm phần môi ở giữa, tô hồng từ tâm ra.", petal(120, 92, 74, 20, 0, LP) + petal(120, 88, 76, 20, 136, LP) + petal(120, 88, 76, 20, -136, LP) + petal(122, 88, 74, 44, -82, W) + petal(118, 88, 74, 44, 82, W) + petal(120, 84, 34, 14, 180, ROSE) + c(113, 90, 6, ROSE) + c(127, 90, 6, ROSE) + c(120, 84, 5, BUT), "only"]] },
  { t: "Hoa sen", s: [
    ["Vẽ dáng cái bát làm giới hạn.", p("M50 65Q55 140 120 145Q185 140 190 65", "none", "r") + l(120, 25, 120, 145, "r")],
    ["Vẽ lớp cánh phía sau trước.", petal(120, 140, 112, 24, 0) + petal(120, 140, 108, 24, -24) + petal(120, 140, 108, 24, 24)],
    ["Hai bên thêm cánh xòe rộng, đầu nhọn.", petal(120, 142, 100, 24, -50) + petal(120, 142, 100, 24, 50) + petal(120, 142, 88, 19, -74) + petal(120, 142, 88, 19, 74)],
    ["Cánh trước đè lên trên. Đậm ở đầu cánh, nhạt ở gốc.", p("M120 142Q124 160 120 178") + [[108, 24, -24], [108, 24, 24], [112, 24, 0]].map(([a, b, d]) => petal(120, 140, a, b, d, PINK)).join("") + [[100, 24, 50], [88, 19, 74]].map(([a, b, d]) => petal(120, 142, a, b, -d, PINK) + petal(120, 142, a, b, d, PINK)).join("") + petal(120, 144, 84, 25, -20, LP) + petal(120, 144, 84, 25, 20, LP) + petal(120, 146, 74, 24, 0, W), "only"]] },
  { t: "Hoa cẩm tú cầu", s: [
    ["Vẽ vòng tròn lớn, rồi một bông 4 cánh ở giữa.", c(120, 82, 58, "none", "r") + four(120, 82, 13, W)],
    ["Rải các bông 4 cánh, xoay mỗi bông một hướng.", golden(9, 40).map(([a, b], i) => four(120 + a, 82 + b, 13, W, i * 25)).join("")],
    ["Lấp kín vòng tròn. Bông ở rìa vẽ nhỏ hơn.", golden(26, 54).slice(9).map(([a, b], i) => four(120 + a, 82 + b, 11, W, i * 33)).join("")],
    ["Thêm lá to, pha 2 đến 3 sắc gần nhau.", leaf(85, 130, 56, 160, GR) + leaf(155, 130, 56, 20, GR) + c(120, 82, 54, LIL) + golden(30, 54).reverse().map(([a, b], i) => four(120 + a, 82 + b, 12.5, [BLU, LIL, "#b9d3f2"][i % 3], i * 33)).join(""), "only"]] },
  { t: "Cùng một bông, 3 góc nhìn", s: [
    ["Nhìn thẳng: vòng giới hạn là hình tròn.", c(120, 90, 60, "none", "r") + daisy(120, 90, 60, 12, W) + c(120, 90, 13, BUT), "only"],
    ["Nghiêng: ép vòng tròn thành elip, nhụy nhô lên.", `<g transform="translate(0 45) scale(1 .5)">` + c(120, 90, 60, "none", "r") + daisy(120, 90, 60, 12, W) + "</g>" + p("M107 88Q120 74 133 88Q120 98 107 88Z", BUT) + p("M120 120Q124 150 118 174"), "only"],
    ["Nhìn ngang: cánh xòe như cái quạt trên đài hoa.", [-78, 78, -58, 58, -38, 38, -18, 18, 0].map(a => petal(120, 112, 62, 9, a)).join("") + p("M106 106Q120 126 134 106Q120 114 106 106Z", GR) + p("M120 118Q124 150 118 176"), "only"]] }];

/* Tuần 8 */
{ const big = [[95, 82, 19], [132, 70, 21], [150, 98, 17]], med = [[112, 104, 13], [74, 100, 12], [168, 78, 12], [108, 58, 12]], sm = [[60, 84, 6], [184, 96, 6], [88, 58, 6], [156, 52, 6], [132, 112, 7], [176, 112, 6]];
  const lv = f => [[62, 100, 34, 165], [70, 74, 32, 210], [112, 50, 30, 265], [160, 56, 32, 315], [182, 86, 32, 350], [178, 108, 32, 20]].map(a => leaf(...a, f)).join("");
  const vase = f => p("M88 116H156L146 160H98Z", f);
S[8] = [
  { t: "Cành lá", s: [
    ["Vẽ một đường cong làm sống cành.", p("M40 160Q110 120 200 30")],
    ["Đánh dấu vị trí lá, so le hai bên.", [[66, 143], [92, 126], [116, 107], [140, 87], [164, 64]].map(a => dot(...a)).join("")],
    ["Vẽ lá nhọn dần về phía ngọn, nghiêng theo chiều mọc.", [[66, 143, 42, -85], [92, 126, 42, 5], [116, 107, 38, -95], [140, 87, 34, -5], [164, 64, 28, -100], [200, 30, 24, -48]].map(a => leaf(...a)).join("")],
    ["Tô xanh, để vài lá nhạt hơn cho có lớp.", p("M40 160Q110 120 200 30") + [[66, 143, 42, -85], [92, 126, 42, 5], [116, 107, 38, -95], [140, 87, 34, -5], [164, 64, 28, -100], [200, 30, 24, -48]].map((a, i) => leaf(...a, i % 2 ? "#d3e8cd" : GR)).join(""), "only"]] },
  { t: "Centerpiece thấp", s: [
    ["Vẽ bình và vòng elip giới hạn cụm hoa.", vase("none") + e(120, 84, 74, 42, "none", 0, "r")],
    ["Đặt 3 bông lớn thành hình tam giác lệch.", big.map(a => bl(...a)).join("")],
    ["Chèn hoa vừa vào khoảng trống, để vài bông chồng lên nhau.", med.map(a => bl(...a)).join("")],
    ["Cho lá và hoa nhỏ vượt ra ngoài vòng elip để cụm hoa bớt cứng.", lv(GR) + vase(BLU) + med.map((a, i) => bl(...a, [BUT, W][i % 2])).join("") + big.map((a, i) => bl(...a, [PINK, ROSE, LP][i])).join("") + sm.map(a => bl(...a, BUT)).join(""), "only"]] },
  { t: "Centerpiece cao", s: [
    ["Vẽ chân đế mảnh trên mặt bàn. Cụm hoa bắt đầu cao hơn đầu người đang ngồi.", e(120, 162, 80, 12) + e(120, 156, 22, 5) + l(117, 155, 117, 82) + l(123, 155, 123, 82)],
    ["Vẽ quả cầu làm giới hạn.", c(120, 50, 38, "none", "r")],
    ["Phủ hoa lớn ở giữa, hoa nhỏ ra rìa.", golden(14, 32).reverse().map(([a, b], i) => bl(120 + a, 52 + b, i > 8 ? 13 : 9)).join("")],
    ["Thêm cành rủ xuống hai bên và tô màu.", e(120, 162, 80, 12, LP) + e(120, 156, 22, 5, BUT) + r(117, 82, 6, 73, BUT) + [[88, 62, 40, 110], [152, 62, 40, 70], [96, 76, 34, 100], [144, 76, 34, 80], [90, 32, 26, 215], [150, 32, 26, 325]].map(a => leaf(...a, GR)).join("") + golden(16, 32).reverse().map(([a, b], i) => bl(120 + a, 52 + b, i > 9 ? 13 : 9, [PINK, W, ROSE, BUT][i % 4])).join(""), "only"]] }]; }

/* Tuần 9 */
{ const sw = (d, y) => p(`M30 ${30 + y * .3}Q120 ${d} 210 ${30 + y * .3}`), hem = "M60 70L50 140Q60 156 70 142Q82 160 95 146Q108 164 120 148Q132 164 145 146Q158 160 170 142Q180 156 190 140L180 70";
S[9] = [
  { t: "Vải rủ giữa hai điểm treo", s: [
    ["Đánh dấu hai điểm treo, vẽ mép dưới võng sâu.", dot(30, 30) + dot(210, 30) + sw(170, 0)],
    ["Mép trên võng nông hơn nhiều.", sw(62, 0)],
    ["Nếp gấp chạy từ hai điểm treo, tách xa nhau ở giữa.", sw(88, 0) + sw(116, 0) + sw(143, 0)],
    ["Thêm hai đuôi vải thả hai bên và một dải bóng.", p("M30 30Q120 62 210 30Q120 170 30 30Z", LP) + p("M30 30Q120 116 210 30Q120 143 30 30Z", PINK) + sw(88, 0) + [30, 210].map(x => p(`M${x} 30L${x - 14} 150L${x - 5} 142L${x + 3} 154L${x + 13} 144Z`, LP) + l(x, 34, x - 3, 140) + l(x, 34, x + 6, 142) + bl(x, 30, 9, ROSE)).join(""), "only"]] },
  { t: "Rèm buộc một bên", s: [
    ["Vẽ thanh treo và điểm buộc.", l(40, 22, 200, 22) + dot(78, 100)],
    ["Hai mép vải chạy từ thanh treo, bóp lại ở điểm buộc.", p("M60 22Q58 70 68 100") + p("M180 22Q165 85 88 100")],
    ["Bên dưới điểm buộc, vải xòe ra và rơi thẳng.", p("M68 100Q58 130 56 168Q68 160 78 168Q90 160 104 168Q102 130 88 100")],
    ["Thêm nếp gấp chụm về điểm buộc, vẽ dây buộc.", l(40, 22, 200, 22) + p("M60 22Q58 70 68 100Q58 130 56 168Q68 160 78 168Q90 160 104 168Q102 130 88 100Q165 85 180 22Z", BLU) + p("M84 22Q78 70 72 98") + p("M110 22Q100 75 77 98") + p("M145 22Q130 80 84 98") + p("M74 104Q70 130 68 160") + p("M80 104Q84 130 90 160") + r(65, 96, 26, 8, BUT), "only"]] },
  { t: "Khăn bàn có nếp", s: [
    ["Vẽ mặt bàn.", e(120, 70, 60, 13)],
    ["Mép khăn là đường lượn sóng, không phải đường cong trơn.", p(hem)],
    ["Kẻ nếp từ chỗ lõm của sóng ngược lên mép bàn, nhạt dần.", [[70, 142, 74], [95, 146, 98], [120, 148, 121], [145, 146, 143], [170, 142, 166]].map(([x, y, t]) => l(x, y, t, 92)).join("")],
    ["Tô bóng một bên của mỗi nếp.", p(hem + "Z", W) + [[70, 142, 74], [95, 146, 98], [120, 148, 121], [145, 146, 143], [170, 142, 166]].map(([x, y, t]) => p(`M${t} 90L${x} ${y}Q${x + 5} ${y + 9} ${x + 11} ${y + 7}Z`, LIL)).join("") + e(120, 70, 60, 13, W), "only"]] }]; }

/* Tuần 10 */
{ const N = (inner) => `<rect x="0" y="0" width="240" height="180" fill="#dcd5f0" stroke="none"/>` + inner, fl = (x, y, s = 1) => p(`M${x} ${y}Q${x - 6 * s} ${y - 8 * s} ${x} ${y - 20 * s}Q${x + 6 * s} ${y - 8 * s} ${x} ${y}Z`, BUT), rope = i => { const t = i / 10; return [15 + 210 * t, 35 + 4 * 60 * t * (1 - t)]; };
S[10] = [
  { t: "Nến trong cốc", s: [
    ["Vẽ cốc: hai elip và hai cạnh bên.", e(120, 45, 38, 8) + l(82, 45, 86, 145) + l(158, 45, 154, 145) + p("M86 145A34 9 0 0 0 154 145")],
    ["Đặt cây nến là một hình trụ nhỏ bên trong.", p("M104 95V142A16 4 0 0 0 136 142V95") + e(120, 95, 16, 4)],
    ["Vẽ ngọn lửa hình giọt nước.", l(120, 95, 120, 88) + fl(120, 89)],
    ["Tô nền tối, chừa vùng sáng quanh lửa. Sáng nhất khi nền tối nhất.", N(`<circle cx="120" cy="80" r="60" fill="#fdf3c8" stroke="none"/>` + e(120, 45, 38, 8) + l(82, 45, 86, 145) + l(158, 45, 154, 145) + p("M86 145A34 9 0 0 0 154 145") + p("M104 95V142A16 4 0 0 0 136 142V95Z", W) + e(120, 95, 16, 4, W) + fl(120, 90)), "only"]] },
  { t: "Đèn dây", s: [
    ["Dây võng xuống giữa hai điểm treo.", dot(15, 35) + dot(225, 35) + p("M15 35Q120 155 225 35")],
    ["Chia khoảng đều theo chiều dài dây.", rep(9, i => c(...rope(i + 1), 1.5, "#43278f"))],
    ["Treo bóng thẳng đứng, không vuông góc với dây.", rep(9, i => { const [x, y] = rope(i + 1); return l(x, y, x, y + 6) + c(x, y + 14, 8, W); })],
    ["Tô nền tối, bóng vàng.", N(p("M15 35Q120 155 225 35") + rep(9, i => { const [x, y] = rope(i + 1); return `<circle cx="${n(x)}" cy="${n(y + 14)}" r="15" fill="#f1e9e0" stroke="none"/>` + l(x, y, x, y + 6) + c(x, y + 14, 8, BUT); })), "only"]] },
  { t: "Đèn lồng", s: [
    ["Vẽ trục đứng và thân elip.", l(120, 10, 120, 172, "r") + e(120, 78, 52, 42)],
    ["Thêm nắp trên và đế dưới.", r(100, 32, 40, 8, W) + r(100, 116, 40, 8, W) + l(120, 10, 120, 32)],
    ["Nan đèn là các elip hẹp dần về giữa.", e(120, 78, 34, 42) + e(120, 78, 14, 42)],
    ["Thêm tua, tô đỏ và vàng.", l(120, 10, 120, 32) + e(120, 78, 52, 42, RED) + e(120, 78, 34, 42) + e(120, 78, 14, 42) + r(100, 32, 40, 8, BUT) + r(100, 116, 40, 8, BUT) + rep(5, i => l(112 + i * 4, 124, 110 + i * 5, 165)), "only"]] },
  { t: "Đèn chùm", s: [
    ["Vẽ trục giữa và elip cho vòng đèn.", l(120, 8, 120, 140) + e(120, 108, 80, 18, "none", 0, "r")],
    ["Đánh dấu 6 vị trí nến trên elip.", [[40, 108], [200, 108], [82, 92], [158, 92], [78, 123], [162, 123]].map(a => dot(...a)).join("")],
    ["Tay đèn cong từ trục ra từng vị trí.", [[40, 108], [200, 108], [82, 92], [158, 92], [78, 123], [162, 123]].map(([x, y]) => p(`M120 128Q${(x + 120) / 2} ${y + 34} ${x} ${y}`)).join("")],
    ["Đặt nến và thêm hạt pha lê.", l(120, 8, 120, 140) + p("M112 40Q100 85 112 128H128Q140 85 128 40Z", BUT) + [[82, 92], [158, 92], [40, 108], [200, 108], [78, 123], [162, 123]].map(([x, y]) => p(`M120 128Q${(x + 120) / 2} ${y + 34} ${x} ${y}`) + e(x, y, 8, 3, BUT) + r(x - 3, y - 17, 6, 17, W) + fl(x, y - 17, .6) + l(x, y + 3, x, y + 9) + e(x, y + 13, 2.5, 4, BLU)).join("") + e(120, 146, 6, 8, BLU), "only"]] }]; }

/* Backdrop dùng chung */
const drop = (bg, cur, flo, acc, arch) => r(20, 15, 200, 125, bg) + [[20, 62], [178, 220]].map(([a, b]) => p(`M${a} 15H${b}V140H${a}Z`, cur) + rep(3, i => l(a + (i + 1) * 10.5, 15, a + (i + 1) * 10.5, 140))).join("") + p("M82 140V80A38 38 0 0 1 158 80V140Z", arch) + r(10, 140, 220, 14, W) + rep(11, i => { const t = PI * (1.08 - i / 10 * 1.16); return bl(120 + 38 * Math.cos(t), 80 - 38 * Math.sin(t), i % 3 === 0 ? 9 : 7, i % 3 === 0 ? acc : flo); }) + [[80, 130, 10], [92, 136, 7], [74, 116, 7], [160, 130, 10], [148, 136, 7], [166, 116, 7]].map((a, i) => bl(...a, i % 3 === 0 ? acc : flo)).join("");
const pal = (a, b, d) => r(30, 162, 108, 12, a) + r(138, 162, 54, 12, b) + r(192, 162, 18, 12, d);
S[11] = [{ t: "Một backdrop, 3 bảng màu", s: [
  ["Vẽ nét một lần, rồi can thành 3 bản giống nhau.", drop(W, W, W, W, W), "only"],
  ["Tươi vui: xanh nhạt làm nền, hồng phụ, đỏ nhấn.", drop(BLU, LP, W, RED, W) + pal(BLU, LP, RED), "only"],
  ["Ấm và truyền thống: kem làm nền, đỏ phụ, vàng nhấn.", drop("#fff3dc", RED, W, "#f2c14e", "#fff9ee") + pal("#fff3dc", RED, "#f2c14e"), "only"],
  ["Vườn xanh: trắng xanh làm nền, xanh lá phụ, tím nhấn.", drop("#eef6ea", GR, W, "#b9a7e6", W) + pal("#eef6ea", GR, "#b9a7e6"), "only"]] }];

/* Tuần 12 */
S[12] = [{ t: "6 ô chất liệu", s: [
  ["Gỗ: vân chạy dọc, ôm quanh mắt gỗ.", r(30, 20, 180, 140, WOOD) + [35, 52, 128, 146].map((y, i) => p(`M30 ${y}Q90 ${y + (i % 2 ? 7 : -7)} 210 ${y}`)).join("") + e(125, 90, 14, 6) + e(125, 90, 32, 14) + p("M30 74Q80 72 125 66Q170 72 210 74") + p("M30 106Q80 108 125 114Q170 108 210 106"), "only"],
  ["Kính: gần như để trống, chỉ có mép và vài vệt sáng chéo.", r(30, 20, 180, 140, "#eef6fc") + r(36, 26, 168, 128) + p("M60 130L130 40H150L80 130Z", W) + p("M100 130L170 40H176L106 130Z", W), "only"],
  ["Kim loại: các dải sáng tối sát nhau, chuyển đột ngột.", r(30, 20, 180, 140, W) + [[30, 22, "#d9a93a"], [52, 14, "#f7dd8a"], [66, 34, W], [100, 12, "#f7dd8a"], [112, 36, "#b9852a"], [148, 20, "#f7dd8a"], [168, 14, W], [182, 28, "#d9a93a"]].map(([x, w, f]) => r(x, 20, w, 140, f)).join(""), "only"],
  ["Lụa: nếp mềm, vệt sáng dài chạy theo nếp.", r(30, 20, 180, 140, PINK) + [[40, W], [95, LP], [150, W]].map(([x, f]) => p(`M${x} 20Q${x + 38} 65 ${x + 8} 110T${x + 26} 160H${x + 40}Q${x + 14} 135 ${x + 28} 110T${x + 18} 20Z`, f)).join(""), "only"],
  ["Mây tre: đan chéo, nan này đè nan kia đều nhau.", r(30, 20, 180, 140, "#f3dfb8") + rep(7, a => rep(9, b => (a + b) % 2 ? r(30 + b * 20, 24 + a * 20, 20, 12, WOOD) : r(34 + b * 20, 20 + a * 20, 12, 20, "#ecd09a"))), "only"],
  ["Gương: phản chiếu lại vật đứng trước nó, nhạt hơn vật thật.", r(30, 20, 180, 140, W) + p("M60 150V75A40 40 0 0 1 140 75V150Z", BLU) + p("M67 150V75A33 33 0 0 1 133 75V150") + `<g opacity=".45">` + bl(112, 118, 13, PINK) + bl(96, 124, 9, BUT) + "</g>" + bl(160, 128, 17, PINK) + bl(182, 138, 12, BUT) + bl(146, 142, 9, W), "only"]] }];

/* Tuần 13 */
{ // chữ song hỷ, khung 100 x 100
  const hy = (x, y, s, cl) => { const L = (a, b, d, g) => l(x + a * s, y + b * s, x + d * s, y + g * s), B = (a, b, w, h) => r(x + a * s, y + b * s, w * s, h * s);
    const half = o => [L(o + 22, 0, o + 22, 24), L(o + 6, 24, o + 38, 24), B(o + 8, 33, 28, 15), L(o + 14, 53, o + 17, 62), L(o + 30, 53, o + 27, 62), B(o + 8, 74, 28, 22)];
    const a = half(0), b = half(56); return { top: a[0] + b[0] + L(2, 11, 98, 11) + a[1] + b[1], mid: a[2] + b[2], bar: a[3] + a[4] + b[3] + b[4] + L(0, 65, 100, 65), low: a[5] + b[5] }; };
  const H = hy(55, 22, 1.3), all = (x, y, s) => `<g class="hy">` + Object.values(hy(x, y, s)).join("") + "</g>";
  const box = (x, y, a, f) => p(`M${x - a} ${y}V${y + a * .8}A${a} ${a * .25} 0 0 0 ${x + a} ${y + a * .8}V${y}Z`, f) + p(`M${x - a - 3} ${y}Q${x - a} ${y - a * .8} ${x} ${y - a * .8}Q${x + a} ${y - a * .8} ${x + a + 3} ${y}A${a + 3} ${a * .28} 0 0 1 ${x - a - 3} ${y}Z`, f) + c(x, y - a * .9, a * .12, BUT);
  const can = x => r(x - 3, 78, 6, 26, RED) + p(`M${x} 78Q${x - 4} 72 ${x} 64Q${x + 4} 72 ${x} 78Z`, BUT) + r(x - 7, 104, 14, 4, BUT);
S[13] = [
  { t: "Chữ song hỷ", s: [
    ["Kẻ khung vuông và trục giữa. Hai nửa giống hệt nhau.", r(55, 22, 130, 126, "none", "r") + l(120, 14, 120, 158, "r")],
    ["Vẽ phần trên: hai nét đứng, một nét ngang dài nối cả hai bên.", H.top],
    ["Hai ô chữ nhật nhỏ, rồi nét ngang dài thứ hai.", H.mid + H.bar],
    ["Kết bằng hai ô lớn hơn ở dưới. Đi nét dày, tô đỏ.", c(120, 85, 82, "#fdeaea") + all(62, 28, 1.16), "only"]] },
  { t: "Mâm quả", s: [
    ["Bắt đầu bằng hình trụ thấp.", e(120, 85, 60, 15) + l(60, 85, 60, 132) + l(180, 85, 180, 132) + p("M60 132A60 15 0 0 0 180 132")],
    ["Úp nắp vòm rộng hơn thân một chút.", p("M56 85Q60 38 120 38Q180 38 184 85")],
    ["Thêm núm và nơ vải.", c(120, 32, 7) + p("M120 50Q90 32 84 54Q92 68 120 54Q148 68 156 54Q150 32 120 50Z", W)],
    ["Tô đỏ, viền vàng, dán chữ hỷ ở thân.", box(120, 85, 60, RED) + p("M56 85A63 17 0 0 0 184 85") + p("M120 50Q90 32 84 54Q92 68 120 54Q148 68 156 54Q150 32 120 50Z", BUT) + c(120, 124, 17, BUT) + all(110, 114, .2), "only"]] },
  { t: "Bàn gia tiên", s: [
    ["Vẽ bàn nhìn thẳng và khung phông phía sau. Kẻ trục giữa để giữ đối xứng.", r(35, 12, 170, 96) + r(28, 108, 184, 8) + r(36, 116, 168, 50) + l(120, 5, 120, 172, "r")],
    ["Đặt lư hương ở giữa, hai chân nến hai bên.", p("M106 92H134L130 108H110Z", W) + l(114, 92, 112, 74) + l(120, 92, 120, 72) + l(126, 92, 128, 74) + can(82) + can(158)],
    ["Thêm bình hoa một bên, mâm trái cây một bên.", r(48, 88, 14, 20, W) + bl(48, 82, 8) + bl(62, 82, 8) + bl(55, 72, 8) + e(185, 105, 16, 3, W) + c(177, 97, 6, W) + c(189, 97, 6, W) + c(183, 88, 6, W)],
    ["Treo chữ hỷ ở giữa phông. Đỏ và vàng là chính, thêm một màu dịu cho nền.", r(35, 12, 170, 96, LP) + c(120, 42, 26, W) + all(104, 26, .32) + r(28, 108, 184, 8, WOOD) + r(36, 116, 168, 50, RED) + p("M36 116Q78 148 120 116Q162 148 204 116", BUT) + p("M106 92H134L130 108H110Z", BUT) + l(114, 92, 112, 74) + l(120, 92, 120, 72) + l(126, 92, 128, 74) + can(82) + can(158) + r(48, 88, 14, 20, BLU) + bl(48, 82, 8, W) + bl(62, 82, 8, ROSE) + bl(55, 72, 8, BUT) + e(185, 105, 16, 3, W) + c(177, 97, 6, "#f2a24e") + c(189, 97, 6, "#f2a24e") + c(183, 88, 6, GR), "only"]] },
  { t: "Cổng cưới", s: [
    ["Dựng hai cột và vòm bằng nửa hình tròn. Vẽ người cao 165 cm bên cạnh để giữ tỷ lệ.", p("M80 160V74A45 45 0 0 1 170 74V160") + man(36, 160, 100) + l(15, 160, 225, 160)],
    ["Thêm nét trong song song để có độ dày.", p("M90 160V74A35 35 0 0 1 160 74V160")],
    ["Đặt hoa lệch một góc trên và một góc dưới, chừa chỗ trống.", [[84, 62, 12], [93, 46, 10], [108, 34, 9], [80, 80, 9], [166, 148, 12], [172, 132, 9], [156, 154, 8]].map(a => bl(...a)).join("")],
    ["Thêm lá, bảng tên và màu.", l(15, 160, 225, 160) + p("M80 160V74A45 45 0 0 1 170 74V160H160V74A35 35 0 0 0 90 74V160Z", BUT) + r(103, 82, 44, 26, W) + l(110, 92, 140, 92) + l(114, 99, 136, 99) + l(110, 82, 110, 45) + l(140, 82, 140, 45) + [[80, 70, 26, 190], [90, 42, 26, 235], [110, 32, 28, -15], [80, 86, 26, 110], [172, 130, 26, -60], [174, 150, 28, 0]].map(a => leaf(...a, GR)).join("") + [[84, 62, 12, ROSE], [93, 46, 10, W], [108, 34, 9, PINK], [80, 80, 9, BUT], [166, 148, 12, ROSE], [172, 132, 9, PINK], [156, 154, 8, W]].map(a => bl(...a)).join(""), "only"]] }]; }

/* Tuần 17 */
S[17] = [{ t: "4 kiểu bố cục để thử", s: [
  ["Đối xứng: trang trọng, hợp lễ gia tiên.", r(20, 20, 200, 130) + l(120, 12, 120, 158, "r") + p("M85 150V85A35 35 0 0 1 155 85V150", BLU) + c(50, 125, 20, PINK) + c(190, 125, 20, PINK), "only"],
  ["Lệch: một khối lớn cân với vài khối nhỏ, trẻ trung hơn.", r(20, 20, 200, 130) + c(75, 85, 45, BLU) + c(48, 128, 18, PINK) + c(180, 135, 13, PINK) + c(200, 140, 8, BUT), "only"],
  ["Tam giác: cao thấp nối nhau, mắt đi theo một đường.", r(20, 20, 200, 130) + q([[45, 145], [95, 35], [205, 145]], "none", "r") + r(80, 45, 30, 105, BLU) + r(125, 90, 30, 60, PINK) + r(168, 118, 30, 32, BUT), "only"],
  ["Khoảng trống: để hơn nửa phông trống, điểm nhấn nổi hẳn lên.", r(20, 20, 200, 130) + c(165, 110, 24, PINK) + c(188, 128, 14, BUT) + c(146, 132, 10, BLU), "only"]] }];

/* Tuần 21: phòng 14 x 10 m, 13,5 đơn vị = 1 m */
{ const T = [[60, 63], [60, 107.6], [180, 41], [180, 85.6], [180, 130.2]], tb = (f, g) => T.map(([x, y]) => c(x, y, 12.15, f) + rep(10, i => { const a = i * PI / 5; return c(x + 16.4 * Math.cos(a), y + 16.4 * Math.sin(a), 2.9, g); })).join("");
  const base = r(25, 18, 189, 135) + `<path d="M108 153H132" class="gap"/>` + p("M108 153V141A12 12 0 0 1 120 153") + `<path d="M25 128V146" class="gap"/>`, stage = f => r(88, 18, 64, 22, f) + txt(120, 32, "Sân khấu");
S[21] = [{ t: "Mặt bằng 50 khách, phòng 14 x 10 m", s: [
  ["Vẽ phòng đúng tỷ lệ, đánh dấu cửa ra vào ở dưới và cửa giao đồ bên trái.", base + txt(120, 170, "14 m") + txt(13, 88, "10 m")],
  ["Đặt sân khấu ở tường cuối, đối diện cửa vào.", stage(W)],
  ["Đặt 5 bàn tròn 10 người, đường kính 180 cm. Hai mép bàn cách nhau 150 cm.", tb(W, W)],
  ["Kiểm tra lối đi: từ cửa thẳng đến sân khấu, và từ cửa giao đồ vào trong. Không bàn nào chắn đường.", base + stage(LP) + tb(BUT, W) + p("M120 150V46", "none", "r") + p("M28 137H116", "none", "r"), "only"]] }]; }

/* Tuần 25: 50 đơn vị = 1 m */
{ const dim = (x1, y1, x2, y2, t, tx, ty) => l(x1, y1, x2, y2, "d") + (y1 === y2 ? l(x1, y1 - 4, x1, y1 + 4, "d") + l(x2, y2 - 4, x2, y2 + 4, "d") : l(x1 - 4, y1, x1 + 4, y1, "d") + l(x2 - 4, y2, x2 + 4, y2, "d")) + txt(tx, ty, t);
  const st = l(30, 150, 200, 150) + p("M70 150V75A45 45 0 0 1 160 75V150");
S[25] = [{ t: "Mặt đứng cổng hoa có kích thước", s: [
  ["Vẽ cổng nhìn thẳng, không phối cảnh. Tỷ lệ 1:20 là vừa một trang.", st],
  ["Ghi chiều cao và chiều rộng tổng, đường ghi nằm ngoài hình.", dim(70, 165, 160, 165, "180 cm", 115, 178) + dim(45, 30, 45, 150, "240 cm", 22, 94)],
  ["Khoanh vùng hoa và ghi kích thước từng vùng.", e(82, 52, 27, 17, LP, -50) + e(158, 137, 14, 20, LP, 15) + txt(196, 118, "Hoa 40 cm") + txt(98, 14, "Hoa 90 cm")],
  ["Chú thích vật liệu và cách cố định. Chân đế và đối trọng để thợ tính.", l(158, 80, 178, 66, "d") + txt(206, 64, "Khung sắt") + l(140, 150, 176, 160, "d") + txt(205, 163, "Đế nặng")]] }]; }

window.PEN = { n, p, l, c, e, q, r, txt, rep, dot, bl, leaf, petal, cloth, seat, persp, W, PINK, ROSE, BUT, GR, RED, BLU, LIL, LP, WOOD };
const steps = (n_) => S[n_].map(m => { let old = "";
  return `<h4>${m.t}</h4><ol class="demo">` + m.s.map(([cap, svg, only], i) => { if (only) old = ""; const out = `<li><svg viewBox="0 0 240 180" role="img" aria-label="${m.t}, hình ${i + 1}"><g class="${m.full ? "" : "old"}">${old}</g><g>${svg}</g></svg><p>${cap}</p></li>`; old += svg; return out; }).join("") + "</ol>"; }).join("");
window.renderSample = steps;
})();
