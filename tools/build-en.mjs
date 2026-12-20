// Сборка английской версии сайта: en/index.html и data-en/*.js
// Словари: tools/i18n/ui.json (интерфейс), data.json (подписи наград и программ), names.json (имена людей).
// Запуск: node tools/build-en.mjs  — печатает, сколько русских фрагментов осталось без перевода (список — tools/i18n/missing.json).
import fs from "fs"; import vm from "vm"; import path from "path";
import { translate, CYR } from "./i18n/segments.mjs";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const rd = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const jd = f => fs.existsSync(path.join(ROOT, f)) ? JSON.parse(rd(f)) : {};
const dict = { ...jd("tools/i18n/data.json"), ...jd("tools/i18n/names.json"), ...jd("tools/i18n/ui.json") };
const missing = { ui: new Set(), data: new Set(), parts: new Set() };

/* 1. Страница */
let h = rd("index.html");
const i = h.indexOf('<section class="seo-all"'), e = h.indexOf("<!--seo:end-->");
const seoEn = fs.existsSync(path.join(ROOT, "tools/i18n/seo-en.html")) ? rd("tools/i18n/seo-en.html") : "";
if (i > 0 && e > i) h = h.slice(0, i) + seoEn + h.slice(e);
h = translate(h, dict, missing.ui);
h = h.replace('<html lang="ru">', '<html lang="en">')
     .replace("<head>", '<head>\n<base href="../">')
     .replace(/src="data\//g, 'src="data-en/')
     .replace('<link rel="canonical" href="https://kinosezon.org/">', '<link rel="canonical" href="https://kinosezon.org/en/">')
     .replace('<meta property="og:url" content="https://kinosezon.org/">', '<meta property="og:url" content="https://kinosezon.org/en/">')
     .replace('content="ru_RU"', 'content="en_US"')
     .replace(/<nav class="lang"([^>]*) hidden>/, '<nav class="lang"$1>');
fs.mkdirSync(path.join(ROOT, "en"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "en/index.html"), h);

/* 2. Данные сезонов */
const P = jd("posters.json").films || {};
const LAT = /^[\x20-\x7E\u00C0-\u024F\u1E00-\u1EFF’'–—]+$/;
/* перевод строки данных: целиком по словарю, иначе по частям — даты, «председатель жюри — …», части через « · », списки имён */
const MON = { "января":"January","февраля":"February","марта":"March","апреля":"April","мая":"May","июня":"June","июля":"July","августа":"August","сентября":"September","октября":"October","ноября":"November","декабря":"December",
  "январь":"January","февраль":"February","март":"March","апрель":"April","май":"May","июнь":"June","июль":"July","август":"August","сентябрь":"September","октябрь":"October","ноябрь":"November","декабрь":"December",
  "янв":"Jan","фев":"Feb","мар":"Mar","апр":"Apr","июн":"Jun","июл":"Jul","авг":"Aug","сен":"Sep","окт":"Oct","ноя":"Nov","дек":"Dec" };
const MONRE = Object.keys(MON).sort((a, b) => b.length - a.length).join("|");
function part(s) {
  if (dict[s] != null) return dict[s].replace(/^⌫/, "");
  // даты: «12–22 февраля 2026», «1 декабря 2022», «30 апреля — 3 мая 2026», «декабрь 2026», «фев 2022»
  const d = s.replace(new RegExp(`(^|[\\s\\d–—-])(${MONRE})(?=$|[\\s,.])`, "g"), (m, a, w) => a + MON[w]);
  if (!CYR.test(d)) return d;
  let m;
  if ((m = /^председатель жюри — (.+)$/.exec(s))) { const n = names(m[1]); return n && "jury president: " + n; }
  if ((m = /^председатели жюри — (.+)$/.exec(s))) { const n = names(m[1]); return n && "jury presidents: " + n; }
  if ((m = /^номинанты объявлены (.+)$/.exec(s))) { const n = part(m[1]); return n && "nominees announced " + n; }
  if ((m = /^фильмы (\d{4}) года$/.exec(s))) return `films of ${m[1]}`;
  const n = names(s); if (n) return n;
  return null;
}
// «Имя Фамилия, Имя Фамилия и Имя Фамилия» → по словарю имён
function names(s) {
  const ps = s.split(/, | и /), seps = s.match(/, | и /g) || [];
  if (!ps.every(p => dict[p] != null)) return null;
  return ps.map((p, i) => dict[p] + (i < seps.length ? (seps[i] === " и " ? " and " : ", ") : "")).join("");
}
const tr = s => {
  if (typeof s !== "string" || !CYR.test(s)) return s;
  const k = s.trim(); let t = part(k);
  if (t == null && k.includes(" · ")) { const ps = k.split(" · ").map(part); if (ps.every(x => x != null)) t = ps.join(" · "); }
  if (t == null) { k.split(" · ").forEach(p => { if (part(p) == null) { missing.parts.add(p); (p.split(/, | и /).length > 1 && !/^(председател|номинант)/.test(p) ? p.split(/, | и /).filter(x => dict[x] == null) : [p]).forEach(x => missing.data.add(x)); } }); return s; }
  return t;
};
const deep = o => Array.isArray(o) ? o.map(deep) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, deep(v)])) : tr(o);
// название: международное из наших источников (фестивали, Википедия) → официальное английское из TMDB → оригинальное (только если других нет; таких 42, все уже латиницей)
const title = (id, r) => r[2] || P[id]?.enT || r[1] || r[0];
fs.mkdirSync(path.join(ROOT, "data-en"), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, "data")).filter(f => /^\d{4}-\d{2}\.js$/.test(f))) {
  const ctx = { SEASONS: [] }; vm.runInNewContext(rd("data/" + f), ctx);
  const out = ctx.SEASONS.map(s => {
    const o = {};
    for (const [k, v] of Object.entries(s)) {
      if (k === "films") o.films = Object.fromEntries(Object.entries(v).map(([id, r]) => [id, [title(id, r), r[1], r[2], tr(r[3])]]));
      else if (k === "wikiT") o.wikiT = v;
      else o[k] = deep(v);
    }
    return o;
  });
  fs.writeFileSync(path.join(ROOT, "data-en", f), "/* generated by tools/build-en.mjs from data/" + f + " — do not edit */\n" + out.map(s => "SEASONS.push(" + JSON.stringify(s) + ");").join("\n") + "\n");
}
/* 3. Списки критиков */
{
  const ctx = {}; vm.runInNewContext(rd("data/critics.js").replace(/^\s*var CRITICS\s*=/m, "CRITICS="), ctx);
  const C = ctx.CRITICS.map(Y => ({ ...Y, lists: Y.lists.map(L => {
    const o = { ...L };
    for (const k of ["group", "critic", "person", "outlet", "who", "date", "srcName", "pending", "note", "quote"]) if (o[k]) o[k] = tr(o[k]);
    o.films = L.films.map(r => [r[0], r[1], r[2], tr(r[3])]);
    return o; }) }));
  fs.writeFileSync(path.join(ROOT, "data-en/critics.js"), "/* generated by tools/build-en.mjs from data/critics.js — do not edit */\nvar CRITICS=" + JSON.stringify(C) + ";\n");
}
fs.writeFileSync(path.join(ROOT, "tools/i18n/missing.json"), JSON.stringify({ ui: [...missing.ui], data: [...missing.data].sort(), parts: [...missing.parts].sort() }, null, 1));
console.log(`en/index.html: без перевода ${missing.ui.size} фрагментов; данные: без перевода ${missing.data.size} строк`);
