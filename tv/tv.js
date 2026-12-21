/* «Мировой киносезон» на телевизоре: управление пультом (стрелки, OK, Назад).
   Подключается только в TV-режиме — в приложении для Google TV или по адресу ?tv=1. */
(function () {
  "use strict";
  const doc = document, root = doc.documentElement;

  const SEL = 'a[href], button:not([disabled]), summary, input, select, textarea, [tabindex]:not([tabindex="-1"]), .lnk[data-open]';

  /* где сейчас можно ходить: внутри открытого окна или по всей странице */
  function scope() {
    const d = [...doc.querySelectorAll("dialog[open]")].pop();
    return d || doc.body;
  }
  function visible(el) {
    if (!el.getClientRects().length) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return false;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") return false;
    // внутри свёрнутого <details> доступен только его заголовок
    const det = el.closest("details:not([open])");
    if (det && !(el.tagName === "SUMMARY" && el.parentElement === det)) return false;
    // элемент, обрезанный горизонтальной лентой, всё равно доступен: лента прокрутится к нему
    return true;
  }
  /* ссылки наружу (Кинопоиск, источники) в приложении увели бы с сайта — по ним не ходим */
  function external(el) {
    if (el.tagName !== "A") return false;
    if (el.target === "_blank") return true;
    try { const u = new URL(el.href, location.href); return u.host && u.host !== location.host; } catch (e) { return false; }
  }
  function focusables() {
    return [...scope().querySelectorAll(SEL)].filter(el => !external(el) && visible(el));
  }

  /* выбор соседа по направлению: ближайший по оси движения, с сильным штрафом за смещение вбок */
  function pick(cur, dir) {
    const a = cur.getBoundingClientRect();
    const ax = a.left + a.width / 2, ay = a.top + a.height / 2;
    let best = null, bestScore = Infinity;
    for (const el of focusables()) {
      if (el === cur || el.contains(cur) || cur.contains(el)) continue;
      const b = el.getBoundingClientRect();
      const bx = b.left + b.width / 2, by = b.top + b.height / 2;
      let main, side, overlap;
      if (dir === "right") { main = b.left - a.right; side = Math.abs(by - ay); overlap = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (bx <= ax + 2) continue; }
      if (dir === "left")  { main = a.left - b.right; side = Math.abs(by - ay); overlap = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (bx >= ax - 2) continue; }
      if (dir === "down")  { main = b.top - a.bottom; side = Math.abs(bx - ax); overlap = Math.min(a.right, b.right) - Math.max(a.left, b.left); if (by <= ay + 2) continue; }
      if (dir === "up")    { main = a.top - b.bottom; side = Math.abs(bx - ax); overlap = Math.min(a.right, b.right) - Math.max(a.left, b.left); if (by >= ay - 2) continue; }
      const horiz = dir === "left" || dir === "right";
      if (overlap <= 0 && side > (horiz ? Math.max(a.height, b.height) * 1.5 + 80 : innerWidth * 0.6)) continue;   // не прыгать «вбок» через полэкрана
      main = Math.max(main, -Math.min(a.width, a.height) / 2);
      const score = Math.max(0, main) + side * (overlap > 0 ? 0.3 : 1.5);
      if (score < bestScore) { bestScore = score; best = el; }
    }
    return best;
  }

  function show(el) {
    // горизонтальные ленты постеров — к элементу; страница — чтобы элемент был с запасом в кадре
    el.scrollIntoView({ block: "nearest", inline: "nearest" });
    const r = el.getBoundingClientRect(), m = Math.min(160, innerHeight * 0.18);
    const box = el.closest("dialog[open]");
    const sc = box || doc.scrollingElement;
    const top = box ? box.getBoundingClientRect().top : 0, bottom = box ? box.getBoundingClientRect().bottom : innerHeight;
    if (r.top < top + m) sc.scrollBy({ top: r.top - top - m, behavior: "smooth" });
    else if (r.bottom > bottom - m) sc.scrollBy({ top: r.bottom - bottom + m, behavior: "smooth" });
  }
  function go(el) {
    if (!el) return false;
    el.focus({ preventScroll: true });
    show(el);
    return true;
  }
  function firstInView() {
    const els = focusables();
    if (scope() === doc.body && scrollY < 40) { const m = doc.querySelector('[data-mode][aria-pressed="true"]'); if (m && visible(m)) return m; }
    return els.find(el => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; }) || els[0];
  }
  function current() {
    const a = doc.activeElement;
    return a && a !== doc.body && scope().contains(a) && a.matches(SEL) && visible(a) ? a : null;
  }

  /* линия сезона: влево/вправо — по событиям в порядке времени, вверх/вниз — уйти с линии */
  const LINE_NODES = ".wheel .wnode, .wheel .cnode";
  function onLine(el) { return scope() === doc.body && el.matches(LINE_NODES); }
  function lineMove(cur, dir) {
    if (dir === "left" || dir === "right") {
      const nodes = [...doc.querySelectorAll(LINE_NODES)].filter(visible)
        .sort((x, y) => x.getBoundingClientRect().left - y.getBoundingClientRect().left);
      const i = nodes.indexOf(cur), nx = nodes[i + (dir === "right" ? 1 : -1)];
      if (nx) go(nx);
      return;
    }
    const box = doc.querySelector(".wheel-box").getBoundingClientRect(), cx = cur.getBoundingClientRect().left;
    const out = focusables().filter(el => !el.closest(".wheel-box")).map(el => [el, el.getBoundingClientRect()]);
    const cand = dir === "up" ? out.filter(([, r]) => r.bottom <= box.top + 2).sort((a, b) => b[1].bottom - a[1].bottom || Math.abs(a[1].left - cx) - Math.abs(b[1].left - cx))
                              : out.filter(([, r]) => r.top >= box.bottom - 2).sort((a, b) => a[1].top - b[1].top || a[1].left - b[1].left);
    if (dir === "up") { const row = cand.filter(([, r]) => cand.length && Math.abs(r.bottom - cand[0][1].bottom) < 12); go((row.sort((a, b) => Math.abs(a[1].left + a[1].width / 2 - cx) - Math.abs(b[1].left + b[1].width / 2 - cx))[0] || [])[0]); }
    else if (cand.length) go(cand[0][0]);
    else doc.scrollingElement.scrollBy({ top: innerHeight * 0.5, behavior: "smooth" });
  }

  /* «Назад»: закрыть окно → вернуться из списков → отдать приложению (оно выйдет или пойдёт назад) */
  window.tvBack = function () {
    const d = [...doc.querySelectorAll("dialog[open]")].pop();
    if (d) { const opener = d._tvOpener; d.close(); if (opener && opener.isConnected) go(opener); return true; }
    if (doc.body.classList.contains("lists")) {
      const back = doc.querySelector('[data-mode][aria-pressed="false"]') ;
      const ev = doc.querySelector('[data-mode="events"]');
      (ev || back) && (ev || back).click();
      doc.scrollingElement.scrollTo({ top: 0, behavior: "instant" });
      setTimeout(() => go(firstInView()), 80);
      return true;
    }
    return false;
  };

  doc.addEventListener("keydown", e => {
    const k = e.key;
    const dir = { ArrowRight: "right", ArrowLeft: "left", ArrowDown: "down", ArrowUp: "up" }[k];
    const t = e.target;
    const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT");
    if (dir) {
      if (typing && (dir === "left" || dir === "right")) return;      // курсор внутри поля ввода
      e.preventDefault();
      const cur = current();
      if (!cur) { go(firstInView()); return; }
      if (onLine(cur)) { lineMove(cur, dir); return; }
      const nx = pick(cur, dir);
      if (nx) go(nx);
      else if (dir === "up") { (scope() === doc.body ? doc.scrollingElement : scope()).scrollBy({ top: -innerHeight * 0.5, behavior: "smooth" }); }
      else if (dir === "down") { (scope() === doc.body ? doc.scrollingElement : scope()).scrollBy({ top: innerHeight * 0.5, behavior: "smooth" }); }
      return;
    }
    if ((k === "Enter" || k === " ") && !typing) {
      const cur = current();
      if (cur && !cur.matches("button, a[href], summary, input, select, textarea")) { e.preventDefault(); cur.click(); }
      return;
    }
    if (k === "Escape" || k === "BrowserBack" || k === "GoBack") {
      if (window.tvBack()) e.preventDefault();
    }
  }, true);

  doc.addEventListener("click", e => { const a = e.target.closest("a"); if (a && external(a)) { e.preventDefault(); e.stopPropagation(); } }, true);

  /* запоминаем, откуда открыли окно, чтобы вернуть фокус после «Назад» */
  doc.addEventListener("click", e => {
    const src = e.target.closest(SEL);
    setTimeout(() => {
      const d = [...doc.querySelectorAll("dialog[open]")].pop();
      if (d && !d._tvOpener) {
        d._tvOpener = src;
        d.addEventListener("close", () => { d._tvOpener = null; }, { once: true });
        const all = [...d.querySelectorAll(SEL)].filter(x => !external(x) && visible(x));
        const first = all.find(x => !x.matches(".close, [aria-label*='Закрыть'], [aria-label*='закрыть']")) || all[0];
        go(first);
      }
    }, 80);
  }, true);

  /* после перерисовки фокус не должен теряться */
  new MutationObserver(() => {
    if (!current()) { clearTimeout(window._tvRefocus); window._tvRefocus = setTimeout(() => { if (!current()) go(firstInView()); }, 120); }
  }).observe(doc.body, { childList: true, subtree: true });

  addEventListener("load", () => setTimeout(() => go(firstInView()), 300));
})();

