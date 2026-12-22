// LINE Flex Message renderer: AST -> Flex bubble JSON.
// Colors/sizes/weights survive; fonts degrade to LINE default (Flex limitation).
import { resolveTheme } from "./themes.js";
import { inlinePlain } from "./inline.js";
import { COLOR_HEX } from "./aliases.js";

const SIZE_MAP = { xsmall: "xs", small: "sm", body: "md", large: "lg", xlarge: "xl", title: "xxl" };

function textComp(text, opts = {}) {
  return { type: "text", text: text || " ", wrap: true, ...opts };
}

function inlineToFlexText(nodes, theme) {
  // Flatten inline to a single text with the dominant style (Flex spans supported)
  const contents = [];
  const walk = (kids, style = {}) => {
    for (const n of kids || []) {
      if (n.type === "text") contents.push({ type: "span", text: n.text, ...style });
      else if (n.type === "variable") contents.push({ type: "span", text: `{{${n.name}}}`, color: "#dc2626", weight: "bold" });
      else if (n.type === "bold") walk(n.children, { ...style, weight: "bold" });
      else if (n.type === "italic") walk(n.children, { ...style, style: "italic" });
      else if (n.type === "strike") walk(n.children, { ...style, decoration: "line-through" });
      else if (n.type === "highlight") walk(n.children, { ...style, backgroundColor: "#fde68a" });
      else if (n.type === "code") contents.push({ type: "span", text: n.text, weight: "bold", color: theme.primary });
      else if (n.type === "link") contents.push({ type: "span", text: n.text, color: theme.primary, decoration: "underline" });
      else if (n.type === "styled") {
        const s = { ...style };
        const first = n.style.colors && n.style.colors[0];
        if (first) s.color = first.color === "primary" ? theme.primary : COLOR_HEX[first.color];
        if (n.style.effects && (n.style.effects.includes("gradient") || n.style.effects.includes("rainbow"))) s.color = theme.primary;
        if (n.style.size) s.size = SIZE_MAP[n.style.size];
        s.weight = "bold";
        walk(n.children, s);
      } else if (n.children) walk(n.children, style);
    }
  };
  walk(nodes);
  if (!contents.length) return textComp(" ");
  if (contents.length === 1 && !contents[0].color && !contents[0].weight) return textComp(contents[0].text);
  return { type: "text", wrap: true, contents };
}

