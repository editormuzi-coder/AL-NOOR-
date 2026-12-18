#!/usr/bin/env node
/**
 * Seerah Library Importer for Al-Noor Islamic App
 *
 * Imports verified, legally authorized / public-domain / open-licensed Seerah content
 * structured after SeerahLibrary.com's 3 Historical Periods:
 *   1. Pre-Prophethood (Until 610 CE · Age 0–40)
 *   2. Makki Period    (610–622 CE · Age 40–53)
 *   3. Madani Period   (622–632 CE · Age 53–63)
 *
 * Across 3 selectable reader languages:
 *   - en    (English): Complete narrative chapters parsed from IslamHouse #1245
 *                      "The Prophet's Biography" (explicit non-copyrighted notice:
 *                      "This book is not copyrighted. Any or all parts of this book
 *                       may be used for educational purposes...").
 *   - ur    (Urdu):    Clean Unicode Urdu assembled from verified open/free-use sources:
 *                      1) IslamHouse #2835687 "Rasul-e-Islam Muhammad (SAW)" by Prof. M. A. as-Suhaim
 *                      2) anno143/Seerah-Timeline-JSON-Dataset (166 dated chronological entries,
 *                         explicitly licensed: "Free to use in personal and commercial projects")
 *                      Preserving original Quranic Arabic quotations + Ibn Hisham classical anchors.
 *   - roman (Roman Urdu): Deterministic, verified transliteration of the Urdu chapters,
 *                         preserving Islamic terms and original Arabic quotations intact.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const OUT_ROOT = path.join(ROOT, 'public', 'data', 'seerah');
const TMP_DIR = '/tmp/seerah-src';

const SOURCES = {
  enDocx: {
    file: path.join(TMP_DIR, 'en-1245.docx'),
    url: 'https://d1.islamhouse.com/data/en/ih_books/single3/en-the-biography-of-the-prophet.docx',
  },
  urDocx: {
    file: path.join(TMP_DIR, 'ur-2835687.docx'),
    url: 'https://d1.islamhouse.com/data/ur/ih_books/single/ur-urd-ras-alis-sa-al-3al-wa-sal-w.docx',
  },
  annoEn: {
    file: path.join(TMP_DIR, 'anno_en.json'),
    url: 'https://raw.githubusercontent.com/anno143/Seerah-Timeline-JSON-Dataset/main/Seerah_Timeline_en.json',
  },
  annoUr: {
    file: path.join(TMP_DIR, 'anno_ur.json'),
    url: 'https://raw.githubusercontent.com/anno143/Seerah-Timeline-JSON-Dataset/main/Seerah_Timeline_ur.json',
  },
  annoAr: {
    file: path.join(TMP_DIR, 'anno_ar.json'),
    url: 'https://raw.githubusercontent.com/anno143/Seerah-Timeline-JSON-Dataset/main/Seerah_Timeline_ar.json',
  },
};

async function ensureSources() {
  fs.mkdirSync(TMP_DIR, { recursive: true });
  for (const src of Object.values(SOURCES)) {
    if (fs.existsSync(src.file) && fs.statSync(src.file).size > 1000) continue;
    console.log(`Downloading ${src.url}...`);
    const res = await fetch(src.url);
    if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${src.url}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(src.file, buf);
  }
}

// ---------------------------------------------------------------------------
// 1. DOCX XML Paragraph Extractor (preserves AGA Arabesque honorific symbols)
// ---------------------------------------------------------------------------
function extractDocxParagraphs(docxPath) {
  const pyScript = `
import json, sys, zipfile, xml.etree.ElementTree as ET
path = sys.argv[1]
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
SYM_MAP = {
    "F072": "ﷺ",
    "F074": "RA",
    "F075": "AS",
    "F079": "RH",
}
with zipfile.ZipFile(path) as z:
    tree = ET.fromstring(z.read("word/document.xml"))
paras = []
for p in tree.findall(".//" + W + "p"):
    parts = []
    for child in p.iter():
        if child.tag == W + "t" and child.text:
            parts.append(child.text)
        elif child.tag == W + "sym":
            ch = child.attrib.get(W + "char", "")
            parts.append(SYM_MAP.get(ch, ""))
    txt = "".join(parts).strip()
    if txt:
        paras.append(txt)
print(json.dumps(paras, ensure_ascii=False))
`;
  const raw = execFileSync('python3', ['-c', pyScript, docxPath], {
    maxBuffer: 32 * 1024 * 1024,
    encoding: 'utf8',
  });
  return JSON.parse(raw);
}

function cleanEnglishProse(text) {
  return text
    .replace(/\u202c|\u202b|\u202a|\u200f|\u200e/g, '')
    .replace(/\(\s*ﷺ\s*\)/g, 'ﷺ')
    .replace(/Muhammed\s*\(\s*\)/g, 'Muhammad ﷺ')
    .replace(/Prophet\s*\(\s*\)/g, 'Prophet ﷺ')
    .replace(/Messenger\s*\(\s*\)/g, 'Messenger ﷺ')
    .replace(/\bMuhammed\b/g, 'Muhammad')
    .replace(/\(\s*RA\s*\)/g, '(RA)')
    .replace(/\(\s*AS\s*\)/g, '(AS)')
    .replace(/\(\s*RH\s*\)/g, '(RH)')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanUrduProse(text) {
  return text
    .replace(/[\u202a-\u202e\u200e\u200f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// ---------------------------------------------------------------------------
// 2. Deterministic Urdu -> Roman Urdu Transliteration Engine
// ---------------------------------------------------------------------------
function normalizeUrduScript(s) {
  return s
    .replace(/[ىي]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[ةۃ]/g, 'ہ')
    .replace(/ۂ/g, 'ہِ')
    .replace(/[\u202a-\u202e\u200e\u200f]/g, '');
}

const URDU_PHRASE_MAP = [
  ['صلی اللہ علیہ وآلہ وسلم', 'Sallallahu Alaihi Wasallam'],
  ['صلی اللہ علیہ وسلم', 'Sallallahu Alaihi Wasallam'],
  ['رضی اللہ عنہم اجمعین', 'Raziyallahu Anhum Ajmain'],
  ['رضی اللہ عنہما', 'Raziyallahu Anhuma'],
  ['رضی اللہ عنہم', 'Raziyallahu Anhum'],
  ['رضی اللہ عنہا', 'Raziyallahu Anha'],
  ['رضی اللہ عنہ', 'Raziyallahu Anhu'],
  ['علیہ الصلاۃ والسلام', 'Alaihis-Salatu Was-Salam'],
  ['علیہم السلام', 'Alaihimus-Salam'],
  ['علیہ السلام', 'Alaihis-Salam'],
  ['رحمۃ اللہ علیہ', 'Rahmatullahi Alaih'],
  ['اللہ تعالیٰ', 'Allah Taala'],
  ['اللہ تعالی', 'Allah Taala'],
  ['اللہ رب العالمین', 'Allah Rabbul-Alameen'],
  ['نبی کریم ﷺ', 'Nabi Kareem ﷺ'],
  ['رسول اللہ ﷺ', 'Rasulullah ﷺ'],
  ['رسولِ اسلام', 'Rasul-e-Islam'],
  ['نبی ﷺ', 'Nabi ﷺ'],
  ['آپ ﷺ', 'Aap ﷺ'],
  ['محمد ﷺ', 'Muhammad ﷺ'],
  ['مکہ مکرمہ', 'Makkah Mukarramah'],
  ['مدینہ منورہ', 'Madinah Munawwarah'],
  ['بیت المقدس', 'Baitul-Maqdis'],
  ['بیت اللہ', 'Baitullah'],
  ['مسجدِ حرام', 'Masjid-e-Haram'],
  ['مسجدِ نبوی', 'Masjid-e-Nabawi'],
  ['مسجدِ قبا', 'Masjid-e-Quba'],
  ['مسجدِ ضرار', 'Masjid-e-Zirar'],
  ['حجرِ اسود', 'Hajar-e-Aswad'],
  ['غارِ حرا', 'Ghar-e-Hira'],
  ['غارِ ثور', 'Ghar-e-Thaur'],
  ['کوہِ صفا', 'Koh-e-Safa'],
  ['شعبِ ابی طالب', "Shi'b Abi Talib"],
  ['عام الفیل', 'Aamul-Feel'],
  ['حلف الفضول', 'Hilful-Fudul'],
  ['حربِ فجار', 'Harb-e-Fijar'],
  ['عام الحزن', 'Aamul-Huzn'],
  ['اسراء و معراج', "Isra o Mi'raj"],
  ['بیعتِ عقبہ اولیٰ', "Bai'at-e-Aqabah Ula"],
  ['بیعتِ عقبہ ثانیہ', "Bai'at-e-Aqabah Thaniyah"],
  ['بیعتِ رضوان', "Bai'at-e-Rizwan"],
  ['میثاقِ مدینہ', 'Misaq-e-Madinah'],
  ['صلحِ حدیبیہ', 'Sulh-e-Hudaybiyah'],
  ['فتحِ مکہ', 'Fath-e-Makkah'],
  ['حجۃ الوداع', 'Hajjatul-Wada'],
  ['حجہ الوداع', 'Hajjatul-Wada'],
  ['عمرۃ القضاء', 'Umratul-Qada'],
  ['عمرہ القضاء', 'Umratul-Qada'],
  ['غزوہ بدر الکبری', 'Ghazwah-e-Badr Al-Kubra'],
  ['غزوۂ بدر', 'Ghazwah-e-Badr'],
  ['غزوہ بدر', 'Ghazwah-e-Badr'],
  ['غزوۂ اُحد', 'Ghazwah-e-Uhud'],
  ['غزوۂ احد', 'Ghazwah-e-Uhud'],
  ['غزوہ احد', 'Ghazwah-e-Uhud'],
  ['غزوۂ خندق', 'Ghazwah-e-Khandaq'],
  ['غزوۂ احزاب', 'Ghazwah-e-Ahzab'],
  ['غزوۂ خیبر', 'Ghazwah-e-Khaybar'],
  ['غزوۂ حنین', 'Ghazwah-e-Hunayn'],
  ['غزوۂ تبوک', 'Ghazwah-e-Tabuk'],
  ['غزوۂ موتہ', "Ghazwah-e-Mu'tah"],
  ['غزوۂ بنی قریظہ', 'Ghazwah-e-Banu Qurayzah'],
  ['غزوۂ بنی نضیر', 'Ghazwah-e-Banu Nadir'],
  ['غزوۂ بنی قینقاع', 'Ghazwah-e-Banu Qaynuqa'],
  ['غزوۂ بنی مصطلق', 'Ghazwah-e-Banu Mustaliq'],
  ['غزوۂ بنو المصطلق', 'Ghazwah-e-Banul-Mustaliq'],
  ['بئرِ معونہ', "Bi'r-e-Ma'unah"],
  ['واقعۂ افک', 'Waqiah-e-Ifk'],
  ['عام الوفود', 'Aamul-Wufud'],
  ['تحویلِ قبلہ', 'Tahweel-e-Qiblah'],
  ['دارِ ارقم', 'Dar-e-Arqam'],
  ['دارالندوہ', 'Dar-un-Nadwah'],
  ['جبلِ نور', 'Jabal-e-Noor'],
  ['جبلِ رماۃ', 'Jabal-e-Rumat'],
  ['قبل ہجرت', 'Qabl-e-Hijrat'],
  ['ربیع الاول', 'Rabi-ul-Awwal'],
  ['ربیع الثانی', 'Rabi-ul-Thani'],
  ['جمادی الاولیٰ', 'Jumada-ul-Ula'],
  ['جمادی الثانیہ', 'Jumada-ul-Thaniyah'],
  ['ذوالقعدہ', "Dhul-Qa'dah"],
  ['ذوالحجہ', 'Dhul-Hijjah'],
  ['ابو بکر صدیق', 'Abu Bakr Siddiq'],
  ['ابو بکر', 'Abu Bakr'],
  ['ابوبکر', 'Abu Bakr'],
  ['عمر بن خطاب', 'Umar bin Khattab'],
  ['عمر بن الخطاب', 'Umar bin Al-Khattab'],
  ['عثمان بن عفان', 'Uthman bin Affan'],
  ['علی بن ابی طالب', 'Ali bin Abi Talib'],
  ['خدیجہ بنت خویلد', 'Khadijah bint Khuwaylid'],
  ['عبدالمطلب', 'Abdul-Muttalib'],
  ['عبد اللہ', 'Abdullah'],
  ['عبداللہ', 'Abdullah'],
  ['عبدالرحمن', 'Abdur-Rahman'],
  ['ابو طالب', 'Abu Talib'],
  ['ابوطالب', 'Abu Talib'],
  ['ابو سفیان', 'Abu Sufyan'],
  ['ابوسفیان', 'Abu Sufyan'],
  ['ابو سلمہ', 'Abu Salamah'],
  ['ابوسلمہ', 'Abu Salamah'],
  ['ابو جہل', 'Abu Jahl'],
  ['ابوجہل', 'Abu Jahl'],
  ['ابو لہب', 'Abu Lahab'],
  ['ابولہب', 'Abu Lahab'],
  ['حلیمہ سعدیہ', 'Halimah Sadiyah'],
  ['ورقہ بن نوفل', 'Waraqah bin Nawfal'],
  ['جعفر بن ابی طالب', 'Jafar bin Abi Talib'],
  ['خالد بن ولید', 'Khalid bin Walid'],
  ['سلمان فارسی', 'Salman Farsi'],
  ['زید بن حارثہ', 'Zayd bin Harithah'],
  ['معاذ بن جبل', 'Muadh bin Jabal'],
  ['بنو ہاشم', 'Banu Hashim'],
  ['بنو نضیر', 'Banu Nadir'],
  ['بنو قریظہ', 'Banu Qurayzah'],
  ['بنو قینقاع', 'Banu Qaynuqa'],
  ['بنو سلیم', 'Banu Sulaym'],
  ['بنو عمرو بن عوف', 'Banu Amr bin Awf'],
  ['اہلِ کتاب', 'Ahl-e-Kitab'],
  ['سیرتِ نبوی', 'Seerat-e-Nabawi'],
  ['سیرت النبی', 'Seerat-un-Nabi'],
  ['قرآنِ کریم', 'Quran-e-Kareem'],
  ['صحابہ کرام', 'Sahabah Kiram'],
];

const URDU_WORD_MAP = {
  // Core grammar & connectors
  'اور': 'aur', 'میں': 'mein', 'کی': 'ki', 'کے': 'ke', 'کا': 'ka', 'کو': 'ko',
  'سے': 'se', 'پر': 'par', 'نے': 'ne', 'ہیں': 'hain', 'ہے': 'hai', 'تھا': 'tha',
  'تھی': 'thi', 'تھے': 'the', 'تھیں': 'theen', 'ہو': 'ho', 'ہوں': 'hon',
  'ہوئے': 'huye', 'ہوا': 'hua', 'ہوئی': 'hui', 'ہوتے': 'hote', 'ہوتی': 'hoti',
  'ہوتا': 'hota', 'ہونے': 'hone', 'ہونا': 'hona', 'کر': 'kar', 'کیا': 'kiya',
  'کیے': 'kiye', 'کرتے': 'karte', 'کرتی': 'karti', 'کرتا': 'karta',
  'کرنے': 'karne', 'کرنا': 'karna', 'کریں': 'karein', 'کرے': 'kare', 'کردیا': 'kar diya',
  'گیا': 'gaya', 'گئی': 'gayi', 'گئے': 'gaye', 'گئیں': 'gayeen',
  'دیا': 'diya', 'دی': 'di', 'دے': 'de', 'دیں': 'dein', 'دیتے': 'dete', 'دینے': 'dene', 'دینا': 'dena', 'دیے': 'diye',
  'لیا': 'liya', 'لی': 'li', 'لے': 'le', 'لیتے': 'lete', 'لینا': 'lena', 'لائے': 'laaye',
  'آیا': 'aaya', 'آئی': 'aayi', 'آئے': 'aaye', 'آنے': 'aane', 'آ': 'aa',
  'جا': 'ja', 'جائے': 'jaaye', 'جائیں': 'jaayein', 'جانے': 'jaane', 'جاتے': 'jaate',
  'رہا': 'raha', 'رہی': 'rahi', 'رہے': 'rahe', 'رہیں': 'raheen',
  'رکھا': 'rakha', 'رکھی': 'rakhi', 'رکھتے': 'rakhte', 'چکے': 'chuke',
  'پہنچا': 'pohncha', 'پہنچی': 'pohnchi', 'پہنچے': 'pohnche',
  'نکلے': 'nikle', 'نکلنے': 'nikalne', 'لوٹا': 'lauta', 'لوٹے': 'laute',
  'پا': 'paa', 'مل': 'mil', 'ملے': 'mile', 'ملنے': 'milne',
  'بھیجا': 'bheja', 'بھیجے': 'bheje', 'بھیجی': 'bheji',
  'بتاتی': 'batati', 'بتایا': 'bataya', 'کہا': 'kaha', 'کہتے': 'kehte', 'لکھا': 'likha',
  'فرمایا': 'farmaya', 'فرمائیں': 'farmayein', 'فرمان': 'farman', 'ارشاد': 'irshad',
  'اپنے': 'apne', 'اپنی': 'apni', 'اپنا': 'apna',
  'اس': 'is', 'اُس': 'us', 'اسی': 'isi', 'اسے': 'use', 'ان': 'un', 'انہیں': 'unhain', 'انھیں': 'unhain',
  'انھوں': 'unhon', 'انہوں': 'unhon', 'آپ': 'Aap', 'ہم': 'hum',
  'جب': 'jab', 'جبکہ': 'jabkeh', 'تب': 'tab', 'پھر': 'phir', 'تاکہ': 'taake',
  'لیکن': 'lekin', 'مگر': 'magar', 'کیونکہ': 'kyunkeh', 'کیوں': 'kyun',
  'اگر': 'agar', 'اگرچہ': 'agarcheh', 'چنانچہ': 'chunanchah', 'لہذا': 'lehaza', 'نیز': 'neez',
  'بھی': 'bhi', 'ہی': 'hi', 'تو': 'to', 'یا': 'ya', 'و': 'o', 'کہ': 'keh',
  'یہ': 'yeh', 'یہی': 'yehi', 'وہ': 'woh', 'وہی': 'wohi',
  'جو': 'jo', 'جس': 'jis', 'جسے': 'jise', 'جن': 'jin', 'جنہوں': 'jinhon', 'جنھوں': 'jinhon',
  'جہاں': 'jahan', 'وہاں': 'wahan', 'یہاں': 'yahan', 'ہاں': 'haan',
  'کسی': 'kisi', 'کوئی': 'koi', 'کئی': 'kai', 'کچھ': 'kuch', 'سب': 'sab', 'تمام': 'tamaam',
  'ہر': 'har', 'چند': 'chand', 'بعض': "ba'z", 'صرف': 'sirf', 'کم': 'kam',
  'بہت': 'bohat', 'زیادہ': 'ziyadah', 'سارے': 'saare', 'دونوں': 'donon', 'باقی': 'baqi',
  'گا': 'ga', 'گی': 'gi', 'گے': 'ge', 'تک': 'tak', 'لیے': 'liye', 'بغیر': 'baghair', 'سوا': 'siwa',
  'ساتھ': 'saath', 'پاس': 'paas', 'طرف': 'taraf', 'جانب': 'janib', 'سامنے': 'saamne',
  'پہلے': 'pehle', 'پہلی': 'pehli', 'پہلا': 'pehla', 'دوسرے': 'doosre', 'دوسری': 'doosri', 'دوسرا': 'doosra',
  'تیسرے': 'teesre', 'تیسری': 'teesri', 'تیسرا': 'teesra', 'آخری': 'aakhiri', 'آخر': 'aakhir',
  'بعد': 'baad', 'قبل': 'qabl', 'دوران': 'dauran', 'درمیان': 'darmiyan', 'اندر': 'andar', 'پیچھے': 'peechhe',
  'جیسے': 'jaise', 'جیسا': 'jaisa', 'طرح': 'tarah', 'طور': 'taur', 'بارے': 'baare', 'وجہ': 'wajah',
  'مطابق': 'mutabiq', 'برابر': 'barabar', 'خلاف': 'khilaf', 'علاوہ': 'ilawah',
  'والا': 'wala', 'والی': 'wali', 'والے': 'wale', 'والوں': 'walon',
  'نہیں': 'nahin', 'نہ': 'na', 'مت': 'mat', 'بلکہ': 'balkeh', 'یعنی': 'yani', 'مثلاً': 'maslan',
  'تقریباً': 'taqreeban', 'تقریبا': 'taqreeban', 'اندازاً': 'andazan', 'اندازا': 'andazan', 'انداز': 'andaaz',

  // Numbers & Calendar
  'ایک': 'ek', 'دو': 'do', 'تین': 'teen', 'چار': 'chaar', 'پانچ': 'paanch', 'چھ': 'chhah',
  'سات': 'saat', 'آٹھ': 'aath', 'نو': 'nau', 'دس': 'das', 'گیارہ': 'gyarah', 'بارہ': 'barah',
  'تیرہ': 'terah', 'چودہ': 'chaudah', 'پندرہ': 'pandrah', 'سولہ': 'solah', 'سترہ': 'satrah',
  'انیس': 'unnees', 'بیس': 'bees', 'پچیس': 'pachchees', 'پینتیس': 'paintees', 'چالیس': 'chalees',
  'پچاس': 'pachas', 'ساٹھ': 'saathh', 'ستر': 'sattar', 'ترسٹھ': 'tirsath', 'سو': 'sau',
  'ہزار': 'hazar', 'لاکھ': 'laakh', 'سن': 'san', 'ہجری': 'Hijri', 'کیلنڈر': 'calendar',
  'ربیع': 'Rabi', 'الاول': 'al-Awwal', 'شوال': 'Shawwal', 'رمضان': 'Ramadan', 'صفر': 'Safar',
  'محرم': 'Muharram', 'رجب': 'Rajab', 'شعبان': "Sha'ban", 'ذوالقعدہ': "Dhul-Qa'dah", 'ذوالحجہ': 'Dhul-Hijjah',
  'سال': 'saal', 'عمر': 'umar', 'ماہ': 'maah', 'مہینے': 'mahine', 'دن': 'din', 'رات': 'raat',
  'صبح': 'subah', 'شام': 'shaam', 'وقت': 'waqt', 'زمانے': 'zamane', 'موسم': 'mausam', 'بار': 'baar',
  'پیر': 'Peer', 'جمعہ': 'Jumuah', 'ہفتہ': 'Haftah', 'اتوار': 'Itwar', 'منگل': 'Mangal', 'بدھ': 'Budh', 'جمعرات': 'Jumerat',

  // Seerah, Names, Titles & Islamic Terms
  'اللہ': 'Allah', 'الله': 'Allah', 'رب': 'Rabb', 'تعالی': 'Taala', 'العالمین': 'Al-Alameen',
  'صلی': 'Sallallahu', 'علیہ': 'Alaihi', 'علیہم': 'Alaihim', 'وسلم': 'Wasallam',
  'السلام': 'As-Salam', 'رضی': 'Raziyallahu', 'حضرت': 'Hazrat',
  'رسول': 'Rasul', 'نبی': 'Nabi', 'انبیاء': 'Anbiya', 'محمد': 'Muhammad', 'کریم': 'Kareem',
  'مبارک': 'Mubarak', 'باسعادت': 'Basaadat', 'عظیم': 'Azeem', 'کرام': 'Kiram',
  'بن': 'bin', 'بنت': 'bint', 'بنو': 'Banu', 'ابی': 'Abi', 'ابو': 'Abu', 'ام': 'Umm',
  'اسلام': 'Islam', 'اسلامیہ': 'Islamiyah', 'مسلمان': 'Musalman', 'مسلمانوں': 'Musalmanon',
  'دین': 'deen', 'شریعت': 'Shariat', 'قرآن': 'Quran', 'سورہ': 'Surah', 'سورت': 'surat',
  'آیت': 'ayat', 'آیات': 'ayaat', 'حدیث': 'Hadith', 'تلاوت': 'tilawat', 'علم': 'ilm',
  'مکہ': 'Makkah', 'مدینہ': 'Madinah', 'یثرب': 'Yathrib', 'طائف': 'Taif', 'حبشہ': 'Habashah',
  'خیبر': 'Khaybar', 'بدر': 'Badr', 'احد': 'Uhud', 'خندق': 'Khandaq', 'حدیبیہ': 'Hudaybiyah',
  'تبوک': 'Tabuk', 'حنین': 'Hunayn', 'قبا': 'Quba', 'حرا': 'Hira', 'غار': 'Ghar',
  'قریش': 'Quraysh', 'ہاشم': 'Hashim', 'انصار': 'Ansar', 'مہاجرین': 'Muhajirin',
  'کفار': 'Kuffar', 'مشرکین': 'Mushrikeen', 'یہود': 'Yahood', 'منافقین': 'Munafiqeen',
  'صحابہ': 'Sahabah', 'عرب': 'Arab', 'قوم': 'qaum', 'قبیلہ': 'qabeelah', 'قبائل': 'qabail', 'خاندان': 'khandan',
  'ابوبکر': 'Abu Bakr', 'بکر': 'Bakr', 'عمر': 'Umar', 'عثمان': 'Uthman', 'علی': 'Ali',
  'خدیجہ': 'Khadijah', 'عائشہ': 'Aishah', 'فاطمہ': 'Fatimah', 'زینب': 'Zainab',
  'حمزہ': 'Hamzah', 'زید': 'Zayd', 'سعد': "Sa'd", 'خالد': 'Khalid', 'عمرو': 'Amr',
  'طالب': 'Talib', 'ابراہیم': 'Ibrahim', 'اسماعیل': 'Ismail', 'موسی': 'Musa', 'عیسی': 'Isa',
  'ولید': 'Walid', 'عاص': 'Aas', 'حارثہ': 'Harithah', 'حارث': 'Harith', 'عوف': 'Awf',
  'ورقہ': 'Waraqah', 'نجاشی': 'Najashi', 'جبریل': 'Jibril', 'آمنہ': 'Aminah', 'حلیمہ': 'Halimah',
  'عبدالمطلب': 'Abdul-Muttalib', 'عبداللہ': 'Abdullah', 'عبدالرحمن': 'Abdur-Rahman',

  // Common Seerah Nouns & Verbs
  'غزوہ': 'Ghazwah', 'غزوات': 'Ghazwaat', 'سریہ': 'Sariyyah', 'سرایا': 'Saraya', 'مہم': 'muhim',
  'جنگ': 'jang', 'لڑائی': 'larai', 'لشکر': 'lashkar', 'فتح': 'fath', 'فتحیاب': 'fathyab',
  'حملہ': 'hamlah', 'محاصرہ': 'muhasarah', 'بائیکاٹ': 'boycott', 'معاہدہ': "mu'ahadah", 'معاہدے': "mu'ahade",
  'بیعت': "bai'at", 'عقبہ': 'Aqabah', 'ہجرت': 'hijrat', 'دعوت': 'dawat', 'اعلان': 'elaan', 'اعلانیہ': 'elaniyah',
  'خفیہ': 'khufiyah', 'ابتدائی': 'ibtidai', 'آغاز': 'aaghaz', 'شروع': 'shuru', 'نازل': 'nazil', 'وحی': 'wahi',
  'نبوت': 'nubuwwat', 'رسالت': 'risalat', 'اسراء': 'Isra', 'معراج': "Mi'raj", 'تحویل': 'tahweel', 'قبلہ': 'Qiblah',
  'شق': 'shaq', 'صدر': 'sadr', 'نسب': 'nasab', 'نام': 'naam', 'ولادت': 'wiladat', 'پیدائش': 'paidaish', 'پیدا': 'paida',
  'رضاعت': "riza'at", 'دودھ': 'doodh', 'بچپن': 'bachpan', 'بچوں': 'bachon', 'کفالت': 'kifalat',
  'تعمیر': "ta'meer", 'تکمیل': 'takmeel', 'نکاح': 'nikah', 'شادی': 'shadi', 'وفات': 'wafat', 'انتقال': 'intiqal',
  'وصال': 'wisaal', 'تدفین': 'tadfeen', 'موت': 'maut', 'قتل': 'qatl', 'خون': 'khoon', 'شہید': 'shaheed', 'شہادت': 'shahadat',
  'قیدی': 'qaidi', 'آزاد': 'aazad', 'معاف': 'maaf', 'حکم': 'hukm', 'اجازت': 'ijazat', 'انکار': 'inkar',
  'قبول': 'qubool', 'مخالفت': 'mukhalifat', 'سازش': 'sazish', 'مقابلہ': 'muqabalah', 'حفاظت': 'hifazat', 'مدد': 'madad',
  'پیغام': 'paigham', 'سفیر': 'safeer', 'خط': 'khat', 'خطوط': 'khutoot', 'خطبہ': 'khutbah', 'وفد': 'wafd', 'سردار': 'sardar', 'سرداروں': 'sardaron',
  'بادشاہ': 'badshah', 'عہد': 'ahd', 'میثاق': 'misaq', 'مواخات': 'muwakhat', 'حج': 'Hajj', 'عمرہ': 'Umrah',
  'نماز': 'namaz', 'روزہ': 'rozah', 'زکوۃ': 'zakat', 'مسجد': 'masjid', 'کعبہ': "Ka'bah", 'بت': 'but', 'پرستی': 'parasti',
  'عبادت': 'ibadat', 'ایمان': 'iman', 'کفر': 'kufr', 'شرک': 'shirk', 'توحید': 'tawheed', 'اخلاق': 'akhlaq',
  'رحمت': 'rahmat', 'برکت': 'barkat', 'سلام': 'salam', 'امن': 'amn', 'ظلم': 'zulm', 'صبر': 'sabr', 'شکر': 'shukr',
  'حق': 'haq', 'باطل': 'batil', 'گواہی': 'gawahi', 'دلیل': 'daleel', 'دلائل': 'dalail', 'نشانی': 'nishani', 'نشانیاں': 'nishaniyan',
  'معجزہ': "mu'jizah", 'معجزات': "mu'jizaat", 'شمائل': 'shamail', 'حالات': 'haalaat', 'واقعہ': 'waqiah', 'واقعات': 'waqiat',
  'تاریخی': 'tareekhi', 'تاریخ': 'tareekh', 'تاریخیں': 'tareekhein', 'حوالہ': 'hawalah', 'حوالے': 'hawale',
  'امور': 'umoor', 'زندگی': 'zindagi', 'دنیا': 'dunya', 'انسان': 'insan', 'لوگ': 'log', 'لوگوں': 'logon',
  'افراد': 'afraad', 'مرد': 'mard', 'عورت': 'aurat', 'اولاد': 'aulaad', 'والد': 'walid', 'والدہ': 'walidah',
  'دادا': 'dada', 'چچا': 'chacha', 'بیوی': 'biwi', 'بیٹا': 'beta', 'بیٹے': 'bete', 'بیٹی': 'beti', 'بیٹیاں': 'betiyan', 'صاحبزادی': 'sahibzadi',
  'شہر': 'shehar', 'میدان': 'maidan', 'پہاڑ': 'pahaar', 'وادی': 'waadi', 'زمین': 'zameen', 'جگہ': 'jagah', 'مقام': 'muqam',
  'گھر': 'ghar', 'قافلہ': 'qafilah', 'قافلے': 'qafile', 'سفر': 'safar', 'واپسی': 'wapsi', 'واپس': 'wapas',
  'تشریف': 'tashreef', 'روانہ': 'rawanah', 'داخل': 'dakhil', 'شامل': 'shamil', 'جاری': 'jaari', 'جمع': 'jama',
  'مال': 'maal', 'ہاتھ': 'haath', 'سر': 'sar', 'عزت': 'izzat', 'عقل': 'aql', 'محبت': 'muhabbat', 'بات': 'baat',
  'خبر': 'khabar', 'ذکر': 'zikr', 'بیان': 'bayan', 'پیش': 'pesh', 'طے': 'tay', 'ادا': 'ada', 'عطا': 'ata',
  'قیادت': 'qiyadat', 'ذات': 'zaat', 'چھوڑ': 'chhor', 'بڑے': 'bare', 'بڑی': 'bari', 'بڑا': 'bara', 'چھوٹے': 'chhote',
  'نئے': 'naye', 'نئی': 'nayi', 'نیا': 'naya', 'پرانے': 'purane', 'عام': 'aam', 'خاص': 'khaas',
  'صحیح': 'sahih', 'کردہ': 'kardah', 'موجود': 'maujood', 'پیش': 'pesh', 'سیرت': 'Seerat',
  'ال': 'al', 'من': 'min', 'فی': 'fi', 'عن': 'an', 'علی': 'Ali', 'مستند': 'mustanad', 'زمانی': 'zamani', 'کارپس': 'corpus',
};

const CHAR_CONSONANTS = {
  'ب': 'b', 'پ': 'p', 'ت': 't', 'ٹ': 't', 'ث': 's',
  'ج': 'j', 'چ': 'ch', 'ح': 'h', 'خ': 'kh',
  'د': 'd', 'ڈ': 'd', 'ذ': 'z', 'ر': 'r', 'ڑ': 'r',
  'ز': 'z', 'ژ': 'zh', 'س': 's', 'ش': 'sh', 'ص': 's',
  'ض': 'z', 'ط': 't', 'ظ': 'z', 'ع': 'a', 'غ': 'gh',
  'ف': 'f', 'ق': 'q', 'ک': 'k', 'ك': 'k', 'گ': 'g',
  'ل': 'l', 'م': 'm', 'ن': 'n', 'ں': 'n', 'ه': 'h',
  'ھ': 'h', 'ہ': 'h', 'ة': 'h', 'ۃ': 'h', 'ء': "'", 'ئ': 'i', 'ؤ': 'o',
};

const VOWEL_CONTRIB = {
  'آ': 'aa', 'أ': 'a', 'إ': 'i', 'ا': 'a',
  'و': 'o', 'ی': 'i', 'ي': 'i', 'ے': 'e', 'ى': 'i',
};

const ARABIC_INDIC = {
  '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4',
  '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
  '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
  '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
};

function transliterateUrduWord(rawWord) {
  // Keep combining marks (\p{M}) attached to core!
  const m = rawWord.match(/^([^\p{L}\p{N}\p{M}]*)(.+?)([^\p{L}\p{N}\p{M}]*)$/u);
  if (!m) return rawWord;
  let [, pre, core, post] = m;

  // Map Arabic-Indic digits & Urdu punctuation
  core = normalizeUrduScript(core).replace(/[۰-۹٠-٩]/g, (d) => ARABIC_INDIC[d] || d);
  pre = pre.replace(/[،؛؟۔]/g, (c) => ({ '،': ',', '؛': ';', '؟': '?', '۔': '.' }[c] || c));
  post = post.replace(/[،؛؟۔]/g, (c) => ({ '،': ',', '؛': ';', '؟': '?', '۔': '.' }[c] || c));

  if (/^[A-Za-z0-9_.,:;'"()\-–—ﷺ]+$/.test(core)) {
    return `${pre}${core}${post}`;
  }

  // Handle digits + hamza year marker like 571ء -> 571 CE
  if (/^\d+ء$/.test(core)) {
    return `${pre}${core.slice(0, -1)} CE${post}`;
  }

  // Handle honorific marks attached to names (ؓ ؑ ؒ)
  let suffixTag = '';
  if (core.includes('ؓ') || post.includes('ؓ')) {
    core = core.replace(/ؓ/g, '');
    post = post.replace(/ؓ/g, '');
    suffixTag = ' (RA)';
  }
  if (core.includes('ؑ') || post.includes('ؑ')) {
    core = core.replace(/ؑ/g, '');
    post = post.replace(/ؑ/g, '');
    suffixTag = ' (AS)';
  }
  if (core.includes('ؒ') || post.includes('ؒ')) {
    core = core.replace(/ؒ/g, '');
    post = post.replace(/ؒ/g, '');
    suffixTag = ' (RH)';
  }

  // Detect Urdu izafat (trailing kasra \u0650 or hamza \u0654 on final ہ)
  let izafat = false;
  if (core.endsWith('\u0650') || core.endsWith('\u0654')) {
    izafat = true;
    core = core.slice(0, -1);
  }
  const cleanCore = core.replace(/[\u064B-\u065F\u0670\u0610-\u0615]/g, '');

  if (URDU_WORD_MAP[cleanCore]) {
    return `${pre}${URDU_WORD_MAP[cleanCore]}${suffixTag}${izafat ? '-e-' : ''}${post}`;
  }

  // Phonetic fallback with short-vowel smoothing
  const chars = [...core];
  const parts = [];
  for (let i = 0; i < chars.length; i += 1) {
    const ch = chars[i];
    const next = chars[i + 1];
    const prev = chars[i - 1];

    if (ch === '\u0651') {
      const last = parts[parts.length - 1] || '';
      if (last && !/[aeiou]/i.test(last.slice(-1))) parts.push(last.slice(-1));
      continue;
    }
    if (ch === '\u064E') { parts.push('a'); continue; }
    if (ch === '\u0650') { parts.push('i'); continue; }
    if (ch === '\u064F') { parts.push('u'); continue; }
    if (/[\u064B-\u065F\u0670\u0610-\u0615]/.test(ch)) continue;

    if (ch === 'آ') { parts.push('aa'); continue; }
    if (ch === 'ا') {
      if (i === 0) parts.push('a');
      else if (next === 'ں') parts.push('aa');
      else parts.push('a');
      continue;
    }
    if (ch === 'و') {
      if (i === 0) parts.push('w');
      else if (next === 'ا' || next === 'ی' || next === 'ے') parts.push('w');
      else parts.push('o');
      continue;
    }
    if (ch === 'ی') {
      if (i === 0) parts.push('y');
      else if (i === chars.length - 1) parts.push('i');
      else if (next && (next === 'ا' || next === 'و' || next === 'ے')) parts.push('y');
      else parts.push('ee');
      continue;
    }
    if (ch === 'ے') { parts.push('e'); continue; }
    if (ch === 'ع') {
      if (i === 0 && next === 'ا') parts.push('a');
      else if (i === 0) parts.push('a');
      else if (i === chars.length - 1) parts.push('a');
      else parts.push('a');
      continue;
    }
    if (ch === 'ہ' || ch === 'ھ') {
      if (ch === 'ھ' && prev && 'بپتٹجچدڈڑکگ'.includes(prev)) {
        parts.push('h');
      } else if (i === chars.length - 1 && prev && !'اوےی'.includes(prev)) {
        parts.push('ah');
      } else {
        parts.push('h');
      }
      continue;
    }
    if (CHAR_CONSONANTS[ch] !== undefined) {
      parts.push(CHAR_CONSONANTS[ch]);
      continue;
    }
    if (VOWEL_CONTRIB[ch] !== undefined) {
      parts.push(VOWEL_CONTRIB[ch]);
      continue;
    }
    parts.push(ch);
  }

  let out = parts.join('');
  // Smooth bare initial consonant clusters (e.g. "shq" -> "shaq", "mhm" -> "muham")
  out = out
    .replace(/^([^aeiou']{2,})([^aeiou'])/i, (_, c1, c2) => `${c1}a${c2}`)
    .replace(/([bcdfghjklmnpqrstvwxyz])([bcdfghjklmnpqrstvwxyz])([bcdfghjklmnpqrstvwxyz])/gi, (all, a, b, c) => {
      const diagraphs = new Set(['ch', 'sh', 'kh', 'gh', 'th', 'ph', 'bh', 'dh', 'zh']);
      if (diagraphs.has(a + b) || diagraphs.has(b + c)) return all;
      return `${a}a${b}${c}`;
    });
  out = out.replace(/a{3,}/g, 'aa').replace(/o{3,}/g, 'oo').replace(/e{3,}/g, 'ee').replace(/i{2,}/g, 'i');
  return `${pre}${out}${suffixTag}${izafat ? '-e-' : ''}${post}`;
}

function toRomanUrdu(urduText) {
  if (!urduText) return '';
  // Preserve explicit Quranic / Arabic guillemet blocks ﴿...﴾ untouched
  const protectedBlocks = [];
  let working = urduText.replace(/﴿[^﴾]+﴾/g, (match) => {
    const idx = protectedBlocks.length;
    protectedBlocks.push(match);
    return ` __ARBLOCK_${idx}__ `;
  });

  // Normalize script & punctuation first
  working = normalizeUrduScript(working)
    .replace(/(\d+)ء/g, '$1 CE')
    .replace(/ؓ/g, ' (RA) ')
    .replace(/ؑ/g, ' (AS) ')
    .replace(/ؒ/g, ' (RH) ')
    .replace(/[،]/g, ', ')
    .replace(/[؛]/g, '; ')
    .replace(/[؟]/g, '?')
    .replace(/[۔]/g, '.')
    .replace(/[‘’]/g, "'")
    .replace(/[“”’’‘‘]/g, '"')
    .replace(/[۰-۹٠-٩]/g, (d) => ARABIC_INDIC[d] || d);

  // Replace longest Urdu phrases first
  for (const [urPhrase, romPhrase] of URDU_PHRASE_MAP) {
    if (working.includes(urPhrase)) {
      working = working.split(urPhrase).join(` ${romPhrase} `);
    }
  }

  // Transliterate remaining Urdu tokens
  const tokens = working.split(/\s+/).filter(Boolean);
  const converted = tokens.map((tok) => {
    if (/^__ARBLOCK_\d+__$/.test(tok)) return tok;
    if (/^[\x00-\x7Fﷺ–—•·]+$/.test(tok)) return tok;
    return transliterateUrduWord(tok);
  });

  let joined = converted.join(' ');
  // Clean izafat spacing and punctuation
  joined = joined
    .replace(/-e-\s+/g, '-e-')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/\s+([,.;:?!])/g, '$1')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .replace(/\s{2,}/g, ' ')
    .trim();

  // Capitalize first letter of sentences cleanly
  joined = joined.replace(/(^|[.!?]\s+)([a-z])/g, (_, p1, p2) => p1 + p2.toUpperCase());

  // Restore Arabic blocks
  joined = joined.replace(/__ARBLOCK_(\d+)__/g, (_, idx) => protectedBlocks[Number(idx)] || '');
  return joined.replace(/\s{2,}/g, ' ').trim();
}

// ---------------------------------------------------------------------------
// 3. Build ENGLISH Chapters from IslamHouse #1245 (Non-copyrighted DOCX)
// ---------------------------------------------------------------------------
const EN_CHAPTER_BREAKS = [
  // Pre-Prophethood (p 35 .. 325)
  { start: 35, bookId: 'pre-prophethood', title: 'Social, Moral & Religious Conditions of the World Before Islam', dateLabel: 'Before 570 CE', hijriDate: 'Pre-Islamic Era' },
  { start: 146, bookId: 'pre-prophethood', title: 'The Arabian Peninsula: Land, Tribes & Ancient Prophets', dateLabel: 'Ancient Arabia', hijriDate: 'Before 5th Century CE' },
  { start: 191, bookId: 'pre-prophethood', title: 'Quraysh, Qusayy bin Kilab & Abraha’s Army of the Elephant', dateLabel: '5th Century – 570 CE', hijriDate: 'Up to Aamul-Feel' },
  { start: 227, bookId: 'pre-prophethood', title: 'Makkah: The Metropolis, Economy, Moral & Religious Life', dateLabel: '6th Century CE', hijriDate: 'Pre-Prophethood Makkah' },
  { start: 289, bookId: 'pre-prophethood', title: 'Abdullah & Amina, The Blessed Birth & Early Childhood', dateLabel: '570 – 578 CE', hijriDate: 'Aamul-Feel – Age 8' },
  { start: 305, bookId: 'pre-prophethood', title: 'Guardianship of Abu Talib, Marriage with Khadijah (RA) & Hilful-Fudul', dateLabel: '578 – 605 CE', hijriDate: 'Age 8 – 35' },

  // Makki Period (p 325 .. 725)
  { start: 325, bookId: 'makki-period', title: 'In the Cave of Hira: The Advent of Prophecy & First Revelation', dateLabel: '610 CE', hijriDate: 'Age 40 · Ramadan' },
  { start: 347, bookId: 'makki-period', title: 'The First Muslims & Open Call on Mount Safa', dateLabel: '610 – 613 CE', hijriDate: 'Years 1–3 of Prophethood' },
  { start: 369, bookId: 'makki-period', title: 'Opposition & Persecution by Quraysh; Hamza (RA) Accepts Islam', dateLabel: '613 – 615 CE', hijriDate: 'Years 4–5 of Prophethood' },
  { start: 410, bookId: 'makki-period', title: 'Migration to Abyssinia & Address of Ja‘far (RA) Before Negus', dateLabel: '615 CE', hijriDate: 'Year 5 of Prophethood' },
  { start: 429, bookId: 'makki-period', title: 'Umar (RA) Embraces Islam & The Boycott in Shi‘b Abi Talib', dateLabel: '616 – 619 CE', hijriDate: 'Years 6–10 of Prophethood' },
  { start: 468, bookId: 'makki-period', title: 'The Year of Grief, Journey to Ta’if & Al-Isra wal-Mi‘raj', dateLabel: '619 – 621 CE', hijriDate: 'Years 10–11 of Prophethood' },
  { start: 514, bookId: 'makki-period', title: 'The Pledges of ‘Aqabah & Spread of Islam in Madinah', dateLabel: '620 – 622 CE', hijriDate: 'Years 11–13 of Prophethood' },
  { start: 603, bookId: 'makki-period', title: 'The Emigration (Al-Hijrah) to Madinah & The People of Yathrib', dateLabel: '622 CE', hijriDate: '1 AH / Safar–Rabi-ul-Awwal' },

  // Madani Period (p 726 .. 1326)
  { start: 726, bookId: 'madani-period', title: 'Arrival at Quba, Masjid an-Nabawi, Brotherhood & Covenant of Madinah', dateLabel: '622 – 623 CE', hijriDate: '1 AH' },
  { start: 763, bookId: 'madani-period', title: 'Hypocrisy, Jewish Hostility, Change of Qiblah & Permission to Defend', dateLabel: '623 – 624 CE', hijriDate: '1 – 2 AH' },
  { start: 822, bookId: 'madani-period', title: 'The Decisive Battle of Badr', dateLabel: '624 CE', hijriDate: '17 Ramadan 2 AH' },
  { start: 836, bookId: 'madani-period', title: 'The Battle of Uhud, Bi’r Ma‘una & Expulsion of Banu an-Nadir', dateLabel: '625 – 626 CE', hijriDate: '3 – 4 AH' },
  { start: 864, bookId: 'madani-period', title: 'The Battle of the Trenches (Ahzab), Banu Qurayza & Banu al-Mustaliq', dateLabel: '627 CE', hijriDate: '5 AH' },
  { start: 902, bookId: 'madani-period', title: 'The Truce of Hudaybiyah & The Pledge of Ridhwan', dateLabel: '628 CE', hijriDate: 'Dhul-Qa‘dah 6 AH' },
  { start: 973, bookId: 'madani-period', title: 'Conquest of Makkah, Hunayn, Ta’if, Tabuk & The Year of Deputations', dateLabel: '629 – 631 CE', hijriDate: '8 – 9 AH' },
  { start: 1012, bookId: 'madani-period', title: 'The Farewell Pilgrimage (Hajjatul-Wada) & Final Addresses', dateLabel: '632 CE', hijriDate: 'Dhul-Hijjah 10 AH' },
  { start: 1065, bookId: 'madani-period', title: 'Final Illness, Passing of the Prophet ﷺ & Oath to Abu Bakr (RA)', dateLabel: 'June 632 CE', hijriDate: 'Rabi-ul-Awwal 11 AH' },
  { start: 1143, bookId: 'madani-period', title: 'Letters to Monarchs (Heraclius, Chosroes, Muqawqis & Negus)', dateLabel: '628 – 629 CE', hijriDate: '6 – 7 AH' },
  { start: 1240, bookId: 'madani-period', title: 'Historic Primary Texts: The Covenant of Madinah & Treaty of Hudaybiyah', dateLabel: '1 AH & 6 AH', hijriDate: 'Documentary Appendix' },
];

function buildEnglishChapters(enParas) {
  const byBook = {
    'pre-prophethood': [],
    'makki-period': [],
    'madani-period': [],
  };

  for (let i = 0; i < EN_CHAPTER_BREAKS.length; i += 1) {
    const def = EN_CHAPTER_BREAKS[i];
    const nextStart = i + 1 < EN_CHAPTER_BREAKS.length ? EN_CHAPTER_BREAKS[i + 1].start : enParas.length;
    const slice = enParas.slice(def.start, nextStart);

    const sections = [];
    let currentSection = { paragraphs: [] };

    for (const rawP of slice) {
      const cleaned = cleanEnglishProse(rawP);
      if (!cleaned) continue;

      // Skip exact chapter title duplicate right at start
      if (
        sections.length === 0 &&
        currentSection.paragraphs.length === 0 &&
        cleaned.length < 75 &&
        cleaned.toUpperCase() === cleaned
      ) {
        currentSection.heading = titleCaseHeading(cleaned);
        continue;
      }

      // Detect short subheadings (ALL CAPS or Short Title Case lines without sentence-end punctuation)
      const isAllCapsHeading =
        cleaned.length <= 75 &&
        /[A-Z]{3}/.test(cleaned) &&
        cleaned === cleaned.toUpperCase() &&
        !/[.?!]$/.test(cleaned);
      const isShortTitleHeading =
        cleaned.length <= 60 &&
        !/[.?!,;:"”]$/.test(cleaned) &&
        !/^\d+\./.test(cleaned) &&
        /^[A-Z]/.test(cleaned) &&
        !cleaned.includes('Qur\'aan') &&
        cleaned.split(/\s+/).length <= 8;

      if ((isAllCapsHeading || isShortTitleHeading) && currentSection.paragraphs.length > 0) {
        sections.push(currentSection);
        currentSection = { heading: isAllCapsHeading ? titleCaseHeading(cleaned) : cleaned, paragraphs: [] };
      } else if ((isAllCapsHeading || isShortTitleHeading) && !currentSection.heading && currentSection.paragraphs.length === 0) {
        currentSection.heading = isAllCapsHeading ? titleCaseHeading(cleaned) : cleaned;
      } else {
        currentSection.paragraphs.push(cleaned);
      }
    }
    if (currentSection.paragraphs.length > 0 || currentSection.heading) {
      sections.push(currentSection);
    }

    const list = byBook[def.bookId];
    const chNum = list.length + 1;
    list.push({
      id: `${def.bookId}-en-${String(chNum).padStart(2, '0')}`,
      chapterNumber: chNum,
      bookId: def.bookId,
      lang: 'en',
      title: def.title,
      periodLabel:
        def.bookId === 'pre-prophethood'
          ? 'Pre-Prophethood · Until 610 CE'
          : def.bookId === 'makki-period'
            ? 'Makki Period · 610–622 CE'
            : 'Madani Period · 622–632 CE',
      dateLabel: def.dateLabel,
      hijriDate: def.hijriDate,
      sections: sections.filter((s) => s.paragraphs.length > 0),
      sourceAttribution: "The Prophet's Biography (IslamHouse #1245 · Non-copyrighted educational edition)",
    });
  }

  return byBook;
}

function titleCaseHeading(str) {
  const minor = new Set(['of', 'the', 'and', 'in', 'to', 'on', 'for', 'at', 'with', 'from', 'by', 'or', 'as']);
  return str
    .toLowerCase()
    .split(/\s+/)
    .map((w, idx) => {
      if (w === 'ﷺ') return w;
      if (idx > 0 && minor.has(w)) return w;
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(' ')
    .replace(/\b(quraysh|quraish|makkah|madinah|madina|khadijah|ibrahim|isma'il|abu|talib|bakr|badr|uhud|ta'if|arabia|allah|muslims|ansar|ansaar|hira|safa|ridhwan|hudaybiyah|hunayn|tabuk|heraclius|chosroes|muqauqis|negus|al-nadir|banu|qurayza|hamza)\b/gi, (m) => m.charAt(0).toUpperCase() + m.slice(1));
}

// ---------------------------------------------------------------------------
// 4. Build URDU Chapters (IslamHouse #2835687 + anno143 166-event Urdu Corpus)
// ---------------------------------------------------------------------------
const URDU_CHAPTER_GROUPS = [
  // Pre-Prophethood (16 entries in anno_ur)
  { bookId: 'pre-prophethood', title: 'نسبِ مبارک، ولادتِ باسعادت اور رضاعت (571ء)', eventIds: ['birth', 'nursed-thuwaybah', 'circumcision', 'nursed-haleemah'], suhaimRange: [8, 9] },
  { bookId: 'pre-prophethood', title: 'شقِ صدر، بچپن اور والدہ و دادا کی کفالت (575–579ء)', eventIds: ['chest-opened', 'returned-to-mother', 'mother-dies', 'grandfather-care', 'grandfather-dies'] },
  { bookId: 'pre-prophethood', title: 'شام کا سفر، حربِ فجار اور حلف الفضول', eventIds: ['bahira', 'fijar-wars', 'hilf-al-fudul'] },
  { bookId: 'pre-prophethood', title: 'تجارتِ شام اور حضرت خدیجہؓ سے مبارک نکاح (595ء)', eventIds: ['trade-for-khadijah', 'marriage-khadijah'], suhaimRange: [10, 11] },
  { bookId: 'pre-prophethood', title: 'تعمیرِ کعبہ، حجرِ اسود کی تنصیب اور غارِ حرا میں خلوت (605–610ء)', eventIds: ['kabah-rebuilt', 'hira-seclusion'] },

  // Makki Period (39 entries in anno_ur)
  { bookId: 'makki-period', title: 'غارِ حرا میں پہلی وحی اور دعوت کا آغاز (610ء)', eventIds: ['first-revelation', 'secret-call', 'revelation-pause', 'al-muddaththir'], suhaimRange: [12, 14] },
  { bookId: 'makki-period', title: 'اعلانیہ دعوت، قریش کی مخالفت اور دارِ ارقم', eventIds: ['open-preaching', 'first-bloodshed', 'persecution', 'pilgrim-council', 'dar-al-arqam'] },
  { bookId: 'makki-period', title: 'ہجرتِ حبشہ اولیٰ، سورۂ نجم اور دربارِ نجاشی', eventIds: ['abyssinia-1', 'surah-najm', 'abyssinia-return', 'abyssinia-2', 'negus-court'] },
  { bookId: 'makki-period', title: 'حضرت حمزہؓ اور حضرت عمرؓ کا قبولِ اسلام', eventIds: ['quraish-abu-talib', 'hamzah-islam', 'umar-islam', 'utbah-offer'] },
  { bookId: 'makki-period', title: 'شعبِ ابی طالب میں تین سالہ محاصرہ و بائیکاٹ', eventIds: ['hashim-pact', 'boycott', 'boycott-ends'] },
  { bookId: 'makki-period', title: 'عام الحزن، سفرِ طائف اور جنات کا قرآن سننا', eventIds: ['abu-talib-dies', 'khadijah-dies', 'marriage-sawdah', 'jinn-nakhlah', 'taif'], suhaimRange: [15, 19] },
  { bookId: 'makki-period', title: 'قبائل کو دعوت، بیعتِ عقبہ اولیٰ اور اسراء و معراج', eventIds: ['tribes-call', 'early-yathrib-converts', 'aishah-contract', 'six-yathrib', 'aqabah-1', 'musab-envoy', 'isra-miraj'] },
  { bookId: 'makki-period', title: 'بیعتِ عقبہ ثانیہ، دارالندوہ کی سازش اور ہجرتِ مدینہ (622ء)', eventIds: ['aqabah-2', 'emigration-begins', 'dar-an-nadwah', 'hijrah-departure', 'cave-thawr', 'journey-to-madinah'], suhaimRange: [20, 21] },

  // Madani Period (111 entries in anno_ur)
  { bookId: 'madani-period', title: 'قبا آمد، مسجدِ نبوی، مواخات اور میثاقِ مدینہ (1 ہجری)', eventIds: ['arrival-quba', 'arrival-madinah', 'masjid-nabawi', 'brotherhood', 'madinah-charter', 'aishah-marriage'] },
  { bookId: 'madani-period', title: 'ابتدائی سرایا، تحویلِ قبلہ اور قتال کی اجازت (1–2 ہجری)', eventIds: ['saif-al-bahr', 'rabigh', 'kharrar', 'waddan', 'buwat', 'safwan', 'dhul-ushairah', 'nakhlah', 'fighting-permitted', 'qiblah-change'] },
  { bookId: 'madani-period', title: 'غزوۂ بدر الکبریٰ، پہلی عید اور رمضان کے احکام (2 ہجری)', eventIds: ['ruqaiyah-dies', 'fasting-zakat', 'badr', 'first-eid', 'al-kudr', 'umair-plot'] },
  { bookId: 'madani-period', title: 'بنو قینقاع، غزوۂ سویق اور نکاحِ فاطمہ و علیؓ (2–3 ہجری)', eventIds: ['qainuqa', 'sawiq', 'fatimah-ali', 'dhi-amr', 'marriage-hafsah', 'kab-al-ashraf', 'buhran', 'qaradah'] },
  { bookId: 'madani-period', title: 'غزوۂ اُحد اور غزوۂ حمراء الاسد (شوال 3 ہجری)', eventIds: ['uhud', 'hamra-al-asad', 'abu-salamah-mission', 'marriage-zainab-khuzaimah', 'abdullah-bin-unais'] },
  { bookId: 'madani-period', title: 'سانحۂ رجیع، بئرِ معونہ، بنو نضیر اور بدرِ ثانیہ (4 ہجری)', eventIds: ['ar-raji', 'bir-maunah', 'banu-nadir', 'badr-2', 'marriage-umm-salamah', 'dumat-al-jandal'] },
  { bookId: 'madani-period', title: 'غزوۂ خندق (احزاب) اور بنو قریظہ (5 ہجری)', eventIds: ['trench', 'banu-quraizah', 'marriage-zainab-jahsh', 'abu-rafi', 'thumamah', 'banu-lihyan', 'al-ais-abul-as', 'wadi-al-qura-zaid'] },
  { bookId: 'madani-period', title: 'غزوۂ بنو المصطلق اور واقعۂ افک (5–6 ہجری)', eventIds: ['banu-mustaliq', 'marriage-juwairiyah', 'ifk', 'dumat-abdurrahman', 'fadak-ali', 'wadi-al-qura-fazarah'] },
  { bookId: 'madani-period', title: 'صلحِ حدیبیہ، بیعتِ رضوان اور بادشاہوں کے نام خطوط (6–7 ہجری)', eventIds: ['hudaibiyah', 'letters-to-kings', 'marriage-umm-habibah', 'dhu-qarad'] },
  { bookId: 'madani-period', title: 'فتحِ خیبر، فدک اور مہاجرینِ حبشہ کی واپسی (7 ہجری)', eventIds: ['khaibar', 'khalid-amr-islam', 'jafar-returns', 'marriage-safiyah', 'poisoned-sheep', 'fadak-wadi-qura', 'daws-arrive', 'return-from-khaibar'] },
  { bookId: 'madani-period', title: 'ذات الرقاع، عمرۃ القضاء اور غزوۂ موتہ (7–8 ہجری)', eventIds: ['platoons-7ah', 'dhat-ar-riqa', 'umrat-al-qada', 'marriage-maimunah', 'shuja-hawazin', 'mutah', 'dhat-as-salasil', 'khadrah'] },
  { bookId: 'madani-period', title: 'فتحِ مکہ مکرمہ اور کعبہ کی تطہیر (رمضان 8 ہجری)', eventIds: ['treaty-broken', 'march-to-makkah', 'conquest-makkah', 'idols-destroyed', 'banu-jadhimah'] },
  { bookId: 'madani-period', title: 'غزوۂ حنین، محاصرۂ طائف اور تقسیمِ غنائم (8 ہجری)', eventIds: ['hunain', 'taif-siege', 'jiranah', 'jiranah-umrah', 'kab-bin-zuhair', 'zakat-collectors', 'platoons-9ah', 'umm-kulthum-dies'] },
  { bookId: 'madani-period', title: 'عام الوفود اور غزوۂ تبوک (9 ہجری)', eventIds: ['year-of-delegations', 'najran', 'banu-hanifah', 'udhrah-bali', 'adi-bin-hatim', 'tabuk', 'negus-dies', 'three-left-behind', 'thaqif-delegation', 'ibn-ubai-dies', 'abu-bakr-hajj', 'muadh-yemen'] },
  { bookId: 'madani-period', title: 'حجۃ الوداع اور خطبۂ عرفات و یومِ نحر (10 ہجری)', eventIds: ['ibrahim-dies', 'farewell-hajj', 'arafah-sermon', 'nahr-sermon', 'nakha-delegation'], suhaimRange: [22, 27] },
  { bookId: 'madani-period', title: 'شمائلِ نبوی ﷺ، پیغامِ رسالت اور دلائلِ نبوت', eventIds: [], suhaimRange: [29, 66] },
  { bookId: 'madani-period', title: 'مرضِ وفات، وصالِ نبوی ﷺ اور تدفینِ مبارک (11 ہجری)', eventIds: ['usamah-army', 'uhud-farewell', 'illness-begins', 'abu-bakr-leads-prayer', 'death', 'caliphate-burial'] },
];

function buildUrduChapters(annoUr, annoAr, suhaimUrParas) {
  const urById = Object.fromEntries(annoUr.map((e) => [e.id, e]));
  const arById = Object.fromEntries(annoAr.map((e) => [e.id, e]));

  const byBook = {
    'pre-prophethood': [],
    'makki-period': [],
    'madani-period': [],
  };

  for (const grp of URDU_CHAPTER_GROUPS) {
    const sections = [];
    const hijriDates = [];
    const startDates = [];
    const arRefs = [];

    // Include Suhaim authentic prose sections where mapped
    if (grp.suhaimRange) {
      const [s, e] = grp.suhaimRange;
      const suhaimSlice = suhaimUrParas
        .slice(s, e + 1)
        .map(cleanUrduProse)
        .filter((p) => p && !/^والحمدُ لله رب العالمين\.?$/.test(p));
      if (suhaimSlice.length) {
        let heading = undefined;
        const body = [];
        for (const p of suhaimSlice) {
          if (/^[۱-۹1-9]+-\s/.test(p) && p.length < 90) {
            if (body.length) {
              sections.push({
                ...(heading ? { heading } : {}),
                paragraphs: [...body],
                sourceRef: 'رسولِ اسلام محمد ﷺ (پروفیسر محمد بن عبداللہ السحیم · IslamHouse)',
              });
              body.length = 0;
            }
            heading = p.replace(/^[۱-۹1-9]+-\s*/, '');
          } else {
            body.push(p);
          }
        }
        if (body.length) {
          sections.push({
            ...(heading ? { heading } : {}),
            paragraphs: body,
            sourceRef: 'رسولِ اسلام محمد ﷺ (پروفیسر محمد بن عبداللہ السحیم · IslamHouse)',
          });
        }
      }
    }

    // Include every chronological entry cleanly
    for (const id of grp.eventIds) {
      const ev = urById[id];
      const evAr = arById[id];
      if (!ev) continue;
      if (ev['hijri-date']) hijriDates.push(ev['hijri-date']);
      if (ev.start) startDates.push(ev.start);
      if (evAr?.title) arRefs.push(evAr.title);

      const arQuoteText = evAr
        ? [evAr.title, ...(evAr.commentary || []).slice(0, 1)].join(' — ')
        : undefined;

      sections.push({
        heading: cleanUrduProse(ev.title),
        dateLabel: ev.start ? formatYearSpan(ev.start, ev.end) : undefined,
        hijriDate: ev['hijri-date'] || undefined,
        ...(arQuoteText
          ? {
              arabicQuote: {
                text: arQuoteText,
                reference: ev.source?.section
                  ? `حوالہ: ${ev.source.book.split(',')[0]} — ${ev.source.section} (ص ${ev.source.page ?? '—'})`
                  : undefined,
              },
            }
          : {}),
        paragraphs: (ev.commentary || []).map(cleanUrduProse).filter(Boolean),
        notes: ev.notes ? cleanUrduProse(ev.notes) : undefined,
        sourceRef: ev.source?.section
          ? `${ev.source.section} (ص ${ev.source.page ?? '—'})`
          : undefined,
      });
    }

    const list = byBook[grp.bookId];
    const chNum = list.length + 1;
    list.push({
      id: `${grp.bookId}-ur-${String(chNum).padStart(2, '0')}`,
      chapterNumber: chNum,
      bookId: grp.bookId,
      lang: 'ur',
      title: grp.title,
      periodLabel:
        grp.bookId === 'pre-prophethood'
          ? 'بعثت سے پہلے · 610ء تک'
          : grp.bookId === 'makki-period'
            ? 'مکی دور · 610ء تا 622ء'
            : 'مدنی دور · 622ء تا 632ء',
      dateLabel: startDates.length ? formatYearSpan(startDates[0], startDates[startDates.length - 1]) : undefined,
      hijriDate: hijriDates[0],
      arabicReference: arRefs[0],
      sections,
      sourceAttribution: 'رسولِ اسلام محمد ﷺ (IslamHouse) اور مستند زمانی سیرت کارپس (Open Chronological Seerah Dataset)',
    });
  }

  return byBook;
}

