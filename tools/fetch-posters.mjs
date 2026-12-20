// Сбор постеров и номеров IMDb для страницы «Киносезон».
//
// Запуск:  TMDB_TOKEN=... node tools/fetch-posters.mjs [data] [posters.json] [--all]
//          node tools/fetch-posters.mjs --check      (только посчитать фильмы, без запросов)
//
// 1. Берёт фильмы всех сезонов из папки data/ (файлы сезонов: films и wikiT).
// 2. Через Викиданные находит номер IMDb (P345) и номер TMDB (P4947): по номеру Кинопоиска (P2603)
//    или по статье английской Википедии.
// 3. Через TMDB берёт постер (сначала русский, если его нет — основной).
//    Если номеров нет, ищет фильм в TMDB по названию и году и сверяет режиссёра.
// 4. Пишет posters.json: { generated, source, films: { id: { poster, imdb, tmdb } } }.
//    Уже найденное не перезапрашивает (если не передан --all).

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const args = process.argv.slice(2);
const ALL = args.includes("--all"), CHECK = args.includes("--check");
const [DATA = "data", OUT = "posters.json"] = args.filter(a => !a.startsWith("--"));

const UA = "kinosezon-posters/1.1 (GitHub Actions; https://github.com)";
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- фильмы из файлов сезонов ---------- */
const ctx = vm.createContext({ SEASONS: [] });
for (const f of fs.readdirSync(DATA).filter(f => f.endsWith(".js")).sort())
  vm.runInContext(fs.readFileSync(path.join(DATA, f), "utf8"), ctx, { filename: f });
