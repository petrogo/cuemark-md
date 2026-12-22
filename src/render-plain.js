// Plain-text renderer: graceful degradation with emoji semantics.
// Comments (// staff notes) are always removed.
import { inlinePlain } from "./inline.js";

const CALLOUT_ICON = { warn: "⚠️", note: "⚠️", success: "✅", danger: "🚨", tip: "💡" };

export function renderPlain(doc) {
  const out = [];
  const walk = (nodes) => nodes.forEach((n) => out.push(...nodeLines(n)));
  const nodeLines = (node) => {
    const inl = (kids) => inlinePlain(kids || []);
    const inner = (kids) => (kids || []).flatMap(nodeLines);
    switch (node.type) {
      case "comment": return [];
      case "paragraph": return [inl(node.children), ""];
      case "heading": return [`【${inl(node.children)}】`, ""];
      case "divider": return [node.kind === "dots" ? "・ ・ ・" : node.kind === "wave" ? "〜〜〜〜〜" : "━━━━━━━━━━", ""];
      case "announcement": return node.block ? ["📣", ...inner(node.children)] : [`📣 ${inl(node.children)}`, ""];
      case "offer": return node.block ? ["🎁", ...inner(node.children)] : [`🎁 ${inl(node.children)}`, ""];
      case "alert": return [`⚠️ ${inl(node.children)}`, ""];
      case "danger": return ["🚨", ...inner(node.children)];
      case "callout": return [`${CALLOUT_ICON[node.kind] || "ℹ️"} ${node.title ? node.title + " " : ""}${node.block ? "" : inl(node.children)}`, ...(node.block ? inner(node.children) : [""])];
      case "pull-quote":
      case "quote-card": return node.block ? inner(node.children) : [`❝${inl(node.children)}❞`, ""];
      case "quote": return [`「${inl(node.children)}」`, ""];
      case "kv": return [`${node.emoji} ${node.label}：${inl(node.children)}`];
      case "price": return [`💰 ${node.label}${node.original ? ` ${node.original} →` : ""}${node.amount ? " " + node.amount : ""}`];
      case "price-table": return [...node.rows.flatMap((r) => nodeLines({ type: "price", ...r })), ""];
      case "side-by-side": return [...node.cells.map((c) => `・${inl(c)}`), ""];
      case "columns": return node.columns.flatMap((c) => [...inner(c), ""]);
      case "card":
      case "timeline":
      case "vertical":
      case "center":
      case "font-block":
      case "styled-block":
      case "faq":
      case "link-list": return [...(node.title ? [`【${node.title}】`] : []), ...inner(node.children)];
      case "fold": return node.block ? [`▸ ${node.title || ""}`, ...inner(node.children)] : [`▸ ${inl(node.children)}`, ""];
      case "styled-paragraph": return [inl(node.children), ""];
      case "small-note": return [`※ ${inl(node.children)}`, ""];
      case "list": return [...node.items.map((it, idx) => `${node.ordered ? `${idx + 1}.` : it.checked === null ? "・" : it.checked ? "☑" : "☐"} ${inl(it.children)}`), ""];
      case "question": return [`❓ ${inl(node.children)}`];
      case "answer": return [`💬 ${inl(node.children)}`, ""];
      case "recommend": return node.block ? ["⭐", ...inner(node.children)] : [`⭐ ${inl(node.children)}`, ""];
      case "field": return [`${node.label}：${node.value || "＿＿＿＿"}`];
      case "form": return [...node.fields.flatMap((f) => nodeLines({ type: "field", ...f })), ""];
      case "whisper": return [`🤫 ${node.block ? "" : inl(node.children)}`, ...(node.block ? inner(node.children) : [""])];
      case "link-card": return [`🔗 ${node.label}${node.url ? " " + node.url : ""}`, ""];
      case "dialogue": return node.block ? inner(node.children) : [`💬 ${inl(node.children)}`, ""];
      case "history": return [`↩️ ${node.block ? "" : inl(node.children)}`, ...(node.block ? inner(node.children) : [""])];
      case "star": return [`★ ${inl(node.children)}`, ""];
      case "signoff": return [`— ${inl(node.children)}`, ""];
      case "spoiler": return [`👀 ${inl(node.children)}`, ""];
      case "continued": return [`${inl(node.children)} …`, ""];
      case "tags": return [node.tags.map((t) => `#${t}`).join(" "), ""];
      case "code-block": return [node.text, ""];
      default: return node.children ? (node.block ? inner(node.children) : [inl(node.children), ""]) : [];
    }
  };
  walk(doc.children);
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
