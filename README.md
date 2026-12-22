# CueMark

[![npm version](https://img.shields.io/npm/v/cuemark-md.svg)](https://www.npmjs.com/package/cuemark-md)
[![license](https://img.shields.io/npm/l/cuemark-md.svg)](LICENSE)

Markdown-based chat typesetting. **Write plain, send gorgeous.**
Pure-text input, Enter to typeset: symbol families, strong paragraphs,
color/fonts, themes (color system × size ratio), and multilingual keywords
in 24 languages. One source renders to HTML, LINE Flex, and plain text.

## Install / run

Zero dependencies, ESM, Node ≥ 18 (also runs in browsers).

```bash
npm install cuemark-md
```

From a clone:

```bash
npm test          # 16 tests
npm run demo      # compile a sample to plain / Flex / HTML
open playground.html   # single-file playground, no server needed
```

## Usage

```js
import { compile, parse, renderHtml, renderLineFlex, renderPlain } from "cuemark-md";

const out = compile(`@主題 玫瑰
@比例 雜誌
@@ 預約已確認
顧客: {{顧客姓名}}
時間: 12/25（五）14:00
金額: ==紅:NT$1,280==
注意: 如需改期，請提前一天告知
// 員工備註，顧客看不到
[按鈕:確認預約](https://example.com/confirm)`,
  { vars: { customer_name: "王小美" } });

out.html;        // inline-styled HTML, RTL aware
out.lineFlex;    // LINE Flex bubble JSON (buttons go to footer)
out.lineMessage; // { type: "flex", altText, contents }
out.plain;       // emoji-degraded plain text
out.warnings;    // e.g. unresolved {{variables}} — never send those raw
out.meta;        // { theme, scale, lang, dir, ... }
```

## Syntax in 30 seconds

- **2 symbols = one paragraph, 3 = a whole block.** `@@` announcement,
  `%%` offer, `$$` price, `&&` side-by-side, `>>` pull-quote, `!!` alert,
  `##` heading, `==highlight==`, `---`/`***`/`~~~` dividers.
  Advanced: `??` Q&A, `++` fold, `^^` recommend, `__` form field,
  `//` staff-only comment (removed on send), `((` whisper, `[[` link card,
  `""` dialogue, `<<` history, `**` star, `--` sign-off, `;;` tags.
- **Paragraphs**: blank line = new paragraph; `::置中` center, `::導言` lead,
  `::首字放大` drop cap, `-#` small note, `:::兩欄` columns, `:::卡片` card,
  `:::摺疊` fold, `:::時間軸` timeline, `:::直書` vertical text.
- **Automatic**: `時間:` 📅, `金額:` 💰, `地點:` 📍, `電話:` 📞,
  `注意:` warning card, `成功:` green card, `進度: 82%` progress bar,
  `- [ ]` checklist, `[按鈕:label](url|postback:x)` button.
- **Color & fonts**: `==紅:字==`, `==紅+明體+特大:標語==`, `==漸層:字==`,
  `==紫>粉:字==`, `==bg:黃:字==`; whole paragraph `==紅 整段`,
  whole block `===紅 … ===`.
- **Themes**: `@主題 玫瑰` × `@比例 雜誌` (12 color systems × 5 size ratios:
  緊湊/標準/雜誌/海報/長輩), `@字體 明體`, `@標題字體 明體`, `@語言 ja`.
- **Multilingual**: keywords work in 24 languages and can be mixed —
  `時間:` / `time:` / `時間:` / `시간:` / `الوقت:` are the same node.
  RTL languages (Arabic, Hebrew, Persian, Urdu) mirror automatically.
  Template variables accept localized names (`{{顧客姓名}}`) and canonical
  keys (`{{customer_name}}`).

## Layout

```
src/aliases.js      alias registry (24 languages -> canonical AST names)
src/themes.js       12 color systems x 5 size ratios, presets
src/inline.js       inline styles, buttons, variables
src/parser.js       source -> AST
src/render-html.js  HTML (inline styles, RTL)
src/render-line.js  LINE Flex bubble JSON
src/render-plain.js plain-text degradation
src/index.js        compile() + exports
test/               node --test suite
examples/demo.js    CLI demo
playground.html     single-file playground (library inlined)
```

Spec documents live in `../` (v0.2–v0.7) with shop cheat sheets in
24 languages under `../i18n/`.
