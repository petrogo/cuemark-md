// CueMark alias registry.
// Every concept has a canonical English name; aliases in 24 languages map to it.
// The parser accepts ALL languages simultaneously, so mixed writing works.

export const RTL_LANGS = new Set(["ar", "he", "fa", "ur"]);

export const DIRECTIVES = {
  theme: ["theme", "主題", "主题", "テーマ", "테마", "chủ đề", "ธีม", "tema", "thème", "thema", "السمة", "ערכה", "قالب", "thème", "موضوع", "tēma", "mandhari", "jigo", "àkòrí", "ገጽታ"],
  scale: ["scale", "比例", "比率", "비율", "tỉ lệ", "อัตราส่วน", "skala", "escala", "échelle", "skala", "المقياس", "קנה מידה", "مقیاس", "ölçek", "پیمانہ", "kipimo", "ma'auni", "ìwọ̀n", "ሚዛን"],
  font: ["font", "字體", "字体", "フォント", "글꼴", "phông chữ", "ฟอนต์", "huruf", "fuente", "police", "schrift", "الخط", "גופן", "قلم", "yazı tipi", "فونٹ", "fonti", "rubutu", "ìwé", "ቅርጸ-ቁምፊ"],
  "title-font": ["title-font", "標題字體", "标题字体", "見出しフォント", "제목글꼴", "phông tiêu đề", "ฟอนต์หัวข้อ", "huruf judul", "fuente-título", "police-titre", "titelschrift", "خط-العنوان", "גופן-כותרת", "قلم-تیتر", "başlık-yazı tipi", "عنوان-فونٹ", "fonti-kichwa", "rubutun-take", "ìwé-àkòrí", "የርዕስ-ቅርጸ-ቁምፊ"],
  lang: ["lang", "語言", "语言", "言語", "언어", "ngôn ngữ", "ภาษา", "bahasa", "idioma", "langue", "sprache", "اللغة", "שפה", "زبان", "dil", "lugha", "harshe", "èdè", "ቋንቋ"],
  layout: ["layout", "版式", "レイアウト", "레이아웃", "bố cục", "เลย์เอาต์", "tata letak", "diseño", "mise en page", "التصميم", "פריסה", "چیدمان", "düzen", "ترتیب", "mpangilio", "tsari", "ìṣètò", "አቀማመጥ"],
  spacing: ["spacing", "段距", "行間", "간격", "khoảng cách", "ระยะห่าง", "jarak", "espaciado", "espacement", "abstand", "المسافة", "מרווח", "فاصله", "aralık", "فاصلہ", "nafasi", "tazara", "ààyè", "ርቀት"],
};

