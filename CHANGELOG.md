# Changelog

## 0.1.1 — 2026-12-22

- Add repository, homepage, and bugs links (GitHub: petrogo/cuemark-md).
- README: npm badges and install instructions.

## 0.1.0 — 2026-12-22

First release.

- Parser: CueMark source to AST. Symbol families (core 9 + advanced 10 +
  small families), strong paragraph layer (lead, drop cap, columns, card,
  fold, timeline, vertical text), price tables with original-to-sale
  strike-through, form fields, Q&A pairing, progress bars.
- Renderers from one source: HTML (inline styles, RTL mirroring),
  LINE Flex bubble JSON (buttons to footer, postback support),
  plain-text degradation with emoji semantics.
- Multilingual keywords in 24 languages via an alias registry; mixed
  writing parses; Arabic/Hebrew/Persian/Urdu render RTL automatically.
- Themes: 12 color systems x 5 size ratios, named in any language.
- Safety: `//` staff comments never appear in any output; unsubstituted
  `{{variables}}` produce warnings and are flagged, never sent as-is.
- Zero dependencies, ESM, Node >= 18, browsers supported.
  Single-file `playground.html` included in the repository (not the npm tarball).