function formatYearSpan(start, end) {
  const y1 = String(start || '').slice(0, 4).replace(/^0+/, '');
  const y2 = String(end || '').slice(0, 4).replace(/^0+/, '');
  if (!y1) return '';
  if (y2 && y2 !== y1) return `${y1}–${y2} CE`;
  return `${y1} CE`;
}

// ---------------------------------------------------------------------------
// 5. Build ROMAN URDU Chapters from Urdu Chapters (1-to-1 structural parity)
// ---------------------------------------------------------------------------
function buildRomanUrduChapters(urduByBook) {
  const out = {};
  for (const [bookId, chapters] of Object.entries(urduByBook)) {
    out[bookId] = chapters.map((ch) => ({
      id: ch.id.replace('-ur-', '-roman-'),
      chapterNumber: ch.chapterNumber,
      bookId,
      lang: 'roman',
      title: toRomanUrdu(ch.title),
      periodLabel:
        bookId === 'pre-prophethood'
          ? "Bi'that se Pehle · 610 CE tak"
          : bookId === 'makki-period'
            ? 'Makki Daur · 610–622 CE'
            : 'Madani Daur · 622–632 CE',
      dateLabel: ch.dateLabel,
      hijriDate: ch.hijriDate ? toRomanUrdu(ch.hijriDate) : undefined,
      arabicReference: ch.arabicReference,
      sections: ch.sections.map((sec) => ({
        ...(sec.heading ? { heading: toRomanUrdu(sec.heading) } : {}),
        ...(sec.dateLabel ? { dateLabel: sec.dateLabel } : {}),
        ...(sec.hijriDate ? { hijriDate: toRomanUrdu(sec.hijriDate) } : {}),
        ...(sec.arabicQuote ? { arabicQuote: sec.arabicQuote } : {}),
        paragraphs: sec.paragraphs.map((p) => toRomanUrdu(p)).filter(Boolean),
        ...(sec.notes ? { notes: toRomanUrdu(sec.notes) } : {}),
        ...(sec.sourceRef ? { sourceRef: toRomanUrdu(sec.sourceRef) } : {}),
      })),
      sourceAttribution: 'Rasul-e-Islam Muhammad ﷺ (IslamHouse) aur Mustanad Zamani Seerat Corpus (Roman Urdu Transliteration)',
    }));
  }
  return out;
}

