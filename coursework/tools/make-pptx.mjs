/**
 * Генератор презентации для защиты курсовой работы StaffBase.
 * Запуск: node make-pptx.mjs  →  ../документы/Колот_ДД_ПО-314_StaffBase_Презентация.pptx
 * Оформление повторяет фирменные цвета интерфейса: #113a52, #c9a13b, #f6f5f1.
 */
import pptxgen from "pptxgenjs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { jpegSize } from "./jpeg-size.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const shots = path.join(root, "..", "screenshots");
const outFile = path.join(root, "..", "документы", "Колот_ДД_ПО-314_StaffBase_Презентация.pptx");

const BRAND = "113A52";
const ACCENT = "C9A13B";
const BG = "F6F5F1";
const INK = "1D2A33";
const MUTED = "55636D";
const WHITE = "FFFFFF";
const SURF = "FFFFFF";
const FONT = "Arial";

const W = 13.333;
const H = 7.5;
const M = 0.6;
const TOTAL = 13;

const pptx = new pptxgen();
pptx.defineLayout({ name: "WIDE", width: W, height: H });
pptx.layout = "WIDE";
pptx.author = "Колот Денис Дмитриевич";
pptx.title = "StaffBase – система учёта сотрудников";
pptx.subject = "Курсовая работа, ПО-314, ВКЭиК";

let page = 0;

function baseSlide(title, { lead = null } = {}) {
  page += 1;
  const slide = pptx.addSlide();
  slide.background = { color: BG };

  slide.addText(title, {
    x: M, y: 0.32, w: W - 2 * M, h: 0.72,
    fontFace: FONT, fontSize: 29, bold: true, color: BRAND, valign: "middle",
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: M, y: 1.06, w: 1.35, h: 0.055, fill: { color: ACCENT }, line: { color: ACCENT, width: 0 },
  });

  if (lead) {
    slide.addText(lead, {
      x: M, y: 1.22, w: W - 2 * M, h: 0.5,
      fontFace: FONT, fontSize: 16, color: MUTED, valign: "middle",
    });
  }

  slide.addText("StaffBase · Колот Д. Д. · ПО-314 · ВКЭиК, 2026", {
    x: M, y: 7.03, w: 8, h: 0.3, fontFace: FONT, fontSize: 9.5, color: MUTED,
  });
  slide.addText(`${String(page).padStart(2, "0")} / ${TOTAL}`, {
    x: W - M - 1.2, y: 7.03, w: 1.2, h: 0.3,
    fontFace: FONT, fontSize: 9.5, color: MUTED, align: "right",
  });
  return slide;
}

/** Вписать картинку в рамку с сохранением пропорций. */
function fit(name, maxW, maxH) {
  const file = path.join(shots, name);
  const { width, height } = jpegSize(file);
  const ratio = height / width;
  let w = maxW;
  let h = w * ratio;
  if (h > maxH) {
    h = maxH;
    w = h / ratio;
  }
  return { path: file, w, h };
}

function imageSlide(title, name, caption, { lead = null, maxW = 8.2, maxH = 4.75 } = {}) {
  const slide = baseSlide(title, { lead });
  const img = fit(name, maxW, maxH);
  const top = lead ? 1.75 : 1.35;
  const x = (W - img.w) / 2;
  slide.addImage({ path: img.path, x, y: top, w: img.w, h: img.h });
  slide.addText(caption, {
    x: M, y: Math.min(top + img.h + 0.12, 6.62), w: W - 2 * M, h: 0.36,
    fontFace: FONT, fontSize: 12, color: MUTED, align: "center",
  });
  return slide;
}

function bullet(slide, x, y, w, h, items, { size = 16, gap = 6 } = {}) {
  const runs = [];
  items.forEach((item, i) => {
    runs.push({ text: "■  ", options: { color: ACCENT, fontSize: size - 3 } });
    runs.push({
      text: item,
      options: { color: INK, breakLine: i < items.length - 1, paraSpaceAfter: gap },
    });
  });
  slide.addText(runs, { x, y, w, h, fontFace: FONT, fontSize: size, valign: "top", lineSpacingMultiple: 1.05 });
}