const FILMS = {}, WIKI_T = {};
for (const s of ctx.SEASONS) { Object.assign(FILMS, s.films || {}); Object.assign(WIKI_T, s.wikiT || {}); }
console.log(`Сезонов: ${ctx.SEASONS.length} (${ctx.SEASONS.map(s => s.id).join(", ")})`);
/* фильмы из списков критиков (data/critics.js), которых нет в данных сезона: id «cr_…» — так же, как на странице */
const nrmC = x => String(x || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/ё/g, "е").replace(/[^a-z0-9а-я]/g, "");
const CR_Y = {};
const dirToks = d => String(d || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").split(/[^a-zа-яё]+/).filter(w => w.length >= 4);
function dirOk(a, b) { const A = dirToks(a), B = dirToks(b); if (!A.length || !B.length) return true;
  const lat = x => x.some(w => /[a-z]/.test(w)), cyr = x => x.some(w => /[а-яё]/.test(w));
  if (lat(A) !== lat(B) || cyr(A) !== cyr(B)) return true;
  return A.some(w => B.includes(w)); }
for (const Y of ctx.CRITICS || []) {
  const S = ctx.SEASONS.find(s => s.id === Y.season); if (!S) continue;
  for (const L of Y.lists) for (const r of L.films) {
    const keys = [r[1], r[2], r[0]].filter(Boolean).map(nrmC);
    const hit = f => [f[1], f[2], f[0]].some(x => x && keys.includes(nrmC(x)));
    if (Object.values(S.films).some(hit)) continue;
    // как на странице: фильм из соседнего сезона — та же карточка, если режиссёр совпадает (или сравнить нельзя)
    const others = ctx.SEASONS.filter(x => x !== S).sort((a, b) => Math.abs(a.y0 - S.y0) - Math.abs(b.y0 - S.y0));
    if (others.some(x => Object.values(x.films).some(f => hit(f) && dirOk(r[3], f[3])))) continue;
    const id = "cr_" + nrmC(r[1]).slice(0, 20);
    FILMS[id] ??= [r[0] || r[1], r[1], r[2] || "", r[3]]; CR_Y[id] ??= Y.year;
  }
}
if (Object.keys(CR_Y).length) console.log(`Фильмов только из списков критиков: ${Object.keys(CR_Y).length}`);
if (CHECK) { console.log(`Фильмов: ${Object.keys(FILMS).length}, статей Википедии: ${Object.keys(WIKI_T).length}`); process.exit(0); }

const TOKEN = (process.env.TMDB_TOKEN || "").trim();
if (!TOKEN) { console.error("Нет TMDB_TOKEN. Добавь ключ TMDB в секреты репозитория (Settings → Secrets → Actions)."); process.exit(1); }
const ids = Object.keys(FILMS);
const info = id => { const r = FILMS[id]; return { id, ru: r[0], orig: r[1], en: r[2], dir: r[3], kp: /^\d+$/.test(id) ? id : null }; };
console.log(`Фильмов на странице: ${ids.length}`);

let out = { films: {} };
try { out = JSON.parse(fs.readFileSync(OUT, "utf8")); out.films ||= {}; } catch {}
const res = out.films;
let OVR = {}; try { OVR = JSON.parse(fs.readFileSync(new URL("./overrides.json", import.meta.url), "utf8")); delete OVR._; } catch {}
const todo = ids.filter(id => ALL || !res[id]?.poster);
console.log(`Нужно найти: ${todo.length}`);

/* ---------- запросы ---------- */
async function getJSON(url, headers = {}, tries = 5) {
  for (let k = 0; k < tries; k++) {
    const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json", ...headers } });
    if (r.ok) return r.json();
    if (r.status === 404) return null;
    if (r.status === 429 || r.status >= 500) { await sleep(1000 * (k + 1) * (Number(r.headers.get("retry-after")) || 1)); continue; }
    throw new Error(`${r.status} ${url.slice(0, 120)}`);
  }
  throw new Error(`Не удалось: ${url.slice(0, 120)}`);
}
const bearer = TOKEN.length > 40;
function tmdb(path, params = {}) {
  const u = new URL("https://api.themoviedb.org/3" + path);
  Object.entries(params).forEach(([k, v]) => u.searchParams.set(k, v));
  if (!bearer) u.searchParams.set("api_key", TOKEN);
  return getJSON(u.toString(), bearer ? { Authorization: `Bearer ${TOKEN}` } : {});
}
const sparql = q => getJSON("https://query.wikidata.org/sparql?format=json&query=" + encodeURIComponent(q), { Accept: "application/sparql-results+json" });

/* ---------- 1. Викиданные: IMDb и TMDB по Кинопоиску и Википедии ---------- */
const wd = {}; // id → { imdb, tmdb }
const put = (id, b) => { const x = (wd[id] ||= {}); if (b.imdb && !x.imdb) x.imdb = b.imdb.value; if (b.tmdb && !x.tmdb) x.tmdb = b.tmdb.value; };
const chunk = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));
try {
  const kps = todo.filter(id => info(id).kp);
  for (const part of chunk(kps, 150)) {
    const j = await sparql(`SELECT ?kp ?imdb ?tmdb WHERE { VALUES ?kp { ${part.map(k => `"${k}"`).join(" ")} } ?item wdt:P2603 ?kp .
      OPTIONAL { ?item wdt:P345 ?imdb } OPTIONAL { ?item wdt:P4947 ?tmdb } }`);
    j?.results.bindings.forEach(b => put(b.kp.value, b));
    await sleep(300);
  }
  const byTitle = {}; todo.forEach(id => { if (WIKI_T[id]) byTitle[WIKI_T[id]] = id; });
  for (const part of chunk(Object.keys(byTitle), 100)) {
    const j = await sparql(`SELECT ?name ?imdb ?tmdb WHERE { VALUES ?name { ${part.map(t => JSON.stringify(t) + "@en").join(" ")} }
      ?a schema:name ?name ; schema:isPartOf <https://en.wikipedia.org/> ; schema:about ?item .
      OPTIONAL { ?item wdt:P345 ?imdb } OPTIONAL { ?item wdt:P4947 ?tmdb } }`);
    j?.results.bindings.forEach(b => put(byTitle[b.name.value], b));
    await sleep(300);
  }
  console.log(`Викиданные: номер IMDb у ${Object.values(wd).filter(x => x.imdb).length}, номер TMDB у ${Object.values(wd).filter(x => x.tmdb).length}`);
} catch (e) { console.warn("Викиданные недоступны:", e.message); }