export function renderLineFlex(doc, options = {}) {
  const theme = resolveTheme(options.theme || doc.meta.theme, options.scale || doc.meta.scale, options.customTheme);
  const body = [];
  const footerButtons = [];

  const collectButtons = (nodes) => {
    for (const n of nodes || []) {
      if (n.type === "button") {
        footerButtons.push({
          type: "button", style: "primary", color: theme.primary, height: "sm",
          action: n.url.startsWith("postback:")
            ? { type: "postback", label: n.label.slice(0, 20), data: n.url.slice(9), displayText: n.label }
            : { type: "uri", label: n.label.slice(0, 20), uri: n.url },
        });
      }
      if (n.children) collectButtons(n.children);
    }
  };
  collectButtons(doc.children);

  const push = (node) => {
    const inl = (kids) => inlineToFlexText(kids, theme);
    const inner = (kids) => (kids || []).forEach(push);
    switch (node.type) {
      case "comment": return;
      case "paragraph": {
        // Skip paragraphs that only contain buttons (they live in the footer)
        const onlyButtons = node.children.every((c) => c.type === "button" || (c.type === "text" && !c.text.trim()));
        if (!onlyButtons) body.push(inl(node.children));
        return;
      }
      case "heading":
        body.push({ ...inl(node.children), size: node.level === 1 ? "xxl" : node.level === 2 ? "xl" : "lg", weight: "bold", color: theme.primary });
        return;
      case "divider":
        body.push({ type: "separator", margin: "md", color: node.kind === "section" ? theme.primary : "#e5e7eb" });
        return;
      case "announcement":
        body.push(box(theme.soft, node.block ? collect(node.children) : [textComp("📣 " + inlinePlain(node.children), { weight: "bold" })]));
        return;
      case "offer":
        body.push(box(theme.soft, node.block ? collect(node.children) : [textComp("🎁 " + inlinePlain(node.children), { weight: "bold", color: theme.primary })]));
        return;
      case "alert":
      case "danger":
      case "callout": {
        const icon = node.type === "danger" ? "🚨" : node.kind === "success" ? "✅" : node.kind === "tip" ? "💡" : node.kind === "note" ? "⚠️" : "⚠️";
        const bg = node.type === "danger" ? "#fef2f2" : node.kind === "success" ? "#f0fdf4" : "#fffbeb";
        body.push(box(bg, node.block ? collect(node.children) : [textComp(`${icon} ${inlinePlain(node.children)}`)]));
        return;
      }
      case "pull-quote":
      case "quote-card":
      case "quote":
        body.push({ ...inl(node.children), size: "lg", weight: "bold" });
        return;
      case "kv":
        body.push({
          type: "box", layout: "horizontal", spacing: "md",
          contents: [
            textComp(`${node.emoji} ${node.label}`, { flex: 2, color: "#6b7280", size: "sm" }),
            { ...inl(node.children), flex: 5 },
          ],
        });
        return;
      case "price":
        body.push(priceBox(node, theme));
        return;
      case "price-table":
        body.push(box(theme.soft, node.rows.map((r) => priceBox(r, theme))));
        return;
      case "side-by-side":
        body.push({
          type: "box", layout: "horizontal", spacing: "md",
          contents: node.cells.map((c) => box(theme.soft, [{ ...inl(c), align: "center", weight: "bold" }])),
        });
        return;
      case "columns":
        body.push({
          type: "box", layout: "horizontal", spacing: "md",
          contents: node.columns.map((col) => ({ type: "box", layout: "vertical", flex: 1, contents: collect(col) })),
        });
        return;
      case "card":
      case "timeline":
      case "vertical":
      case "center":
      case "font-block":
      case "styled-block":
      case "faq":
      case "link-list":
        if (node.title) body.push(textComp(node.title, { weight: "bold" }));
        inner(node.children);
        return;
      case "fold":
        if (node.block) { body.push(textComp(`▸ ${node.title || ""}`, { weight: "bold" })); inner(node.children); }
        else body.push(textComp(`▸ ${inlinePlain(node.children)}`));
        return;
      case "styled-paragraph":
        body.push({
          ...inl(node.children),
          ...(node.style === "center" ? { align: "center" } : {}),
          ...(node.style === "right" ? { align: "end" } : {}),
          ...(node.style === "lead" ? { size: "lg" } : {}),
        });
        return;
      case "small-note":
        body.push({ ...inl(node.children), size: "xs", color: "#9ca3af" });
        return;
      case "list":
        node.items.forEach((it, idx) => {
          body.push(textComp(`${node.ordered ? `${idx + 1}.` : it.checked === null ? "・" : it.checked ? "☑" : "☐"} ${inlinePlain(it.children)}`));
        });
        return;
      case "question":
        body.push(textComp(`❓ ${inlinePlain(node.children)}`, { weight: "bold" }));
        return;
      case "answer":
        body.push(textComp(`💬 ${inlinePlain(node.children)}`));
        return;
      case "recommend":
        body.push(box(theme.soft, node.block ? collect(node.children) : [textComp(`⭐ ${inlinePlain(node.children)}`, { weight: "bold" })]));
        return;
      case "field":
        body.push(textComp(`${node.label}：${node.value || "＿＿＿＿"}`));
        return;
      case "form":
        node.fields.forEach((f) => body.push(textComp(`${f.label}：${f.value || "＿＿＿＿"}`)));
        return;
      case "whisper":
        body.push({ ...inl(node.children), size: "xs", color: "#9ca3af", style: "italic" });
        return;
      case "link-card":
        body.push({
          type: "box", layout: "vertical", borderWidth: "1px", borderColor: "#e5e7eb",
          cornerRadius: "md", paddingAll: "12px",
          ...(node.url ? { action: { type: "uri", uri: node.url } } : {}),
          contents: [textComp(`🔗 ${node.label}`, { weight: "bold" }), ...(node.url ? [textComp(node.url, { size: "xs", color: theme.primary })] : [])],
        });
        return;
      case "dialogue":
        body.push(box("#f3f4f6", node.block ? collect(node.children) : [textComp(`💬 ${inlinePlain(node.children)}`)]));
        return;
      case "history":
        body.push(textComp(`↩️ ${inlinePlain(node.children)}`, { color: "#6b7280" }));
        return;
      case "star":
        body.push(textComp(`★ ${inlinePlain(node.children)}`, { weight: "bold", color: theme.primary }));
        return;
      case "signoff":
        body.push(textComp(`— ${inlinePlain(node.children)}`, { align: "end", color: "#6b7280" }));
        return;
      case "spoiler":
        body.push(textComp(`👀 ${inlinePlain(node.children)}`));
        return;
      case "continued":
        body.push(textComp(`${inlinePlain(node.children)} …`, { color: "#9ca3af" }));
        return;
      case "tags":
        body.push(textComp(node.tags.map((t) => `#${t}`).join("  "), { color: theme.primary, size: "sm", weight: "bold" }));
        return;
      case "code-block":
        body.push(textComp(node.text, { size: "sm" }));
        return;
      default:
        if (node.block) inner(node.children);
        else if (node.children) body.push(inl(node.children));
    }
  };

  const collect = (nodes) => {
    const saved = body.length;
    (nodes || []).forEach(push);
    return body.splice(saved);
  };
  const box = (bg, contents) => ({
    type: "box", layout: "vertical", spacing: "sm",
    backgroundColor: bg, cornerRadius: "lg", paddingAll: "14px",
    contents: contents.length ? contents : [textComp(" ")],
  });
  const priceBox = (node, th) => ({
    type: "box", layout: "horizontal",
    contents: [
      textComp(`💰 ${node.label}`, { flex: 3 }),
      textComp(`${node.original ? node.original + " → " : ""}${node.amount || ""}`, { flex: 2, align: "end", weight: "bold", color: th.primary }),
    ],
  });

  doc.children.forEach(push);

  const bubble = {
    type: "bubble",
    body: { type: "box", layout: "vertical", spacing: "md", contents: body.length ? body : [textComp(" ")] },
  };
  if (footerButtons.length) {
    bubble.footer = { type: "box", layout: "vertical", spacing: "sm", contents: footerButtons };
  }
  return bubble;
}

export function renderLineMessage(doc, options = {}) {
  return {
    type: "flex",
    altText: options.altText || "CueMark message",
    contents: renderLineFlex(doc, options),
  };
}
