/* The Potholder Cafe, Downtown Long Beach: shared script for index.html and menu.html. */
(() => {
  "use strict";

  /* ---------------------------------------------------------------
     Site content you'll replace. Anything wrapped in [brackets]
     renders with the dashed "placeholder" style.
  ---------------------------------------------------------------- */
  // Reservations: paste the OpenTable or Yelp booking link into url.
  // While url is empty, Reserve buttons open the demo form instead.
  const RESERVATIONS = {
    provider: "OpenTable",   // or "Yelp"
    url: "",                 // e.g. the restaurant's OpenTable or Yelp reservations page
  };

  const LOCATION = {
    name: "Downtown Long Beach",
    address: "301 W Broadway\nLong Beach, CA 90802",
    phone: "(562) 432-6824",
    yelp: "https://www.yelp.com/biz/the-potholder-cafe-long-beach-4",   // Downtown listing (301 W Broadway)
    hours: [["Mon–Fri", "8:00 AM – 1:00 PM"], ["Sat–Sun", "8:00 AM – 2:00 PM"]],
    // Reservation time slots: opening time and closing time in minutes after midnight.
    service: { weekday: [8 * 60, 13 * 60], weekend: [8 * 60, 14 * 60] },
  };

  // size: feature | tall | half | third | quarter | wide | small (see .g-* in the CSS).
  // pos: which part of the photo to keep when the tile crops it.
  // fit: "contain" shows the whole image instead of cropping; bg sets the fill around it.
  const GALLERY = [
    { file: "images/food-spread.jpg",        size: "feature", pos: "50% 50%",
      alt: "A breakfast spread of eggs on toast, waffles with berries and orange juice" },  // Photo: Rachel Park / Unsplash
    { file: "images/pinup-illustration.jpg", size: "tall",    fit: "contain", bg: "#EDC786",
      alt: "Retro pin-up illustration of a waitress in a chef's hat carrying a radio on a tray and holding a Potholder menu" },
    { file: "images/food-french-toast.jpg",  size: "third",   pos: "50% 75%",
      alt: "French toast with syrup, coffee, orange juice and strawberries" },  // Photo: Randy Fath / Unsplash
    { file: "images/food-avocado-toast.jpg", size: "third",   pos: "50% 55%",
      alt: "Avocado toast topped with soft-boiled eggs" },  // Photo: Taylor Friehl / Unsplash
    { file: "images/food-granola.jpg",       size: "third",   pos: "60% 70%",
      alt: "Granola with yogurt and berries" },  // Photo: Dani Rendina / Unsplash
  ];

  /* --------------------------------------------------------------- */

  const $ = (s, r = document) => r.querySelector(s);
  function el(tag, attrs = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const k of kids.flat()) if (k != null) n.append(k);
    return n;
  }
  // Text with [bracketed] parts shown as placeholders; \n becomes <br>.
  function phText(str) {
    const frag = document.createDocumentFragment();
    String(str).split("\n").forEach((line, li) => {
      if (li) frag.append(el("br"));
      line.split(/(\[[^\]]*\])/).forEach(part => {
        if (!part) return;
        frag.append(/^\[.*\]$/.test(part) ? el("span", { class: "ph", text: part }) : part);
      });
    });
    return frag;
  }
  const isPh = s => /\[[^\]]*\]/.test(s);
  // Phone as a tap-to-call link (US numbers); placeholder text stays plain.
  const telLink = p => isPh(p) ? phText(p) : el("a", { href: "tel:+1" + p.replace(/\D/g, ""), text: p });

  // Photos: fall back to the labeled placeholder frame if the file isn't there yet.
  function watchPhoto(img) {
    const frame = img.closest(".frame");
    const missing = () => frame.classList.add("is-missing");
    img.addEventListener("error", missing);
    img.addEventListener("load", () => frame.classList.remove("is-missing"));
    if (img.complete && img.naturalWidth === 0) missing();
  }

  /* ---------------- Gallery ---------------- */
  const gGrid = $("#gallery-grid");
  if (gGrid) GALLERY.forEach((g, i) => {
    const img = el("img", { src: g.file, alt: g.alt || "", loading: "lazy", "data-photo": true });
    if (g.pos) img.style.objectPosition = g.pos;
    gGrid.append(
      el("figure", { class: "g-" + (g.size || "quarter") },
        el("div", { class: "frame" + (g.fit === "contain" ? " is-contain" : ""), style: g.bg ? "background:" + g.bg : null }, img,
          el("div", { class: "missing", "aria-hidden": "true" },
            el("span", { class: "tag", text: "Gallery " + (i + 1) }),
            el("code", { text: g.file }))))
    );
  });
  document.querySelectorAll("img[data-photo]").forEach(watchPhoto);

  /* ---------------- Visit ---------------- */
  {
    const L = LOCATION;
    const mapQuery = isPh(L.address) ? `Potholder Cafe ${L.name}` : `Potholder Cafe ${L.address.replace(/\n/g, ", ")}`;
    const dl = el("dl", {});
    L.hours.forEach(([d, h]) => dl.append(el("dt", { text: d }), el("dd", {}, phText(h))));
    if ($("#visit-body")) $("#visit-body").append(
      el("div", { "aria-hidden": "true" }),
      el("div", {},
        el("span", { class: "eyebrow", text: "Address" }),
        el("address", {}, phText(L.address)),
        el("p", { class: "phone" }, telLink(L.phone)),
        el("div", { class: "actions hide-sm" },
          el("a", { class: "btn btn--ghost", href: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapQuery), target: "_blank", rel: "noopener", text: "Directions" }),
          el("button", { class: "btn", type: "button", "data-open-reserve": true, text: "Reserve a table" }))),
      el("div", {},
        el("span", { class: "eyebrow", text: "Hours" }),
        dl,
        L.yelp ? el("div", { class: "reviews hide-sm" },
          el("span", { class: "eyebrow", text: "Yelp" }),
          el("a", { class: "btn btn--ghost", href: L.yelp, target: "_blank", rel: "noopener",
            "aria-label": "Check out our Yelp page (opens in a new tab)" }, "Check out our Yelp page ", el("span", { "aria-hidden": "true", text: "↗" }))) : "")
    );
    if (L.yelp) $("#foot-yelp").href = L.yelp;
    else $("#foot-yelp").parentElement.remove();
    $("#foot-addr").append(phText(L.address), el("br"), telLink(L.phone));
    // Header dropdown (phones/tablets): call, directions, Yelp.
    if (isPh(L.phone)) $("#mm-call").remove(); else $("#mm-call").href = "tel:+1" + L.phone.replace(/\D/g, "");
    $("#mm-dir").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapQuery);
    if (L.yelp) $("#mm-yelp").href = L.yelp; else $("#mm-yelp").remove();

    // Menu page: hours and contact card beside the title.
    const info = $("#menu-info");
    if (info) {
      const hl = el("dl", {});
      L.hours.forEach(([d, h]) => hl.append(el("dt", { text: d }), el("dd", {}, phText(h))));
      info.append(
        el("span", { class: "eyebrow", text: "Hours" }), hl,
        el("p", { class: "mi-line" }, telLink(L.phone)),
        el("p", { class: "mi-line" }, el("a", { href: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapQuery), target: "_blank", rel: "noopener" }, phText(L.address.replace(/\n/g, ", ")))),
        el("button", { class: "btn", type: "button", "data-open-reserve": true, text: "Reserve a table" }));
    }
  }


  /* ---------------- Header dropdown ---------------- */
  {
    const btn = $("#menu-toggle"), panel = $("#mobile-menu");
    const setOpen = open => {
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    btn.addEventListener("click", () => setOpen(panel.hidden));
    panel.addEventListener("click", e => { if (e.target.closest("a, button")) setOpen(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) { setOpen(false); btn.focus(); } });
    document.addEventListener("click", e => { if (!panel.hidden && !e.target.closest(".site-header")) setOpen(false); });
    matchMedia("(min-width:821px)").addEventListener("change", e => { if (e.matches) setOpen(false); });
  }

  /* ---------------- Menu links ----------------
     On phones the home page shows a short menu preview, and "Menu" links
     go to the separate menu page (menu.html). Desktop keeps #menu. */
  {
    const phoneMq = matchMedia("(max-width:760px)");
    const links = [...document.querySelectorAll("a[data-menu-link]")];
    const setLinks = () => links.forEach(a => { a.href = phoneMq.matches ? "menu.html" : "#menu"; });
    phoneMq.addEventListener("change", setLinks);
    setLinks();
  }

  /* ---------------- Menu ---------------- */
  const body = $("#menu-body");
  const tabs = $("#menu-tabs");
  const teaser = $("#menu-teaser");
  let menuData = null;

  function renderItem(item) {
    const h = el("h4", {}, el("span", { text: item.name }));
    if (item.price != null && item.price !== "") {
      const p = typeof item.price === "number" ? item.price.toFixed(2) : String(item.price);
      h.append(el("span", { class: "dots", "aria-hidden": "true" }), el("span", { class: "price", text: p }));
    }
    const art = el("article", { class: "item" }, h);
    if (item.description) art.append(el("p", { text: item.description }));
    if (Array.isArray(item.options) && item.options.length) {
      art.append(el("p", { class: "opts" }, el("b", { text: "Options" }), item.options.join(" · ")));
    }
    return art;
  }

  // A category's items in printed order, starting a new sub-list whenever "group" changes.
  function renderItems(sec) {
    const items = el("div", { class: "items" });
    let currentGroup, list;
    sec.items.forEach(it => {
      const g = it.group || null;
      if (!list || g !== currentGroup) {
        currentGroup = g;
        if (g) items.append(el("h4", { class: "ms-group", text: g }));
        list = el("div", { class: "items-list" });
        items.append(list);
      }
      list.append(renderItem(it));
    });
    return items;
  }
  const countText = n => n + (n === 1 ? " item" : " items");

  function renderMenu(data) {
    menuData = data;
    // Full menu (menu.html). The home page only has the category buttons below.
    if (body && tabs) {
    body.replaceChildren();
    tabs.replaceChildren();

    data.sections.forEach(sec => {
      tabs.append(el("a", { class: "tab", href: "#" + sec.id, "data-target": sec.id },
        el("span", { class: "tab-name", text: sec.name }), el("span", { class: "tab-count", text: String(sec.items.length) })));
      const head = el("div", { class: "ms-head" },
        el("span", { class: "eyebrow", text: countText(sec.items.length) }),
        el("h3", { text: sec.name }));
      if (sec.note) head.append(el("p", { class: "ms-note", text: sec.note }));
      body.append(el("section", { class: "menu-section", id: sec.id, "aria-label": sec.name }, head, renderItems(sec)));
    });

    if (data.menuRevision) body.append(el("p", { class: "menu-foot", text: "Menu rev. " + data.menuRevision }));
    setupScrollSpy(data.sections.map(s => s.id));
    }
    if (data.menuRevision) $("#menu-rev").textContent = "Menu rev. " + data.menuRevision;

    // Home page (phones): category buttons. Each opens a pop-up of that category;
    // without the pop-up (or with JS off) the link still opens the menu page there.
    if (teaser) teaser.replaceChildren(...data.sections.map((sec, i) =>
      el("a", { class: "mt-cat", href: "menu.html#" + sec.id, "data-cat": i },
        el("span", { class: "mt-name", text: sec.name }),
        el("span", { class: "mt-count", text: String(sec.items.length) }))));
  }

  /* Category pop-up (home page): one category at a time, with
     previous/next arrows (also swipe and ←/→ keys) to move through the list. */
  const sheet = $("#cat-sheet");
  if (sheet && teaser) {
    const sBody = $("#cs-body"), prev = $("#cs-prev"), next = $("#cs-next");
    let cur = 0;
    function show(i) {
      const secs = menuData.sections, sec = secs[i];
      cur = i;
      $("#cs-pos").textContent = `${String(i + 1).padStart(2, "0")} / ${secs.length} · ${countText(sec.items.length)}`;
      $("#cs-title").textContent = sec.name;
      $("#cs-all").href = "menu.html#" + sec.id;
      sBody.replaceChildren(...(sec.note ? [el("p", { class: "ms-note", text: sec.note })] : []), renderItems(sec));
      sBody.scrollTop = 0;
      if (sheet.open) $("#cs-title").focus();   // screen readers announce the new category
      const p = secs[i - 1], n = secs[i + 1];
      prev.disabled = !p; next.disabled = !n;
      prev.querySelector("b").textContent = p ? p.name : "";
      next.querySelector("b").textContent = n ? n.name : "";
      prev.setAttribute("aria-label", p ? "Previous: " + p.name : "No previous category");
      next.setAttribute("aria-label", n ? "Next: " + n.name : "No next category");
    }
    const step = d => { const i = cur + d; if (menuData && i >= 0 && i < menuData.sections.length) show(i); };
    teaser.addEventListener("click", e => {
      const a = e.target.closest("[data-cat]");
      if (!a || !menuData) return;
      e.preventDefault();
      show(+a.dataset.cat);
      sheet.showModal();
      document.documentElement.classList.add("sheet-open");
    });
    const unlock = () => document.documentElement.classList.remove("sheet-open");
    sheet.addEventListener("close", unlock);      // Esc and other native closes
    sheet.addEventListener("click", e => {
      if (e.target === sheet || e.target.closest("[data-close-sheet]")) { sheet.close(); unlock(); }
    });
    prev.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    sheet.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
    let x0 = null, y0 = null;
    sheet.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    sheet.addEventListener("touchend", e => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
      x0 = null;
    });
  }

  function setupScrollSpy(ids) {
    const secs = ids.map(id => document.getElementById(id));
    const tabEls = [...tabs.querySelectorAll(".tab")];
    let active = -1;

    function showTab(t) {
      if (!t) return;
      const box = tabs.getBoundingClientRect(), tb = t.getBoundingClientRect();
      const left = tabs.scrollLeft + (tb.left - box.left) - (box.width - tb.width) / 2;   // centre it
      tabs.scrollLeft = Math.max(0, left);
    }
    function offset() {
      const cs = getComputedStyle(document.documentElement);
      // A category counts as current once its heading is near the top (sections have top padding).
      return parseFloat(cs.getPropertyValue("--header-h")) + parseFloat(cs.getPropertyValue("--tabs-h")) + 96;
    }
    function update() {
      const y = offset();
      let idx = -1;
      secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= y) idx = i; });
      // Clear the highlight once we've scrolled past the menu.
      const last = secs[secs.length - 1];
      if (last && last.getBoundingClientRect().bottom < y) idx = -1;
      if (idx === active) return;
      active = idx;
      tabEls.forEach((t, i) => t.setAttribute("aria-current", i === idx ? "true" : "false"));
      showTab(tabEls[idx]);
    }
    // menu.html#burgers etc.: the menu loads after the page, so scroll there once it's built.
    function openHash() {
      const s = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!s || !secs.includes(s)) return;
      const cs = getComputedStyle(document.documentElement);
      const top = s.getBoundingClientRect().top + scrollY
        - parseFloat(cs.getPropertyValue("--header-h")) - parseFloat(cs.getPropertyValue("--tabs-h")) - 8;
      scrollTo({ top, behavior: "instant" });
    }
    if (location.hash && document.fonts) document.fonts.ready.then(openHash);   // re-aim once fonts settle
    addEventListener("hashchange", openHash);
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    openHash();
    update();
  }

  fetch("menu.json", { cache: "no-cache" })
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(renderMenu)
    .catch(() => {
      (body || teaser).replaceChildren(el("p", { class: "menu-status" },
        "The menu couldn't load. If you opened this file directly, run ",
        el("code", { text: "python3 -m http.server" }),
        " in this folder and visit ",
        el("code", { text: "localhost:8000" }), "."));
    });

  /* ---------------- Reservations ---------------- */
  // With a booking link set, every Reserve control becomes a link to it (new tab)
  // and the demo dialog is never opened.
  if (RESERVATIONS.url) {
    document.querySelectorAll("[data-open-reserve]").forEach(n => {
      const a = el("a", {
        class: n.className || null, href: RESERVATIONS.url, target: "_blank", rel: "noopener",
        title: "Reserve on " + RESERVATIONS.provider + " (opens in a new tab)",
      });
      a.append(...n.childNodes);
      n.replaceWith(a);
    });
  }

  /* ---------------- Demo reservation dialog ---------------- */
  const dlg = $("#reserve");
  const form = $("#reserve-form");
  const done = $("#reserve-done");

  // Party sizes, and half-hour slots that follow the posted hours for the chosen day
  // (last booking 30 minutes before closing).
  for (let n = 1; n <= 10; n++) $("#r-party").append(el("option", { value: n, text: n === 10 ? "10+" : String(n) }));
  $("#r-party").value = "2";
  function fillTimes(dateStr) {
    const sel = $("#r-time"), prev = sel.value;
    const day = dateStr ? new Date(dateStr + "T12:00").getDay() : new Date().getDay();
    const [open, close] = (day === 0 || day === 6) ? LOCATION.service.weekend : LOCATION.service.weekday;
    sel.replaceChildren();
    for (let m = open; m <= close - 30; m += 30) {
      const h = Math.floor(m / 60), mm = String(m % 60).padStart(2, "0");
      const label = `${((h + 11) % 12) + 1}:${mm} ${h < 12 ? "AM" : "PM"}`;
      sel.append(el("option", { value: label, text: label }));
    }
    if ([...sel.options].some(o => o.value === prev)) sel.value = prev;
  }
  const today = new Date();
  const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $("#r-date").min = iso(today);
  $("#r-date").addEventListener("change", e => fillTimes(e.target.value));
  fillTimes(iso(today));

  function openReserve() {
    form.hidden = false; done.hidden = true;
    if (!$("#r-date").value) $("#r-date").value = iso(today);
    fillTimes($("#r-date").value);
    dlg.showModal();
  }
  document.addEventListener("click", e => {
    const o = e.target.closest("[data-open-reserve]");
    if (o) { e.preventDefault(); openReserve(); return; }
    if (e.target.closest("[data-close-reserve]")) dlg.close();
  });
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); }); // backdrop click

  form.addEventListener("submit", e => {
    e.preventDefault();
    const bad = [...form.elements].find(f => f.willValidate && !f.checkValidity());
    if (bad) { bad.reportValidity(); bad.focus(); return; }
    const f = new FormData(form);
    const date = new Date(f.get("date") + "T12:00").toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
    $("#reserve-summary").textContent =
      `${f.get("name")}, party of ${f.get("party")}, ${date} at ${f.get("time")}, Downtown Long Beach. ` +
      `This is a demo, so no request was sent.`;
    form.hidden = true; done.hidden = false;
    form.reset(); $("#r-party").value = "2";
  });

  $("#year").textContent = today.getFullYear();
})();