/* ---------- 2. TMDB ---------- */
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ё/g, "е").replace(/[^a-z0-9а-я]+/g, " ").trim();
// год сезона, в котором фильм впервые встречается (фестивали этого года)
const FY = {}; for (const s of ctx.SEASONS) for (const id of Object.keys(s.films || {})) FY[id] ??= s.y0; Object.assign(FY, CR_Y);
const yearOf = d => +(String(d || "").slice(0, 4)) || 0;
const recent = (d, f) => { const y = yearOf(d), y0 = FY[f.id] || 2025; return !y || (y >= y0 - 1 && y <= y0 + 1); };
const dirs = f => String(f.dir || "").split(/,| и | & | and /).map(norm).filter(Boolean);
// имена режиссёров: «Hong Sangsoo» = «Hong Sang-soo», «Yeo Siew Hua» = «Siew Hua Yeo», совпадение фамилии
function sameName(a, b) {
  if (!a || !b) return false;
  const A = a.split(" "), B = b.split(" ");
  if (A.join("") === B.join("")) return true;
  if ([...A].sort().join("") === [...B].sort().join("")) return true;
  const la = A[A.length - 1], lb = B[B.length - 1];
  return la.length > 2 && (la === lb || A.includes(lb) && B.includes(la));
}
const titles = f => {
  const wt = WIKI_T[f.id] && WIKI_T[f.id].replace(/\s*\([^)]*\)\s*$/, "");
  return [...new Set([f.en, wt, f.orig, f.ru].filter(Boolean))];
};
async function details(tmdbId) {
  const m = await tmdb(`/movie/${tmdbId}`, { language: "ru-RU" });
  if (!m) return null;
  let poster = m.poster_path;
  if (!poster) { const en = await tmdb(`/movie/${tmdbId}`, { language: "en-US" }); poster = en?.poster_path; }
  return { tmdb: m.id, imdb: m.imdb_id || null, poster: poster ? "https://image.tmdb.org/t/p/w500" + poster : null, ru: /[а-яё]/i.test(m.title || "") ? m.title : null };
}
async function directorMatches(tmdbId, f, strict = false) {
  const want = dirs(f).filter(d => !/[а-я]/.test(d));
  if (!want.length) return !strict && !dirs(f).length;
  const c = await tmdb(`/movie/${tmdbId}/credits`);
  return (c?.crew || []).some(p => p.job === "Director" && want.some(d => sameName(norm(p.name), d)));
}
// 1) поиск по названиям на английском и русском; точное название + режиссёр — в любом году (реставрации классики),
// 2) свежий фильм того же режиссёра среди первых результатов — названия часто записаны иначе (транслит, иероглифы),
// 3) фильмография режиссёра: фильм с тем же названием или единственный фильм режиссёра в годы сезона
async function searchTMDB(f) {
  const names = titles(f), ok = new Set(names.map(norm)), tried = new Set();
  for (const q of names) for (const language of ["en-US", "ru-RU"]) {
    const j = await tmdb("/search/movie", { query: q, include_adult: "false", language });
    const list = j?.results || [];
    for (const m of list.filter(m => ok.has(norm(m.title)) || ok.has(norm(m.original_title))).slice(0, 4)) {
      if (tried.has(m.id)) continue; tried.add(m.id);
      if (await directorMatches(m.id, f)) return m.id;
    }
    for (const m of list.filter(m => recent(m.release_date, f)).slice(0, 3)) {
      if (tried.has("d" + m.id)) continue; tried.add("d" + m.id);
      if (await directorMatches(m.id, f, true)) return m.id;
    }
  }
  return byDirector(f, ok);
}
async function byDirector(f, ok) {
  for (const d of dirs(f).filter(d => !/[а-я]/.test(d)).slice(0, 2)) {
    const p = await tmdb("/search/person", { query: d });
    for (const person of (p?.results || []).filter(x => sameName(norm(x.name), d)).slice(0, 2)) {
      const c = await tmdb(`/person/${person.id}/movie_credits`);
      const films = [...new Map((c?.crew || []).filter(m => m.job === "Director").map(m => [m.id, m])).values()];
      const named = films.find(m => ok.has(norm(m.title)) || ok.has(norm(m.original_title)));
      if (named) return named.id;
      const near = films.filter(m => yearOf(m.release_date) && recent(m.release_date, f));
      const undated = films.filter(m => !yearOf(m.release_date));
      if (near.length === 1 && !undated.length) return near[0].id;
      if (!near.length && undated.length === 1) return undated[0].id;
    }
  }
  return null;
}
async function tvDetails(tvId) {
  const m = await tmdb(`/tv/${tvId}`, { language: "ru-RU" }); if (!m) return null;
  let poster = m.poster_path;
  if (!poster) { const en = await tmdb(`/tv/${tvId}`, { language: "en-US" }); poster = en?.poster_path; }
  return { tmdb: null, imdb: null, poster: poster ? "https://image.tmdb.org/t/p/w500" + poster : null };
}
async function one(id) {
  const f = info(id), o = OVR[id] || {}, w = { ...(wd[id] || {}), ...(o.imdb ? { imdb: o.imdb } : {}), ...(o.tmdb ? { tmdb: o.tmdb } : {}) };
  let d = null;
  if (o.tv) { d = await tvDetails(o.tv); if (d) d.imdb = o.imdb || null; }
  if (!d && o.imdb && !o.tmdb) {
    const j = await tmdb(`/find/${o.imdb}`, { external_source: "imdb_id" });
    const m = j?.movie_results?.[0], t = j?.tv_results?.[0];
    if (m) d = await details(m.id); else if (t) { d = await tvDetails(t.id); if (d) d.imdb = o.imdb; }
  }
  if (!d && w.tmdb) d = await details(w.tmdb);
  if (!d && w.imdb) {
    const j = await tmdb(`/find/${w.imdb}`, { external_source: "imdb_id" });
    const m = j?.movie_results?.[0]; if (m) d = await details(m.id);
  }
  if (!d) { const t = await searchTMDB(f); if (t) d = await details(t); }
  const prev = res[id] || {};
  res[id] = { poster: d?.poster || prev.poster || null, imdb: d?.imdb || w.imdb || prev.imdb || null, tmdb: d?.tmdb || prev.tmdb || null };
  if (d?.ru || prev.ru) res[id].ru = d?.ru || prev.ru;   // русское название из TMDB — подсказка для новых сезонов
  if (prev.kp) res[id].kp = prev.kp;
  if (prev.posterEn) res[id].posterEn = prev.posterEn;
  if (prev.enT) res[id].enT = prev.enT;
}
const queue = [...todo]; let done = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) {
    const id = queue.shift();
    try { await one(id); } catch (e) { console.warn(`  ${id}: ${e.message}`); }
    if (++done % 50 === 0) console.log(`  обработано ${done} из ${todo.length}`);
  }
}));