export const BLOCKS = {
  center: ["center", "置中", "居中", "中央", "가운데", "giữa", "จัดกลาง", "tengah", "centro", "centre", "mitte", "الوسط", "מרכז", "وسط", "orta", "درمیان", "katikati", "tsakiya", "àárín", "መሃል"],
  right: ["right", "靠右", "右寄せ", "오른쪽", "phải", "ชิดขวา", "kanan", "derecha", "droite", "rechts", "اليمين", "ימין", "راست", "sağ", "دائیں", "kulia", "dama", "ọ̀tún", "ቀኝ"],
  lead: ["lead", "導言", "导语", "リード", "리드", "mở đầu", "บทนำ", "pembuka", "entradilla", "chapô", "vorspann", "المقدمة", "פתיח", "مقدمه", "giriş", "تعارف", "utangulizi", "gabatarwa", "ìfáàrà", "መግቢያ"],
  dropcap: ["dropcap", "首字放大", "ドロップキャップ", "첫글자", "chữ đầu lớn", "ตัวอักษรแรกใหญ่", "huruf awal besar", "letra capital", "lettrine", "initial", "الحرف الأول الكبير", "אות ראשונה גדולה", "حرف اول بزرگ", "büyük baş harf", "پہلا بڑا حرف", "herufi ya kwanza kubwa", "babban harafin farko", "lẹ́tà àkọ́kọ́ ńlá", "የመጀመሪያ ትልቅ ፊደል"],
  columns: ["columns", "兩欄", "两栏", "二段", "두단", "hai cột", "สองคอลัมน์", "dua kolom", "dos columnas", "deux colonnes", "zwei spalten", "عمودان", "שני טורים", "دو ستون", "iki sütun", "دو کالم", "safu mbili", "ginshiƙai biyu", "ọ̀wọ́n méjì", "ሁለት አምድ"],
  card: ["card", "卡片", "カード", "카드", "thẻ", "การ์ด", "kartu", "tarjeta", "carte", "karte", "بطاقة", "כרטיס", "کارت", "kart", "کارڈ", "kadi", "kati", "káàdì", "ካርድ"],
  fold: ["fold", "摺疊", "折叠", "折りたたみ", "접기", "gấp", "พับ", "lipat", "desplegable", "dépliant", "aufklappbar", "قابل للطي", "מתקפל", "تاشو", "katlanır", "تہہ دار", "inayokunjwa", "mai naɗewa", "tí a lè ṣẹ́po", "የሚታጠፍ"],
  timeline: ["timeline", "時間軸", "时间轴", "タイムライン", "타임라인", "dòng thời gian", "ไทม์ไลน์", "linimasa", "línea de tiempo", "chronologie", "zeitstrahl", "الخط الزمني", "ציר זמן", "خط زمان", "zaman çizelgesi", "ٹائم لائن", "mstari wa wakati", "layin lokaci", "ìlà àkókò", "የጊዜ መስመር"],
  vertical: ["vertical", "直書", "竖排", "縦書き", "세로쓰기", "dọc", "แนวตั้ง", "vertikal", "verticale", "عمودي", "אנכי", "عمودی", "dikey", "عمودی", "wima", "tsaye", "ìdúró", "ቀጥ ያለ"],
  warn: ["warn", "warning", "警告", "注意", "주의", "경고", "cảnh báo", "เตือน", "peringatan", "aviso", "alerte", "warnung", "تحذير", "אזהרה", "هشدار", "uyarı", "تنبیہ", "tahadhari", "gargadi", "ìkìlọ̀", "ማስጠንቅቂያ"],
  note: ["note", "備註", "备注", "lưu ý", "หมายเหตุ", "catatan", "nota", "hinweis", "ملاحظة", "הערה", "نکته", "not", "نوٹ", "kumbuka", "lura", "àkíyèsí", "ማስታወሻ"],
  success: ["success", "成功", "성공", "thành công", "สำเร็จ", "berhasil", "éxito", "succès", "erfolg", "نجاح", "הצלחה", "موفقیت", "başarı", "کامیابی", "mafanikio", "nasara", "àṣeyọrí", "ስኬት"],
  danger: ["danger", "危險", "危险", "危険", "위험", "nguy hiểm", "อันตราย", "bahaya", "peligro", "danger", "gefahr", "خطر", "סכנה", "خطر", "tehlike", "خطرہ", "hatari", "haɗari", "ewu", "አደጋ"],
  tip: ["tip", "小撇步", "提示", "ヒント", "팁", "mẹo", "เคล็ดลับ", "tips", "consejo", "astuce", "tipp", "نصيحة", "טיפ", "نکته", "ipucu", "مشورہ", "kidokezo", "shawara", "ìmọ̀ràn", "ምክር"],
};

