import { test } from "node:test";
import assert from "node:assert/strict";
import { parse, compile, renderHtml, renderPlain, renderLineFlex } from "../src/index.js";

const SAMPLE = `@主題 玫瑰
@比例 雜誌
@@ 預約已確認，我們明天見
顧客: {{顧客姓名}}
時間: 12/25（五）14:00
金額: ==紅:NT$1,280==
%% 年末感恩祭，全館 8 折
注意: 如需改期，請提前一天告知
// 員工備註：這位客人怕吵
[按鈕:確認預約](https://example.com/confirm)`;

test("parses directives and meta", () => {
  const doc = parse(SAMPLE);
  assert.equal(doc.meta.theme, "玫瑰");
  assert.equal(doc.meta.scale, "雜誌");
  assert.equal(doc.meta.lang, "zh-TW");
  assert.equal(doc.meta.dir, "ltr");
});

test("symbol paragraphs and kv", () => {
  const doc = parse(SAMPLE, { vars: { customer_name: "王小美" } });
  const types = doc.children.map((n) => n.type);
  assert.ok(types.includes("announcement"));
  assert.ok(types.includes("offer"));
  assert.ok(types.includes("callout"));
  const kv = doc.children.filter((n) => n.type === "kv");
  assert.equal(kv.length, 3);
  assert.equal(kv[0].concept, "customer");
  assert.equal(kv[1].emoji, "📅");
});

test("variable substitution and unresolved warning", () => {
  const ok = compile(SAMPLE, { vars: { customer_name: "王小美" } });
  assert.match(ok.html, /王小美/);
  assert.equal(ok.warnings.length, 0);
  const missing = compile(SAMPLE);
  assert.equal(missing.warnings.length, 1);
  assert.equal(missing.warnings[0].code, "unresolved-variable");
  assert.match(missing.html, /\{\{顧客姓名\}\}/); // flagged, never silently sent
});

test("comment never reaches any output", () => {
  const out = compile(SAMPLE, { vars: { customer_name: "王小美" } });
  for (const s of [out.html, out.plain, JSON.stringify(out.lineFlex)]) {
    assert.doesNotMatch(s, /怕吵/);
  }
});

test("multilingual keywords produce identical AST shapes", () => {
  const zh = parse("@@ 預約確認\n時間: 明天\n注意: 改期\n[按鈕:確認](https://x.co)");
  const en = parse("@@ Booking confirmed\ntime: Tomorrow\nnote: Reschedule\n[button:Confirm](https://x.co)");
  const ja = parse("@@ 予約確定\n時間: 明日\n注意: 変更\n[ボタン:確認](https://x.co)");
  const ar = parse("@@ تأكيد الحجز\nالوقت: غدًا\nملاحظة: تغيير\n[زر:تأكيد](https://x.co)");
  const shape = (d) => d.children.map((n) => n.type).join(",");
  assert.equal(shape(zh), shape(en));
  assert.equal(shape(zh), shape(ja));
  assert.equal(shape(zh), shape(ar));
  assert.equal(ar.meta.dir, "rtl");
  assert.match(renderHtml(ar), /dir="rtl"/);
});

test("mixed-language writing works", () => {
  const doc = parse("@@ 公告\ntime: 14:00\n注意: please arrive early");
  assert.equal(doc.children[1].type, "kv");
  assert.equal(doc.children[2].type, "callout");
});

test("price table with original -> sale", () => {
  const doc = parse("$$$\n剪髮 NT$1,000 → NT$800\n染髮 NT$2,700 → NT$2,160\n$$$");
  assert.equal(doc.children[0].type, "price-table");
  assert.equal(doc.children[0].rows[0].label, "剪髮");
  assert.equal(doc.children[0].rows[0].original, "NT$1,000");
  assert.equal(doc.children[0].rows[0].amount, "NT$800");
  assert.match(renderPlain(doc), /剪髮 NT\$1,000 → NT\$800/);
});

test("blocks: columns, fold, timeline, vertical", () => {
  const doc = parse(":::兩欄\n左邊\n|||\n右邊\n:::\n\n:::摺疊 活動條款\n內容\n:::\n\n:::直書\n新年快樂\n:::");
  assert.equal(doc.children[0].type, "columns");
  assert.equal(doc.children[0].columns.length, 2);
  assert.equal(doc.children[1].type, "fold");
  assert.equal(doc.children[1].title, "活動條款");
  assert.equal(doc.children[2].type, "vertical");
  assert.match(renderHtml(doc), /writing-mode:vertical-rl/);
});