/* ================= 1. ТИТУЛ ================= */

{
  const s = pptx.addSlide();
  s.background = { color: BRAND };
  s.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 0.22, h: H, fill: { color: ACCENT }, line: { color: ACCENT, width: 0 },
  });
  s.addText("StaffBase", {
    x: 1.0, y: 1.55, w: 11, h: 1.5, fontFace: FONT, fontSize: 72, bold: true, color: WHITE,
  });
  s.addShape(pptx.ShapeType.rect, {
    x: 1.05, y: 3.08, w: 2.2, h: 0.06, fill: { color: ACCENT }, line: { color: ACCENT, width: 0 },
  });
  s.addText("Система учёта сотрудников для отдела кадров", {
    x: 1.0, y: 3.32, w: 11, h: 0.6, fontFace: FONT, fontSize: 27, color: "E9E4D8",
  });
  s.addText("Веб-приложение: Next.js · PostgreSQL · Neon · Vercel", {
    x: 1.0, y: 4.0, w: 11, h: 0.45, fontFace: FONT, fontSize: 15, color: "A9B7C0",
  });

  s.addText(
    [
      { text: "Курсовая работа по ПМ 08 «Разработка программного обеспечения»", options: { fontSize: 14, color: "E9E4D8", breakLine: true } },
      { text: "Студент: Колот Денис Дмитриевич, группа ПО-314", options: { fontSize: 14, color: "E9E4D8", breakLine: true } },
      { text: "Руководитель: Нуркенов Султан Болатович", options: { fontSize: 14, color: "E9E4D8", breakLine: true } },
      { text: "ВКЭиК · Павлодар · 2026", options: { fontSize: 14, color: "A9B7C0" } },
    ],
    { x: 1.0, y: 5.35, w: 11, h: 1.5, fontFace: FONT, lineSpacingMultiple: 1.25 }
  );
}

/* ================= 2. ПРОБЛЕМА ================= */

{
  const s = baseSlide("Проблема: кадровый учёт ведётся вручную", {
    lead: "Так отдел кадров ТОО «DeWorld StaffBase» работал до автоматизации",
  });
  bullet(s, M, 1.95, 7.1, 4.6, [
    "Сотрудники хранятся в бумажных журналах и Excel-таблицах – данные дублируются и устаревают.",
    "Поиск человека по фамилии, отделу или статусу занимает минуты и требует сверки нескольких файлов.",
    "Заявки на отпуск и больничный согласуются на бумаге: нет статуса, истории и уведомлений.",
    "Оклады и личные данные доступны всем – нет разграничения по ролям.",
    "Персональные данные обрабатываются без политики, согласия и механизма удаления.",
  ], { size: 16.5, gap: 10 });

  const card = { x: 8.35, y: 2.0, w: 4.35, h: 4.3 };
  s.addShape(pptx.ShapeType.roundRect, {
    ...card, fill: { color: BRAND }, line: { color: BRAND, width: 0 }, rectRadius: 0.06,
  });
  s.addText("Итог", {
    x: card.x + 0.35, y: card.y + 0.35, w: card.w - 0.7, h: 0.4,
    fontFace: FONT, fontSize: 14, color: ACCENT, bold: true,
  });
  s.addText("Ручной труд, риск ошибок и потери данных, слабая защита персональных данных.", {
    x: card.x + 0.35, y: card.y + 0.85, w: card.w - 0.7, h: 2.6,
    fontFace: FONT, fontSize: 19, color: WHITE, valign: "top", lineSpacingMultiple: 1.15,
  });
}

/* ================= 3. РЕШЕНИЕ ================= */