// Semantic key-value lines: concept -> { emoji, aliases }
export const KV = {
  time: { emoji: "📅", aliases: ["time", "date", "時間", "日期", "日時", "시간", "날짜", "thời gian", "เวลา", "waktu", "hora", "fecha", "heure", "uhrzeit", "datum", "الوقت", "التاريخ", "זמן", "תאריך", "زمان", "تاریخ", "saat", "tarih", "وقت", "تاریخ", "muda", "tarehe", "lokaci", "kwanan wata", "àkókò", "ọjọ́", "ጊዜ", "ቀን", "masa", "tempus", "ora", "ώρα", "ημερομηνία"] },
  place: { emoji: "📍", aliases: ["place", "address", "地點", "地址", "場所", "住所", "장소", "주소", "địa điểm", "สถานที่", "tempat", "lugar", "lieu", "ort", "المكان", "מקום", "مکان", "yer", "جگہ", "mahali", "wuri", "ibi", "ቦታ", "locus", "luogo", "μέρος", "τοποθεσία"] },
  amount: { emoji: "💰", aliases: ["amount", "price", "金額", "價格", "価格", "금액", "가격", "số tiền", "จำนวนเงิน", "ราคา", "jumlah", "harga", "importe", "precio", "montant", "prix", "betrag", "preis", "المبلغ", "السعر", "סכום", "מחיר", "مبلغ", "قیمت", "tutar", "fiyat", "رقم", "قیمت", "kiasi", "bei", "adadi", "farashi", "iye", "owó", "መጠን", "ዋጋ", "summa", "pretium", "importo", "prezzo", "ποσό", "τιμή"] },
  phone: { emoji: "📞", aliases: ["phone", "電話", "电话", "전화", "điện thoại", "โทรศัพท์", "telepon", "teléfono", "téléphone", "telefon", "الهاتف", "טלפון", "تلفن", "فون", "simu", "waya", "fóònù", "ስልክ", "telephonum", "τηλέφωνο"] },
  customer: { emoji: "👤", aliases: ["customer", "name", "顧客", "姓名", "お客様", "名前", "고객", "이름", "khách hàng", "ลูกค้า", "pelanggan", "cliente", "cliente", "kunde", "kundin", "العميلة", "العميل", "לקוחה", "לקוח", "مشتری", "müşteri", "گاہک", "mteja", "abokin ciniki", "oníbàárà", "ደንበኛ", "cliens", "πελάτισσα", "πελάτης"] },
  service: { emoji: "💇", aliases: ["service", "項目", "服務", "项目", "服务", "メニュー", "항목", "서비스", "dịch vụ", "บริการ", "layanan", "servicio", "prestation", "leistung", "الخدمة", "שירות", "خدمت", "hizmet", "خدمت", "huduma", "hidima", "iṣẹ́", "አገልግሎት", "perkhidmatan", "ministerium", "servizio", "υπηρεσία"] },
  stylist: { emoji: "✂️", aliases: ["stylist", "設計師", "设计师", "スタイリスト", "디자이너", "nhà tạo mẫu", "ช่างผม", "penata rambut", "estilista", "coiffeur", "friseur", "المصففة", "מעצבת", "آرایشگر", "kuaför", "ماہر", "msusi", "mai gyaran gashi", "onírun", "አስተካካይ"] },
  reminder: { emoji: "🔔", aliases: ["reminder", "提醒", "リマインダー", "알림", "nhắc nhở", "เตือนความจำ", "pengingat", "recordatorio", "rappel", "erinnerung", "تذكير", "תזכורת", "یادآوری", "hatırlatma", "یاد دہانی", "kikumbusho", "tunatarwa", "ìrántí", "ማስታወሻ"] },
  offer: { emoji: "🎁", aliases: ["offer", "優惠", "优惠", "特典", "혜택", "ưu đãi", "โปรโมชัน", "promo", "oferta", "offre", "angebot", "عرض", "מבצע", "پیشنهاد", "teklif", "پیشکش", "ofa", "tayi", "ìfilọ́lẹ̀", "ቅናሽ"] },
  progress: { emoji: "📊", aliases: ["progress", "進度", "进度", "進捗", "진행률", "tiến độ", "ความคืบหน้า", "kemajuan", "progreso", "progrès", "fortschritt", "التقدم", "התקדמות", "پیشرفت", "ilerleme", "پیش رفت", "maendeleo", "ci gaba", "ìtẹ̀síwájú", "ሂደት"] },
};

export const BUTTON = ["button", "按鈕", "按钮", "ボタン", "버튼", "nút", "ปุ่ม", "tombol", "botón", "bouton", "الزر", "زر", "כפתור", "دکمه", "düğme", "buton", "بٹن", "kitufe", "maɓalli", "bọ́tìnì", "ቁልፍ", "butang", "globulus", "pulsante", "κουμπί"];