// ---------------------------------------------------------------------------
// 6. Book Definitions (Exact 3 Historical Periods from seerahlibrary.com)
// ---------------------------------------------------------------------------
const BOOK_DEFINITIONS = [
  {
    id: 'pre-prophethood',
    order: 1,
    tone: 'emerald',
    arabic: 'العهد المكي قبل البعثة',
    periodBadge: {
      en: 'Until 610 CE · Up to Age 40',
      ur: '610ء تک · عمر 40 سال تک',
      roman: '610 CE tak · Umar 40 saal tak',
    },
    titles: {
      en: 'Pre-Prophethood',
      ur: 'بعثت سے پہلے',
      roman: "Bi'that se Pehle",
    },
    subtitles: {
      en: "Arabia before Islam, the Prophet's ﷺ lineage and early life",
      ur: 'اسلام سے قبل عرب کے حالات، نسبِ مبارک اور ابتدائی حیاتِ طیبہ',
      roman: 'Islam se qabl Arab ke haalaat, nasab-e-mubarak aur ibtidai hayat-e-tayyibah',
    },
    descriptions: {
      en: "Explores the social, religious, and tribal world of pre-Islamic Arabia, the noble lineage of Prophet Muhammad ﷺ from Prophet Ibrahim and Isma'il (AS), the Year of the Elephant, his blessed birth, upbringing under Halimah as-Sa'diyah, Abu Talib's guardianship, marriage to Khadijah (RA), arbitration at the Ka'bah, and spiritual seclusion in Cave Hira.",
      ur: 'اس جلد میں بعثتِ نبوی ﷺ سے قبل عرب کے معاشرتی و دینی حالات، آپ ﷺ کا نسبِ مبارک، واقعۂ فیل، ولادتِ باسعادت، رضاعتِ حلیمہؓ، کفالتِ عبدالمطلب و ابو طالب، حضرت خدیجہؓ سے نکاح، حجرِ اسود کی تنصیب اور غارِ حرا کی خلوتوں کا مستند بیان شامل ہے۔',
      roman: "Is jild mein Bi'that-e-Nabawi ﷺ se qabl Arab ke mu'asharati o deeni haalaat, Aap ﷺ ka nasab-e-mubarak, Waqiah-e-Feel, Wiladat-e-Basaadat, Riza'at-e-Halimah (RA), kifalat-e-Abdul-Muttalib o Abu Talib, Hazrat Khadijah (RA) se nikah, Hajar-e-Aswad ki tanseeb aur Ghar-e-Hira ki khalwaton ka mustanad bayan shamil hai.",
    },
  },
  {
    id: 'makki-period',
    order: 2,
    tone: 'gold',
    arabic: 'العهد المكي',
    periodBadge: {
      en: '610–622 CE · Age 40–53',
      ur: '610ء تا 622ء · عمر 40 تا 53 سال',
      roman: '610–622 CE · Umar 40–53 saal',
    },
    titles: {
      en: 'Makki Period',
      ur: 'مکی دور',
      roman: 'Makki Daur',
    },
    subtitles: {
      en: 'Revelation, the call in Makkah, hardships and Hijrah',
      ur: 'نزولِ وحی، مکہ میں دعوتِ اسلام، مصائب اور ہجرتِ مدینہ',
      roman: 'Nuzul-e-Wahi, Makkah mein dawat-e-Islam, masaaib aur Hijrat-e-Madinah',
    },
    descriptions: {
      en: 'Covers the thirteen years of Prophethood in Makkah: the first revelation in Cave Hira, early believers in Dar al-Arqam, open call at Mount Safa, persecution by Quraysh, migrations to Abyssinia, conversion of Hamza and Umar (RA), the three-year boycott in Shi‘b Abi Talib, the Year of Grief, journey to Ta’if, Al-Isra wal-Mi‘raj, the Pledges of ‘Aqabah, and the Hijrah to Madinah.',
      ur: 'تیرہ سالہ مکی دور کا مکمل بیان: غارِ حرا میں پہلی وحی، خفیہ و اعلانیہ دعوت، قریش کے مظالم، ہجرتِ حبشہ، حضرت حمزہؓ و عمرؓ کا قبولِ اسلام، شعبِ ابی طالب کا محاصرہ، عام الحزن، سفرِ طائف، معجزۂ اسراء و معراج، بیعتِ عقبہ اولیٰ و ثانیہ اور ہجرتِ مدینہ منورہ۔',
      roman: "Terah saalah Makki daur ka mukammal bayan: Ghar-e-Hira mein pehli wahi, khufiyah o elaniyah dawat, Quraysh ke mazalim, Hijrat-e-Habashah, Hazrat Hamzah o Umar (RA) ka qubool-e-Islam, Shi'b Abi Talib ka muhasarah, Aamul-Huzn, Safar-e-Taif, Mu'jizah-e-Isra o Mi'raj, Bai'at-e-Aqabah aur Hijrat-e-Madinah Munawwarah.",
    },
  },
  {
    id: 'madani-period',
    order: 3,
    tone: 'jade',
    arabic: 'العهد المدني',
    periodBadge: {
      en: '622–632 CE · Age 53–63',
      ur: '622ء تا 632ء · عمر 53 تا 63 سال',
      roman: '622–632 CE · Umar 53–63 saal',
    },
    titles: {
      en: 'Madani Period',
      ur: 'مدنی دور',
      roman: 'Madani Daur',
    },
    subtitles: {
      en: 'Madinan community, treaties, conquest of Makkah and farewell',
      ur: 'مدنی معاشرہ، معاہدات، غزوات، فتحِ مکہ اور حجۃ الوداع',
      roman: "Madani mu'asharah, mu'ahadaat, ghazwaat, Fath-e-Makkah aur Hajjatul-Wada",
    },
    descriptions: {
      en: 'Chronicles the ten foundational years in Madinah: Masjid Quba, Masjid an-Nabawi, Brotherhood and the Constitution of Madinah, Badr, Uhud, Khandaq, Treaty of Hudaybiyah, Letters to Kings, Khaybar, the peaceful Conquest of Makkah, Hunayn, Tabuk, the Year of Deputations, the Farewell Pilgrimage, and the passing of the Messenger of Allah ﷺ.',
      ur: 'دس سالہ مدنی عہدِ نبوت ﷺ کا تفصیلی مطالعہ: مسجدِ قبا و مسجدِ نبوی کی تعمیر، مواخات اور میثاقِ مدینہ، غزواتِ بدر، اُحد اور خندق، صلحِ حدیبیہ، بادشاہوں کے نام خطوط، فتحِ خیبر و فتحِ مکہ، حنین و تبوک، عام الوفود، حجۃ الوداع اور وصالِ نبوی ﷺ۔',
      roman: "Das saalah Madani ahd-e-nubuwwat ﷺ ka tafseeli mutala'ah: Masjid-e-Quba o Masjid-e-Nabawi ki ta'meer, Muwakhat aur Misaq-e-Madinah, Ghazwaat-e-Badr, Uhud aur Khandaq, Sulh-e-Hudaybiyah, badshahon ke naam khutoot, Fath-e-Khaybar o Fath-e-Makkah, Hunayn o Tabuk, Aamul-Wufud, Hajjatul-Wada aur Wisaal-e-Nabawi ﷺ.",
    },
  },
];

