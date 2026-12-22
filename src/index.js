// CueMark — write plain, send gorgeous.
// parse(source) -> AST; renderHtml / renderLineFlex / renderPlain from the same source.
import { parse } from "./parser.js";
import { renderHtml } from "./render-html.js";
import { renderLineFlex, renderLineMessage } from "./render-line.js";
import { renderPlain } from "./render-plain.js";

export { parse } from "./parser.js";
export { renderHtml } from "./render-html.js";
export { renderLineFlex, renderLineMessage } from "./render-line.js";
export { renderPlain } from "./render-plain.js";
export { THEMES, SCALES, PRESETS, resolveTheme } from "./themes.js";
export { DIRECTIVES, BLOCKS, KV, COLORS, FONTS, RTL_LANGS } from "./aliases.js";

export function compile(source, options = {}) {
  const doc = parse(source, options);
  return {
    doc,
    meta: doc.meta,
    warnings: doc.warnings,
    html: renderHtml(doc, options),
    lineFlex: renderLineFlex(doc, options),
    lineMessage: renderLineMessage(doc, options),
    plain: renderPlain(doc),
  };
}

export default { parse, renderHtml, renderLineFlex, renderLineMessage, renderPlain, compile };
