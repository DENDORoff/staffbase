import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
const doc = await getDocument({ url: process.argv[2], useSystemFonts: true }).promise;
const from = Number(process.argv[3] ?? 33);
const to = Number(process.argv[4] ?? 35);
for (let i = from; i <= to; i++) {
  const page = await doc.getPage(i);
  const content = await page.getTextContent();
  const t = content.items.map((it) => it.str).join(" ").replace(/\s+/g, " ");
  console.log(`===== стр. ${i} (${t.length} симв.) =====`);
  console.log(t.slice(0, 1500));
}