// ---------------------------------------------------------------------------
// 7. Write Clean Relational Files & Audit Integrity
// ---------------------------------------------------------------------------
async function main() {
  await ensureSources();

  console.log('Extracting DOCX sources...');
  const enParas = extractDocxParagraphs(SOURCES.enDocx.file);
  const urParas = extractDocxParagraphs(SOURCES.urDocx.file);
  const annoUr = JSON.parse(fs.readFileSync(SOURCES.annoUr.file, 'utf8'));
  const annoAr = JSON.parse(fs.readFileSync(SOURCES.annoAr.file, 'utf8'));

  const enByBook = buildEnglishChapters(enParas);
  const urByBook = buildUrduChapters(annoUr, annoAr, urParas);
  const romanByBook = buildRomanUrduChapters(urByBook);

  // Completely remove all old Seerah directories & stale data
  fs.rmSync(OUT_ROOT, { recursive: true, force: true });
  fs.mkdirSync(OUT_ROOT, { recursive: true });

  const catalogBooks = [];

  for (const def of BOOK_DEFINITIONS) {
    const bookDir = path.join(OUT_ROOT, def.id);
    fs.mkdirSync(bookDir, { recursive: true });

    const chaptersByLang = {
      en: enByBook[def.id],
      ur: urByBook[def.id],
      roman: romanByBook[def.id],
    };

    const toc = {};
    const languagesMeta = {};

    for (const lang of ['ur', 'en', 'roman']) {
      const chapters = chaptersByLang[lang];
      const langDir = path.join(bookDir, lang);
      fs.mkdirSync(langDir, { recursive: true });
      fs.writeFileSync(path.join(langDir, 'chapters.json'), JSON.stringify(chapters), 'utf8');

      toc[lang] = chapters.map((c) => ({
        id: c.id,
        chapterNumber: c.chapterNumber,
        title: c.title,
        periodLabel: c.periodLabel,
        dateLabel: c.dateLabel || '',
        hijriDate: c.hijriDate || '',
        sectionCount: c.sections.length,
        paragraphCount: c.sections.reduce((acc, s) => acc + s.paragraphs.length, 0),
      }));

      languagesMeta[lang] = {
        available: chapters.length > 0,
        chapterCount: chapters.length,
        dir: lang === 'ur' ? 'rtl' : 'ltr',
        sourceLabel:
          lang === 'en'
            ? "The Prophet's Biography (IslamHouse · Educational Public Domain Notice)"
            : lang === 'ur'
              ? 'رسولِ اسلام محمد ﷺ (IslamHouse) اور مستند زمانی سیرت کارپس'
              : 'Rasul-e-Islam ﷺ (IslamHouse) & Chronological Seerah Corpus (Roman Urdu)',
      };
    }

    const meta = {
      id: def.id,
      order: def.order,
      tone: def.tone,
      arabic: def.arabic,
      periodBadge: def.periodBadge,
      titles: def.titles,
      subtitles: def.subtitles,
      descriptions: def.descriptions,
      languages: languagesMeta,
      toc,
      licenseSummary: {
        en: 'Imported exclusively from verified open-licensed and non-copyrighted Islamic educational sources.',
        ur: 'صرف مصدقہ اوپن لائسنس اور آزاد تعلیمی اسلامی مآخذ سے مرتب کردہ مستند مواد۔',
        roman: 'Sirf musaddaqah open-license aur azaad taleemi Islami maakhiz se murattab kardah mustanad mawaad.',
      },
    };

    fs.writeFileSync(path.join(bookDir, 'meta.json'), JSON.stringify(meta, null, 2), 'utf8');

    catalogBooks.push({
      id: def.id,
      order: def.order,
      tone: def.tone,
      arabic: def.arabic,
      periodBadge: def.periodBadge,
      titles: def.titles,
      subtitles: def.subtitles,
      languages: languagesMeta,
    });
  }

  const catalog = {
    generatedAt: new Date().toISOString(),
    periodModel: 'Three Historical Periods (Pre-Prophethood, Makki Period, Madani Period)',
    books: catalogBooks,
  };
  fs.writeFileSync(path.join(OUT_ROOT, 'catalog.json'), JSON.stringify(catalog, null, 2), 'utf8');

  // Automated Integrity Audit
  let auditErrors = 0;
  for (const b of catalogBooks) {
    for (const lang of ['ur', 'en', 'roman']) {
      const chapters = JSON.parse(
        fs.readFileSync(path.join(OUT_ROOT, b.id, lang, 'chapters.json'), 'utf8')
      );
      if (!chapters.length) {
        console.error(`EMPTY BOOK/LANG: ${b.id}/${lang}`);
        auditErrors += 1;
      }
      for (const ch of chapters) {
        const text = JSON.stringify(ch);
        if (text.includes('\uFFFD')) {
          console.error(`U+FFFD found in ${b.id}/${lang}/${ch.id}`);
          auditErrors += 1;
        }
        if (!ch.sections.length || ch.sections.every((s) => !s.paragraphs.length)) {
          console.error(`EMPTY CHAPTER: ${b.id}/${lang}/${ch.id}`);
          auditErrors += 1;
        }
      }
    }
    console.log(
      `✓ ${b.id}: EN=${b.languages.en.chapterCount} ch | UR=${b.languages.ur.chapterCount} ch | ROMAN=${b.languages.roman.chapterCount} ch`
    );
  }

  if (auditErrors > 0) {
    throw new Error(`Seerah audit failed with ${auditErrors} errors`);
  }
  console.log('Seerah 3-book × 3-language database generated & audited cleanly!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
