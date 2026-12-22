// HTML renderer: inline styles only, works in chat bubbles, email, webviews.
import { resolveTheme } from "./themes.js";
import { COLOR_HEX, FONT_STACKS } from "./aliases.js";

export function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function shade(hex, mode) {
  const n = parseInt(hex.slice(1), 16);
  let [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  if (mode === "dark") { r = Math.round(r * 0.72); g = Math.round(g * 0.72); b = Math.round(b * 0.72); }
  if (mode === "light") { r = Math.round(r + (255 - r) * 0.45); g = Math.round(g + (255 - g) * 0.45); b = Math.round(b + (255 - b) * 0.45); }
  return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
}

export function styleCss(style, theme) {
  const css = [];
  const first = style.colors && style.colors[0];
  if (style.gradientPair) {
    const [a, b] = style.gradientPair.map((c) => COLOR_HEX[c]);
    css.push(`background:linear-gradient(90deg,${a},${b})`, "-webkit-background-clip:text", "background-clip:text", "color:transparent", "font-weight:800");
  } else if (style.effects && style.effects.includes("gradient")) {
    css.push(`background:${theme.gradient}`, "-webkit-background-clip:text", "background-clip:text", "color:transparent", "font-weight:800");
  } else if (style.effects && style.effects.includes("rainbow")) {
    css.push("background:linear-gradient(90deg,#ef4444,#f59e0b,#22c55e,#3b82f6,#a855f7)", "-webkit-background-clip:text", "background-clip:text", "color:transparent", "font-weight:800");
  } else if (first) {
    const hex = first.color === "primary" ? theme.primary : COLOR_HEX[first.color];
    css.push(`color:${first.shade ? shade(hex, first.shade) : hex}`, "font-weight:700");
  }
  if (style.bg) css.push(`background:${shade(COLOR_HEX[style.bg], "light")}55`, "border-radius:4px", "padding:0 4px");
  if (style.effects && style.effects.includes("bg-gradient")) {
    css.push(`background:${theme.gradient}`, "color:#fff", "border-radius:6px", "padding:1px 8px", "font-weight:800");
  }
  if (style.font) css.push(`font-family:${FONT_STACKS[style.font]}`);
  if (style.size) css.push(`font-size:${theme.sizes[style.size]}px`);
  if (style.effects) {
    if (style.effects.includes("shadow")) css.push("text-shadow:0 2px 6px rgba(0,0,0,.25)");
    if (style.effects.includes("glow")) css.push(`text-shadow:0 0 10px ${theme.primary}`);
    if (style.effects.includes("bold")) css.push("font-weight:800");
    if (style.effects.includes("italic")) css.push("font-style:italic");
    if (style.effects.includes("underline")) css.push("text-decoration:underline");
  }
  return css.join(";");
}

function inlineHtml(nodes, theme) {
  return nodes.map((n) => {
    switch (n.type) {
      case "text": return esc(n.text).replace(/\n/g, "<br>");
      case "variable": return `<span style="color:#dc2626;background:#fef2f2;border:1px dashed #fca5a5;border-radius:4px;padding:0 4px">{{${esc(n.name)}}}</span>`;
      case "bold": return `<strong>${inlineHtml(n.children, theme)}</strong>`;
      case "italic": return `<em>${inlineHtml(n.children, theme)}</em>`;
      case "strike": return `<s>${inlineHtml(n.children, theme)}</s>`;
      case "highlight": return `<mark style="background:#fde68a;border-radius:3px;padding:0 3px">${inlineHtml(n.children, theme)}</mark>`;
      case "styled": return `<span style="${styleCss(n.style, theme)}">${inlineHtml(n.children, theme)}</span>`;
      case "code": return `<code style="font-family:${FONT_STACKS.mono};background:${theme.soft};border:1px dashed ${theme.primary};border-radius:8px;padding:2px 10px;font-weight:800;letter-spacing:.06em">${esc(n.text)}</code>`;
      case "link": return `<a href="${esc(n.url)}" style="color:${theme.primary};font-weight:700">${esc(n.text)}</a>`;
      case "button": {
        const href = n.url.startsWith("postback:") ? "#" : n.url;
        const data = n.url.startsWith("postback:") ? ` data-postback="${esc(n.url.slice(9))}"` : "";
        return `<a href="${esc(href)}"${data} style="display:inline-block;background:${theme.gradient};color:#fff;font-weight:800;text-decoration:none;border-radius:999px;padding:9px 22px;margin:4px 4px 4px 0">${esc(n.label)}</a>`;
      }
      default: return inlineHtml(n.children || [], theme);
    }
  }).join("");
}

const CALLOUT = {
  warn: ["⚠️", "#f59e0b", "rgba(245,158,11,.14)"],
  note: ["⚠️", "#f59e0b", "rgba(245,158,11,.14)"],
  success: ["✅", "#22c55e", "rgba(34,197,94,.14)"],
  danger: ["🚨", "#ef4444", "rgba(239,68,68,.14)"],
  tip: ["💡", "#a855f7", "rgba(168,85,247,.12)"],
};

export function renderHtml(doc, options = {}) {
  const theme = resolveTheme(options.theme || doc.meta.theme, options.scale || doc.meta.scale, options.customTheme);
  const bodyFont = FONT_STACKS[doc.meta.font] || FONT_STACKS.sans;
  const titleFont = FONT_STACKS[doc.meta.titleFont] || bodyFont;
  const gap = theme.spacing.paragraph;
  const lh = theme.spacing.lineHeight.toFixed(2);
  const article = /文章|article|記事|기사/.test(doc.meta.layout || "");

  const block = (node) => {
    const inner = (kids) => (kids || []).map(block).join("");
    const inl = (kids) => inlineHtml(kids || [], theme);
    switch (node.type) {
      case "comment": return "";
      case "paragraph":
        return `<p style="margin:0 0 ${gap}px;${article ? "text-indent:2em;text-align:justify;" : ""}">${inl(node.children)}</p>`;
      case "heading": {
        const size = node.level === 1 ? theme.sizes.title : node.level === 2 ? theme.sizes.xlarge : theme.sizes.large;
        return `<div style="font-family:${titleFont};font-size:${size}px;font-weight:900;line-height:1.3;margin:0 0 ${gap}px;background:${theme.gradient};-webkit-background-clip:text;background-clip:text;color:transparent">${inl(node.children)}</div>`;
      }
      case "divider":
        if (node.kind === "dots") return `<div style="text-align:center;letter-spacing:.6em;color:${theme.primary};margin:${gap}px 0">●●●</div>`;
        if (node.kind === "section") return `<hr style="border:0;height:4px;border-radius:2px;background:${theme.gradient};margin:${gap}px 0">`;
        if (node.kind === "wave") return `<div style="text-align:center;color:${theme.accent};margin:${gap}px 0">〜〜〜〜〜</div>`;
        return `<hr style="border:0;height:2px;border-radius:1px;background:${theme.gradient};opacity:.7;margin:${gap}px 0">`;
      case "announcement":
        return `<div style="background:${theme.soft};border:1px solid ${theme.primary}33;border-radius:14px;padding:12px 16px;margin:0 0 ${gap}px;font-weight:800">${node.block ? inner(node.children) : "📣 " + inl(node.children)}</div>`;
      case "offer":
        return `<div style="background:${theme.soft};color:${theme.primary};border-radius:14px;padding:12px 16px;margin:0 0 ${gap}px;font-weight:800">${node.block ? inner(node.children) : "🎁 " + inl(node.children)}</div>`;
      case "alert":
      case "danger": {
        const [icon, color, bg] = CALLOUT[node.type === "danger" ? "danger" : "warn"];
        return `<div style="background:${bg};border-inline-start:4px solid ${color};border-radius:10px;padding:10px 14px;margin:0 0 ${gap}px">${icon} ${node.block ? inner(node.children) : inl(node.children)}</div>`;
      }
      case "callout": {
        const [icon, color, bg] = CALLOUT[node.kind] || CALLOUT.note;
        return `<div style="background:${bg};border-inline-start:4px solid ${color};border-radius:10px;padding:10px 14px;margin:0 0 ${gap}px">${icon} ${node.title ? `<strong>${esc(node.title)}</strong> ` : ""}${node.block ? inner(node.children) : inl(node.children)}</div>`;
      }
      case "pull-quote":
      case "quote-card":
        return `<blockquote style="margin:0 0 ${gap}px;padding:6px 0 6px 16px;border-inline-start:4px solid ${theme.primary};font-size:${theme.sizes.large}px;font-weight:700;line-height:1.5">${node.block ? inner(node.children) : inl(node.children)}</blockquote>`;
      case "quote":
        return `<blockquote style="margin:0 0 ${gap}px;padding-inline-start:14px;border-inline-start:3px solid #d1d5db;color:#4b5563">${inl(node.children)}</blockquote>`;
      case "kv": {
        const pct = node.concept === "progress" && node.children[0] ? parseInt(node.children[0].text) : NaN;
        const bar = Number.isFinite(pct)
          ? `<div style="flex:1;background:#e5e7eb;border-radius:999px;height:10px;overflow:hidden"><div style="width:${Math.min(100, pct)}%;height:100%;background:${theme.gradient}"></div></div><strong>${pct}%</strong>`
          : `<span style="flex:1">${inl(node.children)}</span>`;
        return `<div style="display:flex;gap:10px;align-items:center;padding:3px 0"><span style="flex:0 0 110px;color:#6b7280">${node.emoji} ${esc(node.label)}</span>${bar}</div>`;
      }
      case "price":
        return priceRow(node, theme);
      case "price-table":
        return `<div style="border:1px solid ${theme.primary}33;border-radius:14px;padding:10px 16px;margin:0 0 ${gap}px;background:${theme.soft}">${node.rows.map((r) => priceRow(r, theme)).join("")}</div>`;
      case "side-by-side":
        return `<div style="display:flex;gap:10px;margin:0 0 ${gap}px;flex-wrap:wrap">${node.cells.map((c) => `<div style="flex:1;min-width:140px;background:${theme.soft};border-radius:12px;padding:10px 14px;text-align:center;font-weight:700">${inl(c)}</div>`).join("")}</div>`;
      case "columns":
        return `<div style="display:flex;gap:16px;margin:0 0 ${gap}px;flex-wrap:wrap">${node.columns.map((c) => `<div style="flex:1;min-width:180px">${inner(c)}</div>`).join("")}</div>`;
      case "card":
        return `<div style="border:1px solid #e5e7eb;border-radius:16px;padding:14px 18px;margin:0 0 ${gap}px;box-shadow:0 4px 16px rgba(0,0,0,.06)">${node.title ? `<div style="font-weight:900;margin-bottom:6px">${esc(node.title)}</div>` : ""}${inner(node.children)}</div>`;
      case "fold":
        return `<details style="border:1px solid #e5e7eb;border-radius:12px;padding:10px 14px;margin:0 0 ${gap}px"><summary style="cursor:pointer;font-weight:800">${node.title ? esc(node.title) : node.children ? inl(node.children) : "…"}</summary>${node.block ? `<div style="margin-top:8px">${inner(node.children)}</div>` : ""}</details>`;
      case "timeline":
        return `<div style="border-inline-start:3px solid ${theme.primary}55;padding-inline-start:18px;margin:0 0 ${gap}px">${inner(node.children)}</div>`;
      case "vertical":
        return `<div style="writing-mode:vertical-rl;text-orientation:upright;background:${theme.soft};border-radius:16px;padding:20px 14px;margin:0 0 ${gap}px;max-height:340px;font-family:${FONT_STACKS.serif}">${inner(node.children)}</div>`;
      case "center":
        return `<div style="text-align:center;margin:0 0 ${gap}px">${node.block ? inner(node.children) : inl(node.children)}</div>`;
      case "styled-paragraph": {
        if (node.style === "inline-style") return `<p style="margin:0 0 ${gap}px;${styleCss(node.inlineStyle, theme)}">${inl(node.children)}</p>`;
        if (node.style === "center") return `<p style="text-align:center;margin:0 0 ${gap}px">${inl(node.children)}</p>`;
        if (node.style === "right") return `<p style="text-align:end;margin:0 0 ${gap}px">${inl(node.children)}</p>`;
        if (node.style === "lead") return `<p style="font-size:${theme.sizes.large}px;line-height:1.75;margin:0 0 ${gap}px">${inl(node.children)}</p>`;
        if (node.style === "dropcap") {
          const text = node.children.map((c) => c.text || "").join("");
          const first = [...text][0] || "";
          const rest = text.slice(first.length);
          return `<p style="margin:0 0 ${gap}px"><span style="float:inline-start;font-size:${theme.sizes.title}px;line-height:1;font-weight:900;color:${theme.primary};padding-inline-end:8px;font-family:${FONT_STACKS.serif}">${esc(first)}</span>${esc(rest)}</p>`;
        }
        if (FONT_STACKS[node.style]) return `<p style="font-family:${FONT_STACKS[node.style]};margin:0 0 ${gap}px">${inl(node.children)}</p>`;
        return `<p style="margin:0 0 ${gap}px">${inl(node.children)}</p>`;
      }
      case "styled-block":
        return `<div style="margin:0 0 ${gap}px;${styleCss(node.style, theme)}">${inner(node.children)}</div>`;
      case "font-block":
        return `<div style="font-family:${FONT_STACKS[node.font]};margin:0 0 ${gap}px">${inner(node.children)}</div>`;
      case "small-note":
        return `<p style="font-size:${theme.sizes.small}px;color:#9ca3af;margin:0 0 ${gap}px">${inl(node.children)}</p>`;
      case "list":
        return `<${node.ordered ? "ol" : "ul"} style="margin:0 0 ${gap}px;padding-inline-start:22px">${node.items.map((it) => `<li>${it.checked === null ? "" : it.checked ? "☑ " : "☐ "}${inl(it.children)}</li>`).join("")}</${node.ordered ? "ol" : "ul"}>`;
      case "question":
        return `<p style="margin:0 0 4px;font-weight:800">❓ ${inl(node.children)}</p>`;
      case "answer":
        return `<p style="margin:0 0 ${gap}px;padding-inline-start:22px">💬 ${inl(node.children)}</p>`;
      case "faq":
        return `<div style="margin:0 0 ${gap}px">${inner(node.children)}</div>`;
      case "recommend":
        return `<div style="background:${theme.soft};border:1px solid ${theme.accent}55;border-radius:14px;padding:12px 16px;margin:0 0 ${gap}px">⭐ ${node.block ? inner(node.children) : inl(node.children)}</div>`;
      case "field":
        return `<div style="display:flex;gap:10px;padding:4px 0"><span style="flex:0 0 110px;color:#6b7280">${esc(node.label)}</span><span style="flex:1;border-bottom:1px dashed #9ca3af;min-height:1.4em">${esc(node.value)}</span></div>`;
      case "form":
        return `<div style="border:1px solid #e5e7eb;border-radius:14px;padding:12px 16px;margin:0 0 ${gap}px">${node.fields.map((f) => block({ type: "field", ...f })).join("")}</div>`;
      case "whisper":
        return `<p style="font-size:${theme.sizes.small}px;font-style:italic;color:#9ca3af;margin:0 0 ${gap}px">🤫 ${node.block ? inner(node.children) : inl(node.children)}</p>`;
      case "link-card":
        return `<a href="${esc(node.url || "#")}" style="display:block;border:1px solid #e5e7eb;border-radius:12px;padding:12px 16px;margin:0 0 ${gap}px;text-decoration:none;color:${theme.text}">🔗 <strong>${esc(node.label)}</strong>${node.url ? `<div style="font-size:${theme.sizes.small}px;color:${theme.primary}">${esc(node.url)}</div>` : ""}</a>`;
      case "link-list":
        return `<div style="margin:0 0 ${gap}px">${inner(node.children)}</div>`;
      case "dialogue":
        return `<div style="background:#f3f4f6;border-radius:16px 16px 16px 4px;padding:10px 14px;margin:0 0 ${gap}px;max-width:88%">💬 ${node.block ? inner(node.children) : inl(node.children)}</div>`;
      case "history":
        return `<p style="color:#6b7280;margin:0 0 ${gap}px">↩️ ${node.block ? inner(node.children) : inl(node.children)}</p>`;
      case "star":
        return `<p style="font-weight:800;color:${theme.primary};margin:0 0 ${gap}px">★ ${inl(node.children)}</p>`;
      case "signoff":
        return `<p style="text-align:end;color:#6b7280;margin:0 0 ${gap}px">— ${inl(node.children)}</p>`;
      case "spoiler":
        return `<details style="margin:0 0 ${gap}px"><summary style="cursor:pointer;color:#6b7280">👀</summary>${inl(node.children)}</details>`;
      case "continued":
        return `<p style="color:#9ca3af;margin:0 0 ${gap}px">${inl(node.children)} …</p>`;
      case "tags":
        return `<p style="margin:0 0 ${gap}px">${node.tags.map((t) => `<span style="background:${theme.soft};color:${theme.primary};border-radius:999px;padding:2px 12px;margin-inline-end:6px;font-size:${theme.sizes.small}px;font-weight:700">#${esc(t)}</span>`).join("")}</p>`;
      case "code-block":
        return `<pre style="font-family:${FONT_STACKS.mono};background:#111827;color:#e5e7eb;border-radius:12px;padding:14px;overflow:auto;margin:0 0 ${gap}px">${esc(node.text)}</pre>`;
      default:
        return node.children ? `<div style="margin:0 0 ${gap}px">${node.block ? inner(node.children) : inl(node.children)}</div>` : "";
    }
  };

  const body = doc.children.map(block).join("");
  return `<div dir="${doc.meta.dir}" lang="${esc(doc.meta.lang)}" style="font-family:${bodyFont};font-size:${theme.base}px;line-height:${lh};color:${theme.text};max-width:640px">${body}</div>`;
}

function priceRow(node, theme) {
  const amount = node.amount
    ? `${node.original ? `<s style="color:#9ca3af;margin-inline-end:8px">${esc(node.original)}</s>` : ""}<strong style="color:${theme.primary};font-variant-numeric:tabular-nums">${esc(node.amount)}</strong>`
    : "";
  return `<div style="display:flex;justify-content:space-between;gap:14px;padding:4px 0"><span>💰 ${esc(node.label)}</span><span>${amount}</span></div>`;
}