/* ---------- 2б. Викиданные: номер Кинопоиска по IMDb для фильмов без номера Кинопоиска ---------- */
try {
  const need = ids.filter(id => !info(id).kp && res[id]?.imdb && !res[id].kp), byImdb = {};
  need.forEach(id => { byImdb[res[id].imdb] = id; });
  for (const part of chunk(Object.keys(byImdb), 150)) {
    const j = await sparql(`SELECT ?imdb ?kp WHERE { VALUES ?imdb { ${part.map(k => `"${k}"`).join(" ")} } ?item wdt:P345 ?imdb ; wdt:P2603 ?kp . }`);
    j?.results.bindings.forEach(b => { const id = byImdb[b.imdb.value]; if (id && /^\d+$/.test(b.kp.value)) res[id].kp = b.kp.value; });
    await sleep(300);
  }
  console.log(`Номер Кинопоиска найден у ${need.filter(id => res[id].kp).length} из ${need.length} фильмов без него`);
} catch (e) { console.warn("Викиданные (Кинопоиск) недоступны:", e.message); }

/* ---------- 2в. Английская версия сайта: англоязычный постер и английское название из TMDB ---------- */
{
  const needEn = ids.filter(id => res[id]?.tmdb && (ALL || !("posterEn" in res[id])));
  console.log(`Английские постеры: нужно проверить ${needEn.length}`);
  const q = [...needEn];
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (q.length) {
      const id = q.shift();
      try {
        const m = await tmdb(`/movie/${res[id].tmdb}`, { language: "en-US" });
        if (!m) continue;
        res[id].posterEn = m.poster_path ? "https://image.tmdb.org/t/p/w500" + m.poster_path : null;
        if (m.title) res[id].enT = m.title;
      } catch (e) { console.warn(`  en ${id}: ${e.message}`); }
    }
  }));
  console.log(`Английский постер есть у ${ids.filter(id => res[id]?.posterEn).length}`);
}