{
  const s = baseSlide("Решение – StaffBase", {
    lead: "Одна веб-система вместо журналов и разрозненных таблиц",
  });

  const items = [
    ["Карточки сотрудников", "Табельный номер, отдел, должность, оклад, статус, документы"],
    ["Поиск и фильтры", "По фамилии, отделу, должности, статусу и окладу, сортировка и пагинация"],
    ["Справочники", "Отделы и должности с численностью и разрядом оклада"],
    ["Заявки на отпуск", "Подача сотрудником, согласование или отклонение руководителем"],
    ["CSV-обмен", "Импорт с построчным разбором ошибок и экспорт для Excel"],
    ["Три роли", "admin, manager, employee – с проверкой доступа на сервере"],
    ["RU / EN / KZ", "Локализация интерфейса и системная, светлая, тёмная тема"],
  ];

  const cols = 2;
  const cw = 5.95;
  const ch = 1.02;
  const gapX = 0.3;
  const gapY = 0.22;
  const startX = M;
  const startY = 1.9;
  items.forEach(([title, desc], i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = startX + col * (cw + gapX);
    const y = startY + row * (ch + gapY);
    s.addShape(pptx.ShapeType.roundRect, {
      x, y, w: cw, h: ch, fill: { color: SURF }, line: { color: "E2DED2", width: 1 }, rectRadius: 0.05,
    });
    s.addShape(pptx.ShapeType.rect, {
      x, y: y + 0.14, w: 0.07, h: ch - 0.28, fill: { color: ACCENT }, line: { color: ACCENT, width: 0 },
    });
    s.addText(title, {
      x: x + 0.22, y: y + 0.1, w: cw - 0.4, h: 0.32,
      fontFace: FONT, fontSize: 14.5, bold: true, color: BRAND,
    });
    s.addText(desc, {
      x: x + 0.22, y: y + 0.42, w: cw - 0.4, h: 0.52,
      fontFace: FONT, fontSize: 11.5, color: MUTED, valign: "top",
    });
  });
}

/* ================= 4. РОЛИ ================= */

{
  const s = baseSlide("Три роли – три уровня доступа", {
    lead: "Права проверяются на сервере для каждого запроса, а не только скрытием кнопок",
  });

  const roles = [
    { title: "Администратор", code: "admin", color: BRAND, lines: ["Учётные записи и роли", "Все сотрудники, оклады и даты рождения", "Справочники отделов и должностей", "Полное согласование заявок"] },
    { title: "Руководитель", code: "manager", color: "2F5D74", lines: ["Сотрудники без окладов и дат рождения", "Справочники отделов и должностей", "Согласование заявок на отпуск", "Без раздела пользователей"] },
    { title: "Сотрудник", code: "employee", color: ACCENT, lines: ["Свои данные в профиле", "Свои заявки на отпуск и больничный", "Без доступа к чужим карточкам", "Без администрирования"] },
  ];

  roles.forEach((r, i) => {
    const w = 3.85;
    const x = M + i * (w + 0.27);
    const y = 1.95;
    s.addShape(pptx.ShapeType.roundRect, {
      x, y, w, h: 4.35, fill: { color: SURF }, line: { color: "E2DED2", width: 1 }, rectRadius: 0.06,
    });
    s.addShape(pptx.ShapeType.rect, {
      x, y, w, h: 0.12, fill: { color: r.color }, line: { color: r.color, width: 0 },
    });
    s.addText(r.title, {
      x: x + 0.3, y: y + 0.38, w: w - 0.6, h: 0.45,
      fontFace: FONT, fontSize: 20, bold: true, color: BRAND,
    });
    s.addText(r.code, {
      x: x + 0.3, y: y + 0.83, w: w - 0.6, h: 0.3,
      fontFace: FONT, fontSize: 12, color: MUTED,
    });
    s.addText(r.lines.map((l) => ({ text: l, options: { breakLine: true, paraSpaceAfter: 8 } })), {
      x: x + 0.3, y: y + 1.35, w: w - 0.6, h: 2.8,
      fontFace: FONT, fontSize: 13, color: INK, valign: "top", lineSpacingMultiple: 1.1,
    });
  });

  s.addText("Демонстрационные записи: hr@staffbase.kz · manager@staffbase.kz · employee@staffbase.kz", {
    x: M, y: 6.5, w: W - 2 * M, h: 0.35, fontFace: FONT, fontSize: 11, color: MUTED,
  });
}

