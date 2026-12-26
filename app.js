const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

/* Lưu tiến độ trên trình duyệt */
const KEY = "vedecor";
const blank = () => ({ weeks: {}, dossier: {}, score: {}, extra: {} });
let state = blank();
try { state = { ...state, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };

/* Một dòng bài học: ô tick, tên bài, bài tập, hình mẫu */
function item({ id, no, what, out, sample, label, done, name, set }) {
  const box = el("input", { type: "checkbox", checked: !!done });
  box.setAttribute("aria-label", `${name}: ${what}`);
  box.onchange = () => set(box.checked);
  const li = el("li", { id }, el("span", { className: "no", textContent: no }),
    el("label", {}, box, el("span", { className: "what", textContent: what }), el("span", { className: "out", textContent: out })));
  if (SAMPLES[sample]) {
    const sum = el("summary", { textContent: label }), body = el("div"), d = el("details", { className: "sample" }, sum, body);
    d.ontoggle = () => { sum.textContent = d.open ? "Ẩn hình" : label; if (d.open && !body.innerHTML) body.innerHTML = renderSample(sample); };
    li.append(d);
  }
  return li;
}

/* Giáo trình */
let w = 0;
STAGES.forEach((s, i) => {
  const list = el("ol", { className: "weeks" }), group = el("div");
  s.weeks.forEach(([what, out]) => {
    const n = ++w;
    list.append(item({ id: "tuan-" + n, no: n, what, out, sample: n, label: "Xem mẫu vẽ", done: state.weeks[n], name: "Xong tuần " + n,
      set: on => { on ? state.weeks[n] = 1 : delete state.weeks[n]; save(); progress(); } }));
    const a = el("a", { href: "#tuan-" + n, textContent: n }); a.dataset.n = n; group.append(a);
  });
  $("cells").append(group);
  const h = el("h3", {}, el("span", { className: "no", textContent: i + 1 }), s.name);
  const art = el("article", { className: "stage", id: "giai-doan-" + (i + 1) }, h, el("p", { textContent: s.goal }),
    el("div", { className: "colhead" }, el("span"), el("span", { textContent: "Học gì" }), el("span", { textContent: "Bài nộp" })), list,
    el("p", { className: "result" }, el("b", { textContent: "Để qua giai đoạn: " }), s.result));
  s.notes.forEach(([t, body, cls]) => art.append(el("p", { className: "note " + (cls || "") }, el("b", { textContent: t + ": " }), body)));
  if (i === STAGES.length - 1) {
    const ul = el("ul", { className: "dossier" });
    DOSSIER.forEach((d, k) => { const b = el("input", { type: "checkbox", checked: !!state.dossier[k] });
      b.onchange = () => { state.dossier[k] = b.checked; save(); }; ul.append(el("li", {}, el("label", {}, b, el("span", { textContent: d })))); });
    art.append(el("h4", { textContent: "Hồ sơ hoàn chỉnh cần đủ" }), ul);
  }
  $("stages").append(art);
});
const TOTAL = w;
function progress() {
  let done = 0, next = 0;
  for (let n = 1; n <= TOTAL; n++) state.weeks[n] ? done++ : next ||= n;
  $("count").textContent = done === TOTAL ? `Đã xong cả ${TOTAL} tuần` : `Đã xong ${done} trên ${TOTAL} tuần`;
  document.querySelectorAll("#cells a").forEach(a => { const n = +a.dataset.n;
    a.className = state.weeks[n] ? "done" : n === next ? "next" : "";
    a.setAttribute("aria-label", `Tuần ${n}${state.weeks[n] ? ", đã xong" : ""}`); });
  $("resume").textContent = next ? `Học tuần ${next}` : "Xem hồ sơ cuối";
  $("resume").href = next ? "#tuan-" + next : "#giai-doan-6";
}
progress();
{ // mở sẵn mẫu của tuần đang học
  const now = document.querySelector("#cells .next"), d = now && document.querySelector(`#tuan-${now.dataset.n} details`);
  if (d) d.open = true;
}

/* Học sketch và học màu nước */
for (const [key, lessons] of Object.entries(EXTRA)) lessons.forEach(([what, out], i) => {
  const k = key + (i + 1);
  $(key).append(item({ id: k, no: i + 1, what, out, sample: k, label: "Xem cách vẽ", done: state.extra[k], name: "Xong bài " + (i + 1),
    set: on => { on ? state.extra[k] = 1 : delete state.extra[k]; save(); } }));
});
["sketch1", "nuoc1"].forEach(id => $(id).querySelector("details").open = true);

/* Chấm bài */
CRITERIA.forEach(([name, ok], i) => {
  const pts = el("div", { className: "pts" });
  [0, 1, 2].forEach(v => { const r = el("input", { type: "radio", name: "c" + i, value: v, checked: state.score[i] === v });
    r.setAttribute("aria-label", v + " điểm"); r.onchange = () => { state.score[i] = v; save(); grade(); };
    pts.append(el("label", {}, r, el("span", { textContent: v }))); });
  const f = el("fieldset", {}, el("p", {}, el("b", { textContent: name }), el("br"), ok), pts);
  f.setAttribute("aria-label", name); $("score").append(f);
});
function grade() {
  const v = CRITERIA.map((_, i) => state.score[i]), left = v.filter(x => x === undefined).length;
  const sum = v.reduce((a, b) => a + (b || 0), 0), zero = CRITERIA.filter((_, i) => v[i] === 0).map(c => c[0].toLowerCase());
  const low = CRITERIA.filter((_, i) => v[i] === 1).map(c => c[0].toLowerCase());
  $("total").textContent = left ? "?" : sum;
  $("remark").textContent = left ? `Còn ${left} dòng chưa chấm.` : zero.length ? `Làm lại phần ${zero.join(", ")} trước đã.`
    : sum === 10 ? "Đạt trọn điểm. Sang giai đoạn sau nhé." : sum >= 8 ? `Đạt, sang giai đoạn sau. Nhớ luyện thêm: ${low.join(", ")}.` : `Chưa đủ 8 điểm. Sửa ${low.join(", ")} rồi chấm lại.`;
}
grade();
$("reset").onclick = e => { const b = e.target;
  if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Bấm lần nữa để xóa hết"; setTimeout(() => { delete b.dataset.sure; b.textContent = "Xóa tiến độ"; }, 4000); return; }
  state = blank(); save(); location.reload(); };

/* Phòng cưới phối cảnh 1 điểm tụ. Đơn vị: 100 = 1 mét; z là độ sâu. */
const W = 800, H = 420, F = 600, BACK = 1000, home = { x: 400, y: 215 };
let vp = { ...home }, step = 5;
const CAPS = [
  "Kẻ đường chân trời ngang tầm mắt rồi chấm điểm tụ lên đó. Kéo chấm đỏ để đổi chỗ đứng của người xem.",
  "Nối 4 góc giấy về điểm tụ, rồi vẽ tường cuối phòng nằm giữa 4 đường đó.",
  "Thêm bục sân khấu sát tường và lối đi. Mọi cạnh chạy vào sâu đều hướng về chấm đỏ.",
  "Dựng cổng vòm và bàn tròn. Bàn ở xa nhỏ hơn, mặt bàn dẹt hơn.",
  "Bỏ đường phụ, thêm vải, hoa và màu. Kéo chấm đỏ: cả căn phòng vẫn đúng phối cảnh."];
const at = (x, y, z) => { const s = F / (F + z); return [vp.x + (x - vp.x) * s, vp.y + (y - vp.y) * s]; };
const path = (pts, close = true) => "M" + pts.map(p => p.map(n => n.toFixed(1)).join(" ")).join("L") + (close ? "Z" : "");
const poly = (pts, fill = "none", close = true, extra = "") => `<path d="${path(pts.map(p => at(...p)), close)}" fill="${fill}" ${extra}/>`;
const ring = (cx, y, cz, r, a = 0, b = 2 * Math.PI) => Array.from({ length: 33 }, (_, i) => { const t = a + (b - a) * i / 32; return [cx + r * Math.cos(t), y, cz + r * Math.sin(t)]; });
const rnd = i => { const v = Math.sin(i * 127.1) * 43758.5; return v - Math.floor(v); };
const PETAL = ["#f7a8bd", "#fbe59a", "#fff", "#ee7f9d"];
function bloom(x, y, z, r, i) {
  const [px, py] = at(x, y, z), R = r * F / (F + z), c = PETAL[i % 4];
  return `<g transform="translate(${px.toFixed(1)} ${py.toFixed(1)})" style="stroke-width:1.1"><circle r="${R.toFixed(1)}" fill="${c}"/><path d="M${-R * .5} ${R * .1}A${R * .5} ${R * .5} 0 1 1 ${R * .2} ${R * .45}"/></g>`;
}
function leaf(x, y, z, r, rot) { const [px, py] = at(x, y, z), R = r * F / (F + z);
  return `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${R.toFixed(1)}" ry="${(R * .4).toFixed(1)}" transform="rotate(${rot} ${px.toFixed(1)} ${py.toFixed(1)})" fill="#a9cf9f" style="stroke-width:1"/>`; }
function arch(z) { const p = [[310, H - 40, z], [310, 235, z]]; for (let i = 0; i <= 24; i++) { const t = Math.PI * (1 - i / 24); p.push([400 + 90 * Math.cos(t), 235 - 90 * Math.sin(t), z]); } p.push([490, H - 40, z]); return p; }
function hull(pts) { // đường bao quanh mặt bàn và chân khăn
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = ps => { const h = []; for (const p of ps) { while (h.length > 1) { const [a, b] = h.slice(-2); if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break; h.pop(); } h.push(p); } return h.slice(0, -1); };
  return [...half(pts), ...half(pts.reverse())];
}
function table(cx, cz, color) {
  const top = H - 75, r = 75; let o = "";
  const cloth = hull([...ring(cx, top, cz, r), ...ring(cx, H, cz, r + 6)].map(p => at(...p)));
  o += `<path d="${path(cloth)}" fill="${color ? "#fbe59a" : "#fff"}"/>` + poly(ring(cx, top, cz, r), "#fff");
  if (color) { [-28, 28].forEach((d, i) => o += leaf(cx + d, top - 14, cz, 20, i ? -25 : 25));
    [[-18, -16, 14], [17, -17, 14], [0, -32, 17]].forEach(([dx, dy, s], i) => o += bloom(cx + dx, top + dy, cz, s, i + (cz > 400 ? 1 : 0))); }
  return o;
}
function draw() {
  const color = step === 5; let o = "";
  if (step >= 2) {
    const b = [[0, 0, BACK], [W, 0, BACK], [W, H, BACK], [0, H, BACK]];
    if (color) o += poly([[0, H, 0], [W, H, 0], [W, H, BACK], [0, H, BACK]], "#efe9fb") + poly(b, "#cfe3f6");
    else o += poly(b);
    [[0, 0], [W, 0], [0, H], [W, H]].forEach(([x, y]) => o += poly([[x, y, 0], [x, y, BACK]], "none", false));
  }
  if (step >= 3) {
    o += poly([[325, H, 0], [475, H, 0], [475, H, 740], [325, H, 740]], color ? "#f7c6d3" : "none");
    o += poly([[180, H - 40, 740], [620, H - 40, 740], [620, H - 40, BACK], [180, H - 40, BACK]], "#fff") + poly([[180, H - 40, 740], [620, H - 40, 740], [620, H, 740], [180, H, 740]], "#fff");
  }
  if (step >= 4) {
    const z = 880, a = arch(z);
    if (color) {
      [[60, 215], [585, 740]].forEach(([l, r]) => { o += poly([[l, 0, 990], [r, 0, 990], [r, H - 45, 990], [l, H - 45, 990]], "#f7c6d3");
        for (let x = l + 26; x < r; x += 26) o += poly([[x, 0, 990], [x, H - 45, 990]], "none", false, 'style="stroke-width:.8"'); });
    }
    o += poly(a, color ? "#c9bbee" : "none");
    if (color) a.slice(0, 26).forEach((p, i) => { const q = 13 + rnd(i) * 11, dx = (rnd(i + 40) - .5) * 16; if (i > 1) o += leaf(p[0] + dx * 1.6, p[1] - 6, z, 20, rnd(i + 9) * 180) + bloom(p[0] + dx, p[1], z - 5, q, i); }) ;
    if (color) [[310, 372, 20, 0], [306, 340, 17, 1], [312, 308, 21, 3], [306, 274, 16, 2], [490, 374, 21, 1], [493, 344, 15, 0]].forEach(([x, y, r, i]) => o += leaf(x - 18, y, z, 18, 40) + bloom(x, y, z - 5, r, i));
    [[140, 520], [660, 520], [140, 170], [660, 170]].forEach(([x, d]) => o += table(x, d, color));
  }
  if (color) for (const z of [150, 420, 690]) { const p = []; for (let i = 0; i <= 28; i++) { const t = i / 28; p.push([W * t, 10 + 62 * 4 * t * (1 - t), z]); }
    o += poly(p, "none", false, 'style="stroke-width:1.1"'); p.forEach((q, i) => { if (i % 2 && i < 28) { const [x, y] = at(...q); o += `<circle cx="${x.toFixed(1)}" cy="${(y + 4).toFixed(1)}" r="${(5 * F / (F + z)).toFixed(1)}" fill="#fbe59a" style="stroke-width:1"/>`; } }); }
  let g = "";
  if (step < 5) { g += `<path d="M0 ${vp.y}H${W}"/>`; if (step >= 2) [[0, 0], [W, 0], [0, H], [W, H]].forEach(([x, y]) => { const p = at(x, y, BACK); g += `<path d="M${p[0]} ${p[1]}L${vp.x} ${vp.y}"/>`; }); }
  $("scene").innerHTML = o; $("guides").innerHTML = g; $("vp").setAttribute("transform", `translate(${vp.x} ${vp.y})`);
}
$("room").innerHTML = `<g id="scene"></g><g id="guides" class="guide"></g><g id="vp" tabindex="0" role="button" aria-label="Điểm tụ. Kéo, hoặc dùng phím mũi tên để di chuyển."><circle class="hit" r="34"/><circle class="ring" r="17"/><circle class="dot" r="9"/></g>`;
const place = (x, y) => { vp = { x: Math.min(700, Math.max(100, x)), y: Math.min(330, Math.max(110, y)) }; draw(); };
const dot = $("vp"); let drag = false;
const pos = e => { const r = $("room").getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
dot.onpointerdown = e => { drag = true; dot.setPointerCapture(e.pointerId); };
dot.onpointermove = e => { if (drag) place(...pos(e)); };
dot.onpointerup = dot.onpointercancel = () => drag = false;
dot.onkeydown = e => { const d = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, -15], ArrowDown: [0, 15] }[e.key]; if (d) { e.preventDefault(); place(vp.x + d[0], vp.y + d[1]); } };
CAPS.forEach((_, i) => { const b = el("button", { type: "button", textContent: "Bước " + (i + 1) }); b.onclick = () => { step = i + 1; show(); }; $("steps").append(b); });
function show() { $("cap").textContent = CAPS[step - 1]; [...$("steps").children].forEach((b, i) => b.setAttribute("aria-pressed", i + 1 === step)); draw(); }
show();
