#!/usr/bin/env node
/* SPDX-License-Identifier: MIT (assets/js/karty-LICENSE.txt)
   ══════════════════════════════════════════════════════════════════════════
   tools/karty.js — kartičky z glosára a otázok: stručné, štruktúrované, preriedené

   Zapína sa v book.json:  "karty": {}
   Kniha bez tohto kľúča sa nemení.

     node tools/karty.js            vyrobí assets/karty/karty-data.js a overí eponymá
     node tools/karty.js --vypis    navyše vypíše výber po kapitolách a eponymá

   ZÁSADY
   - Karta NEPRINÁŠA nový text ani fakt: berie celé vety a odrážky z vlastného glosára a otázok
     knihy. Nič sa neskracuje uprostred vety (zmenil by sa význam) – čo sa nezmestí, je pod „viac“.
   - Jadro = všetko, čo text kapitol používa, okrem ľahkých pojmov (ručný zoznam v chapters/_karty.txt);
     eponymá a otázky (logické aj kazuistiky) ostávajú vždy.
   - POISTKA: každý eponym z textu kapitol musí mať kartu v jadre; inak skončí s chybou (kód 1).
   - Ručné úpravy výberu: chapters/_karty.txt
       + id             vždy v jadre
       - id             ľahký pojem: nie je v jadre (ostáva pod „Všetky“)
       ! Slovo          toto slovo nie je eponym (napr. „Slovenskej“)
       @ Názov | id     eponym z textu patrí k heslu id
       ~ tvar | Názov   eponym bez hesla: tvar z textu → názov v 1. páde na prednej strane (POVINNÉ pre každý taký eponym,
                        aj keď je tvar už v 1. páde – pád zo slova nástroj neurčí; eponym mimo predmetu → „! Slovo“)
       / Názov          eponym z textu nemá pod „viac“ ukazovať heslo, ktoré ho len spomína
       = id  # dôvod    karta nepotrebuje mechanizmus (napr. názov kategórie, čisté pomenovanie)
   - POISTKA: karta bez vety „prečo / čím“ je chyba; staršie sú v pracovne/karty-bez-mechanizmu.txt (rohatka:
     zoznam sa smie len zmenšovať, nová karta bez mechanizmu zastaví build).
   ══════════════════════════════════════════════════════════════════════════ */
"use strict";
const fs = require("fs");
const path = require("path");