/* ================= 5. АРХИТЕКТУРА ================= */

imageSlide(
  "Архитектура приложения",
  "diagram-arch.jpg",
  "Браузер → серверные компоненты и обработчики Next.js → PostgreSQL 17 на Neon; публикация на Vercel",
  { lead: "Серверный рендеринг, один модуль доступа к базе, никаких сторонних сервисов для данных" }
);

/* ================= 6. БАЗА ДАННЫХ ================= */

imageSlide(
  "Схема базы данных",
  "diagram-er.jpg",
  "7 таблиц: employees, departments, positions, leaves, users, sessions, data_deletion_requests",
  {
    lead: "Внешние ключи, UNIQUE, CHECK-ограничения и индексы по полям поиска и фильтрации",
    maxW: 6.6,
    maxH: 4.6,
  }
);

/* ================= 7. АЛГОРИТМ ЗАЯВКИ ================= */

imageSlide(
  "Оформление заявки на отпуск",
  "diagram-flow.jpg",
  "POST /api/leaves: сессия → роль → CSRF → валидация дат → INSERT → пересчёт статуса → 303 на /leaves",
  {
    lead: "Каждая изменяющая операция проходит одну и ту же защиту guardMutation",
    maxW: 5.6,
    maxH: 4.55,
  }
);

/* ================= 8. ЭКРАНЫ ================= */

{
  const s = baseSlide("Экраны системы", {
    lead: "Интерфейс: одна вёрстка для 390, 768 и 1440 px",
  });
  const pairs = [
    ["dashboard.jpg", "Рисунок 1 – Обзор: численность, заявки, фонд оплаты труда", 0],
    ["employees.jpg", "Рисунок 2 – Сотрудники: поиск, фильтры, сортировка", 1],
  ];
  const maxH = 3.75;
  let totalW = 0;
  const fitted = pairs.map(([name]) => {
    const f = fit(name, 5.9, maxH);
    totalW += f.w;
    return f;
  });
  const gap = 0.45;
  totalW += gap;
  let x = (W - totalW) / 2;
  fitted.forEach((f, i) => {
    s.addImage({ path: f.path, x, y: 1.85, w: f.w, h: f.h });
    s.addText(pairs[i][1], {
      x: x - 0.3, y: 1.85 + f.h + 0.18, w: f.w + 0.6, h: 0.4,
      fontFace: FONT, fontSize: 11.5, color: MUTED, align: "center",
    });
    x += f.w + gap;
  });
}

/* ================= 9. БЕЗОПАСНОСТЬ ================= */

{
  const s = baseSlide("Безопасность и персональные данные", {
    lead: "Требования Закона РК «О персональных данных и их защите» № 94-V",
  });
  bullet(s, M, 1.9, 6.8, 4.7, [
    "Пароли – scrypt с солью, сравнение timingSafeEqual; открытые пароли не хранятся.",
    "Сессия – httpOnly cookie на 8 часов, в базе только SHA-256 токена, в каждой форме CSRF-токен.",
    "После 5 неудачных входов – блокировка на 15 минут.",
    "Только параметризованные SQL-запросы; CSP, X-Frame-Options и другие заголовки.",
    "Оклады и даты рождения скрыты от неадминистраторов на сервере.",
  ], { size: 15, gap: 9 });

  const x = 7.85;
  const w = 4.85;
  s.addShape(pptx.ShapeType.roundRect, {
    x, y: 1.95, w, h: 4.35, fill: { color: SURF }, line: { color: "E2DED2", width: 1 }, rectRadius: 0.06,
  });
  s.addText("Юридические экраны", {
    x: x + 0.3, y: 2.2, w: w - 0.6, h: 0.4,
    fontFace: FONT, fontSize: 15, bold: true, color: BRAND,
  });
  s.addText(
    [
      "Политика конфиденциальности",
      "Согласие на обработку данных",
      "Политика cookie и баннер",
      "Реквизиты оператора",
      "Право на удаление данных",
      "Разграничение доступа",
    ].map((t) => ({ text: t, options: { breakLine: true, paraSpaceAfter: 7 } })),
    { x: x + 0.3, y: 2.7, w: w - 0.6, h: 3.3, fontFace: FONT, fontSize: 13, color: INK, valign: "top" }
  );
}