export const COLORS = {
  red: ["red", "紅", "红", "赤", "빨강", "đỏ", "แดง", "merah", "rojo", "rouge", "rot", "أحمر", "אדום", "قرمز", "kırmızı", "سرخ", "nyekundu", "ja", "pupa", "ቀይ", "ruber", "rosso", "κόκκινο"],
  orange: ["orange", "橙", "橙色", "オレンジ", "주황", "cam", "ส้ม", "oranye", "naranja", "برتقالي", "כתום", "نارنجی", "turuncu", "نارنجی", "machungwa", "lemu", "ọsàn", "ብርቱካን", "aurantius", "arancione", "πορτοκαλί"],
  gold: ["gold", "金", "金色", "ゴールド", "금", "vàng", "ทอง", "emas", "dorado", "doré", "ذهبي", "זהב", "طلایی", "altın", "سنہرا", "dhahabu", "zinariya", "wúrà", "ወርቃማ", "aureus", "oro", "χρυσό"],
  yellow: ["yellow", "黃", "黄", "黄色", "노랑", "vàng", "เหลือง", "kuning", "amarillo", "jaune", "gelb", "أصفر", "צהוב", "زرد", "sarı", "پیلا", "njano", "rawaya", "àwọ̀ òfèé", "ቢጫ", "flavus", "giallo", "κίτρινο"],
  green: ["green", "綠", "绿", "緑", "초록", "xanh lá", "เขียว", "hijau", "verde", "vert", "grün", "أخضر", "ירוק", "سبز", "yeşil", "سبز", "kijani", "kore", "ewé", "አረንጓዴ", "viridis", "πράσινο"],
  blue: ["blue", "藍", "蓝", "青", "파랑", "xanh dương", "น้ำเงิน", "biru", "azul", "bleu", "blau", "أزرق", "כחול", "آبی", "mavi", "نیلا", "búlúù", "ሰማያዊ", "caeruleus", "μπλε"],
  purple: ["purple", "紫", "紫色", "보라", "tím", "ม่วง", "ungu", "morado", "violet", "بنفسجي", "סגול", "بنفش", "mor", "جامنی", "zambarau", "shunayya", "pọ́pù", "ሐምራዊ", "purpureus", "viola", "μωβ"],
  pink: ["pink", "粉", "粉紅", "粉红", "ピンク", "분홍", "hồng", "ชมพู", "merah muda", "rosa", "rose", "وردي", "ורוד", "صورتی", "pembe", "گلابی", "waridi", "ruwan hoda", "pínkì", "ሮዝ", "roseus", "ροζ"],
  gray: ["gray", "grey", "灰", "灰色", "グレー", "회색", "xám", "เทา", "abu-abu", "gris", "grau", "رمادي", "אפור", "خاکستری", "gri", "سرمئی", "kijivu", "toka", "grẹ́ẹ̀", "ግራጫ", "griseus", "grigio", "γκρι"],
  black: ["black", "黑", "黑色", "黒", "검정", "đen", "ดำ", "hitam", "negro", "noir", "schwarz", "أسود", "שחור", "مشکی", "siyah", "کالا", "nyeusi", "baƙi", "dúdú", "ጥቁር", "niger", "nero", "μαύρο"],
  white: ["white", "白", "白色", "白", "흰색", "trắng", "ขาว", "putih", "blanco", "blanc", "weiß", "أبيض", "לבן", "سفید", "beyaz", "سفید", "nyeupe", "fari", "funfun", "ነጭ", "albus", "bianco", "λευκό"],
  brown: ["brown", "咖啡", "棕", "茶色", "갈색", "nâu", "น้ำตาล", "cokelat", "marrón", "marron", "braun", "بني", "חום", "قهوه‌ای", "kahverengi", "بھورا", "kahawia", "ƙasa", "búrẹ́dì", "ቡናማ", "marrone", "καφέ"],
};

export const COLOR_HEX = {
  red: "#dc2626", orange: "#ea580c", gold: "#b45309", yellow: "#ca8a04",
  green: "#16a34a", blue: "#2563eb", purple: "#9333ea", pink: "#db2777",
  gray: "#6b7280", black: "#111827", white: "#ffffff", brown: "#92400e",
};

export const FONTS = {
  sans: ["sans", "黑體", "黑体", "ゴシック", "고딕", "sans-serif"],
  serif: ["serif", "明體", "明朝体", "명조", "宋体", "có chân", "มีเชิง", "مزخرف", "סריף", "سریف", "سیریف", "με πατούρες"],
  round: ["round", "圓體", "圆体", "丸ゴシック", "둥근", "tròn", "กลม", "bulat", "redonda", "ronde", "مستدير", "עגול", "گرد", "yuvarlak", "گول", "duara", "zagaye", "yíyíká", "ክብ", "tondo", "στρογγυλό"],
  hand: ["hand", "手寫", "手写", "手書き", "손글씨", "viết tay", "ลายมือ", "tulisan tangan", "manuscrita", "manuscrite", "handschrift", "يدوي", "כתב יד", "دست‌نویس", "el yazısı", "ہاتھ کی لکھائی", "mwandiko wa mkono", "rubutun hannu", "ìkọwọ́", "የእጅ ጽሑፍ", "manoscritto", "χειρόγραφο"],
  mono: ["mono", "等寬", "等宽", "等幅", "고정폭", "đơn cách", "โมโน", "أحادي", "מונו", "مونو", "μονό"],
};

export const FONT_STACKS = {
  sans: '"Noto Sans TC","Noto Sans JP","Noto Sans KR","Noto Sans Thai","Noto Sans Arabic","Noto Sans Hebrew","PingFang TC","Microsoft JhengHei",system-ui,sans-serif',
  serif: '"Noto Serif TC","Noto Serif JP","Noto Serif KR","Songti TC","PMingLiU",serif',
  round: '"GenJyuuGothic","Noto Sans TC","PingFang TC",system-ui,sans-serif',
  hand: '"DFKai-SB","KaiTi","Noto Serif TC",cursive',
  mono: 'ui-monospace,Menlo,Consolas,"Noto Sans Mono",monospace',
};

