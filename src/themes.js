// CueMark themes: color system x size ratio, freely combinable.
// 12 color systems aligned with BookCue theme names.

export const THEMES = {
  rose:     { primary: "#e11d63", accent: "#8b5cf6", soft: "#fdf2f8", text: "#3f2430", names: ["rose", "玫瑰", "ローズ", "로즈", "hồng", "กุหลาบ", "mawar", "rosa", "وردي", "ורד", "رز", "gül", "گلاب", "waridi", "fure", "rósì", "ሮዝ", "τριαντάφυλλο"] },
  ocean:    { primary: "#0284c7", accent: "#06b6d4", soft: "#f0f9ff", text: "#1e3a4c", names: ["ocean", "海洋", "바다", "đại dương", "มหาสมุทร", "samudra", "océano", "océan", "ozean", "محيط", "אוקיינוס", "اقیانوس", "okyanus", "سمندر", "bahari", "teku", "òkun", "ውቅያኖስ"] },
  forest:   { primary: "#15803d", accent: "#65a30d", soft: "#f0fdf4", text: "#1f3a26", names: ["forest", "森林", "숲", "rừng", "ป่า", "hutan", "bosque", "forêt", "wald", "غابة", "יער", "جنگل", "orman", "جنگل", "msitu", "daji", "igbó", "ጫካ"] },
  sunset:   { primary: "#ea580c", accent: "#db2777", soft: "#fff7ed", text: "#4a2a1a", names: ["sunset", "夕陽", "夕阳", "노을", "hoàng hôn", "พระอาทิตย์ตก", "senja", "atardecer", "coucher de soleil", "sonnenuntergang", "غروب", "שקיעה", "غروب", "gün batımı", "غروب", "machweo", "faɗuwar rana", "ìwọ̀ oòrùn", "ምሽት"] },
  pink:     { primary: "#ec4899", accent: "#f472b6", soft: "#fdf2f8", text: "#4a2438", names: ["pink", "粉紅", "粉红", "ピンク", "분홍", "hồng", "ชมพู", "merah muda", "rosa", "rose", "وردي", "ורוד", "صورتی", "pembe", "گلابی", "waridi", "ruwan hoda", "pínkì", "ሮዝ"] },
  gold:     { primary: "#b45309", accent: "#92400e", soft: "#fffbeb", text: "#45300f", names: ["gold", "金奢", "금", "vàng", "ทอง", "emas", "dorado", "doré", "ذهبي", "זהב", "طلایی", "altın", "سنہرا", "dhahabu", "zinariya", "wúrà", "ወርቃማ"] },
  lake:     { primary: "#0d9488", accent: "#14b8a6", soft: "#f0fdfa", text: "#173f3a", names: ["lake", "湖水", "호수", "hồ", "ทะเลสาบ", "danau", "lago", "lac", "see", "بحيرة", "אגם", "دریاچه", "göl", "جھیل", "ziwa", "tafki", "adágún", "ሐይቅ"] },
  night:    { primary: "#6366f1", accent: "#a855f7", soft: "#eef2ff", text: "#26264a", dark: true, names: ["night", "夜幕", "밤", "đêm", "กลางคืน", "malam", "noche", "nuit", "nacht", "ليل", "לילה", "شب", "gece", "رات", "usiku", "dare", "alẹ́", "ሌሊት"] },
  coral:    { primary: "#f43f5e", accent: "#fb923c", soft: "#fff1f2", text: "#4c222b", names: ["coral", "珊瑚", "산호", "san hô", "ปะการัง", "karang", "مرجان", "אלמוג", "مرجان", "mercan", "مونگا", "matumbawe", "murjani", "ìyùn", "ኮራል"] },
  lavender: { primary: "#7c3aed", accent: "#c084fc", soft: "#faf5ff", text: "#35244d", names: ["lavender", "薰衣草", "라벤더", "oải hương", "ลาเวนเดอร์", "lavendel", "lavanda", "lavande", "خزامى", "לבנדר", "اسطوخودوس", "lavanta", "لیونڈر", "lavenda", "labanda", "lafẹ́ndà", "ላቬንደር"] },
  mono:     { primary: "#111827", accent: "#6b7280", soft: "#f9fafb", text: "#111827", names: ["mono", "黑白", "흑백", "đen trắng", "ขาวดำ", "hitam putih", "blanco y negro", "noir et blanc", "schwarz-weiß", "أسود وأبيض", "שחור לבן", "سیاه و سفید", "siyah beyaz", "سیاہ سفید", "nyeusi na nyeupe", "baƙi da fari", "dúdú àti funfun", "ጥቁር እና ነጭ"] },
  sakura:   { primary: "#f472b6", accent: "#fda4af", soft: "#fff5f7", text: "#4d2a38", names: ["sakura", "櫻花", "樱花", "桜", "벚꽃", "hoa anh đào", "ซากุระ", "bunga sakura", "flor de cerezo", "fleur de cerisier", "kirschblüte", "زهر الكرز", "פריחת דובדבן", "شکوفه گیلاس", "kiraz çiçeği", "چیری کا پھول", "ua la sakura", "furen ceri", "òdòdó ṣẹ́rì", "የቸሪ አበባ"] },
};