/* ================= 10. КАЧЕСТВО ================= */

{
  const s = baseSlide("Проверка качества", {
    lead: "Lighthouse 13 на рабочем сайте, 19.11.2026",
  });

  const stats = [
    ["97", "производительность, мобильные"],
    ["99", "производительность, десктоп"],
    ["100", "SEO и доступность"],
  ];
  stats.forEach(([n, label], i) => {
    const x = M + i * 4.05;
    s.addText(n, {
      x, y: 1.9, w: 3.7, h: 1.1, fontFace: FONT, fontSize: 54, bold: true, color: BRAND,
    });
    s.addText(label, {
      x, y: 2.95, w: 3.7, h: 0.6, fontFace: FONT, fontSize: 13, color: MUTED,
    });
    s.addShape(pptx.ShapeType.rect, {
      x, y: 3.65, w: 1.0, h: 0.05, fill: { color: ACCENT }, line: { color: ACCENT, width: 0 },
    });
  });

  s.addText(
    [
      { text: "10 функциональных тестов", options: { bold: true, color: BRAND, breakLine: true, paraSpaceAfter: 4 } },
      { text: "вход и блокировка, поиск, фильтры, валидация, согласование, CSV, роли, CSRF, заголовки, cookie, удаление данных, локализация, Docker", options: { color: INK, breakLine: true, paraSpaceAfter: 12 } },
      { text: "Адаптивность 390 / 768 / 1440 px", options: { bold: true, color: BRAND, breakLine: true, paraSpaceAfter: 4 } },
      { text: "нет горизонтальной прокрутки, контраст AA, контур фокуса, ссылка «К содержанию»", options: { color: INK } },
    ],
    { x: M, y: 4.1, w: W - 2 * M, h: 2.0, fontFace: FONT, fontSize: 14, lineSpacingMultiple: 1.1 }
  );
}

/* ================= 11. ПУБЛИКАЦИЯ ================= */

{
  const s = baseSlide("Публикация и запуск", {
    lead: "Система доступна онлайн и воспроизводится локально",
  });

  const links = [
    ["Рабочий сайт", "https://staffbase.de-world.net"],
    ["Резервный адрес", "https://staffbase-qrnwngeis-dw-8bb0.vercel.app"],
    ["Исходный код", "https://github.com/DENDORoff/staffbase"],
    ["Документация", "coursework/документы – записка и презентация"],
  ];
  links.forEach(([label, value], i) => {
    const y = 1.95 + i * 0.92;
    s.addText(label, {
      x: M, y, w: 2.6, h: 0.5, fontFace: FONT, fontSize: 13, color: MUTED, valign: "middle",
    });
    s.addText(value, {
      x: M + 2.7, y, w: 5.9, h: 0.5, fontFace: FONT, fontSize: 15, color: BRAND, bold: true, valign: "middle",
    });
    s.addShape(pptx.ShapeType.rect, {
      x: M, y: y + 0.66, w: 8.55, h: 0.012, fill: { color: "E2DED2" }, line: { color: "E2DED2", width: 0 },
    });
  });

  s.addShape(pptx.ShapeType.roundRect, {
    x: 9.4, y: 1.95, w: 3.3, h: 4.3, fill: { color: BRAND }, line: { color: BRAND, width: 0 }, rectRadius: 0.06,
  });
  s.addText("Локальный запуск", {
    x: 9.7, y: 2.2, w: 2.7, h: 0.4, fontFace: FONT, fontSize: 14, bold: true, color: ACCENT,
  });
  s.addText(
    [
      "npm install",
      "npm run dev",
      "npm run build",
      "node scripts/seed.mjs",
      "",
      "docker compose up --build",
    ].map((t) => ({ text: t, options: { breakLine: true, paraSpaceAfter: 5 } })),
    {
      x: 9.7, y: 2.75, w: 2.7, h: 3.1,
      fontFace: "Courier New", fontSize: 11.5, color: WHITE, valign: "top",
    }
  );
}

