// Inline parsing: **bold**, *italic*, ==style:text==, ==highlight==,
// ``code``, [button:label](url|postback:x), [text](url), {{variable}}, ~~strike~~
import { colorMap, fontMap, sizeMap, effectMap, buttonSet, lookup, VAR_ALIASES } from "./aliases.js";

const TOKEN_SRC = "(\\{\\{[^}]+\\}\\})|(==.+?==)|(\\*\\*.+?\\*\\*)|(~~.+?~~)|(\\*[^*\\n]+?\\*)|(``.+?``)|(`[^`\\n]+?`)|\\[([^\\]]+)\\]\\(([^)\\s]+)\\)";

export function parseStyleSpec(spec) {
  // "紅+明體+特大" | "bg:黃" | "紫>粉" | "漸層" | "bg漸層"
  const style = { colors: [], font: null, size: null, effects: [], bg: null, gradientPair: null };
  const parts = String(spec).split("+").map((s) => s.trim()).filter(Boolean);
  for (let part of parts) {
    if (part.toLowerCase().startsWith("bg:") || part.startsWith("底:")) {
      const c = lookup(colorMap, part.slice(3));
      if (c) style.bg = c;
      continue;
    }
    if (/^(bg漸層|bg渐变|bg-gradient)$/i.test(part)) { style.effects.push("bg-gradient"); continue; }
    if (part.includes(">")) {
      const [a, b] = part.split(">").map((s) => lookup(colorMap, s.trim()));
      if (a && b) { style.gradientPair = [a, b]; continue; }
    }
    // shade prefixes: 深紅 / 淺粉 / 淡粉 / dark-red / light-pink and localized variants
    let shade = null;
    let rest = part;
    const shadeMatch = part.match(/^(深|淺|浅|淡|濃い|薄い|진한|연한|dark-|light-|sombre |clair |dunkel|hell|oscuro |claro |scuro |chiaro |σκούρο |ανοιχτό |غامق |فاتح |כהה |בהיר |تیره |روشن |koyu |açık |گہرا |ہلکا |iliyokolea |nyepesi |mai duhu |mai haske |dídú |fífẹ́ |ጠቆር ያለ |ቀላል )\s*(.+)$/);
    if (shadeMatch) {
      shade = /深|濃|진한|dark|sombre|dunkel|oscuro|scuro|σκούρο|غامق|כהה|تیره|koyu|گہرا|iliyokolea|duhu|dídú|ጠቆር/.test(shadeMatch[1]) ? "dark" : "light";
      rest = shadeMatch[2];
    }
    const color = lookup(colorMap, rest);
    if (color) { style.colors.push({ color, shade }); continue; }
    const font = lookup(fontMap, part);
    if (font) { style.font = font; continue; }
    const size = lookup(sizeMap, part);
    if (size) { style.size = size; continue; }
    const effect = lookup(effectMap, part);
    if (effect) { style.effects.push(effect); continue; }
    if (/^(主色|primary|テーマ色|주색|màu chính|สีหลัก|warna utama|color principal|couleur principale|hauptfarbe|اللون الرئيسي|צבע ראשי|رنگ اصلی|ana renk|مرکزی رنگ)$/i.test(part)) {
      style.colors.push({ color: "primary", shade: null }); continue;
    }
    if (/^(成功|success|성공|thành công|สำเร็จ|berhasil|éxito|succès|erfolg|نجاح|הצלחה|موفقیت|başarı|کامیابی|mafanikio|nasara|àṣeyọrí|ስኬት)$/i.test(part)) {
      style.colors.push({ color: "green", shade: null }); continue;
    }
    if (/^(警告|warn|주의|cảnh báo|เตือน|peringatan|aviso|alerte|warnung|تحذير|אזהרה|هشدار|uyarı|تنبیہ|tahadhari|gargadi|ìkìlọ̀|ማስጠንቅቂያ)$/i.test(part)) {
      style.colors.push({ color: "gold", shade: null }); continue;
    }
    if (/^(危險|危险|danger|위험|nguy hiểm|อันตราย|bahaya|peligro|gefahr|خطر|סכנה|خطر|tehlike|خطرہ|hatari|haɗari|ewu|አደጋ)$/i.test(part)) {
      style.colors.push({ color: "red", shade: null }); continue;
    }
    style.unknown = [...(style.unknown || []), part];
  }
  return style;
}