export const SCALES = {
  compact:  { ratio: 1.20, base: 15, names: ["compact", "緊湊", "紧凑", "詰める", "촘촘", "gọn", "กะทัดรัด", "rapat", "compacto", "compact", "kompakt", "مدمج", "צפוף", "فشرده", "sıkı", "تنگ", "finyu", "matse", "dídí", "ጠባብ", "padat", "densus", "συμπαγής"] },
  standard: { ratio: 1.33, base: 16, names: ["standard", "標準", "标准", "標準", "표준", "chuẩn", "มาตรฐาน", "standar", "estándar", "標準", "قياسي", "רגיל", "استاندارد", "standart", "معیاری", "kawaida", "daidai", "déédé", "መደበኛ"] },
  magazine: { ratio: 1.50, base: 16, names: ["magazine", "雜誌", "杂志", "雑誌", "매거진", "tạp chí", "นิตยสาร", "majalah", "revista", "magazin", "مجلة", "מגזין", "مجله", "dergi", "رسالہ", "gazeti", "mujalla", "ìwé ìròyìn", "መጽሔት", "ephemeris", "περιοδικό"] },
  poster:   { ratio: 1.75, base: 17, names: ["poster", "海報", "海报", "ポスター", "포스터", "áp phích", "โปสเตอร์", "poster", "cartel", "affiche", "plakat", "ملصق", "פוסטר", "پوستر", "afiş", "پوسٹر", "bango", "fosta", "póstà", "ፖስተር"] },
  senior:   { ratio: 1.25, base: 19, names: ["senior", "長輩", "长辈", "シニア", "시니어", "người cao tuổi", "ผู้สูงอายุ", "lansia", "mayores", "aînés", "senioren", "كبار السن", "מבוגרים", "سالمندان", "yaşlılar", "بزرگ", "wazee", "tsofaffi", "àgbà", "አረጋውያን"] },
};

export const PRESETS = {
  "玫瑰雜誌": { theme: "rose", scale: "magazine" },
  "海洋清爽": { theme: "ocean", scale: "standard" },
  "金奢海報": { theme: "gold", scale: "poster" },
  "櫻花粉嫩": { theme: "sakura", scale: "standard" },
  "黑白專業": { theme: "mono", scale: "compact" },
  "夜幕深色": { theme: "night", scale: "standard" },
  "長輩友善": { theme: "forest", scale: "senior" },
  "兒童歡樂": { theme: "coral", scale: "poster" },
};

function invertThemes(table) {
  const map = new Map();
  for (const [canonical, def] of Object.entries(table)) {
    if (!map.has(canonical.toLowerCase())) map.set(canonical.toLowerCase(), canonical);
    for (const n of def.names || []) { const k = String(n).toLowerCase(); if (!map.has(k)) map.set(k, canonical); }
  }
  return map;
}
export const themeMap = invertThemes(THEMES);
export const scaleMap = invertThemes(SCALES);

export function resolveTheme(themeName, scaleName, custom) {
  const tKey = themeMap.get(String(themeName || "rose").trim().toLowerCase()) || "rose";
  let sKey = scaleMap.get(String(scaleName || "standard").trim().toLowerCase());
  let ratio;
  if (!sKey && scaleName && !Number.isNaN(parseFloat(scaleName))) {
    ratio = Math.min(2.2, Math.max(1.05, parseFloat(scaleName)));
    sKey = "custom";
  } else {
    sKey = sKey || "standard";
    ratio = SCALES[sKey].ratio;
  }
  const base = sKey === "custom" ? 16 : SCALES[sKey].base;
  const theme = { ...THEMES[tKey], ...(custom || {}) };
  const sizes = {
    xsmall: Math.round(base / ratio),
    small: Math.round(base / Math.sqrt(ratio)),
    body: base,
    large: Math.round(base * ratio),
    xlarge: Math.round(base * ratio * ratio),
    title: Math.round(base * ratio * ratio * 1.15),
  };
  return {
    name: tKey, scaleName: sKey, ratio, base, sizes,
    primary: theme.primary, accent: theme.accent, soft: theme.soft,
    text: theme.text, dark: !!theme.dark,
    gradient: `linear-gradient(90deg, ${theme.primary}, ${theme.accent})`,
    spacing: { paragraph: Math.round(base * (ratio - 0.55)), lineHeight: 1.55 + (ratio - 1.2) * 0.35 },
  };
}