/* ===== «Где смотреть» в карточке фильма (только в приложении для проектора) ===== */
(function () {
  "use strict";
  const B = window.KinosezonTV;                    // мост из Android-приложения (в браузере его нет)
  const SERVICES = [
    { name: "HDrezka TV", pkg: "ru.astroapps.hdrezka" },
    { name: "Streamflix", pkg: "com.streamflixreborn.streamflix" },
    { name: "LazyMedia Deluxe", pkg: "com.lazycatsoftware.lmd" }
  ];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  window.tvFilm = function (f) {
    const body = document.getElementById("dlg-body"); if (!body || !f) return;
    const title = (f.en || f.orig || f.ru || "").trim(); if (!title) return;
    const list = SERVICES.map(s => ({ ...s, installed: !B || B.installed(s.pkg) }));
    const modernApp = B && typeof B.search === "function" && typeof B.accessibilityEnabled === "function";
    const accessibilityOn = modernApp && B.accessibilityEnabled();
    const box = document.createElement("div"); box.className = "tv-watch";
    const ua = (navigator.userAgent.match(/KinosezonTV\/[\w.]+/) || ["браузер"])[0];
    box.innerHTML = `<p class="label">Где смотреть · поиск «${esc(title)}»</p>` +
      (B ? `<p class="tvw-ok">Связь с приложениями есть (${esc(ua)})</p>`
         : `<p class="tvw-warn">Связи с приложениями нет: на проекторе старая версия «Киносезона» (${esc(ua)}). Удалите приложение и поставьте заново из Downloader: kinosezon.org/tv.apk</p>`) +
      (B && !modernApp ? `<p class="tvw-warn">Для автоматического поиска нужно установить новую версию приложения.</p>` : "") +
      (modernApp && !accessibilityOn ? `<p class="tvw-warn">Автопоиск пока выключен. Один раз разрешите «Киносезону» управление экраном.</p><button data-tvw-settings>Включить автопоиск</button>` : "") +
      list.map((s, si) => `<div class="tvw-row${!s.installed ? " off" : ""}"><b>${esc(s.name)}</b>` +
        (!s.installed ? `<span class="tvw-no">не установлено</span>` :
          `<button data-tvw="${si}|S"${accessibilityOn ? "" : " disabled"}>найти</button>` +
          `<button data-tvw="${si}|L">просто открыть</button>`) + `</div>`).join("") +
      `<p class="tvw-st" aria-live="polite">${accessibilityOn ? "Выберите приложение." : "После включения автопоиска вернитесь в «Киносезон»."}</p>`;
    const anchor = body.querySelector(".links");
    (anchor ? anchor.parentNode.insertBefore(box, anchor.nextSibling) : body.appendChild(box));
    box.addEventListener("click", e => { try {
      const settings = e.target.closest("[data-tvw-settings]");
      if (settings) {
        const st = box.querySelector(".tvw-st");
        const res = modernApp ? B.openAccessibilitySettings() : "old-app";
        st.textContent = res === "ok" ? "В списке служб выберите «Киносезон» и включите разрешение." : "Не удалось открыть настройки: " + res;
        return;
      }
      const b = e.target.closest("[data-tvw]"); if (!b) return;
      const [si, ti] = b.dataset.tvw.split("|"), s = list[+si], st = box.querySelector(".tvw-st");
      if (!B) { st.textContent = "Кнопки работают только в приложении на проекторе."; return; }
      const res = ti === "L" ? B.launch(s.pkg) : (modernApp ? B.search(s.pkg, title) : "old-app");
      const text = {
        ok: ti === "L" ? "приложение открыто" : "приложение открывается; поиск и название будут введены автоматически",
        "not-installed": "приложение не установлено",
        "accessibility-off": "сначала включите автопоиск",
        "old-app": "нужно установить новую версию «Киносезона»",
        "bad-request": "не удалось передать название фильма"
      }[res] || res;
      st.textContent = `${s.name}: ${text}.`;
      b.classList.add(res === "ok" ? "done" : "fail");
    } catch (err) { const st = box.querySelector(".tvw-st"); st.textContent = "Ошибка: " + err.message; st.classList.add("err"); } });
  };
})();