const read = (p) => fs.readFileSync(p, "utf8").replace(/^﻿/, "").replace(/\r\n/g, "\n");
const words = (s) => (String(s).replace(/<[^>]+>/g, " ").trim().match(/\S+/g) || []).length;
const strip = (s) => String(s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

const DEF_WORDS = 34, ROW_WORDS = 22, ROWS = 3, ROWS_WORDS = 48, ANSWER_WORDS = 42;
/* Reťaz „A → B → C“ je patomechanizmus (prečo sa to deje) – na karte nesmie vypadnúť len pre dĺžku (23. 11. 2026:
   „Dystrofická kalcifikácia“ ukázala len definíciu). Má vlastný vyšší limit a vlastný rozpočet. */
const CHAIN_WORDS = 60, WHY_WORDS = 36;
/* veta, ktorá hovorí PREČO alebo ČÍM – bez nej je karta len definícia */
const WHY = /→|^Za\s.*zodpoved|(?<!\p{L})(?:lebo|pretože|keďže|preto|vďaka|čím|keď|spôsob\p{L}*|ved(?:ie|ú) k|vyvol\p{L}*|zap(?:ína|ne|nú)|vyp(?:ína|ne|nú)|spust\p{L}*|štiep\p{L}*|brzd\p{L}*|viaž\p{L}*|viaže|naviaž\p{L}*|aktivuj\p{L}*|inhibuj\p{L}*|zablok\p{L}*|blokuj\p{L}*)(?!\p{L})/iu;  // \b v JS nepozná diakritiku
/* eponym, ktorý nie je pojmom odboru (Nobelova cena, Nobelov výbor, ústav, univerzita…): karta by učila niečo mimo témy (27. 11. 2026) */
const OFF_TOPIC = /^(?:cen[aeuy]|cenou|výbor\p{L}*|ústav\p{L}*|univerzit\p{L}*|nemocnic\p{L}*|spoločnos\p{L}*|inštitút\p{L}*|akadémi\p{L}*|fakult\p{L}*|škol\p{L}*|prémi\p{L}*|medail\p{L}*|laboratóri\p{L}*|kliník\p{L}*|nadáci\p{L}*)$/iu;
const EPONYM_END = /(?:ov|ova|ovo|ove|ovej|ovu|ovou|ovho|ovmu|ovom|ovým|ových|ovými|ovcov|[aeiouyé]ho)$/;
const DISEASE = /syndróm|chorob|ochoren|nádor|karcin|sarkóm|lymfóm|leukém|\p{L}{3}itíd|\p{L}{3}óza\b|\p{L}{3}ómy?\b|nekróz|infarkt|anémi|trombóz|embóli|cirhóz|tuberkul|lepra|syfilis|sepsa|šok\b/iu;
const LOW_FILE = /zakladne-pojmy|bunka-tkanivo|metody-a-vysetrenia|mechanizmy-a-skratky/;
const CASE = /pacient|\bmuž|\bžen[auy]\b|chlapec|dievč|dieťa|dojč|novoroden|fajčiar|\d+\s?-?\s?ročn|\d+\s?rok/i;
const ABBR = new Set("napr tzv resp kap obr tab atď pod pozn príp cca vs t j č s roč min max str".split(" "));

/* ── načítanie ─────────────────────────────────────────────────────────── */
function glossary(ROOT) {
  const dir = path.join(ROOT, "assets", "glossary");
  global.window = { PF_GLOSSARY: [] };
  const from = new Map();
  fs.readdirSync(dir).filter((f) => /^\d+-.*\.js$/.test(f)).sort().forEach((f) => {
    const n = window.PF_GLOSSARY.length;
    (0, eval)(read(path.join(dir, f)));  // vlastné dáta projektu, rovnako ich číta anki.js a glossary-audit.js
    window.PF_GLOSSARY.slice(n).forEach((g) => { if (g && !from.has(g)) from.set(g, f); });
  });
  const D = window.PF_GLOSSARY.filter((g) => g && g.title);
  const kde = window.PF_GLOSSARY_KDE || {};
  const groups = window.PF_GROUPS || [];
  delete global.window;
  return { D, kde, from, groups };
}

function chapters(ROOT) {
  const CH = path.join(ROOT, "chapters");
  return fs.readdirSync(CH).filter((f) => f.endsWith(".md") && !f.startsWith("_")).sort().map((f) => {
    const src = read(path.join(CH, f));
    const stem = f.replace(/\.md$/, "");
    const num = ((src.match(/^num:\s*(.+)$/m) || [])[1] || "").trim();
    const title = ((src.match(/^title:\s*(.+)$/m) || [])[1] || stem).trim();
    const body = src.replace(/^---[\s\S]*?\n---\n/, "");
    const cut = body.search(/^##\s+(?:[\d.]+\s+)?(?:Otázky|Zdroje)/m);
    const text = cut >= 0 ? body.slice(0, cut) : body;
    const quiz = [];
    for (const m of src.matchAll(/```quiz[^\n]*\n([\s\S]*?)```/g)) {
      let q = null;
      m[1].split("\n").forEach((ln) => {
        const x = ln.trim();
        if (/^\?\s/.test(x)) { q = { q: x.slice(2), a: [] }; quiz.push(q); }
        else if (q && /^@\s/.test(x)) q.fig = x.slice(2).trim();   // schéma pri odpovedi (tools/build.js, renderQuiz)
        else if (q && /^=\s/.test(x)) q.a.push(x.slice(2));
        else if (q && x && q.a.length) q.a.push(x);
      });
    }
    return { stem, num, title, text, quiz: quiz.filter((q) => q.a.length) };
  });
}

const plain = (md) => md
  .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
  .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
  .replace(/<[^>]+>/g, " ")
  .replace(/[*_`>#|]/g, " ");

/* ── text karty ────────────────────────────────────────────────────────── */
function sentences(t) {
  const out = [];
  let start = 0;
  const re = /[.!?…]["“”)*_]*\s+(?=[„("*_]*[\p{Lu}\d])/gu;
  let m;
  while ((m = re.exec(t))) {
    const before = t.slice(start, m.index).match(/([\p{L}]+)$/u);
    if (before && (ABBR.has(before[1].toLowerCase()) || before[1].length === 1)) continue;
    out.push(t.slice(start, m.index + m[0].trimEnd().length).trim());
    start = m.index + m[0].length;
  }
  const rest = t.slice(start).trim();
  if (rest) out.push(rest);
  return out;
}

/* celé vety, kým sa zmestia; krátke „Nie.“ / „Áno.“ sa nikdy neoddelí od vety, ktorá ho vysvetľuje */
function firstSentences(t, limit) {
  const ss = sentences(t);
  let out = "", n = 0;
  for (const s of ss) {
    const w = words(s);
    if (out && n >= 5 && n + w > limit) break;
    out += (out ? " " : "") + s;
    n += w;
  }
  return out;
}

function removeBlock(html, open) {
  let out = html, i;
  while ((i = out.indexOf(open)) >= 0) {
    const tag = (open.match(/^<(\w+)/) || [])[1];
    const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, "g");
    re.lastIndex = i;
    let depth = 0, m, end = -1;
    while ((m = re.exec(out))) {
      depth += m[1] ? -1 : 1;
      if (!depth) { end = m.index + m[0].length; break; }
    }
    if (end < 0) break;
    out = out.slice(0, i) + out.slice(end);
  }
  return out;
}

function cleanBody(b) {
  let h = String(b || "").replace(/<img\b[^>]*>/g, "");
  ['<div class="sib', '<div class="pf-schema', '<p class="pf-schema-hint'].forEach((o) => { h = removeBlock(h, o); });
  return h.replace(/\s+/g, " ").trim();
}

/* prvá celá veta z hesla, ktorá vysvetľuje príčinu alebo účinok (nič nové – len sa vytiahne spod „viac“) */
function whySentence(body, def) {
  for (const m of body.matchAll(/<(p|li)\b[^>]*>((?:(?!<\/?(?:p|li|ul)\b)[\s\S])*?)<\/\1>/g)) {
    const block = strip(m[2]).replace(/^Prečo to je dôležité\.\s*/, "");
    for (const x of sentences(block)) {
      const w = words(x);
      if (w >= 5 && w <= WHY_WORDS && WHY.test(x) && !def.includes(x)) return x;
    }
  }
  return "";
}

function rows(body, def = "") {
  const out = [];
  let budget = ROWS_WORDS;
  const add = (t, kind) => {
    const w = words(t);
    if (out.length >= ROWS || w > ROW_WORDS || w > budget || w < 2 || out.some((x) => strip(x.t) === strip(t))) return;
    out.push(kind ? { k: kind, t } : { t });
    budget -= w;
  };
  const chain = body.match(/<p class="chain">([\s\S]*?)<\/p>/);
  if (chain) {
    let left = CHAIN_WORDS;
    chain[1].replace(/<span class="x">|<\/span>/g, "").split(/<br\s*\/?>/).map((x) => x.trim()).forEach((t) => {
      const w = words(t);
      if (w < 2 || w > left || out.length >= ROWS) return;
      out.push({ k: "chain", t });
      left -= w;
      budget -= Math.min(w, ROW_WORDS);
    });
  }
  if (!out.length && !WHY.test(strip(def))) {
    const t = whySentence(body, strip(def));
    if (t) { out.push({ k: "chain", t }); budget -= Math.min(words(t), ROW_WORDS); }
  }
  for (const m of body.matchAll(/<li>((?:(?!<\/?(?:li|ul)\b)[\s\S])*?)<\/li>/g)) add(m[1].trim());
  return out;
}

/* „AGE — pokročilé produkty (angl. …)“ → predná strana „AGE“, synonymum zvlášť, aby neprezradilo odpoveď */
function front(title) {
  let t = String(title).trim(), syn = "";
  const dash = t.match(/^(\S{1,14}(?:\s\S{1,8})?)\s[—–]\s(.+)$/);
  if (dash) { t = dash[1]; syn = dash[2]; }
  const par = t.match(/^(.+?)\s*\((.+)\)\s*$/);
  if (par) { t = par[1].trim(); syn = syn ? `${syn}; ${par[2]}` : par[2]; }
  const sp = syn.match(/^(.*?)\s*\((.+)\)\s*$/);
  if (sp) syn = `${sp[1]}; ${sp[2]}`;
  const kept = syn.split(/;\s*/).filter((x) => x && !/^angl\.?\s/i.test(x)).join("; ").replace(/,?\s*angl\.\s.*$/i, "").trim();
  return { f: t, syn: kept };
}

/* ── eponymá ───────────────────────────────────────────────────────────── */
function eponymsFromText(chs, stop) {
  const lower = new Set();
  chs.forEach((c) => (plain(c.text).match(/\p{L}+/gu) || []).forEach((w) => { if (w === w.toLowerCase()) lower.add(w); }));
  const isEp = (tok) => {
    const parts = tok.split(/[-–]/);
    return !stop.has(tok) && parts.every((p) => /^\p{Lu}\p{Ll}{2,}/u.test(p) && !lower.has(p.toLowerCase())) &&
      EPONYM_END.test(parts[parts.length - 1]);
  };
  const found = new Map();
  chs.forEach((c, ci) => {
    const t = plain(c.text).replace(/\s+/g, " ");
    for (const m of t.matchAll(/(?<![\p{L}\p{N}-])(\p{Lu}\p{Ll}{2,}(?:[-–]\p{Lu}\p{Ll}+)*)(?:\s+a\s+\p{Lu}\p{Ll}+)?\s+(\p{Ll}{3,})/gu)) {
      if (!isEp(m[1])) continue;
      const base = m[1].toLowerCase().split(/[-–]/).map((p) => p.replace(EPONYM_END, "")).join("-");
      const key = `${base} ${m[2].slice(0, 3)}`;
      if (!found.has(key)) found.set(key, { key, base, noun: m[2].slice(0, 3).toLowerCase(), phrase: `${m[1]} ${m[2]}`, ch: ci, n: 0 });
      found.get(key).n++;
    }
  });
  return { list: [...found.values()], isEp };
}

/* odpoveď na eponym bez vlastného hesla: riadok tabuľky (hlavička → bunka), odrážka alebo veta z knihy */
/* po odstránení odkazu „[→ …]“ ostávajú zvyšky zátvoriek: „( )“, „(; masa…“, „(…, )“ – 26. 11. 2026 ich bolo 24 v kartách */
const tidy = (s) => String(s).replace(/\(\s*[;,·]\s*/g, "(").replace(/\s*[;,·]\s*\)/g, ")").replace(/\s*\(\s*\)/g, "").replace(/\s+([,.;:])(?=\s|$)/g, "$1").replace(/\s{2,}/g, " ");
const inline = (x) => tidy(mdInline(x.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[→[^\]]*\]\([^)]*\)/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim());
function contextFor(c, phrase) {
  const lines = c.text.split("\n");
  const has = (l) => plain(l).replace(/\s+/g, " ").includes(phrase);
  const hits = lines.map((l, i) => [l, i]).filter(([l]) => has(l) && !/^#{1,4}\s|^!\[|^```/.test(l.trim()));
  let table = null;
  for (const [raw, i] of hits) {
    const l = raw.replace(/^(?:>\s*)+/, "").trim();
    if (l.startsWith("|")) {
      if (table) continue;
      let h = i; while (h > 0 && /^(?:>\s*)*\|/.test(lines[h - 1])) h--;
      const cells = (x) => x.replace(/^(?:>\s*)+/, "").trim().replace(/^\||\|$/g, "").split("|").map((y) => inline(y.replace(/\{\w+\}/g, "")));
      const head = cells(lines[h]), row = cells(l);
      const k = Math.max(0, row.findIndex((y) => strip(y).includes(phrase)));
      const others = row.map((v, j) => ({ h: head[j], v, j })).filter((x) => x.j !== k && x.v && x.v !== "—");
      if (others.length) table = { a: k === 0 ? `${others[0].h}: ${others[0].v}` : `${row[0]} – ${head[k]}: ${row[k]}`,
        r: (k === 0 ? others.slice(1) : others.filter((x) => x.j !== 0)).filter((x) => words(x.v) <= ROW_WORDS).slice(0, 3).map((x) => ({ t: `<b>${x.h}</b> — ${x.v}` })) };
      continue;
    }
    const txt = inline(l.replace(/^[-*]\s+|^\d+\.\s+|^\[![A-Z]+\]\s*/, ""));
    const ss = sentences(txt), si = ss.findIndex((x) => strip(x).includes(phrase)), sent = ss[si];
    if (!sent || words(sent) < 6) continue;
    if (!COLON.test(strip(sent))) return { a: sent, r: [] };
    /* dvojbodka: pokračovanie je ďalšia veta toho istého odseku, inak nasledujúci blok; bez pokračovania sa veta nepoužije */
    if (si < ss.length - 1) return { a: sent + " " + ss[si + 1], r: [] };
    const r = continuation(lines, i + 1);
    if (r.length) return { a: sent, r };
  }
  return table;
}

/* ── veta, ktorá končí dvojbodkou, ohlasuje pokračovanie (27. 11. 2026) ─────────────────────────────────
   Autor: „toto je čistý blud – ona tam nie je napísaná“: karta eponymu mala len „…opisuje Hendersonova–Hasselbalchova
   rovnica:“, samotná rovnica stála v kapitole pod vetou v bloku ```chain. Rovnako Friedewaldova rovnica, „ukazuje cenu:“…
   Pokračovanie = nasledujúci blok kapitoly (reťaz, zoznam, tabuľka, box, odsek). Riadky pokračovania majú p:1;
   POISTKA v run(): odpoveď karty, ktorá končí dvojbodkou bez riadku p:1, alebo veta z kapitoly s dvojbodkou = chyba (kód 1). */
function COLON_T(s) { return /[:：]\s*$/.test(strip(s)); }
const COLON = { test: COLON_T };
function continuation(lines, j) {
  const out = [];
  const un = (l) => l.replace(/^(?:>\s*)+/, "");
  while (j < lines.length && (!lines[j].trim() || /^!\[/.test(un(lines[j]).trim()))) j++;   // obrázok medzi vetou a pokračovaním
  if (j >= lines.length) return out;
  const first = un(lines[j]).trim();
  if (/^#{1,4}\s/.test(first)) return out;
  const push = (t, k) => { const x = inline(t); if (strip(x) && out.length < 5) out.push(Object.assign({ t: x, p: 1 }, k ? { k } : {})); };
  if (/^```/.test(first)) {
    const chain = /^```chain/.test(first);
    for (let i = j + 1; i < lines.length && !/^```/.test(un(lines[i]).trim()); i++) {
      const l = un(lines[i]).trim();
      if (l) push(chain ? l : l.replace(/\s*\|\s*/g, " – "), chain ? "chain" : "");
    }
    return out;
  }
  if (/^\|/.test(first)) {
    const rows = [];
    for (let i = j; i < lines.length && /^\|/.test(un(lines[i]).trim()); i++) rows.push(un(lines[i]).trim());
    const cells = (x) => x.replace(/^\||\|$/g, "").split("|").map((y) => y.trim().replace(/\{\w+\}/g, ""));
    rows.slice(2).forEach((r) => { const c = cells(r).filter(Boolean); if (c.length) push(c.length > 1 ? `**${c[0]}** – ${c.slice(1).join(" · ")}` : c[0]); });
    return out;
  }
  if (/^\[![A-Z]+\]/.test(first)) j++;   // box: jeho obsah
  for (let i = j; i < lines.length; i++) {
    const l = un(lines[i]).trim();
    if (!l || /^#{1,4}\s|^```|^\||^!\[/.test(l)) break;
    if (/^(?:[-*]|\d+\.)\s+/.test(l)) push(l.replace(/^(?:[-*]|\d+\.)\s+/, ""));
    else if (!out.length) { push(firstSentences(l, ROWS_WORDS)); break; }
    else break;
  }
  return out;
}

/* ── kostra kapitoly (od 24. 11. 2026) ─────────────────────────────────────
   Karty „kostra“ idú v poradí výkladu: mapa kapitoly → každá sekcia ## s Jadrom a zoznamom podsekcií →
   každá podsekcia s úvodnou vetou (tá podľa politiky hovorí, čo sekcia rieši a podľa čoho sa delí), reťazou
   a prvým stĺpcom tabuľky → riadky Súhrnu. Text je celý z kapitoly (celé vety), nič nové. Nie sú v jadre
   opakovaní – ukazuje ich režim „Kostra“ v appke (spolu s otázkami kapitoly). */
const KOSTRA_INTRO = 45, KOSTRA_LIST = 40;
/* text z .md bez odkazov „[→ …]“ (ostali by prázdne zátvorky) */
const kInline = inline;
/* Flows stoja na základe kapitoly (§2.7): rozšírenia (:::rozsirenie … :::) a nedoložené poznámky „Môžeš počuť“ ([!POCUT])
   do kariet nejdú. :::stlpec a :::bunka sú len oddeľovače vo vnútri :::stlpce / :::mriezka. */
function baseLines(lines) {
  const out = [];
  let depth = 0, skipAt = -1, fence = false, pocut = false;
  for (const l of lines) {
    const x = l.trim();
    if (/^```/.test(x)) fence = !fence;
    if (!fence && /^:::/.test(x)) {
      const w = (x.match(/^:::\s*(\S+)/) || [])[1];
      if (w && !/^(?:stlpec|bunka)$/.test(w)) { depth++; if (skipAt < 0 && /^rozsirenie\b/.test(w)) skipAt = depth; }
      else if (!w) { const was = depth; depth = Math.max(0, depth - 1); if (skipAt >= 0 && was === skipAt) { skipAt = -1; continue; } }
      if (skipAt >= 0) continue;
    }
    if (skipAt >= 0) continue;
    if (!fence && /^>\s*\[!POCUT\]/.test(x)) { pocut = true; continue; }
    if (pocut) { if (/^>/.test(x)) continue; pocut = false; }
    out.push(l);
  }
  return out;
}
function parseSecs(text) {
  const secs = [];
  let cur = null, fence = false;
  text.split("\n").forEach((l) => {
    if (/^```/.test(l.trim())) fence = !fence;
    const m = !fence && l.match(/^(#{2,4})\s+(?:(\d+(?:\.\d+)*)\s+)?(.+?)\s*$/);
    if (m) { cur = { lvl: m[1].length, num: m[2] || "", t: m[3], body: [] }; secs.push(cur); }
    else if (cur) cur.body.push(l);
  });
  secs.forEach((s) => { s.body = baseLines(s.body); });
  return secs;
}
/* súvislý text sekcie po odsekoch (md): bez tabuliek, obrázkov, schém, Jadra a štítkov boxov */
function prose(lines) {
  const paras = [];
  let cur = [], fence = false, jadro = false;
  const flush = () => { if (cur.length) paras.push(cur.join(" ")); cur = []; };
  for (const raw of lines) {
    const x = raw.trim();
    if (/^```/.test(x)) { fence = !fence; flush(); continue; }
    if (fence || !x || /^(?:\||!\[|<|:::|#)/.test(x)) { flush(); jadro = false; continue; }
    const quoted = /^>/.test(x);
    let t = x.replace(/^(?:>\s*)+/, "");
    if (!quoted) jadro = false;
    if (/^\[![A-Z]+\]/.test(t)) { flush(); jadro = /^\[!JADRO\]/.test(t); continue; }
    if (jadro) continue;
    if (!t || /^\*\*[^*]+\*\*$/.test(t) || /^\|/.test(t)) { flush(); continue; }   // štítok boxu
    if (/^[-*]\s+|^\d+\.\s+/.test(t)) { flush(); cur.push(t.replace(/^[-*]\s+|^\d+\.\s+/, "")); flush(); continue; }
    cur.push(t);
  }
  flush();
  return paras;
}
const unHtml = (s) => strip(s).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const escH = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/* vety sekcie ako čistý text (vrátane viet z boxov Mechanizmus, Klinika… – sú to vety kapitoly) */
const plainSentences = (lines) => prose(lines).flatMap((p) => sentences(unHtml(kInline(p))));
/* vety s informáciou, čo je v nich tučne (md): pojem, ktorý veta zdôrazní, ju vysvetľuje */
const mdSentences = (lines) => prose(lines).flatMap((p) => sentences(p.replace(/\[→[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")))
  .map((md) => ({ md, p: unHtml(kInline(md)), b: (md.match(/\*\*[^*]+\*\*/g) || []).map((x) => x.slice(2, -2)).join(" . ") }));
function kostra(c, ci) {
  const out = [];
  const secs = parseSecs(c.text);
  c.secs = secs;
  const blocks = (body) => {
    const bs = []; let b = [], fen = false;
    body.forEach((l) => {
      if (/^```/.test(l.trim())) { fen = !fen; b.push(l); return; }
      if (!fen && !l.trim()) { if (b.length) bs.push(b); b = []; return; }
      b.push(l);
    });
    if (b.length) bs.push(b);
    return bs;
  };
  const isPara = (b) => !/^(?:>|\||!\[|<|[-*]\s|\d+\.\s|:::|```)/.test(b[0].trim());
  const anchor = (s) => (s.lvl === 2 ? "sec-" : "sub-") + s.num.replace(/\./g, "-");
  const cellsOf = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((y) => y.trim());
  const image = (body) => {
    for (const l of body) {
      const m = l.trim().match(/^!\[([^\]]*)\]\(([^\s)]+)(?:\s+"([^"]*)")?\)/);
      if (!m || /^https?:/.test(m[2])) continue;
      const file = m[2];
      const src = file.startsWith("fig/") ? "chapters/" + file : "assets/images/" + file.replace(/^img\//, "");
      const [cr, h] = String(m[3] || "").split("|").map((x) => x.trim());
      return { s: src, a: strip(kInline(m[1].replace(/^Obr\.\s*[\d.]+\s*[—–-]\s*/, ""))).slice(0, 200), c: kInline(m[1]), cr: cr || "", h: h || "" };
    }
    return null;
  };
  const card = (id, f, a, r, m, h, sec, im) => out.push({ id: `s-${c.stem.slice(0, 2)}-${id}`, k: "s", f, syn: "", a, r, m, et: "", im,
    ch: ci, sec, h, sc: 0, g: null, ord: out.length });
  const listRow = (label, xs) => {
    let left = KOSTRA_LIST; const kept = [];
    for (const x of xs) { const w = words(x); if (kept.length && w > left) break; kept.push(x); left -= w; }
    return kept.length ? [{ t: `<b>${label}</b> ` + kept.join(" · ") + (kept.length < xs.length ? " · …" : "") }] : [];
  };
  secs.forEach((s, i) => {
    if (/^(?:Súhrn|Otázky|Zdroje)/.test(s.t)) {
      if (!/^Súhrn/.test(s.t)) return;
      const rows = s.body.filter((l) => /^\|/.test(l.trim()));
      rows.slice(2).forEach((l, k) => {
        const x = cellsOf(l);
        if (x.length < 2 || !strip(x[0]) || !strip(x[1])) return;
        const link = (x[2] || "").match(/\]\(([\w-]*)#((?:sec|sub)-[\d-]+)\)/);
        const lab = (x[2] || "").match(/\[→\s*([\d.]+)/);
        const q = kInline(x[0]);
        card(`suhrn-${k + 1}`, /\?\s*$/.test(strip(q)) ? q : `Súhrn: ${q}`, kInline(x[1]), [], "", `chapters/${(link && link[1]) || c.stem}.html${link ? "#" + link[2] : ""}`,
          lab ? lab[1] : s.num, null);
      });
      return;
    }
    const bs = blocks(s.body);
    const paras = bs.filter(isPara).map((b) => kInline(b.join(" "))).filter((t) => words(t) >= 4);
    const jadro = bs.find((b) => /^>\s*\[!JADRO\]/.test(b[0].trim()));
    const table = bs.find((b) => /^\|/.test(b[0].trim()));
    const chain = bs.find((b) => /^```chain/.test(b[0].trim()));
    const f = (s.num ? s.num + " " : "") + kInline(s.t);
    let a = "", r = [];
    if (s.lvl === 2 && jadro) a = kInline(jadro.slice(1).map((l) => l.replace(/^>\s?/, "")).join(" "));
    if (!a && paras[0]) a = firstSentences(paras[0], KOSTRA_INTRO);
    if (!a) return;
    /* úvod končí dvojbodkou: ďalšia veta odseku, alebo blok, ktorý za odsekom nasleduje (rovnica, zoznam, reťaz) */
    let cont = [];
    if (COLON.test(a) && !(s.lvl === 2 && jadro)) {
      const ss = sentences(paras[0]), na = sentences(a).length;
      if (na < ss.length) a = ss.slice(0, na + 1).join(" ");
      else {
        const pb = bs.find((b) => isPara(b) && words(kInline(b.join(" "))) >= 4);
        if (pb) cont = continuation(s.body, s.body.lastIndexOf(pb[pb.length - 1]) + 1);
      }
    }
    /* Zoznam podsekcií („Kapitola: 14.2 … · 14.3 …“, „Podsekcie:“, „Delí sa na:“) sa na kartu nedáva (27. 11. 2026, autor:
       „nemá reálnu informáciu… Flows to dávajú postupne“) – je to len usporiadanie, časti prídu samy za sebou. */
    if (chain) chain.slice(1, -1).map((l) => kInline(l)).filter((t) => words(t) >= 2).slice(0, 3).forEach((t) => r.push({ k: "chain", t }));
    if (table && r.length < 3) {
      const rows = table.filter((l) => /^\|/.test(l.trim()));
      const head = cellsOf(rows[0]);
      const col = rows.slice(2).map((l) => strip(kInline(cellsOf(l)[0] || ""))).filter(Boolean);
      if (col.length && head[0]) r.push(...listRow(`${strip(kInline(head[0]))}:`, col));
    }
    const more = paras.slice(0, 2).join("</p><p>");
    if (cont.length) r = [...cont, ...r.filter((x) => !cont.some((y) => strip(y.t) === strip(x.t)))];
    card(anchor(s), f, a, r, more && more !== a ? `<p>${more}</p>` : "", `chapters/${c.stem}.html` + (s.num ? "#" + anchor(s) : ""), s.num, image(s.body));
    const k = out[out.length - 1];
    k.txt = s.body.join("\n");   // vlastný text sekcie (bez podsekcií) – z neho pojmy, ktoré tu zaznejú prvýkrát
    k.lv = s.lvl; k.tt = kInline(s.t); k.sobj = s;
  });
  return out;
}

/* ── Učenie: pojmy na svojom mieste, veta z kapitoly a interaktívne karty (26. 11. 2026) ─────────────────
   Autor: „pojmy pokrýva akoby len glosár… často to nie je s tou témou“; „učenie je prepis kapitol, nadpis o ničom nehovorí…
   interaktívne… a čo s tým, keď používateľ označí obťažnosť“. Preto:
   - Pojem ide za časť kostry, kde je DOMA (98-kde.js), nie za prvú zmienku (kap. 13: enchondróm, SS18::SSX… stáli v 13.2.2 ako príklad).
   - Karta pojmu dostane vetu z kapitoly (pole x), v ktorej pojem zaznie – najprv v časti, kde je doma. Definícia z glosára ide pod ňu.
   - Pojem z inej kapitoly a pojem bez domova, ktorý kapitola nezdôrazní tučne (maternica, T, N, M…), nie je karta v Učení, len čip (tc).
   - Interaktívne karty (druh „i“, pole it) – všetko z textu kapitoly, z hesiel a z obrázkov v registri; nový text ani fakt nevzniká:
       zor  zoraď kroky reťaze (```chain v kapitole, reťaz v hesle)
       pri  priraď (tabuľka: prvý stĺpec ↔ krátky stĺpec)
       roz  rozlíš A × B (porovnávacia tabuľka: znak | A | B …)
       dop  doplň Jadro (tučné slová skryté, odkrývajú sa ťuknutím)
       num  odhadni číslo (veta kapitoly s jedným číslom a jednotkou)
       obr  čo je na obrázku (fotografia z hesla choroby; 4 možnosti z tej istej skupiny alebo kapitoly)
   Do Učenia ide za každú časť najviac LEARN_IX interakcií, do jadra opakovania tie isté + všetky „obr“; ostatné sú pod „Všetky“. */
const LEARN_IX = 4, MAX_T = 8, SKIP = new Set(["q", "s", "i"]);
const CRIT = /^(?:znak|vlastnos[tť]\p{L}*|krit[ée]ri\p{L}*|rozdiel|parameter|porovnanie)?$/iu;
const NOT_ENT = /^(?:prečo|čo za ňou stojí|príklad|príklady|poznámka|kde|mechanizmus|domov)/i;
const UNIT = "%|cm|mm|µm|μm|nm|kg|g|mg|ml|mmHg|°C|h|hod(?:ín|iny|inách)?|min(?:út)?|dní|dňa|dni|týždň(?:ov|a)|týždne|mesiac(?:ov|e|a|och)?|rok(?:ov|y|a|u|och|mi)?";
const NUM = new RegExp(`(?<![\\p{L}\\d.,])((?:[<>≤≥]|viac ako|menej ako|nad|pod|do|asi|približne|≈)\\s*)?(\\d+(?:,\\d+)?)(?:\\s*[–-]\\s*(\\d+(?:,\\d+)?))?\\s*(${UNIT})(?![\\p{L}\\d])`, "gu");
/* celá veta: začína veľkým písmenom alebo číslom a končí interpunkciou (nie úlomok odrážky „žiarenie – …,“) */
const whole = (s) => /^[„"(]?[\p{Lu}\d]/u.test(s) && /[.!?…]["“”)]*$/.test(s);
const hashS = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const fold = (s) => unHtml(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const cellsMd = (l) => l.trim().replace(/^(?:>\s*)+/, "").replace(/^\||\|$/g, "").split("|").map((y) => y.trim());

function tablesOf(lines) {
  const out = []; let cur = null, fence = false;
  lines.forEach((l) => {
    const x = l.trim();
    if (/^```/.test(x)) fence = !fence;
    if (!fence && /^(?:>\s*)*\|/.test(x)) { (cur || (cur = [], out.push(cur), cur)).push(x); }
    else cur = null;
  });
  return out.filter((t) => t.length >= 4 && /^[|:\-\s]+$/.test(t[1].replace(/^(?:>\s*)+/, "")));
}

/* ── Atlas reakcií (26. 11. 2026, BIOCHEM – CLAUDE.md §8 „Flows pre BIOCHEM – plán“) ─────────────────────
   Zo schém chapters/fig/*.svg (značky <mol> a <rx> z tools/schema.js) sa zloží graf: substrát → produkt, enzým, koenzým (ko),
   vratnosť (typ), krok dráhy (krok), regulátory (akt/inh pri šípke a čiary <vplyv> na šípku). Krok, ktorý je v schéme
   nakreslený ručne (aldoláza s dvoma produktmi), sa zapíše komentárom, ktorý nič nekreslí:
       <!--rx krok="4" od="f16" do="dhap gap" enzym="aldoláza" typ="vratna"-->
   Kniha bez schém s <rx> (PATOLA, PATFYZ…) atlas nemá a nič sa pre ňu nemení. Text kariet je celý zo schém a z kapitoly.
   POISTKY (chyba = kód 1): tá istá reakcia (enzým + substrát + produkt) s iným koenzýmom alebo inou vratnosťou v dvoch schémach;
   kroky jednej schémy s medzerou (1, 2, 3, 5). */
function atlas(ROOT) {
  const A = { rx: [], byFig: new Map(), err: [], LIB: null, V: null, title: new Map() };
  const FIG = path.join(ROOT, "chapters", "fig");
  if (!fs.existsSync(FIG)) return A;
  let V;
  try { V = require(path.join(ROOT, "tools", "vzorce.js")); } catch (e) { return A; }
  const LIB = V.library();
  if (!Object.keys(LIB).length) return A;
  A.V = V; A.LIB = LIB;
  const attrs = (s) => { const a = {}; for (const m of s.matchAll(/([\w-]+)="([^"]*)"/g)) a[m[1]] = m[2]; return a; };
  /* „fosfoglycerát-|kináza“ = zalomenie slova (spojí sa), „galaktóza-|4-epimeráza“ = pomlčka ostáva; druhý riadok
     s triedou enzýmu („hydroláza (EC 3)“ v schéme tried) nie je druhý názov, ale popis – vypadne */
  const CLASS = /EC\s*\d|^(?:oxidoredukt|transfer|hydrol|lyáz|izomer|ligáz|translok)\p{L}*/iu;
  /* popis pri šípke v celom znení (film, nakresli): riadky sa spoja; druhý riadok, ktorý je ďalší enzým („hexokináza|glukokináza“), cez „ / “ */
  const enzName = (e) => {
    const ls = String(e || "").replace(/([\p{Lu}\d])-\|/gu, "$1-\u0001").replace(/-\|(?=[\d\p{Lu}])/gu, "-\u0001").replace(/-\|/g, "").replace(/\u0001/g, "")
      .split(/\s*\|\s*/).filter((x, n) => x && !(n > 0 && CLASS.test(x)));
    return ls.reduce((a, x, n) => !n ? x : a + (/^\p{Ll}[\p{L}\d:-]*(?:áz[ay])(?:\s|$)/u.test(x) && !/:$/.test(a) ? " / " : " ") + x, "").trim();
  };
  /* samotný názov enzýmu (možnosť na výber a kľúč reakcie): bez zátvoriek, čísla kroku, „+ “ na začiatku, uvádzača
     („po 7 kolách:“), poznámky („riadiaci krok“, „2 FPP…“, „a ďalšie“); prázdny, keď popis nie je jeden konkrétny enzým
     („samovoľne“, „racemáza, potom mutáza“, všeobecné „izomeráza“, „dve kinázy“) – taký by ako možnosť mohol byť tiež správny */
  const GENERIC = /^(?:dve\s+)?(?:kináz[ay]|izomeráza|epimeráza|fosfatáza|lipáza|dekarboxyláza|desaturáza|elongáza|mutáza|reduktáza|syntáza|hydroláza|transferáza|metyltransferáza|glukozyltransferáza|dehydrogenáza|(?:cytosolová|mitochondriová)\s+dehydrogenáza)$/u;
  const enzCore = (full) => {
    let c = full.replace(/\s*\([^)]*\)/g, "").replace(/\s+[–—]\s.*$/, "").replace(/\s*\{[^}]*\}/g, "").replace(/\s+/g, " ").trim();
    c = c.replace(/^\d+\s+/, "").replace(/^\+\s*/, "").replace(/^[^:]*:\s*(?=\S)/, (m) => (/áz[ay]/.test(m) ? m : ""))
      .replace(/\s+(?:riadiaci krok|a ďalšie|priamo)$/u, "").replace(/\s+\d+\s+\p{Lu}.*$/u, "").trim();
    if (!c || /samovoľne|bez enzýmu|,\s*potom|→/i.test(full) || words(c) > 5 || GENERIC.test(c)) return "";
    return /(?:áz[ay]|ázou)(?!\p{L})|^[A-Z][A-Z\d-]{2,}(?:\s|$)/u.test(c) ? c : "";
  };
  const regs = (x) => String(x || "").split(/\s*·\s*|,\s+/).map((t) => t.trim()).filter(Boolean);
  fs.readdirSync(FIG).filter((f) => f.endsWith(".svg") && !f.startsWith("_")).sort().forEach((f) => {
    const s = read(path.join(FIG, f)), fig = f.replace(/\.svg$/, "");
    const mols = {};
    for (const m of s.matchAll(/<mol\b((?:\s+[\w-]+="[^"]*")*)\s*\/?>/g)) { const a = attrs(m[1]); if (a.id && a.v && LIB[a.v]) mols[a.id] = a; }
    const list = [], byRid = {};
    const add = (a, cmt) => {
      const ids = (k) => cmt ? String(a[k] || "").split(/[\s,]+/).filter((x) => mols[x]) : [...String(a[k] || "").matchAll(/\{(\w+)/g)].map((m) => m[1]).filter((x) => mols[x]);
      const o = ids("od")[0];
      /* „do“ môže brať x z jednej molekuly a y z druhej ({f6p.b.x},{f16.t.y}) – cieľ je posledná iná molekula */
      const ds = ids("do").filter((x) => x !== o);
      const d = cmt ? ds : ds.slice(-1);
      const full = enzName(a.enzym);
      const r = { fig, krok: a.krok ? +a.krok : 0, enz: full, ez: enzCore(full), typ: a.typ || "", ko: String(a.ko || "").trim(),
        akt: regs(a.akt), inh: regs(a.inh), s: o ? mols[o].v : "", szv: o ? mols[o].zv || "" : "",
        p: d[0] ? mols[d[0]].v : "", pzv: d[0] ? mols[d[0]].zv || "" : "", p2: d[1] ? mols[d[1]].v : "" };
      list.push(r);
      if (a.id) byRid[a.id] = r;
    };
    for (const m of s.matchAll(/<rx\b((?:\s+[\w-]+="[^"]*")*)\s*\/?>/g)) add(attrs(m[1]), false);
    for (const m of s.matchAll(/<!--rx\b((?:\s+[\w-]+="[^"]*")*)\s*-->/g)) add(attrs(m[1]), true);
    /* čiara vplyvu na šípku: <vplyv typ="akt" od="{f16.r}" do="{pk.er}"/> → regulátor enzýmu šípky pk */
    for (const m of s.matchAll(/<vplyv\b((?:\s+[\w-]+="[^"]*")*)\s*\/?>/g)) {
      const a = attrs(m[1]);
      if (a.typ !== "akt" && a.typ !== "inh") continue;
      const t = (String(a.do || "").match(/\{(\w+)/) || [])[1], o = (String(a.od || "").match(/\{(\w+)/) || [])[1];
      const r = t && byRid[t];
      const who = a.text || (o && mols[o] ? (LIB[mols[o].v].meta.skratka || LIB[mols[o].v].meta.nazov) : "");
      if (r && who && !r[a.typ].includes(who)) r[a.typ].push(who);
    }
    if (!list.length) return;
    A.byFig.set(fig, list);
    A.rx.push(...list);
    const ks = list.filter((r) => r.krok).map((r) => r.krok).sort((x, y) => x - y);
    if (ks.length >= 2) for (let k = ks[0]; k <= ks[ks.length - 1]; k++) if (!ks.includes(k)) A.err.push(`${f}: chýba krok ${k} (ručne kreslený krok zapíš <!--rx krok="${k}" od="…" do="…" enzym="…" typ="…"-->)`);
  });
  /* tá istá reakcia v dvoch schémach: koenzým a vratnosť sa nesmú líšiť (zjednodušená schéma smie koenzým vynechať) */
  const seen = new Map();
  A.rx.filter((r) => r.ez && r.s && r.p).forEach((r) => {
    const key = fold(r.ez) + "|" + r.s + "|" + r.p, o = seen.get(key);
    if (!o) { seen.set(key, r); return; }
    const kn = (x) => x.replace(/\s+/g, "");
    if (o.ko && r.ko && koClash(o.ko, r.ko)) A.err.push(`${r.ez} (${r.s} → ${r.p}): koenzým „${o.ko}“ v ${o.fig}, ale „${r.ko}“ v ${r.fig}`);
    if (o.typ && r.typ && o.typ !== r.typ) A.err.push(`${r.ez} (${r.s} → ${r.p}): ${o.typ} v ${o.fig}, ale ${r.typ} v ${r.fig}`);
  });
  return A;
}
/* koenzým pri šípke: „ATP, CO₂>ADP, Pᵢ“ alebo po oblúkoch „CO₂>;ATP>ADP“ → čo vstupuje a čo vystupuje */
const koSets = (ko) => {
  const i = new Set(), o = new Set();
  String(ko || "").split(";").forEach((arc) => { const [a, b] = arc.split(">"); (a || "").split(/\s*,\s*/).forEach((x) => x.trim() && i.add(x.trim())); (b || "").split(/\s*,\s*/).forEach((x) => x.trim() && o.add(x.trim())); });
  return { i, o, k: [...i].sort().join(",") + ">" + [...o].sort().join(",") };
};
const sub = (a, b) => [...a].every((x) => b.has(x));
/* rozpor = ani jedna strana nie je zjednodušením druhej (zjednodušená schéma smie vynechať Pᵢ, H₂O…) */
const koClash = (x, y) => { const a = koSets(x), b = koSets(y); return !((sub(a.i, b.i) && sub(a.o, b.o)) || (sub(b.i, a.i) && sub(b.o, a.o))); };
const koShow = (ko) => escH(String(ko || "").split(";").map((arc) => arc.replace(/\s*>\s*/g, " → ").trim()).filter(Boolean).join(" · ").replace(/^ → /, "→ ").trim());
/* nadpis karty „reakcia s dierou“ podľa toho, čo chýba */
const RXQ = { p: "Čo vznikne?", e: "Ktorý enzým?", k: "Aký koenzým?", t: "Vratná, alebo nevratná?" };

function learnLinks(cards, chs, kde, groups, hitIds, M, A) {
  const byId = new Map(cards.map((c) => [c.id, c]));
  A = A || { rx: [], byFig: new Map(), err: [] };
  const rxDone = new Set(), molDone = new Set(), usedMol = (A.used = new Set());
  /* vzorec so zvýraznenou skupinou, o ktorú v reakcii ide (zv zo schémy) má vlastný kľúč „id@zv“ */
  const useM = (v, zv) => { if (v) usedMol.add(zv ? v + "@" + zv : v); };
  /* regulátory enzýmu zo všetkých schém knihy (jedna schéma ich býva len časť: PFK-1 raz len AMP, inde aj Fru-2,6-P₂) */
  const regOf = new Map();
  A.rx.forEach((r) => { if (!r.ez) return; const k = fold(r.ez), g = regOf.get(k) || { akt: [], inh: [] }; r.akt.forEach((x) => { if (!g.akt.includes(x)) g.akt.push(x); }); r.inh.forEach((x) => { if (!g.inh.includes(x)) g.inh.push(x); }); regOf.set(k, g); });
  const molGi = A.molGi || new Map();
  const molName = (v) => (A.LIB && A.LIB[v] ? A.LIB[v].meta.nazov : v);
  /* tá istá látka v inej forme (α/β, D/L, otvorená forma, ión) nie je nesprávna možnosť – odpoveď by bola dvojznačná */
  const molBase = (v) => { let b = " " + fold(molName(v)).replace(/\([^)]*\)/g, " ").replace(/-/g, " ") + " "; for (let n = 0; n < 4; n++) b = b.replace(/\s(?:α|β|alfa|beta|d|l)\s/g, " "); return b.replace(/\s+/g, " ").trim(); };
  const enzGi = (e) => { const ids = hitIds(e.split(" / ")[0]).filter((id) => byId.has(id)); return ids[0] || ""; };
  const made = [];
  const grp = new Map();
  groups.forEach((g, gi) => (g.members || []).forEach((m) => { if (!grp.has(m[0])) grp.set(m[0], new Set()); grp.get(m[0]).add(gi); }));
  const homeNum = (t, ci) => {
    const k = kde[t.id];
    if (!k || !String(k[0]).startsWith(chs[ci].stem + ".html")) return "";
    return (String(k[1]).match(/^\d+(?:\.\d+)*/) || [""])[0];
  };
  const own = (t, ci) => t.ch === ci && t.j && !SKIP.has(t.k);
  /* fotografie: obrázok, ktorý patrí viacerým kartám, by nemal jednu odpoveď */
  const srcUse = new Map();
  cards.forEach((c) => { if (c.j && c.im && !SKIP.has(c.k)) srcUse.set(c.im.s, (srcUse.get(c.im.s) || 0) + 1); });
  const photo = (c) => c.im && /\.(?:jpe?g|png|webp)$/i.test(c.im.s) && srcUse.get(c.im.s) === 1;
  const visual = cards.filter((c) => c.j && (c.k === "d" || (c.k === "e" && DISEASE.test(c.f))) && photo(c));

  chs.forEach((c, ci) => {
    const stem2 = c.stem.slice(0, 2);
    const ks = cards.filter((k) => k.k === "s" && k.ch === ci && k.sobj).sort((a, b) => a.ord - b.ord);
    const byNum = new Map(ks.map((k) => [k.sec, k]));
    const boldCh = new Set(hitIds((c.text.match(/\*\*[^*\n]+\*\*/g) || []).map(plain).join(" . ")));
    const mention = new Map();
    ks.forEach((k) => {
      k._hits = M.all(plain(k.txt).replace(/\s+/g, " ")).filter((h) => !h.rejected);
      k._hits.forEach((h) => { const id = h.item.term.id; if (!mention.has(id)) mention.set(id, k); });
      k._bold = hitIds((k.txt.match(/\*\*[^*\n]+\*\*/g) || []).map(plain).join(" . "));
      k.tc = [];
    });
    const assign = new Map(), chipSeen = new Set();
    const chip = (k, id) => { if (chipSeen.has(id)) return; chipSeen.add(id); k.tc.push(id); };
    cards.filter((t) => own(t, ci)).forEach((t) => {
      const hn = homeNum(t, ci);
      let k = hn ? byNum.get(hn) : null;
      for (let n = hn; hn && !k && n.includes("."); ) { n = n.replace(/\.\d+$/, ""); k = byNum.get(n); }   // domov v #### bez vlastnej karty → rodič
      if (!hn && !boldCh.has(t.id) && t.k !== "e" && t.k !== "d") { const m = mention.get(t.id); if (m) chip(m, t.id); return; }
      k = k || mention.get(t.id);
      if (k) assign.set(t.id, k);
    });
    ks.forEach((k) => {
      const order = [], seen = new Set();
      k._hits.forEach((h) => { const id = h.item.term.id; if (assign.get(id) === k && !seen.has(id)) { seen.add(id); order.push(id); } });
      assign.forEach((kk, id) => { if (kk === k && !seen.has(id)) { seen.add(id); order.push(id); } });
      /* dlhý rad pojmov (13.3.3: 18 markerov) unaví a nič neprepojí: choroby (a eponymá) ostávajú vždy, ostatné pojmy (markery,
         gény, bielkoviny) len do MAX_T kariet spolu; zvyšok sú čipy na karte časti (a v opakovaní) – ich vzťahy nesie interakcia
         Priraď / Rozlíš z tabuľky tej istej časti */
      const dz = (id) => { const t = byId.get(id); return t.k === "d" || t.k === "e"; };
      if (order.length > MAX_T) {
        const bold = new Set(k._bold), room = Math.max(4, MAX_T - order.filter(dz).length);
        const w = (id) => { const t = byId.get(id); return (bold.has(id) ? 10 : 0) + (t.im ? 1 : 0) + t.sc; };
        const keep = new Set([...order.filter(dz), ...order.filter((id) => !dz(id)).sort((a, b) => w(b) - w(a)).slice(0, room)]);
        order.filter((id) => !keep.has(id)).forEach((id) => { chipSeen.add(id); k.tc.push(id); byId.get(id).ks = k.id; });
        order.splice(0, order.length, ...order.filter((id) => keep.has(id)));
      }
      k.t = order;
      order.forEach((id) => { byId.get(id).ks = k.id; });
      k._bold.forEach((id) => { const t = byId.get(id); if (t && t.ch !== ci && t.j && !SKIP.has(t.k)) chip(k, id); });
      if (order.length) {
        const names = order.map((id) => strip(byId.get(id).f));
        let left = KOSTRA_LIST; const kept = [];
        for (const x of names) { const w = words(x); if (kept.length && w > left) break; kept.push(x); left -= w; }
        k.r.push({ k: "pojmy", t: "<b>Pojmy tu:</b> " + kept.join(" · ") + (kept.length < names.length ? ` · +${names.length - kept.length}` : "") });
      }
    });

    /* veta z kapitoly pri pojme: najprv časť, kde je doma, potom ostatné v poradí výkladu */
    const ctx = new Map();
    ks.forEach((k) => {
      const mp = new Map();
      mdSentences(k.txt.split("\n")).forEach((x) => {
        const s = x.p, w = words(s);
        if (w < 6 || w > 44 || COLON.test(s)) return;   // veta s dvojbodkou nie je celá (pokračuje blokom)
        const bold = new Set(x.b ? hitIds(plain(x.b)) : []);
        const full = whole(s) ? 2 : -2, len = w <= 32 ? 1 : 0;
        M.all(s).forEach((h) => {
          if (h.rejected) return;
          const id = h.item.term.id, l = mp.get(id) || [];
          /* veta, ktorá pojem zdôrazní tučne alebo ním začína, ho vysvetľuje; veta, kde je len spomenutý na konci, nie;
             celá veta má prednosť pred úlomkom odrážky a kratšia pred dlhou */
          const sc = full + len + (bold.has(id) ? 4 : 0) + (h.index < 3 ? 3 : h.index < 40 ? 1 : 0) - (/(?<!\p{L})(?:nie|nemení|ani)(?!\p{L})/u.test(s.slice(Math.max(0, h.index - 25), h.index)) ? 3 : 0) - (/^(?:Patr[ií]|Sem patr|Ďalej|Ďalšie|Napríklad)/.test(s) ? 2 : 0);
          l.push({ p: s, sc, n: l.length, h: escH(s.slice(0, h.index)) + "<mark>" + escH(h[0]) + "</mark>" + escH(s.slice(h.index + h[0].length)) });
          mp.set(id, l);
        });
      });
      mp.forEach((l) => l.sort((a, b) => b.sc - a.sc || a.n - b.n));
      ctx.set(k, mp);
    });
    cards.filter((t) => t.ch === ci && !SKIP.has(t.k)).forEach((t) => {
      const first = assign.get(t.id) || (t.ks && byId.get(t.ks)) || null;
      const order = first && ctx.has(first) ? [first, ...ks.filter((k) => k !== first)] : ks;
      const def = fold(t.a);
      for (const k of order) {
        const hit = (ctx.get(k).get(t.id) || []).find((x) => !def.includes(fold(x.p).slice(0, 60)));
        if (hit) { t.x = { t: hit.h, s: k.sec }; break; }
      }
    });

    /* ── interakcie ── */
    const ix = new Map(ks.map((k) => [k, []]));
    const mk = (k, it, key, f, d, extra) => {
      const card = Object.assign({ id: `i-${stem2}-${it}-${key}`, k: "i", it, f, syn: "", a: "", r: [], m: "", et: "", im: null,
        ch: ci, sec: k ? k.sec : "", h: k ? k.h : `chapters/${c.stem}.html`, sc: 0, g: null, d, ks: k ? k.id : "" }, extra || {});
      made.push(card);
      if (k) ix.get(k).push(card);
      return card;
    };
    const steps = (html) => {
      const st = html.replace(/\s*⟳\s*$/, "").split(/\s*→\s*/).map((x) => x.trim()).filter(Boolean);
      if (/[⊣←]/.test(unHtml(html)) || st.length < 4 || st.length > 8 || st.some((x) => words(x) > 18 || words(x) < 1)) return null;
      return new Set(st.map(fold)).size === st.length ? st : null;
    };
    ks.forEach((k) => {
      const s = k.sobj;
      /* doplň Jadro */
      const jl = []; let inJ = false;
      s.body.forEach((l) => { const x = l.trim(); if (/^>\s*\[!JADRO\]/.test(x)) { inJ = true; return; } if (inJ && /^>/.test(x)) jl.push(x.replace(/^>\s?/, "")); else inJ = false; });
      if (jl.length) {
        const md = jl.join(" ");
        const segs = [...md.matchAll(/\*\*([^*]+)\*\*/g)].map((m, n) => ({ n, raw: m[0], t: m[1], w: words(m[1]) }));
        const cand = segs.filter((x) => x.w >= 1 && x.w <= 5).map((x) => ({ ...x, sc: (/\d/.test(x.t) ? 3 : 0) + (hitIds(plain(x.t)).length ? 2 : 0) + 1 }));
        if (cand.length >= 2) {
          const pick = new Set(cand.slice().sort((a, b) => b.sc - a.sc || a.n - b.n).slice(0, Math.min(3, Math.max(2, Math.ceil(cand.length / 2)))).map((x) => x.n));
          let n = 0, b = 0;
          const html = tidy(mdInline(md.replace(/\[→[^\]]*\]\([^)]*\)/g, "").replace(/\*\*([^*]+)\*\*/g, (m0, t) => (pick.has(n++) ? `\u0001${t}\u0002` : `**${t}**`))))
            .replace(/\u0001([^\u0002]*)\u0002/g, (m0, t) => `<b class="bl" data-b="${b++}">${t}</b>`);
          mk(k, "dop", k.sec.replace(/\./g, "-"), k.tt, { t: html, n: b });
        }
      }
      /* zoraď: reťaz v kapitole */
      let ci2 = 0, fence = false;
      s.body.forEach((l) => {
        const x = l.trim();
        if (/^```/.test(x)) { fence = /^```chain/.test(x) ? !fence : false; return; }
        if (!fence || !x) return;
        const st = steps(kInline(x));
        if (st) mk(k, "zor", `${k.sec.replace(/\./g, "-")}-${++ci2}`, k.tt, { st }, { m: `<p class="chain">${st.join(" → ")}</p>` });
      });
      /* tabuľky: rozlíš alebo priraď */
      tablesOf(s.body).forEach((tb, ti) => {
        const head = cellsMd(tb[0]).map((x) => unHtml(kInline(x)));
        const rows = tb.slice(2).map(cellsMd).filter((r) => r.length >= head.length - 1);
        if (rows.length < 3 || head.length < 2) return;
        const key = `${k.sec.replace(/\./g, "-")}-${ti + 1}`;
        const ent = head.map((h, j) => ({ h, j })).filter((x) => x.j > 0 && x.h && words(x.h) <= 5 && !NOT_ENT.test(x.h));
        if (CRIT.test(head[0]) && ent.length >= 2 && ent.length <= 4) {
          if (ent.some((e) => /^\d/.test(e.h))) return;   // bodová stupnica (FNCLCC: 1 bod | 2 body…): bunka môže mať vlastné body – otázka by klamala
          const q = [];
          rows.forEach((r) => {
            const lab = kInline(r[0] || ""), vals = ent.map((e) => kInline(r[e.j] || ""));
            const pl = vals.map(fold);
            vals.forEach((v, ei) => {
              const p = unHtml(v);
              if (!p || /^[—–-]$/.test(p) || words(p) > 26 || pl.filter((x) => x === pl[ei]).length > 1) return;
              q.push([lab, v, ei]);
            });
          });
          const per = ent.map((_, ei) => q.filter((x) => x[2] === ei).length);
          if (q.length >= 4 && per.every((n) => n >= 1)) mk(k, "roz", key, k.tt, { e: ent.map((e) => e.h), q });
          return;
        }
        if (!head[0] || CRIT.test(head[0])) return;
        const keys = rows.map((r) => kInline(r[0] || ""));
        const kp = keys.map(fold);
        if (kp.some((x) => !x || words(x) > 8) || new Set(kp).size !== kp.length) return;
        let best = null;
        for (let j = 1; j < head.length; j++) {
          if (!head[j] || NOT_ENT.test(head[j])) continue;
          const v = rows.map((r) => kInline(r[j] || "")), vp = v.map(fold), w = vp.map(words);
          /* krátke bunky: dvojica stĺpcov sa musí zmestiť aj na telefón 360 × 640 (kľúč ≤ 8 slov, hodnota ≤ 9, priemer ≤ 6) */
          if (vp.some((x) => !x || /^[—–-]$/.test(x)) || new Set(vp).size !== vp.length || Math.max(...w) > 9) continue;
          const avg = w.reduce((a, b) => a + b, 0) / w.length;
          if (avg <= 6 && (!best || avg < best.avg)) best = { j, v, avg };
        }
        if (best) mk(k, "pri", key, k.tt, { a: head[0], b: head[best.j], p: keys.map((x, n) => [x, best.v[n]]) });
      });
      /* odhadni číslo: prvá veta časti s jediným číslom a jednotkou */
      for (const sent of plainSentences(s.body)) {
        const w = words(sent);
        if (w < 6 || w > 40 || !whole(sent) || /Obr\.|Tab\./.test(sent)) continue;
        const all = [...sent.matchAll(NUM)];
        if (all.length !== 1 || (sent.match(/\d+(?:,\d+)?/g) || []).length > (all[0][3] ? 2 : 1)) continue;
        const m = all[0], lo = parseFloat(m[2].replace(",", ".")), hi = m[3] ? parseFloat(m[3].replace(",", ".")) : lo;
        if (!(hi >= lo) || (lo === 0 && hi === 0)) continue;
        const at = m.index + (m[1] || "").length;
        mk(k, "num", k.sec.replace(/\./g, "-"), k.tt, { pre: escH(sent.slice(0, at)), post: escH(sent.slice(m.index + m[0].length)), u: m[4], lo, hi,
          v: escH(m[0].slice((m[1] || "").length)) });
        break;
      }
      /* pojmy časti: zoraď mechanizmus z hesla, obrázok */
      (k.t || []).forEach((id) => {
        const t = byId.get(id);
        const ch = (t.r || []).find((x) => x.k === "chain" && /→/.test(x.t));
        const st = ch && steps(ch.t);
        if (st) mk(k, "zor", "g-" + t.id, strip(t.f), { st, g: t.id }, { id: `i-zor-${t.id}`, m: `<p class="chain">${st.join(" → ")}</p>`, sec: t.sec || k.sec, h: t.h || k.h });
      });
    });
    /* obrázok: každá choroba kapitoly s vlastnou fotografiou */
    visual.filter((t) => t.ch === ci).forEach((t) => {
      const gs = grp.get(t.id) || new Set(), tok = fold(t.f).split(/[\s-]+/).filter((x) => x.length >= 5), last = tok[tok.length - 1] || "";
      const nm = fold(t.f), syn = fold(t.syn || "");
      const opts = visual.filter((o) => o !== t && o.im.s !== t.im.s).map((o) => {
        const on = fold(o.f);
        if (on === nm || nm.includes(on) || on.includes(nm) || (syn && syn.includes(on))) return null;
        const ot = on.split(/[\s-]+/).filter((x) => x.length >= 5);
        let sc = 0;
        if ([...(grp.get(o.id) || [])].some((g) => gs.has(g))) sc += 6;
        if (o.ch === t.ch) sc += 3; else if (Math.abs(o.ch - t.ch) === 1) sc += 1;
        if (last && ot.length && ot[ot.length - 1].slice(-5) === last.slice(-5)) sc += 2;
        if (ot.some((x) => tok.includes(x))) sc += 1;
        return { o, sc: sc + (hashS(t.id + o.id) % 1000) / 1000 };
      }).filter(Boolean).sort((a, b) => b.sc - a.sc);
      const pick = [];
      for (const x of opts) { if (pick.length >= 3) break; if (!pick.some((p) => fold(p.f) === fold(x.o.f))) pick.push(x.o); }
      if (pick.length < 3) return;
      const o = [t, ...pick].sort((a, b) => hashS(t.id + a.id) - hashS(t.id + b.id)).map((x) => x.id);
      const k = byId.get(t.ks) || null;
      mk(k && k.ch === ci ? k : null, "obr", t.id, "Čo je na obrázku?", { a: t.id, o }, { id: `i-obr-${t.id}`, im: t.im, sec: t.sec, h: t.h, ks: k && k.ch === ci ? k.id : "" });
    });

    /* ── atlas reakcií (BIOCHEM): film dráhy, reakcia s dierou, nakresli, čo je to za molekulu, zoraď enzýmy ──
       Schéma patrí časti, v ktorej je vložená (![Obr. …](fig/…svg)). Reakcia a molekula dostanú karty raz v celej knihe –
       pri prvej schéme, kde sú. Strany jednej reakcie (produkt, enzým, koenzým, šípka, nakresli) majú spoločné rg:
       v Skúšaní príde za reláciu len jedna z nich (ako „súrodenci“ v Anki), každá má vlastný plánovač. */
    if (A.rx.length) {
      const mdl = c.text.split("\n").map((l) => l.replace(/^(?:>\s*)+/, "").replace(/^(?:\d+\.|[-*])\s+/, "").trim())
        .filter((l) => l && !/^(?:#|\||!\[|```|:::|\[!)/.test(l));
      const sents = mdl.flatMap((l) => sentences(l.replace(/\[→[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")));
      const why = (enz) => {
        const full = fold(enz.split(" / ")[0]).replace(/[^a-z0-9]+$/, "").slice(0, -1);
        const last = full.split(/[\s-]+/).pop();
        let best = null;
        [full, last.length >= 6 ? last : ""].forEach((stem, pass) => { if (best || stem.length < 4) return; sents.forEach((s, n) => {
          const p = fold(plain(s)).replace(/\s+/g, " ").trim(), w = words(plain(s));
          const at = p.indexOf(stem);
          if (at < 0 || w < 6 || w > 45 || COLON.test(plain(s))) return;
          const sc = (at < 3 ? 5 : 0) + (/\*\*/.test(s) ? 1 : 0) + (whole(plain(s).trim()) ? 2 : 0) + (w <= 32 ? 1 : 0);
          if (!best || sc > best.sc) best = { sc, s, n };
        }); });
        return best ? tidy(inline(best.s)) : "";
      };
      const capOf = (fig) => {
        const m = c.text.match(new RegExp(`!\\[Obr\\.\\s*[\\d.]+\\s*[—–-]\\s*([^\\]]*?)\\]\\(fig/${fig}\\.svg`));
        return m ? strip(inline(m[1].split(/\.\s/)[0])).replace(/\.$/, "") : "";
      };
      const chFigs = new Set([...c.text.matchAll(/\]\(fig\/(fig-[\w-]+)\.svg/g)].map((m) => m[1]));
      const chRx = A.rx.filter((r) => chFigs.has(r.fig));
      ks.forEach((k) => {
        const figs = [...new Set([...(k.txt || "").matchAll(/\]\(fig\/(fig-[\w-]+)\.svg/g)].map((m) => m[1]))].filter((f) => A.byFig.has(f));
        figs.forEach((fig) => {
          const list = A.byFig.get(fig), cap = capOf(fig), fk = fig.replace(/^fig-/, "");
          const steps = list.filter((r) => r.krok && r.s && r.p).sort((a, b) => a.krok - b.krok);
          /* film dráhy: krok po kroku, za kartou časti (k.fl) */
          if (steps.length >= 3) {
            k.fl = k.fl || [];
            steps.forEach((r) => {
              const g = regOf.get(fold(r.ez)) || { akt: [], inh: [] };
              const card = mk(k, "rxf", `${fk}-${r.krok}`, r.enz ? escH(r.enz) : `Krok ${r.krok}`, { s: r.s, p: r.p, p2: r.p2, szv: r.szv, pzv: r.pzv,
                ko: koShow(r.ko), t: r.typ, n: r.krok, n0: steps[0].krok, of: steps[steps.length - 1].krok, cap: escH(cap),
                akt: g.akt.map(escH), inh: g.inh.map(escH), w: r.ez ? why(r.ez) : "" });
              useM(r.s, r.szv); useM(r.p, r.pzv); useM(r.p2, "");
              k.fl.push(card.id);
            });
            const en = steps.map((r) => r.ez);
            if (en.every(Boolean) && en.length >= 4 && en.length <= 9 && new Set(en.map(fold)).size === en.length)
              mk(k, "zor", "rx-" + fk, cap ? `Enzýmy v poradí – ${escH(cap.charAt(0).toLowerCase() + cap.slice(1))}` : "Enzýmy dráhy v poradí", { st: en.map(escH) },
                { m: `<p class="chain">${en.map(escH).join(" → ")}</p>` });
          }
          const near = (r) => (o) => Math.abs((o.krok || 99) - (r.krok || 99)) + (o.fig === r.fig ? 0 : 100);
          list.filter((r) => r.ez && r.s && r.p).forEach((r) => {
            const key = fold(r.ez) + "|" + r.s + "|" + r.p;
            if (rxDone.has(key)) return;
            rxDone.add(key);
            const rid = hashS(key).toString(36);
            const pool = chRx.filter((o) => o !== r).sort((x, y) => near(r)(x) - near(r)(y));
            const base = { s: r.s, p: r.p, p2: r.p2, szv: r.szv, pzv: r.pzv, ko: koShow(r.ko), t: r.typ, e: escH(r.enz) };
            useM(r.s, r.szv); useM(r.p, r.pzv); useM(r.p2, "");
            /* možnosti: správna je prvá, poradie sa premieša stabilne; gi = heslo glosára (pomýlený pár) */
            const facet = (f, opts, gi) => {
              const ord = opts.map((_, n) => n).sort((x, y) => hashS(rid + f + x) - hashS(rid + f + y));
              return mk(k, "rxd", `${rid}-${f}`, RXQ[f], Object.assign({}, base, { f, o: ord.map((n) => opts[n]), a: ord.indexOf(0), gi: gi ? ord.map((n) => gi[n]) : null }),
                { id: `i-rxd-${rid}-${f}`, rg: rid, j: 1 });
            };
            const pm = [];
            pool.forEach((o) => [o.p, o.s, o.p2].forEach((v) => {
              if (v && ![r.p, r.s, r.p2].includes(v) && ![r.p, ...pm].some((x) => molBase(x) === molBase(v))) pm.push(v);
            }));
            if (pm.length >= 2) { facet("p", [r.p, pm[0], pm[1]], [r.p, pm[0], pm[1]].map((v) => molGi.get(v) || "")); usedMol.add(pm[0]); usedMol.add(pm[1]); }
            const em = [];
            [...pool, ...A.rx].forEach((o) => { if (o.ez && fold(o.ez) !== fold(r.ez) && !em.some((x) => fold(x) === fold(o.ez))) em.push(o.ez); });
            if (em.length >= 2) facet("e", [r.ez, em[0], em[1]].map(escH), [r.ez, em[0], em[1]].map(enzGi));
            if (r.ko) {
              const kn = (x) => x.replace(/\s+/g, "");
              const km = [];
              [...pool, ...A.rx].forEach((o) => { if (o.ko && koSets(o.ko).k !== koSets(r.ko).k && koClash(o.ko, r.ko) && !km.some((x) => koSets(x).k === koSets(o.ko).k)) km.push(o.ko); });
              if (km.length >= 2) facet("k", [r.ko, km[0], km[1]].map(koShow));
            }
            if (r.krok && (r.typ === "vratna" || r.typ === "nevratna")) {
              const o = ["nevratna", "vratna"];
              mk(k, "rxd", `${rid}-t`, RXQ.t, Object.assign({}, base, { f: "t", o, a: o.indexOf(r.typ), gi: null }), { id: `i-rxd-${rid}-t`, rg: rid, j: 1 });
            }
            if (r.ko || r.typ === "nevratna") mk(k, "rxk", rid, escH(r.ez), base, { id: `i-rxk-${rid}`, rg: rid, j: 1 });
          });
          /* čo je to za molekulu: vzorec → názov; možnosti z tej istej schémy a kapitoly, podobné názvy prednostne */
          const ms = [];
          list.forEach((r) => [r.s, r.p, r.p2].forEach((v) => { if (v && !ms.includes(v)) ms.push(v); }));
          const chMols = [];
          [...list, ...chRx, ...A.rx].forEach((r) => [r.s, r.p, r.p2].forEach((v) => { if (v && !chMols.includes(v)) chMols.push(v); }));
          ms.forEach((v) => {
            if (molDone.has(v)) return;
            molDone.add(v);
            const nm = fold(molName(v)), tok = nm.split(/[\s-]+/).filter((x) => x.length >= 4);
            const cand = chMols.filter((x) => x !== v && molBase(x) !== molBase(v)).map((x, n) => {
              const t2 = fold(molName(x)).split(/[\s-]+/);
              return { x, sc: (t2.some((y) => tok.includes(y)) ? 3 : 0) + (nm.slice(-4) === fold(molName(x)).slice(-4) ? 2 : 0) - n / 1000 };
            }).sort((a, b) => b.sc - a.sc);
            const pick = [];
            cand.forEach((y) => { if (pick.length < 3 && !pick.some((z) => molBase(z) === molBase(y.x))) pick.push(y.x); });
            if (pick.length < 3) return;
            const all = [v, ...pick], ord = all.map((_, n) => n).sort((x, y) => hashS(v + x) - hashS(v + y));
            usedMol.add(v);
            mk(k, "mol", v, "Čo je to za molekulu?", { v, o: ord.map((n) => escH(molName(all[n]))), a: ord.indexOf(0), gi: ord.map((n) => molGi.get(all[n]) || "") },
              { id: `i-mol-${v}`, j: 1 });
          });
        });
      });
    }
    /* pravda / nepravda: ručne písané chytáky (chapters/_chytaky.md) za časťou, na ktorú odkazujú */
    (A.pn || []).filter((x) => x.sec.split(".")[0] === String(c.num).trim()).forEach((x) => {
      let n = x.sec, k = null;
      while (n && !(k = byNum.get(n)) && n.includes(".")) n = n.replace(/\.\d+$/, "");
      if (!k) { A.err.push(`_chytaky.md: sekcia ${x.sec} v kapitole ${c.num} nie je`); return; }
      mk(k, "pn", x.id, x.f, { t: x.t, w: x.w, s: x.sec }, { id: `i-pn-${x.id}`, j: 1 });
    });

    /* do Učenia: najviac LEARN_IX za časť, rôzne druhy; v jadre opakovania tie isté a všetky obrázky.
       Film dráhy ide zvlášť (k.fl, hneď za kartou časti); z reakcie s dierou najviac dve a nikdy dve strany tej istej reakcie. */
    const ORDER = ["pn", "rxd", "dop", "rxk", "roz", "pri", "zor", "mol", "obr", "num"];
    ks.forEach((k) => {
      const l = ix.get(k).filter((y) => y.it !== "rxf"), sel = [];
      const rxs = () => sel.filter((z) => z.it === "rxd");
      const fits = (y) => !sel.includes(y) && !(y.rg && sel.some((z) => z.rg === y.rg)) &&
        !(y.it === "rxd" && (rxs().length >= 2 || rxs().some((z) => z.d.f === y.d.f)));   // dve reakcie s dierou, každá s inou dierou
      ORDER.forEach((it) => { const x = l.find((y) => y.it === it && fits(y)); if (x && sel.length < LEARN_IX) sel.push(x); });
      l.forEach((y) => { if (sel.length < LEARN_IX && fits(y) && y.it !== "zor") sel.push(y); });
      k.ix = sel.map((y) => y.id);
      sel.forEach((y) => { y.j = 1; });
    });
    made.forEach((y) => { if (y.ch === ci && y.it === "obr") y.j = 1; });
    /* otázky kapitoly za časťou, na ktorú odpoveď odkazuje */
    cards.filter((q) => q.k === "q" && q.ch === ci).forEach((q) => {
      let n = q.sec, k = null;
      while (n && !(k = byNum.get(n)) && n.includes(".")) n = n.replace(/\.\d+$/, "");
      if (k) (k.qz || (k.qz = [])).push(q.id);
    });
    ks.forEach((k) => { delete k._hits; delete k._bold; });
  });
  return made;
}

/* ── jadro podľa podkladu (27. 11. 2026, book.json → "karty": {"jadro": "podklad"}) ─────────────────────────────
   Zámer: opakovanie má stáť na podstate dejov, nie na okrajových názvoch (zriedkavé syndrómy, lieky, laboratórne detaily).
   Karta s názvom (choroba, eponym, pojem), ktorého žiadne podstatné slovo nie je v slovníku osnovy predmetu, nejde do jadra
   opakovania – ostane pod „Všetky“ a v kapitole. Slovník = pracovne/podklad-slovnik.json (py tools/pokrytie.py --slovnik);
   obnoví sa sám, keď je starší než niektorá matica pokrytia. „+ id“ v chapters/_karty.txt kartu do jadra vráti. */
const POD_GEN = new Set(("syndrom syndromu syndromy choroba choroby chorob nador nadory nadoru karcinom sarkom bunka bunky bunkach typ typu " +
  "faza deficit deficitu vrodeny vrodena ziskany ziskana porucha poruchy hladina meranie klasicka trojica efekt cyklus metoda reakcia test " +
  "skuska zapal zapalu proces stav znak znaky priznak priznaky obraz").split(" "));
const foldPod = (s) => String(s).replace(/<[^>]+>/g, " ").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
function podklad(ROOT) {
  const PR = path.join(ROOT, "pracovne"), file = path.join(PR, "podklad-slovnik.json");
  if (!fs.existsSync(PR)) return null;
  const newest = fs.readdirSync(PR).filter((f) => /_pokrytie\.md$/.test(f)).reduce((t, f) => Math.max(t, fs.statSync(path.join(PR, f)).mtimeMs), 0);
  if (!fs.existsSync(file) || fs.statSync(file).mtimeMs < newest) {
    const cp = require("child_process");
    for (const py of ["py", "python"]) {
      const r = cp.spawnSync(py, [path.join(ROOT, "tools", "pokrytie.py"), "--slovnik"], { cwd: ROOT, encoding: "utf8" });
      if (!r.error && r.status === 0) break;
    }
  }
  if (!fs.existsSync(file)) { console.log("  ⚠ karty: jadro podľa podkladu je zapnuté, ale pracovne/podklad-slovnik.json chýba – výber bez neho"); return null; }
  return " " + Object.values(JSON.parse(read(file))).join(" ") + " ";
}
/* názov je v podklade, keď je tam aspoň jedno jeho podstatné slovo (≥ 4 písmená, nie všeobecné „syndróm“, „choroba“…);
   koncovka sa neráta (pády, čeština), preto sa hľadá začiatok slova: krátke slovo bez posledného písmena, dlhšie ≈ 70 % dĺžky;
   skratka ako celé slovo */
function inPodklad(POD, c) {
  const src = [c.f, c.syn].filter(Boolean).map((t) => String(t).replace(/<[^>]+>/g, " "));
  /* skratka (ATP, E3, DGAT) sa hľadá ako celé slovo */
  const ab = src.flatMap((t) => t.match(/(?<![\p{L}\d])[\p{Lu}\d][\p{Lu}\d-]{1,6}(?![\p{L}\d])/gu) || []).map(foldPod).filter((w) => w && /[a-z]/.test(w));
  if (ab.some((w) => POD.includes(" " + w.replace(/-/g, " ") + " "))) return true;
  const ws = src.flatMap((t) => foldPod(t).split(" ")).filter((w) => w.length >= 4 && !POD_GEN.has(w));
  if (!ws.length && !ab.length) return true;
  return ws.some((w) => POD.includes(" " + (w.length <= 6 ? w.slice(0, Math.max(4, w.length - 1)) : w.slice(0, Math.max(5, Math.ceil(w.length * 0.7))))));
}

/* ── model ─────────────────────────────────────────────────────────────── */
function model(ROOT, BOOK) {
  const { D, kde, from, groups } = glossary(ROOT);
  const chs = chapters(ROOT);
  const chIdx = new Map(chs.map((c, i) => [c.stem, i]));
  const PF = require(path.join(ROOT, "assets", "js", "pf-match.js"));

  const over = { nowhy: new Set(), add: new Set(), del: new Set(), stop: new Set(), link: new Map(), name: new Map(), norel: new Set() };
  const of = path.join(ROOT, "chapters", "_karty.txt");
  if (fs.existsSync(of)) read(of).split("\n").forEach((l) => {
    const x = l.trim();
    if (x.startsWith("= ")) over.nowhy.add(x.slice(2).split("#")[0].trim());
    else if (x.startsWith("+ ")) over.add.add(x.slice(2).trim());
    else if (x.startsWith("- ")) over.del.add(x.slice(2).trim());
    else if (x.startsWith("! ")) over.stop.add(x.slice(2).trim());
    else if (x.startsWith("/ ")) over.norel.add(x.slice(2).trim());
    else if (x.startsWith("~ ")) { const [a, b] = x.slice(2).split("|").map((t) => t.trim()); if (a && b) over.name.set(a, b); }
    else if (x.startsWith("@ ")) { const [a, b] = x.slice(2).split("|").map((s) => s.trim()); if (a && b) over.link.set(a, b); }
  });

  const items = D.filter((g) => !g.group);
  const byId = new Map(items.map((g) => [g.id, g]));
  const M = PF.build(items);
  const hitIds = (t) => M.all(t).filter((h) => !h.rejected).map((h) => h.item.term.id);
  const sig = new Map(items.map((g) => [g.id, { head: 0, jadro: 0, bold: 0, quiz: 0, n: 0, per: {} }]));
  const bump = (ids, f) => new Set(ids).forEach((id) => { const s = sig.get(id); if (s) f(s); });

  chs.forEach((c, ci) => {
    hitIds(plain(c.text).replace(/\s+/g, " ")).forEach((id) => { const s = sig.get(id); if (s) { s.n++; s.per[ci] = (s.per[ci] || 0) + 1; } });
    bump(hitIds((c.text.match(/^#{2,4}\s.+$/gm) || []).map(plain).join(" . ")), (s) => s.head++);
    bump(hitIds((c.text.match(/> \[!JADRO\]\n(?:>.*\n?)+/g) || []).map(plain).join(" . ")), (s) => s.jadro++);
    bump(hitIds((c.text.match(/\*\*[^*\n]+\*\*/g) || []).map(plain).join(" . ")), (s) => s.bold++);
    bump(hitIds(c.quiz.map((q) => plain(q.q + " " + q.a.join(" "))).join(" . ")), (s) => s.quiz++);
  });

  const home = (g) => {
    const k = kde[g.id];
    if (k) { const st = k[0].split(".html")[0]; if (chIdx.has(st)) return chIdx.get(st); }
    const per = sig.get(g.id).per;
    let best = -1, bn = 0;
    Object.keys(per).forEach((c) => { if (per[c] > bn) { bn = per[c]; best = +c; } });
    return best;
  };

  /* eponymá: z názvov hesiel aj z textu kapitol */
  const ep = eponymsFromText(chs, over.stop);
  const eponymIds = new Set();
  items.forEach((g) => {
    const head = front(g.title).f;
    if ((head.match(/[\p{L}]+(?:[-–][\p{L}]+)*/gu) || []).some((w) => ep.isEp(w))) eponymIds.add(g.id);
  });
  const fromText = [];
  const unresolved = [];
  const unnamed = [];   // eponym z textu bez potvrdeného názvu v 1. páde („~ tvar | Názov“ v chapters/_karty.txt)
  const norm = (x) => String(x).toLowerCase().replace(/[–-]/g, "-");
  const titled = items.map((g) => ({ g, t: norm(g.title) }));
  ep.list.forEach((e) => {
    const forced = over.link.get(e.phrase);
    if (forced && byId.has(forced)) { eponymIds.add(forced); e.id = forced; return; }
    const parts = e.base.split("-");
    const inTitle = titled.filter((x) => parts.every((p) => x.t.includes(p)));
    const exact = inTitle.filter((x) => (x.t.match(/\p{L}+/gu) || []).some((w) => w.startsWith(e.noun)));
    const h = M.all(e.phrase).find((x) => !x.rejected && x.index === 0);
    const viaMatch = h && inTitle.find((x) => x.g === h.item.term);
    const pick = viaMatch ? viaMatch.g : exact.length ? exact[0].g : inTitle.length === 1 ? inTitle[0].g : null;
    if (pick) { eponymIds.add(pick.id); e.id = pick.id; return; }
    /* heslo vedie pod iným (moderným) názvom alebo eponym nemá heslo: samostatná karta z textu knihy */
    if (OFF_TOPIC.test(e.phrase.split(/\s+/).pop())) { e.off = true; return; }
    /* Predná strana karty je názov v 1. páde (27. 11. 2026: „Nobelovu cenu“, „Amadoriho prešmykom“, „Langerhansových buniek“).
       Tvar z vety knihy môže byť v ktoromkoľvek páde a pád sa zo slova spoľahlivo určiť nedá (Disseho priestoru × Amadoriho
       prešmyk) – preto ho potvrdí človek riadkom „~ tvar | Názov“ (aj keď je tvar už v 1. páde) alebo eponym vylúči „! Slovo“.
       POISTKA v run(): nepotvrdený = chyba (kód 1). */
    const name = over.name.get(e.phrase) || e.phrase;
    if (!over.name.has(e.phrase)) unnamed.push(e.phrase);
    const ctx = contextFor(chs[e.ch], e.phrase);
    if (ctx) fromText.push({ ...e, name, ctx, rel: h && !over.norel.has(e.phrase) ? h.item.term : null });
    else unresolved.push(e);
  });

  /* cudzie (latinské) názvy: názov bez slovenskej diakritiky, ktorý text píše kurzívou */
  const italics = new Set();
  chs.forEach((c) => { for (const m of c.text.matchAll(/(?<![*\w])\*([^*\n]{3,40})\*(?![*\w])/g)) italics.add(m[1].trim().toLowerCase()); });
  const isForeign = (f) => {
    const x = f.toLowerCase();
    return /^[a-z][a-z .-]+$/.test(x) && (x.includes(" ") || /(?:us|um|is|ae|or|ex)$/.test(x)) && italics.has(x);
  };

  const score = (g) => {
    const s = sig.get(g.id);
    let v = 6 * Math.min(s.head, 2) + 4 * Math.min(s.jadro, 2) + 3 * Math.min(s.quiz, 2) + 3 * Math.min(s.bold, 1) + 1.5 * Math.log2(1 + s.n);
    if (DISEASE.test(front(g.title).f)) v += 2;
    if (kde[g.id]) v += 1; else v -= 3;
    if (LOW_FILE.test(from.get(g) || "")) v -= 3;
    if (/^[\p{Lu}\d-]{2,8}$/u.test(front(g.title).f)) v -= 2;
    return v;
  };

  const cards = [];
  items.forEach((g) => {
    const { f, syn } = front(g.title);
    const short = strip(g.short);
    if (!short) return;
    const a = words(short) > DEF_WORDS ? firstSentences(short, DEF_WORDS) : short;
    const body = cleanBody(g.body);
    const im = [].concat(g.img || []).filter((x) => x && x.src && !/^https?:/.test(x.src))[0];
    const ci = home(g);
    const k = kde[g.id];
    const kind = eponymIds.has(g.id) ? "e" : isForeign(f) ? "l" : g.info ? "w" : DISEASE.test(f) ? "d" : "p";
    cards.push({
      id: g.id, k: kind, f, syn, a, r: rows(body, a),
      m: (a !== short ? `<p>${short}</p>` : "") + body, et: g.et || "",
      im: im ? { s: im.src, a: strip(im.alt || im.caption || f), c: im.caption || "", cr: strip(im.credit || ""), h: im.href || "" } : null,
      ch: ci, sec: k ? k[1] : "", h: k ? "chapters/" + k[0] : (ci >= 0 ? `chapters/${chs[ci].stem}.html` : ""),
      sc: score(g), g,
    });
  });

  fromText.forEach((e) => {
    const id = "eponym-" + e.key.replace(/[^\p{L}\p{N}]+/gu, "-");
    const rel = e.rel;
    const k2 = rel && kde[rel.id];
    cards.push({ id, k: "e", f: e.name, syn: rel ? front(rel.title).f : "", a: e.ctx.a.replace(e.phrase, `<mark>${e.phrase}</mark>`), r: e.ctx.r, m: rel ? `<p><b>${front(rel.title).f}</b>: ${strip(rel.short)}</p>` + cleanBody(rel.body) : "", et: "", im: null,
      ch: e.ch, sec: k2 ? k2[1] : "", h: k2 ? "chapters/" + k2[0] : `chapters/${chs[e.ch].stem}.html`, sc: 99, g: null, zText: true });
    e.id = id;
  });

  chs.forEach((c, ci) => c.quiz.forEach((q, qi) => {
    const ans = q.a.join(" ");
    const link = ans.match(/\]\(([\w-]*)#((?:sec|sub)-[\d-]+)\)/);
    const label = ans.match(/\[→\s*([\d.]+)/);
    const text = tidy(ans.replace(/\s*\[→[^\]]*\]\([^)]*\)\s*[·,]?/g, " ").replace(/\s+/g, " ").trim());
    const html = mdInline(text);
    const a = firstSentences(html, ANSWER_WORDS);
    /* schéma pri odpovedi („@ fig-meno“): obrázok karty s číslom obrázka a odkazom do kapitoly, kde je */
    let im = null;
    if (q.fig) {
      for (const cc of chs) {
        const fm = cc.text.match(new RegExp(`^!\\[(Obr\\.\\s*[\\d.]+[a-z]?)\\s*[—–-]\\s*([^\\]]*)\\]\\(fig/${q.fig.replace(/[.-]/g, "\\$&")}\\.svg\\)`, "m"));
        if (fm) { const t = strip(inline(fm[2].split(/\.\s/)[0])).replace(/\.$/, ""); im = { s: `chapters/fig/${q.fig}.svg`, a: t, c: t, cr: `${fm[1]} — ${t}`, h: `chapters/${cc.stem}.html#${q.fig}` }; break; }
      }
    }
    cards.push({
      id: `q-${c.stem.slice(0, 2)}-${qi + 1}`, k: "q", z: CASE.test(q.q) ? 1 : 0, f: mdInline(q.q), syn: "", a, r: [],
      m: a !== html ? `<p>${html}</p>` : "", et: "", im, ch: ci, sec: label ? label[1] : "",
      h: `chapters/${(link && link[1]) || c.stem}.html${link ? "#" + link[2] : ""}`, sc: 100, g: null,
    });
  }));

  chs.forEach((c, ci) => cards.push(...kostra(c, ci)));

  /* výber: všetko, čo text kapitol používa, okrem ľahkých pojmov (zoznam „- id“ v chapters/_karty.txt).
     Eponymá a otázky (logické aj kazuistiky) ostávajú vždy. */
  const jadro = new Set();
  const KO = BOOK.karty || {};
  const POD = KO.jadro === "podklad" ? podklad(ROOT) : null;
  const offPod = [];
  cards.forEach((c) => {
    if (c.k === "s") return;   // kostra: len v režime „Kostra“
    if (POD && /^[edpwl]$/.test(c.k) && !over.add.has(c.id) && !inPodklad(POD, c)) { offPod.push(c); return; }
    if (c.k === "e" || c.k === "q" || over.add.has(c.id)) jadro.add(c.id);
    else if (c.ch >= 0 && !over.del.has(c.id)) jadro.add(c.id);
  });
  cards.forEach((c) => { c.j = jadro.has(c.id) ? 1 : 0; });

  /* kostra ↔ pojmy, veta z kapitoly, interakcie, otázky za svojou časťou (learnLinks vyššie) */
  /* atlas reakcií zo schém (len kniha so schémami <rx>) a ručné chytáky pravda/nepravda */
  const A = atlas(ROOT);
  A.molGi = new Map(items.filter((g) => g.vzorec).map((g) => [g.vzorec, g.id]));
  A.pn = [];
  const pf = path.join(ROOT, "chapters", "_chytaky.md");
  if (fs.existsSync(pf)) read(pf).replace(/<!--[\s\S]*?-->/g, (x) => x.replace(/[^\n]/g, "")).split("\n").forEach((l, n) => {
    const m = l.match(/^-\s*([PN])\s*\|\s*([\d.]+)\s*\|([^|]+)\|(.+)$/);
    if (!m) { if (/^-\s/.test(l)) A.err.push(`_chytaky.md, riadok ${n + 1}: čakám „- P|N | sekcia | tvrdenie | vysvetlenie“`); return; }
    A.pn.push({ t: m[1] === "P" ? 1 : 0, sec: m[2].replace(/\.$/, ""), f: tidy(inline(m[3].trim())), w: tidy(inline(m[4].trim())), id: hashS(m[3].trim()).toString(36) });
  });
  const made = learnLinks(cards, chs, kde, groups, hitIds, M, A);
  made.forEach((c) => { c.j = c.j ? 1 : 0; cards.push(c); });
  cards.forEach((c) => { if (c.k === "s") { delete c.txt; delete c.sobj; } });
  /* schéma so značkami <mol>/<rx> ako obrázok karty: rozvinutá kópia chapters/fig/r/ (tools/build.js, syncStandaloneStyle) –
     zdroj by bol prázdny (27. 11. 2026: 97 kariet kostry BIOCHEM ukazovalo len nadpis schémy) */
  cards.forEach((c) => {
    const m = c.im && String(c.im.s).match(/^chapters\/fig\/([^/]+\.svg)$/);
    if (m && fs.existsSync(path.join(ROOT, "chapters", "fig", "r", m[1]))) c.im.s = "chapters/fig/r/" + m[1];
  });

  /* POISTKA: eponym z textu bez karty v jadre */
  const missing = unresolved.map((e) => e.phrase);
  const offIds = new Set(offPod.map((c) => c.id));
  ep.list.forEach((e) => { if (e.id && !jadro.has(e.id) && !offIds.has(e.id)) missing.push(e.phrase); });
  /* poradie v kapitole: premiešané stabilne, aby sa striedali druhy kariet; náročnejšie skôr */
  const rank = (c) => {
    if (c.k === "s") return -10 + c.ord / 1000;   // kostra v poradí výkladu, pred ostatnými kartami kapitoly
    const u = hashS(c.id) / 4294967296;
    if (c.k === "i") return 0.1 + 0.9 * u;   // interakcia nikdy ako prvá karta kapitoly (pred ňou je vždy pojem alebo otázka)
    if (c.z && KO.kazuistiky === "nakoniec") return 1.5 + u;   // klinický prípad až za otázkami na mechanizmus (book.json)
    return u - (c.k === "q" ? 0.35 : c.k === "e" ? 0.2 : 0);
  };
  cards.forEach((c) => { c.rk = rank(c); });
  cards.sort((a, b) => (a.ch < 0 ? 1e3 : a.ch) - (b.ch < 0 ? 1e3 : b.ch) || a.rk - b.rk);
  const noWhy = cards.filter((c) => c.j && c.k !== "q" && c.k !== "i" && !over.nowhy.has(c.id) && ![c.a, ...c.r.map((x) => x.t)].some((x) => WHY.test(strip(x)))).map((c) => c.id);
  return { cards, chs, eponyms: ep.list, fromText, missing, noWhy, source: items.length, A, unnamed, offPod };
}

function mdInline(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/(^|[^*\w])\*(?!\s)(.+?)(?<!\s)\*(?![*\w])/g, "$1<i>$2</i>")
    .replace(/&lt;(sup|sub)&gt;(.*?)&lt;\/\1&gt;/g, "<$1>$2</$1>");
}

/* ── zápis ─────────────────────────────────────────────────────────────── */
function write(ROOT, BOOK, mdl) {
  const m = mdl || model(ROOT, BOOK);
  const data = {
    book: { slug: BOOK.slug, brand: BOOK.brand, theme: BOOK.themeColor },
    ch: m.chs.map((c) => ({ n: c.num, t: c.title, s: c.stem })),
    c: m.cards.map((c) => {
      const o = { i: c.id, k: c.k, f: c.f, a: c.a, c: c.ch };
      if (c.j) o.j = 1;
      if (c.z) o.z = 1;
      if (c.syn) o.y = c.syn;
      if (c.r.length) o.r = c.r;
      if (c.m) o.m = c.m;
      if (c.et) o.e = c.et;
      if (c.im) o.p = c.im;
      if (c.sec) o.s = c.sec;
      if (c.t && c.t.length) o.t = c.t;
      if (c.x) o.x = c.x;
      if (c.tc && c.tc.length) o.tc = c.tc;
      if (c.ix && c.ix.length) o.ix = c.ix;
      if (c.qz && c.qz.length) o.qz = c.qz;
      if (c.lv) o.lv = c.lv;
      if (c.tt) o.tt = c.tt;
      if (c.it) { o.it = c.it; o.d = c.d; }
      if (c.ks) o.ks = c.ks;
      if (c.fl && c.fl.length) o.fl = c.fl;
      if (c.rg) o.rg = c.rg;
      if (c.h) o.h = c.h;
      return o;
    }),
  };
  /* vzorce molekúl, ktoré karty atlasu ukazujú (kreslí tools/vzorce.js – tie isté ako v schémach) */
  if (m.A && m.A.used && m.A.used.size) {
    data.v = {};
    [...m.A.used].sort().forEach((id) => {
      const [mid, zv] = id.split("@"), def = m.A.LIB[mid]; if (!def) return;
      const r = m.A.V.render(def, { zv: (zv || "").split(/[\s,]+/).filter(Boolean) });
      data.v[id] = [r.svg, +r.w.toFixed(1), +r.h.toFixed(1), def.meta.nazov || id, def.meta.skratka || ""];
    });
  }
  const dir = path.join(ROOT, "assets", "karty");
  fs.mkdirSync(dir, { recursive: true });
  const out = "/* GENEROVANÉ nástrojom tools/karty.js z glosára a otázok knihy. Neupravuj ručne. */\nwindow.PF_KARTY=" + JSON.stringify(data) + ";\n";
  const file = path.join(dir, "karty-data.js");
  if (!fs.existsSync(file) || read(file) !== out) fs.writeFileSync(file, out, "utf8");
  return m;
}

/* stránka karty.html zo šablóny */
function page(ROOT, BOOK) {
  const tpl = read(path.join(__dirname, "karty.template.html"));
  const html = tpl.replace(/\{\{BRAND\}\}/g, BOOK.brand).replace(/\{\{THEME\}\}/g, BOOK.themeColor).replace(/\{\{SLUG\}\}/g, BOOK.slug);
  const file = path.join(ROOT, "karty.html");
  if (!fs.existsSync(file) || read(file) !== html) fs.writeFileSync(file, html, "utf8");
}

function run(ROOT, BOOK, verbose) {
  const m = write(ROOT, BOOK);
  page(ROOT, BOOK);
  const j = m.cards.filter((c) => c.j);
  const n = (k) => j.filter((c) => c.k === k).length;
  const nk = m.cards.filter((c) => c.k === "s").length;
  console.log(`\n▸ karty   jadro ${j.length} z ${m.cards.length} (eponymá ${n("e")} · cudzie názvy ${n("l")} · otázky ${n("q")}, z toho kazuistiky ${j.filter((c) => c.z).length} · choroby ${n("d")} · pojmy ${n("p") + n("w")}) · kostra ${nk}`);
  if (verbose) {
    m.chs.forEach((c, i) => {
      const x = j.filter((k) => k.ch === i);
      console.log(`\n${c.num} ${c.title}: ${x.length}\n  ` + x.filter((k) => k.k !== "q").map((k) => (k.k === "e" ? "★" : "") + k.f).join(" · "));
    });
    console.log("\neponymá z textu bez hesla (karta z vety knihy):\n  " + m.fromText.map((e) => `${e.name}${e.rel ? ' [' + front(e.rel.title).f + ']' : ''} → ${strip(e.ctx.a).slice(0, 110)}`).join("\n  "));
  }
  /* POISTKA: id karty je kľúč postupu v prehliadači – dve karty s rovnakým id by sa prepisovali (kostra: dve sekcie s rovnakým číslom) */
  const seen = new Set(), dup = m.cards.map((c) => c.id).filter((id) => seen.has(id) || !seen.add(id));
  if (dup.length) { console.log(`  ✖ karty s rovnakým id (${dup.length}): ${dup.slice(0, 10).join(", ")}`); return false; }
  /* POISTKA (27. 11. 2026): veta, ktorá končí dvojbodkou, bez svojho pokračovania (eponym Hendersonova–Hasselbalchova
     rovnica bez rovnice). Platí aj pre kartu zo zoznamu „bez mechanizmu“ – tá rohatka túto chybu skryla. */
  const colon = m.cards.filter((c) => c.k !== "i" && ((COLON.test(c.a) && !(c.r || []).some((x) => x.p)) || (c.x && COLON.test(c.x.t)))).map((c) => c.id);
  if (colon.length) { console.log(`  ✖ karty s vetou, ktorá končí dvojbodkou bez pokračovania (${colon.length}): ${colon.slice(0, 12).join(", ")} – pokračovanie berie continuation() v tools/karty.js`); return false; }
  /* POISTKA (27. 11. 2026): obrázok karty = zdroj schémy so značkami <mol>/<rx> (ako <img> prázdny) */
  const TAGS = /<(mol|rx|uzol|vplyv|legenda|vyrez|plus)\b|\brk="/;
  const emptyImg = m.cards.filter((c) => c.im && /^chapters\/fig\/[^/]+\.svg$/.test(c.im.s) && fs.existsSync(path.join(ROOT, c.im.s)) && TAGS.test(read(path.join(ROOT, c.im.s)).replace(/<style[\s\S]*?<\/style>/, ""))).map((c) => c.id);
  if (emptyImg.length) { console.log(`  ✖ karty, ktorých schéma by bola prázdna (${emptyImg.length}): ${emptyImg.slice(0, 10).join(", ")} – chýba rozvinutá kópia chapters/fig/r/ (spusti node tools/build.js)`); return false; }
  /* POISTKA (26. 11. 2026): zvyšky zátvoriek po odstránenom odkaze „[→ …]“ – „( )“, „(; …“, „(…, )“ (bolo ich 24) */
  const paren = /\(\s*[;,·]?\s*\)|\(\s*[;,·]|[;,·]\s*\)/;
  const txt = (c) => [c.f, c.a, c.m, c.x && c.x.t, ...(c.r || []).map((x) => x.t), c.d && JSON.stringify(c.d)].filter(Boolean).map(strip);
  const zat = m.cards.filter((c) => txt(c).some((t) => paren.test(t))).map((c) => c.id);
  if (zat.length) { console.log(`  ✖ prázdne alebo rozbité zátvorky v kartách (${zat.length}): ${zat.slice(0, 10).join(", ")} – oprav tidy() v tools/karty.js`); return false; }
  /* POISTKA: interaktívna karta musí byť riešiteľná (každý druh má svoje minimum) a obrázok nesmie prezradiť odpoveď */
  const ids = new Set(m.cards.map((c) => c.id));
  const badIx = m.cards.filter((c) => c.k === "i").filter((c) => {
    const d = c.d || {};
    if (c.it === "zor") return !(d.st && d.st.length >= 4 && new Set(d.st.map(strip)).size === d.st.length);
    if (c.it === "pri") return !(d.p && d.p.length >= 3 && new Set(d.p.map((x) => strip(x[1]))).size === d.p.length);
    if (c.it === "roz") return !(d.e && d.e.length >= 2 && d.q && d.q.length >= 4 && d.e.every((_, ei) => d.q.some((q) => q[2] === ei)));
    if (c.it === "dop") return !(d.n >= 2 && (d.t.match(/class="bl"/g) || []).length === d.n);
    if (c.it === "num") return !(d.hi >= d.lo && d.lo >= 0 && d.u);
    if (c.it === "rxf") return !(d.s && d.p && (m.A.LIB || {})[d.s] && (m.A.LIB || {})[d.p]);
    if (c.it === "rxd") return !(d.o && d.o.length >= 2 && d.a >= 0 && d.a < d.o.length && new Set(d.o.map(strip)).size === d.o.length && d.s && d.p);
    if (c.it === "rxk") return !(d.s && d.p && d.e);
    if (c.it === "mol") return !(d.o && d.o.length === 4 && new Set(d.o.map(strip)).size === 4 && d.a >= 0 && (m.A.LIB || {})[d.v]);
    if (c.it === "pn") return !((d.t === 0 || d.t === 1) && strip(d.w) && strip(c.f));
    if (c.it === "obr") return !(c.im && d.o && d.o.length === 4 && new Set(d.o).size === 4 && d.o.includes(d.a) && d.o.every((x) => ids.has(x)) && !/\.svg$/i.test(c.im.s));
    return true;
  }).map((c) => c.id);
  if (badIx.length) { console.log(`  ✖ interaktívne karty, ktoré sa nedajú vyriešiť (${badIx.length}): ${badIx.slice(0, 10).join(", ")}`); return false; }
  /* POISTKA: atlas reakcií – rozpor medzi schémami, medzera v krokoch, chybný riadok chytákov */
  if (m.A && m.A.err.length) { console.log(`  ✖ atlas reakcií (${m.A.err.length}):\n    ` + m.A.err.join("\n    ")); return false; }
  const nIx = {}; m.cards.filter((c) => c.k === "i").forEach((c) => { nIx[c.it] = (nIx[c.it] || 0) + 1; });
  if (Object.keys(nIx).length) console.log("  interakcie: " + Object.keys(nIx).map((k) => `${k} ${nIx[k]}`).join(" · ") + ` · pojmy s vetou z kapitoly ${m.cards.filter((c) => c.x && c.j).length}`);
  if (m.offPod && m.offPod.length) console.log(`  jadro podľa podkladu: ${m.offPod.length} kariet s názvom, ktorý podklad nemá, ostáva pod „Všetky“` +
    (verbose ? ":\n    " + m.offPod.map((c) => strip(c.f)).join(" · ") : ""));
  if (m.missing.length) {
    console.log(`  ✖ eponymá bez karty v jadre (${m.missing.length}): ${m.missing.join(", ")}`);
    return false;
  }
  /* POISTKA (27. 11. 2026): predná strana karty eponymu z vety knihy musí byť v 1. páde a pojmom predmetu */
  if (m.unnamed.length) {
    console.log(`  ✖ eponymá z textu bez potvrdeného názvu v 1. páde (${m.unnamed.length}) – do chapters/_karty.txt pridaj „~ tvar | Názov v 1. páde“, ` +
      `alebo eponym mimo predmetu vylúč „! Slovo“:\n    ` + m.unnamed.map((x) => `~ ${x} | ?`).join("\n    "));
    return false;
  }
  const known = path.join(ROOT, "pracovne", "karty-bez-mechanizmu.txt");
  const old = fs.existsSync(known) ? new Set(read(known).split("\n").map((x) => x.split("#")[0].trim()).filter(Boolean)) : new Set();
  const fresh = m.noWhy.filter((id) => !old.has(id));
  if (process.argv.includes("--bez-mechanizmu")) console.log(m.noWhy.join("\n"));
  if (m.noWhy.length) console.log(`  karty bez mechanizmu: ${m.noWhy.length} (známe ${m.noWhy.length - fresh.length})`);
  if (fresh.length) {
    console.log(`  ✖ nové karty bez vety „prečo / čím“ (${fresh.length}): ${fresh.slice(0, 20).join(", ")} – doplň reťaz do hesla alebo „= id  # dôvod“ v chapters/_karty.txt`);
    return false;
  }
  return true;
}

module.exports = { model, write, page, run, front, sentences, firstSentences };

if (require.main === module) {
  const ROOT = path.resolve(__dirname, "..");
  const BOOK = JSON.parse(read(path.join(ROOT, "book.json")));
  if (!BOOK.karty) { console.log("karty: v book.json nie sú zapnuté"); process.exit(0); }
  process.exit(run(ROOT, BOOK, process.argv.includes("--vypis")) ? 0 : 1);
}