test("paragraph styles and dividers", () => {
  const doc = parse(">> 好評金句\n\n::置中 口號\n\n::導言 開頭\n\n-# 小字附註\n\n---\n\n***");
  const types = doc.children.map((n) => n.type);
  assert.deepEqual(types, ["pull-quote", "styled-paragraph", "styled-paragraph", "small-note", "divider", "divider"]);
});

test("inline styles: color+font+size, gradient, highlight, code", () => {
  const out = compile("==紅+明體+特大:年末感恩祭== ==漸層:全館8折== ==重點== ``BEAUTY20``");
  assert.match(out.html, /年末感恩祭/);
  assert.match(out.html, /background-clip:text/);
  assert.match(out.html, /<mark/);
  assert.match(out.html, /BEAUTY20/);
  assert.equal(out.plain, "年末感恩祭 全館8折 重點 BEAUTY20");
});

test("themes and scales resolve in any language", () => {
  const a = compile("@主題 玫瑰\n@比例 海報\n# 標題");
  const b = compile("@theme rose\n@scale poster\n# Title");
  const c = compile("@テーマ ローズ\n@比率 雑誌\n# 題名");
  assert.match(a.html, /#e11d63/);
  assert.match(b.html, /#e11d63/);
  assert.match(c.html, /#e11d63/);
  // poster title bigger than magazine title
  const sizeOf = (html) => Number(html.match(/font-size:(\d+)px/)[1]);
  assert.ok(sizeOf(a.html) > sizeOf(c.html));
});

test("LINE Flex: bubble, footer button, postback", () => {
  const doc = parse(SAMPLE, { vars: { customer_name: "王小美" } });
  const flex = renderLineFlex(doc);
  assert.equal(flex.type, "bubble");
  assert.equal(flex.footer.contents[0].action.type, "uri");
  assert.equal(flex.footer.contents[0].action.label, "確認預約");
  const pb = renderLineFlex(parse("[按鈕:改期](postback:reschedule)"));
  assert.equal(pb.footer.contents[0].action.type, "postback");
  assert.equal(pb.footer.contents[0].action.data, "reschedule");
});

test("plain degradation keeps emoji semantics", () => {
  const plain = renderPlain(parse(SAMPLE, { vars: { customer_name: "王小美" } }));
  assert.match(plain, /📣 預約已確認/);
  assert.match(plain, /📅 時間：12\/25/);
  assert.match(plain, /🎁 年末感恩祭/);
  assert.match(plain, /⚠️ 如需改期/);
  assert.match(plain, /【確認預約】 https:\/\/example\.com\/confirm/);
});

test("lists, checklist, tags, side-by-side, form", () => {
  const doc = parse("- [ ] 待辦\n- [x] 完成\n\n&& 平日8折 | 點數雙倍\n\n;; 染髮；護髮\n\n___\n姓名：＿＿＿＿\n電話：＿＿＿＿\n___");
  const types = doc.children.map((n) => n.type);
  assert.deepEqual(types, ["list", "side-by-side", "tags", "form"]);
  assert.equal(doc.children[0].items[1].checked, true);
  assert.equal(doc.children[3].fields.length, 2);
});

test("advanced symbols", () => {
  const doc = parse("?? 可以改期嗎？\n\n^^ 店長推薦\n\n(( 悄悄話\n\n<< 上次療程\n\n** 本月主打\n\n-- 店長小美");
  const types = doc.children.map((n) => n.type);
  assert.deepEqual(types, ["question", "recommend", "whisper", "history", "star", "signoff"]);
});

test("full example from cheat sheet compiles clean", () => {
  const src = `@@@
年末感恩祭開跑
@@@
%% 全館 8 折，再送深層護髮一次
$$$
剪髮 NT$1,000 → NT$800
染髮 NT$2,700 → NT$2,160
$$$
&& 平日再 95 折 | 會員點數雙倍
!! 名額有限，請提前三天預約
[按鈕:立即預約](https://example.com/book)`;
  const out = compile(src);
  assert.equal(out.warnings.length, 0);
  assert.match(out.html, /年末感恩祭開跑/);
  assert.equal(out.lineFlex.footer.contents.length, 1);
  assert.match(out.plain, /📣/);
});
