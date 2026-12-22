import { compile } from "../src/index.js";

const source = `@主題 玫瑰
@比例 雜誌
@@@
年末感恩祭開跑
@@@
%% 全館 8 折，再送深層護髮一次
顧客: {{顧客姓名}}
時間: 12/25（五）14:00
$$$
剪髮 NT$1,000 → NT$800
染髮 NT$2,700 → NT$2,160
$$$
&& 平日再 95 折 | 會員點數雙倍
!! 名額有限，請提前三天預約
// 員工備註：這位客人怕吵，安排靠窗
[按鈕:立即預約](https://example.com/book)`;

const out = compile(source, { vars: { customer_name: "王小美" } });
console.log("=== meta ===");
console.log(out.meta);
console.log("\n=== plain (LINE 純文字) ===");
console.log(out.plain);
console.log("\n=== LINE Flex (JSON) ===");
console.log(JSON.stringify(out.lineMessage, null, 2));
console.log("\n=== HTML ===");
console.log(out.html);
console.log("\nwarnings:", out.warnings);