/* ---------- 2г. Английская версия: английские написания имён людей (Викиданные по русской подписи, затем TMDB) ---------- */
try {
  let want = []; try { want = JSON.parse(fs.readFileSync(new URL("./i18n/people-todo.json", import.meta.url), "utf8")); } catch {}
  const people = (out.people ||= {});
  want = want.filter(n => /[А-ЯЁа-яё]/.test(n) && !(n in people));
  console.log(`Имена людей: нужно найти ${want.length}`);
  for (const part of chunk(want, 60)) {
    const j = await sparql(`SELECT ?ru ?item ?en (COUNT(?site) AS ?sites) (SAMPLE(?occL) AS ?occ) WHERE {
      VALUES ?ru { ${part.map(n => JSON.stringify(n) + "@ru").join(" ")} }
      { ?item rdfs:label ?ru } UNION { ?item skos:altLabel ?ru }
      ?item wdt:P31 wd:Q5 . ?item rdfs:label ?en FILTER(lang(?en) = "en")
      OPTIONAL { ?site schema:about ?item }
      OPTIONAL { ?item wdt:P106 ?o . ?o rdfs:label ?occL FILTER(lang(?occL) = "en") }
    } GROUP BY ?ru ?item ?en`);
    for (const b of j?.results.bindings || []) {
      const x = (people[b.ru.value] ||= { wd: [] });
      x.wd.push([b.item.value.split("/").pop(), b.en.value, +(b.sites?.value || 0), b.occ?.value || ""]);
    }
    await sleep(400);
  }
  const rest = want.filter(n => !people[n]);
  const q = [...rest];
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (q.length) {
      const n = q.shift();
      try {
        const r = await tmdb("/search/person", { query: n, language: "ru-RU" });
        const hits = [];
        for (const p of (r?.results || []).slice(0, 3)) {
          const d = await tmdb(`/person/${p.id}`);
          if ((d?.also_known_as || []).includes(n) || p.name === n) hits.push([p.id, d?.name || p.name, p.known_for_department || ""]);
        }
        people[n] = { tmdb: hits };
      } catch (e) { console.warn(`  имя ${n}: ${e.message}`); }
    }
  }));
  console.log(`Имена: в Викиданных ${want.filter(n => people[n]?.wd).length}, в TMDB ${want.filter(n => people[n]?.tmdb?.length).length}, не найдено ${want.filter(n => !people[n]?.wd && !people[n]?.tmdb?.length).length}`);
} catch (e) { console.warn("Имена людей: ошибка", e.message); }

/* ---------- 3. Запись ---------- */
for (const id of Object.keys(res)) if (!FILMS[id]) delete res[id];
out.generated = new Date().toISOString();
out.source = "TMDB (постеры), Викиданные (номера IMDb)";
fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + "\n");
const miss = ids.filter(id => !res[id]?.poster);
console.log(`\nГотово: постеры у ${ids.length - miss.length} из ${ids.length}, номер IMDb у ${ids.filter(id => res[id]?.imdb).length}.`);
if (miss.length) console.log("Без постера:\n" + miss.map(id => `  ${id}  ${FILMS[id][0]} (${FILMS[id][1]})`).join("\n"));
