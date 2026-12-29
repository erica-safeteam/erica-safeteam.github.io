{
  const FIELDS = ["전체", "소방", "연구실", "산업안전", "산업보건", "위험물", "방사선"];
  const ARROW = '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"/></svg>';
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const safeUrl = (u) => (/^https?:\/\//i.test(u || "") ? u : "");
  const tel = (n) => `<a href="tel:${esc(String(n).replace(/[^\d+]/g, ""))}">${esc(n)}</a>`;
  let field = "전체";

  // 첫 화면 사진: 왼쪽은 천천히 움직이고, 오른쪽은 같은 사진을 흐리게 깝니다.
  const load = (i) => {
    const p = PHOTOS[i], s = $("slides").children[i], b = $("blur").children[i];
    s.style.backgroundImage = b.style.backgroundImage = `url("${encodeURI(p.src)}")`;
    s.style.backgroundPosition = b.style.backgroundPosition = p.position || "center";
  };
  const show = (i) => {
    const next = (i + 1) % PHOTOS.length;
    load(i);
    load(next);
    $("slides").children[i].innerHTML = "<i></i>"; // 움직임을 처음부터 다시 시작
    for (const box of [$("slides"), $("blur")]) [...box.children].forEach((e, k) => e.classList.toggle("on", k === i));
    if (PHOTOS.length > 1) setTimeout(() => show(next), PHOTO_SECONDS * 1000);
  };
  if (PHOTOS.length) {
    document.querySelector(".exit").remove();
    $("slides").innerHTML = $("blur").innerHTML = PHOTOS.map(() => "<div></div>").join("");
    $("slides").style.setProperty("--t", `${PHOTO_SECONDS + 2}s`);
    show(0);
  }

  // 출처 표시가 이용 조건인 사진만 맨 아래에 적습니다. (CC0는 표시 의무 없음)
  const link = (url, text) => (safeUrl(url) ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>` : esc(text));
  const LICENSES = { "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/deed.ko" };
  const owed = PHOTOS.filter((p) => p.credit && p.license !== "CC0");
  $("credits").innerHTML = owed.length
    ? "사진(크기 조정): " + owed.map((p) => `${link(p.source, `${p.caption} ${p.credit}`)}${p.license ? ` (${link(LICENSES[p.license], p.license)})` : ""}`).join(", ")
    : "";

  $("tiles").innerHTML = CARDS.filter((c) => c.status === "운영중" && safeUrl(c.url)).slice(0, 4).map((c) =>
    `<li><a href="${esc(c.url)}" target="_blank" rel="noopener">${ARROW}${esc(c.title)}</a></li>`).join("");
  $("tiles").style.setProperty("--n", $("tiles").children.length || 1);
  $("contacts").innerHTML = CONTACTS.map((c) =>
    `<li>${esc(c.name)} ${c.number ? tel(c.number) : '<span class="none">등록 예정</span>'}</li>`).join("");
  $("fields").innerHTML = FIELDS.map((f) => `<button type="button" data-f="${f}">${f}</button>`).join("");

  const row = (c) => {
    const url = c.status === "운영중" ? safeUrl(c.url) : "";
    const inner = `<div><h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p></div>
      <div class="who">${esc(c.audience)}<span>${url ? esc(c.fields.join(", ")) : "준비중"}</span></div>${url ? ARROW : ""}`;
    return url ? `<a class="row" href="${esc(url)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="row">${inner}</div>`;
  };

  const draw = () => {
    const words = $("q").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const list = CARDS.filter((c) => {
      const text = [c.title, c.desc, c.audience, ...c.fields, ...c.tags].join(" ").toLowerCase();
      const inField = field === "전체" || c.fields.includes(field) || c.fields.includes("공통");
      return inField && words.every((w) => text.includes(w));
    });
    // 선택한 분야를 먼저, 공통을 뒤에
    if (field !== "전체") list.sort((a, b) => b.fields.includes(field) - a.fields.includes(field));
    const own = field === "전체" || CARDS.some((c) => c.fields.includes(field));
    $("cards").innerHTML = !list.length
      ? '<p class="msg">찾는 항목이 없습니다. 다른 검색어를 넣거나 분야를 "전체"로 바꿔 보세요.</p>'
      : (own || words.length ? "" : `<p class="msg">${field} 전용 시스템은 준비 중입니다.</p>`) + list.map(row).join("");
    $("count").textContent = `${field} ${list.length}건`;
    document.querySelectorAll("#fields button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.f === field));
  };

  $("fields").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) { field = b.dataset.f; draw(); }
  });
  $("q").addEventListener("input", draw);

  $("notices").innerHTML = NOTICES.length
    ? `<ul>${NOTICES.map((n) => `<li><span class="date">${esc(n.date)}</span>${safeUrl(n.url) ? `<a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.title)}</a>` : esc(n.title)}</li>`).join("")}</ul>`
    : '<p class="msg">등록된 공지가 없습니다.</p>';
  $("staff").innerHTML = STAFF.map((s) =>
    `<tr><th scope="row">${esc(s.field)}</th><td>${esc(s.name)}</td><td>${s.phone ? tel(s.phone) : s.name ? "" : '<span class="none">등록 예정</span>'}</td></tr>`).join("");
  draw();
}
