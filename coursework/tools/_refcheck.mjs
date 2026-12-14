/** Одноразовая проверка: первая ссылка на таблицу/рисунок – на той же или следующей странице. */
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const doc = await getDocument({ url: process.argv[2], useSystemFonts: true }).promise;
const pages = [];
for (let i = 1; i <= doc.numPages; i++) {
  const page = await doc.getPage(i);
  const content = await page.getTextContent();
  pages.push(content.items.map((it) => it.str).join(" ").replace(/\s+/g, " ").replace(/\u00a0/g, " "));
}

const NUM = "([0-9]+(?:\\.[0-9]+)*)";
const captions = new Map();
for (let p = 0; p < pages.length; p++) {
  for (const m of pages[p].matchAll(new RegExp(`(Таблица|Рисунок)\\s+${NUM}\\s+–`, "g"))) {
    const key = (m[1] === "Таблица" ? "т" : "р") + m[2];
    if (!captions.has(key)) captions.set(key, p + 1);
  }
}

const expandRange = (a, b) => {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  if (pa[0] !== pb[0]) return [a, b];
  const from = pa.length > 1 ? pa[1] : pa[0];
  const to = pb.length > 1 ? pb[1] : pb[0];
  if (to < from) return [a, b];
  const out = [];
  for (let i = from; i <= to; i++) out.push(pa.length > 1 ? `${pa[0]}.${i}` : String(i));
  return out;
};

const firstRef = new Map();
const occurrences = [];
for (let p = 0; p < pages.length; p++) {
  const body = pages[p].replace(new RegExp(`(?:Таблица|Рисунок)\\s+${NUM}\\s+–`, "g"), " ");
  for (const m of body.matchAll(new RegExp(`(таблиц[аеуы]?|рисун[а-яё]*)\\s+${NUM}(?:\\s*[–-]\\s*${NUM})?`, "gi"))) {
    const isTable = /^табл/i.test(m[1]);
    const keys = m[3] ? expandRange(m[2], m[3]) : [m[2]];
    for (const k of keys) {
      const key = (isTable ? "т" : "р") + k;
      if (!firstRef.has(key)) firstRef.set(key, p + 1);
      occurrences.push({ key, page: p + 1, phrase: m[0] });
    }
  }
}

const rows = [];
for (const [key, capPage] of [...captions.entries()].sort((a, b) => a[0].localeCompare(b[0], "ru", { numeric: true }))) {
  const ref = firstRef.get(key);
  const ok = ref != null && capPage - ref >= 0 && capPage - ref <= 1;
  rows.push(`${ok ? "OK  " : "FAIL"} ${key.padEnd(6)} подпись стр.${String(capPage).padStart(2)}  первая ссылка стр.${ref ?? "–"}`);
}
console.log(rows.join("\n"));
const missing = [...firstRef.keys()].filter((k) => !captions.has(k));
if (missing.length) console.log("Ссылки без подписи:", missing.join(", "));
const detail = process.argv[3];
if (detail) console.log(occurrences.filter((o) => o.key === detail).map((o) => `стр.${o.page}: ${o.phrase}`).join("\n"));
