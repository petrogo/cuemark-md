// CueMark parser: source text -> AST.
// Rule: symbol family decides function; 2 repeats = one paragraph, 3 = a block.
import { directiveMap, blockMap, kvMap, lookup, fontMap, RTL_LANGS } from "./aliases.js";
import { parseInline, parseStyleSpec } from "./inline.js";

const FENCE_BLOCKS = {
  "@@@": "announcement", "%%%": "offer", "$$$": "price-table", "&&&": "columns",
  ">>>": "quote-card", "!!!": "danger", "???": "faq", "+++": "fold",
  "^^^": "recommend", "___": "form", "///": "comment", "(((": "whisper",
  "[[[": "link-list", '"""': "dialogue", "<<<": "history",
};

const PARA_PREFIX = [
  ["@@", "announcement"], ["%%", "offer"], ["$$", "price"], ["&&", "side-by-side"],
  [">>", "pull-quote"], ["!!", "alert"], ["??", "question"], ["++", "fold"],
  ["^^", "recommend"], ["__", "field"], ["//", "comment"], ["((", "whisper"],
  ["[[", "link-card"], ['""', "dialogue"], ["<<", "history"],
  ["**", "star"], ["--", "signoff"], ["||", "spoiler"], ["..", "continued"], [";;", "tags"],
];

export function detectLang(text) {
  if (/[\u0590-\u05FF]/.test(text)) return "he";
  if (/[\u0600-\u06FF]/.test(text)) return "ar";
  if (/[\u0E00-\u0E7F]/.test(text)) return "th";
  if (/[\u1200-\u137F]/.test(text)) return "am";
  if (/[\u3040-\u30FF]/.test(text)) return "ja";
  if (/[\uAC00-\uD7AF]/.test(text)) return "ko";
  if (/[\u4E00-\u9FFF]/.test(text)) return "zh-TW";
  if (/[\u0370-\u03FF]/.test(text)) return "el";
  return "en";
}

export function parse(source, options = {}) {
  const ctx = { vars: options.vars || {}, warnings: [] };
  const meta = {
    theme: options.theme || null, scale: options.scale || null,
    font: options.font || null, titleFont: options.titleFont || null,
    lang: options.lang || null, layout: null, spacing: null,
  };
  const lines = String(source).replace(/\r\n?/g, "\n").split("\n");
  const children = parseLines(lines, ctx, meta, true);
  if (!meta.lang) meta.lang = detectLang(source);
  meta.dir = RTL_LANGS.has(meta.lang) ? "rtl" : "ltr";
  return { type: "document", meta, children, warnings: ctx.warnings };
}