/* ================= 12. ИТОГИ ================= */

{
  const s = baseSlide("Итоги и развитие", {
    lead: "Что уже работает и что войдёт в следующую версию",
  });

  const cols = [
    {
      title: "Сделано",
      color: BRAND,
      items: [
        "Полноценная система учёта: 40 сотрудников, 5 отделов, 10 должностей в учебной базе.",
        "7 таблиц с ограничениями целостности и индексами.",
        "Три роли, безопасные сессии, CSRF, блокировка входов.",
        "Заявки на отпуск с согласованием онлайн.",
        "Опубликовано на staffbase.de-world.net, код в Git.",
      ],
    },
    {
      title: "Дальше",
      color: ACCENT,
      items: [
        "Электронные уведомления по заявкам.",
        "Автоматический возврат статуса после отпуска.",
        "Интеграция с 1С и кадровым документооборотом.",
        "Офлайн-режим и мобильное приложение.",
        "Импорт по почте в дополнение к табельному номеру.",
      ],
    },
  ];

  cols.forEach((c, i) => {
    const w = 5.95;
    const x = M + i * (w + 0.35);
    s.addText(c.title, {
      x, y: 1.9, w, h: 0.5, fontFace: FONT, fontSize: 20, bold: true, color: c.color,
    });
    s.addShape(pptx.ShapeType.rect, {
      x, y: 2.42, w: 1.0, h: 0.05, fill: { color: c.color }, line: { color: c.color, width: 0 },
    });
    s.addText(c.items.map((t) => ({ text: t, options: { breakLine: true, paraSpaceAfter: 9 } })), {
      x, y: 2.65, w, h: 3.8, fontFace: FONT, fontSize: 14, color: INK, valign: "top", lineSpacingMultiple: 1.1,
    });
  });
}

/* ================= 13. ФИНАЛ ================= */

{
  page += 1;
  const s = pptx.addSlide();
  s.background = { color: BRAND };
  s.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 0.22, h: H, fill: { color: ACCENT }, line: { color: ACCENT, width: 0 },
  });
  s.addText("Спасибо за внимание", {
    x: 1.0, y: 1.9, w: 11, h: 1.0, fontFace: FONT, fontSize: 44, bold: true, color: WHITE,
  });
  s.addShape(pptx.ShapeType.rect, {
    x: 1.05, y: 3.0, w: 2.0, h: 0.06, fill: { color: ACCENT }, line: { color: ACCENT, width: 0 },
  });
  s.addText("Вопросы и демонстрация системы", {
    x: 1.0, y: 3.25, w: 11, h: 0.5, fontFace: FONT, fontSize: 20, color: "E9E4D8",
  });
  s.addText(
    [
      { text: "staffbase.de-world.net", options: { fontSize: 16, color: WHITE, bold: true, breakLine: true } },
      { text: "github.com/DENDORoff/staffbase", options: { fontSize: 14, color: "A9B7C0", breakLine: true } },
      { text: "Колот Денис Дмитриевич · ПО-314 · ВКЭиК, Павлодар, 2026", options: { fontSize: 13, color: "A9B7C0" } },
    ],
    { x: 1.0, y: 5.0, w: 11, h: 1.2, fontFace: FONT, lineSpacingMultiple: 1.3 }
  );
}

await pptx.writeFile({ fileName: outFile });
console.log("Готово:", outFile);