export const SIZES = {
  xsmall: ["xsmall", "特小", "极小", "極小", "아주 작게"],
  small: ["small", "小", "小さく", "작게", "nhỏ", "เล็ก", "kecil", "pequeno", "pequeño", "petit", "klein", "صغير", "קטן", "کوچک", "küçük", "چھوٹا", "ndogo", "ƙarami", "kékeré", "ትንሽ", "parvus", "piccolo", "μικρό"],
  large: ["large", "大", "大きく", "크게", "lớn", "ใหญ่", "besar", "grande", "grand", "groß", "كبير", "גדול", "بزرگ", "büyük", "بڑا", "kubwa", "babba", "ńlá", "ትልቅ", "magnus", "μεγάλο"],
  xlarge: ["xlarge", "特大", "極大", "특대", "rất lớn", "ใหญ่มาก", "sangat besar", "muy grande", "très grand", "sehr groß", "كبير جدًا", "ענק", "خیلی بزرگ", "çok büyük", "بہت بڑا", "kubwa sana", "babba sosai", "ńlá gan-an", "በጣም ትልቅ", "maximus", "grandissimo", "τεράστιο"],
};

export const EFFECTS = {
  gradient: ["gradient", "漸層", "渐变", "グラデーション", "그라데이션", "chuyển màu", "ไล่สี", "gradasi", "degradado", "dégradé", "verlauf", "تدرج", "מעבר צבע", "گرادیان", "degrade", "تدریجی رنگ", "mwinuko wa rangi", "canjin launi", "ìyípadà àwọ̀", "የቀለም ሽግግር", "gradatio", "sfumatura", "διαβάθμιση", "kecerunan"],
  rainbow: ["rainbow", "彩虹", "虹", "무지개", "cầu vồng", "รุ้ง", "pelangi", "arcoíris", "arc-en-ciel", "regenbogen", "قوس قزح", "קשת", "رنگین‌کمان", "gökkuşağı", "دھنک", "upinde wa mvua", "bakan gizo", "òṣùmàrè", "ቀስተ ደመና", "arcobaleno", "ουράνιο τόξο"],
  shadow: ["shadow", "陰影", "阴影", "影", "그림자", "bóng", "เงา", "bayangan", "sombra", "ombre", "schatten", "ظل", "צל", "سایه", "gölge", "سایہ", "kivuli", "inuwa", "òjìji", "ጥላ", "ombra", "σκιά"],
  glow: ["glow", "發光", "发光", "光る", "빛남", "phát sáng", "เรืองแสง", "bercahaya", "brillo", "lueur", "leuchten", "توهج", "זוהר", "درخشش", "parlama", "چمک", "mng'ao", "haske", "ìtànṣán", "ብርሃን", "bagliore", "λάμψη"],
  bold: ["bold", "粗", "粗體", "太字", "굵게"],
  italic: ["italic", "斜", "斜體", "斜体", "기울임"],
  underline: ["underline", "底線", "底线", "下線", "밑줄"],
};

// Template variable aliases: localized display name -> canonical key
export const VAR_ALIASES = {
  "顧客姓名": "customer_name", "顾客姓名": "customer_name", "お客様名": "customer_name", "고객이름": "customer_name",
  "預約時間": "booking_time", "预约时间": "booking_time", "予約時間": "booking_time", "예약시간": "booking_time",
  "金額": "amount", "金额": "amount", "金額欄": "amount",
  "設計師": "stylist_name", "设计师": "stylist_name",
  "項目": "service_name", "项目": "service_name",
  "店名": "shop_name", "店家名稱": "shop_name",
  "優惠碼": "coupon_code", "优惠码": "coupon_code",
};

function invert(table) {
  const map = new Map();
  for (const [canonical, aliases] of Object.entries(table)) {
    if (!map.has(canonical.toLowerCase())) map.set(canonical.toLowerCase(), canonical);
    for (const a of aliases) { const k = String(a).toLowerCase(); if (!map.has(k)) map.set(k, canonical); }
  }
  return map;
}

export const directiveMap = invert(DIRECTIVES);
export const blockMap = invert(BLOCKS);
export const colorMap = invert(COLORS);
export const fontMap = invert(FONTS);
export const sizeMap = invert(SIZES);
export const effectMap = invert(EFFECTS);
export const buttonSet = new Set(BUTTON.map((s) => s.toLowerCase()));

export const kvMap = (() => {
  const map = new Map();
  for (const [concept, { emoji, aliases }] of Object.entries(KV)) {
    map.set(concept.toLowerCase(), { concept, emoji });
    for (const a of aliases) map.set(String(a).toLowerCase(), { concept, emoji });
  }
  return map;
})();

export function lookup(map, word) {
  if (!word) return undefined;
  return map.get(String(word).trim().toLowerCase());
}