export function parseInline(text, ctx = {}) {
  const vars = ctx.vars || {};
  const warnings = ctx.warnings || [];
  const nodes = [];
  let last = 0;
  let m;
  const TOKEN = new RegExp(TOKEN_SRC, "g"); // per-call: recursion must not share lastIndex
  const pushText = (t) => { if (t) nodes.push({ type: "text", text: t }); };
  while ((m = TOKEN.exec(text)) !== null) {
    pushText(text.slice(last, m.index));
    const [full, variable, styled, bold, strike, italic, code2, code1, linkText, linkUrl] = m;
    if (variable) {
      const rawName = variable.slice(2, -2).trim();
      const key = VAR_ALIASES[rawName] || rawName;
      if (Object.prototype.hasOwnProperty.call(vars, key)) {
        nodes.push({ type: "text", text: String(vars[key]) });
      } else if (Object.prototype.hasOwnProperty.call(vars, rawName)) {
        nodes.push({ type: "text", text: String(vars[rawName]) });
      } else {
        warnings.push({ code: "unresolved-variable", variable: rawName, key });
        nodes.push({ type: "variable", name: rawName, key, unresolved: true });
      }
    } else if (styled) {
      const inner = styled.slice(2, -2);
      const colon = inner.indexOf(":");
      const colonFull = inner.indexOf("：");
      const idx = colon === -1 ? colonFull : (colonFull === -1 ? colon : Math.min(colon, colonFull));
      if (idx > 0 && idx <= 40) {
        const spec = inner.slice(0, idx);
        const style = parseStyleSpec(spec);
        if (!style.unknown || style.unknown.length === 0) {
          nodes.push({ type: "styled", style, children: parseInline(inner.slice(idx + 1), ctx) });
        } else {
          nodes.push({ type: "highlight", children: parseInline(inner, ctx) });
        }
      } else {
        nodes.push({ type: "highlight", children: parseInline(inner, ctx) });
      }
    } else if (bold) {
      nodes.push({ type: "bold", children: parseInline(bold.slice(2, -2), ctx) });
    } else if (strike) {
      nodes.push({ type: "strike", children: parseInline(strike.slice(2, -2), ctx) });
    } else if (italic) {
      nodes.push({ type: "italic", children: parseInline(italic.slice(1, -1), ctx) });
    } else if (code2 || code1) {
      const raw = code2 ? code2.slice(2, -2) : code1.slice(1, -1);
      nodes.push({ type: "code", text: raw.trim() });
    } else if (linkText !== undefined) {
      const colonIdx = Math.max(linkText.indexOf(":"), linkText.indexOf("："));
      const maybeButton = colonIdx > 0 ? linkText.slice(0, colonIdx).trim().toLowerCase() : "";
      if (buttonSet.has(maybeButton)) {
        nodes.push({ type: "button", label: linkText.slice(colonIdx + 1).trim(), url: linkUrl });
      } else {
        nodes.push({ type: "link", text: linkText, url: linkUrl });
      }
    }
    last = m.index + full.length;
  }
  pushText(text.slice(last));
  return nodes;
}

export function inlinePlain(nodes) {
  return nodes.map((n) => {
    switch (n.type) {
      case "text": return n.text;
      case "variable": return `{{${n.name}}}`;
      case "code": return n.text;
      case "button": return `【${n.label}】${n.url.startsWith("postback:") ? "" : " " + n.url}`;
      case "link": return `${n.text} ${n.url}`;
      default: return inlinePlain(n.children || []);
    }
  }).join("");
}