function parseLines(lines, ctx, meta, topLevel = false) {
  const nodes = [];
  let i = 0;
  let para = [];
  const flushPara = () => {
    if (para.length) {
      nodes.push({ type: "paragraph", children: parseInline(para.join("\n"), ctx) });
      para = [];
    }
  };

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line) { flushPara(); i++; continue; }

    // Directives: @主題 玫瑰 / @theme rose (only meaningful at top, accepted anywhere)
    const dirMatch = line.match(/^@([^\s:：]+)\s*[:：]?\s+(.+)$/);
    if (dirMatch && topLevel) {
      const key = lookup(directiveMap, dirMatch[1]);
      if (key) {
        flushPara();
        const value = dirMatch[2].trim();
        if (key === "theme") meta.theme = value;
        else if (key === "scale") meta.scale = value;
        else if (key === "font") meta.font = lookup(fontMap, value) || value;
        else if (key === "title-font") meta.titleFont = lookup(fontMap, value) || value;
        else if (key === "lang") meta.lang = value;
        else if (key === "layout") meta.layout = value;
        else if (key === "spacing") meta.spacing = value;
        i++; continue;
      }
    }

    // Fenced symbol blocks: @@@ ... @@@
    if (FENCE_BLOCKS[line]) {
      flushPara();
      const fence = line;
      const inner = [];
      i++;
      while (i < lines.length && lines[i].trim() !== fence) { inner.push(lines[i]); i++; }
      i++; // closing fence (or EOF)
      nodes.push(makeBlock(FENCE_BLOCKS[fence], inner, ctx, meta));
      continue;
    }

    // Code fence
    if (line.startsWith("```")) {
      flushPara();
      const inner = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) { inner.push(lines[i]); i++; }
      i++;
      nodes.push({ type: "code-block", text: inner.join("\n") });
      continue;
    }

    // Named blocks: :::兩欄 / :::columns / :::摺疊 標題
    const blockMatch = line.match(/^:::\s*([^\s]+)?\s*(.*)$/);
    if (blockMatch && blockMatch[1]) {
      const kind = lookup(blockMap, blockMatch[1]) || lookup(fontMap, blockMatch[1]);
      if (kind) {
        flushPara();
        const title = blockMatch[2] || null;
        const inner = [];
        i++;
        let depth = 1;
        while (i < lines.length) {
          const t = lines[i].trim();
          if (/^:::\s*\S+/.test(t)) depth++;
          else if (t === ":::") { depth--; if (depth === 0) break; }
          inner.push(lines[i]); i++;
        }
        i++;
        nodes.push(makeNamedBlock(kind, title, inner, ctx, meta));
        continue;
      }
    }

    // Whole-block color: ===紅 ... ===
    const colorBlock = line.match(/^===\s*(\S+)$/);
    if (colorBlock && colorBlock[1]) {
      const style = parseStyleSpec(colorBlock[1]);
      if (!style.unknown) {
        flushPara();
        const inner = [];
        i++;
        while (i < lines.length && lines[i].trim() !== "===") { inner.push(lines[i]); i++; }
        i++;
        nodes.push({ type: "styled-block", style, children: parseLines(inner, ctx, meta) });
        continue;
      }
    }

    // Headings
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      flushPara();
      nodes.push({ type: "heading", level: heading[1].length, children: parseInline(heading[2], ctx) });
      i++; continue;
    }

    // Dividers
    if (/^(-{3,}|\*{3,}|={3,}|~{3,})$/.test(line)) {
      flushPara();
      const kind = line[0] === "-" ? "gradient" : line[0] === "*" ? "dots" : line[0] === "=" ? "section" : "wave";
      nodes.push({ type: "divider", kind });
      i++; continue;
    }

    // Lists (group consecutive)
    if (/^[-*]\s+/.test(line) || /^\d+[.)]\s+/.test(line)) {
      flushPara();
      const ordered = /^\d/.test(line);
      const items = [];
      while (i < lines.length) {
        const t = lines[i].trim();
        const m = t.match(/^(?:[-*]|\d+[.)])\s+(.*)$/);
        if (!m) break;
        let text = m[1];
        let checked = null;
        const check = text.match(/^\[([ xX])\]\s*(.*)$/);
        if (check) { checked = check[1].toLowerCase() === "x"; text = check[2]; }
        items.push({ checked, children: parseInline(text, ctx) });
        i++;
      }
      nodes.push({ type: "list", ordered, items });
      continue;
    }

    // Small note: -# text
    if (line.startsWith("-#")) {
      flushPara();
      nodes.push({ type: "small-note", children: parseInline(line.slice(2).trim(), ctx) });
      i++; continue;
    }

    // Paragraph styles: ::置中 text / ::center / ::明體 text
    const paraStyle = line.match(/^::\s*([^\s]+)\s*(.*)$/);
    if (paraStyle) {
      const kind = lookup(blockMap, paraStyle[1]) || lookup(fontMap, paraStyle[1]);
      if (kind && paraStyle[2]) {
        flushPara();
        nodes.push({ type: "styled-paragraph", style: kind, children: parseInline(paraStyle[2], ctx) });
        i++; continue;
      }
    }

    // Whole-paragraph color: ==紅 text
    const paraColor = line.match(/^==([^\s:=+]+(?:\+[^\s:=+]+)*)\s+(.+)$/);
    if (paraColor) {
      const style = parseStyleSpec(paraColor[1]);
      if (!style.unknown) {
        flushPara();
        nodes.push({ type: "styled-paragraph", style: "inline-style", inlineStyle: style, children: parseInline(paraColor[2], ctx) });
        i++; continue;
      }
    }

    // Symbol paragraph prefixes (2 repeats)
    let matched = false;
    for (const [prefix, kind] of PARA_PREFIX) {
      if (line.startsWith(prefix + " ") || line === prefix) {
        flushPara();
        const text = line.slice(prefix.length).trim();
        nodes.push(makeParaNode(kind, text, ctx));
        i++; matched = true; break;
      }
    }
    if (matched) continue;

    // Single > quote
    if (line.startsWith("> ")) {
      flushPara();
      nodes.push({ type: "quote", children: parseInline(line.slice(2), ctx) });
      i++; continue;
    }

    // Semantic KV / callout lines: 時間: ... / 注意: ... / note: ...
    const kv = line.match(/^([^:：\s]{1,24}(?:\s[^:：]{0,16})?)[:：]\s*(.+)$/);
    if (kv) {
      const keyWord = kv[1].trim();
      const callout = lookup(blockMap, keyWord);
      if (callout === "warn" || callout === "note" || callout === "success" || callout === "danger" || callout === "tip") {
        flushPara();
        nodes.push({ type: "callout", kind: callout, children: parseInline(kv[2], ctx) });
        i++; continue;
      }
      const kvHit = kvMap.get(keyWord.toLowerCase());
      if (kvHit) {
        flushPara();
        nodes.push({
          type: "kv", concept: kvHit.concept, emoji: kvHit.emoji, label: keyWord,
          children: parseInline(kv[2], ctx),
        });
        i++; continue;
      }
      // Q&A pairing labels
      if (/^(問|问|q|question|質問|질문|câu hỏi|คำถาม|pertanyaan|pregunta|frage|سؤال|שאלה|پرسش|soru|سوال|swali|tambaya|ìbéèrè|ጥያቄ)$/i.test(keyWord)) {
        flushPara();
        nodes.push({ type: "question", children: parseInline(kv[2], ctx) });
        i++; continue;
      }
      if (/^(答|a|answer|回答|답변|trả lời|คำตอบ|jawaban|respuesta|réponse|antwort|جواب|תשובה|پاسخ|cevap|جواب|jibu|amsa|ìdáhùn|መልስ)$/i.test(keyWord)) {
        flushPara();
        nodes.push({ type: "answer", children: parseInline(kv[2], ctx) });
        i++; continue;
      }
    }

    // Progress: 進度: 82% handled by kv; bare percent line stays paragraph.
    para.push(line);
    i++;
  }
  flushPara();
  return nodes;
}

