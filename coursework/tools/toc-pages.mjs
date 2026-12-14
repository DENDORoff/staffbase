/**
 * Считает страницы для содержания по готовому PDF.
 * Запуск: node toc-pages.mjs "../документы/Колот_ДД_ПО-314_Курсовая_StaffBase.pdf"
 * Результат: toc-pages.json, который затем использует make-docx.mjs.
 * Порядок: make-docx → PDF → toc-pages → make-docx → PDF (повторять, пока номера не станут стабильными).
 */
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const pdf = process.argv[2];
if (!pdf) {
  console.error("Укажите путь к PDF");
  process.exit(1);
}

const doc = await getDocument({ url: pdf, useSystemFonts: true }).promise;
const pages = [];
for (let i = 1; i <= doc.numPages; i++) {
  const page = await doc.getPage(i);
  const content = await page.getTextContent();
  pages.push(content.items.map((it) => it.str).join(" ").replace(/\s+/g, " ").replace(/\u00a0/g, " "));
}

// Страницы содержания: те, где есть длинные цепочки точек-заполнителей.
let lastTocPage = 0;
let contentsPage = 0;
pages.forEach((t, i) => {
  if (t.includes("СОДЕРЖАНИЕ")) contentsPage = i + 1;
  if (/\.{20,}/.test(t)) lastTocPage = i + 1;
});
const bodyStart = Math.max(lastTocPage, contentsPage) + 1;

const entries = JSON.parse(readFileSync(path.join(root, "toc-entries.json"), "utf8"));
const result = {};
const missing = [];
for (const e of entries) {
  const needle = e.replace(/\s+/g, " ").trim();
  let page = null;
  for (let i = bodyStart - 1; i < pages.length; i++) {
    if (pages[i].includes(needle)) {
      page = i + 1;
      break;
    }
  }
  if (page == null) missing.push(needle);
  result[e] = page;
}

writeFileSync(path.join(root, "toc-pages.json"), JSON.stringify(result, null, 2));
console.log(`Содержание: ${entries.length - missing.length} из ${entries.length} заголовков найдено, тело начинается со стр. ${bodyStart}.`);
if (missing.length) console.log("Не найдено:", missing.join(" | "));