function makeParaNode(kind, text, ctx) {
  if (kind === "comment") return { type: "comment", text };
  if (kind === "side-by-side") {
    return { type: "side-by-side", cells: text.split("|").map((c) => parseInline(c.trim(), ctx)) };
  }
  if (kind === "price") return { type: "price", ...splitPrice(text, ctx) };
  if (kind === "tags") {
    return { type: "tags", tags: text.split(/[;；]/).map((t) => t.trim()).filter(Boolean) };
  }
  if (kind === "link-card") {
    const m = text.match(/^(.*?)\s*(https?:\/\/\S+)$/);
    return { type: "link-card", label: m ? m[1].trim() : text, url: m ? m[2] : null };
  }
  if (kind === "field") {
    const m = text.match(/^([^:：]+)[:：]\s*(.*)$/);
    return { type: "field", label: m ? m[1].trim() : text, value: m ? m[2].trim() : "" };
  }
  return { type: kind, children: parseInline(text, ctx) };
}

export function splitPrice(text, ctx) {
  // "剪髮 NT$1,000 → NT$800" | "Haircut $25" | "剪髮 800"
  const arrow = text.split(/\s*(?:→|->|➔)\s*/);
  const parseOne = (s) => {
    const m = s.match(/^(.*?)\s*((?:NT\$|HK\$|US\$|R\$|A\$|\$|€|£|¥|₩|฿|₫|₺|₪|₦|RM|Rp|TSh|ر\.س|روپے|تومان|ብር)\s?[\d.,]+|[\d.,]+\s?(?:元|円|원|€|ر\.س|روپے|تومان|ብር|₫|฿))$/);
    if (!m) return { label: s.trim(), amount: null };
    return { label: m[1].trim(), amount: m[2].trim() };
  };
  if (arrow.length === 2) {
    const from = parseOne(arrow[0]);
    const to = parseOne(arrow[1]);
    return { label: from.label || to.label, original: from.amount, amount: to.amount || arrow[1].trim(), children: parseInline(text, ctx) };
  }
  const one = parseOne(text);
  return { label: one.label, original: null, amount: one.amount, children: parseInline(text, ctx) };
}

function makeBlock(kind, inner, ctx, meta) {
  if (kind === "comment") return { type: "comment", text: inner.join("\n") };
  if (kind === "price-table") {
    return { type: "price-table", rows: inner.filter((l) => l.trim()).map((l) => splitPrice(l.trim(), ctx)) };
  }
  if (kind === "columns") {
    const cols = [[]];
    for (const l of inner) {
      if (l.trim() === "|||") cols.push([]);
      else cols[cols.length - 1].push(l);
    }
    return { type: "columns", columns: cols.map((c) => parseLines(c, ctx, meta)) };
  }
  if (kind === "form") {
    return {
      type: "form",
      fields: inner.filter((l) => l.trim()).map((l) => {
        const m = l.trim().replace(/^__\s*/, "").match(/^([^:：]+)[:：]?\s*(.*)$/);
        return { label: m ? m[1].trim() : l.trim(), value: m ? m[2].trim() : "" };
      }),
    };
  }
  return { type: kind, block: true, children: parseLines(inner, ctx, meta) };
}

function makeNamedBlock(kind, title, inner, ctx, meta) {
  if (kind === "columns") return { ...makeBlock("columns", inner, ctx, meta), title };
  if (["serif", "sans", "round", "hand", "mono"].includes(kind)) {
    return { type: "font-block", font: kind, title, children: parseLines(inner, ctx, meta) };
  }
  if (kind === "warn" || kind === "note" || kind === "success" || kind === "danger" || kind === "tip") {
    return { type: "callout", kind, block: true, title, children: parseLines(inner, ctx, meta) };
  }
  return { type: kind, block: true, title, children: parseLines(inner, ctx, meta) };
}
