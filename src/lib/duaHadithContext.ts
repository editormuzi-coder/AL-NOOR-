import type { DuaItem, DuaPlacement } from '@/src/data/coreMeta';

export interface DuaHadithContextEntry {
  en: string;
  ur: string;
  refEn?: string;
  refUr?: string;
  kind: 'hadith' | 'quran' | 'note';
}

/**
 * Verified, concise bilingual Hadith & Quranic context entries for Masnoon Duas.
 * Every entry reflects the actual narration cited in the Al Noor dataset and
 * avoids unverified rewards, invented stories, or unsupported attributions.
 */
export const DUA_HADITH_CONTEXT: Record<string, DuaHadithContextEntry> = {
  // ===== Waking & Sleeping =====
  'wake-up-praise': {
    en: 'Hudhayfah ibn al-Yaman (RA) reported that when the Prophet ﷺ woke up from sleep, he would immediately thank Allah with these words, comparing sleep to a temporary death and waking to the final resurrection.',
    ur: 'حضرت حذیفہ بن یمانؓ سے روایت ہے کہ نبی اکرم ﷺ جب نیند سے بیدار ہوتے تو اللہ کا شکر ادا کرتے ہوئے یہ کلمات فرماتے، جس میں نیند کو عارضی موت اور بیداری کو قیامت کے دن اٹھائے جانے سے تشبیہ دی گئی ہے۔',
    refEn: 'Sahih al-Bukhari 6312, 6324',
    refUr: 'صحیح البخاری 6312، 6324',
    kind: 'hadith',
  },
  'wake-up-body-soul': {
    en: 'Abu Hurayrah (RA) narrated that the Prophet ﷺ taught saying this upon waking, recognizing three blessings: bodily well-being, the return of the soul, and permission to remember Allah.',
    ur: 'حضرت ابوہریرہؓ سے روایت ہے کہ نبی اکرم ﷺ نے بیدار ہونے پر یہ دعا سکھائی، جس میں جسمانی عافیت، روح کی واپسی اور ذکرِ الٰہی کی توفیق پر شکر ادا کیا جاتا ہے۔',
    refEn: 'Jami at-Tirmidhi 3401',
    refUr: 'جامع الترمذی 3401',
    kind: 'hadith',
  },
  'wake-at-night-dhikr': {
    en: '‘Ubadah ibn as-Samit (RA) narrated that the Prophet ﷺ taught that whoever wakes during the night and recites this remembrance, then asks for forgiveness or prays, will have their supplication answered; and if they make wudu and pray, their prayer will be accepted.',
    ur: 'حضرت عبادہ بن صامتؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: جو شخص رات کو بیدار ہو کر یہ ذکر کرے اور پھر مغفرت مانگے یا دعا کرے تو اس کی دعا قبول کی جاتی ہے، اور اگر وضو کر کے نماز پڑھے تو اس کی نماز قبول ہوتی ہے۔',
    refEn: 'Sahih al-Bukhari 1154',
    refUr: 'صحیح البخاری 1154',
    kind: 'hadith',
  },
  'before-sleep-short': {
    en: 'Hudhayfah (RA) and al-Bara’ ibn ‘Azib (RA) reported that when the Prophet ﷺ lay down to sleep, he would recite these concise words placing his life and sleep in Allah’s name.',
    ur: 'حضرت حذیفہؓ اور حضرت براء بن عازبؓ سے روایت ہے کہ نبی اکرم ﷺ جب سونے کے لیے لیٹتے تو اپنا سونا اور جاگنا اللہ کے سپرد کرتے ہوئے یہ مختصر کلمات فرماتے۔',
    refEn: 'Sahih al-Bukhari 6312, 6314',
    refUr: 'صحیح البخاری 6312، 6314',
    kind: 'hadith',
  },
  'sleep-on-right-side': {
    en: 'Abu Hurayrah (RA) reported that the Prophet ﷺ taught lying on the right side before sleeping and reciting this supplication, entrusting one’s soul to Allah’s keeping and forgiveness.',
    ur: 'حضرت ابوہریرہؓ سے روایت ہے کہ نبی اکرم ﷺ نے سوتے وقت دائیں کروٹ لیٹ کر یہ دعا پڑھنے کی تعلیم دی، تاکہ بندہ اپنی روح کو اللہ کی حفاظت اور مغفرت کے حوالے کر دے۔',
    refEn: 'Sahih al-Bukhari 6320; Sahih Muslim 2714',
    refUr: 'صحیح البخاری 6320؛ صحیح مسلم 2714',
    kind: 'hadith',
  },
  'sleep-tasbih-fatimah': {
    en: 'When Fatimah (RA) asked the Prophet ﷺ for a helper due to the fatigue of household work, he taught her and ‘Ali (RA) this bedtime remembrance—saying SubhanAllah 33 times, Alhamdulillah 33 times, and Allahu Akbar 34 times—telling them it was better for them than a servant.',
    ur: 'جب حضرت فاطمہؓ نے گھر کے کاموں کی مشقت کے باعث خادم کی درخواست کی تو نبی اکرم ﷺ نے انہیں اور حضرت علیؓ کو سونے سے پہلے 33 بار سبحان اللہ، 33 بار الحمد للہ اور 34 بار اللہ اکبر پڑھنے کی تلقین فرمائی اور فرمایا کہ یہ تمہارے لیے خادم سے بہتر ہے۔',
    refEn: 'Sahih al-Bukhari 6318; Sahih Muslim 2727',
    refUr: 'صحیح البخاری 6318؛ صحیح مسلم 2727',
    kind: 'hadith',
  },
  'sleep-surrender-soul': {
    en: 'The Prophet ﷺ taught al-Bara’ ibn ‘Azib (RA) to perform wudu as for prayer, lie on his right side, and make this supplication his very last words before sleep. He told him that if he died that night, he would die upon the natural faith (fitrah).',
    ur: 'نبی اکرم ﷺ نے حضرت براء بن عازبؓ کو تلقین فرمائی کہ سونے سے پہلے نماز جیسا وضو کریں، دائیں کروٹ لیٹیں اور آخر میں یہ دعا پڑھیں؛ اور فرمایا کہ اگر اس رات موت آ جائے تو وہ فطرت (اسلام) پر ہو گی۔',
    refEn: 'Sahih al-Bukhari 247, 6311; Sahih Muslim 2710',
    refUr: 'صحیح البخاری 247، 6311؛ صحیح مسلم 2710',
    kind: 'hadith',
  },
  'sleep-punishment-day': {
    en: 'Hafsah (RA), Mother of the Believers, reported that when the Prophet ﷺ wanted to sleep, he placed his right hand beneath his cheek and repeated this plea three times, seeking protection on the Day of Resurrection.',
    ur: 'ام المؤمنین حضرت حفصہؓ بیان کرتی ہیں کہ نبی اکرم ﷺ جب سونے کا ارادہ فرماتے تو اپنا دایاں ہاتھ رخسار کے نیچے رکھتے اور قیامت کے دن عذاب سے پناہ مانگتے ہوئے یہ دعا تین مرتبہ پڑھتے۔',
    refEn: 'Sunan Abu Dawud 5045',
    refUr: 'سنن ابی داؤد 5045',
    kind: 'hadith',
  },
  'waking-bad-dream': {
    en: '‘Amr ibn Shu‘ayb narrated from his grandfather that the Prophet ﷺ taught seeking refuge in Allah’s perfect words when startled or frightened during sleep, so that nothing harms the person.',
    ur: 'حضرت عمرو بن شعیبؒ نے اپنے دادا سے روایت کیا کہ نبی اکرم ﷺ نے نیند میں ڈر یا گھبراہٹ کی حالت میں اللہ کے کامل کلمات کے ذریعے پناہ مانگنے کی تعلیم دی۔',
    refEn: 'Jami at-Tirmidhi 3528',
    refUr: 'جامع الترمذی 3528',
    kind: 'hadith',
  },

  // ===== Morning & Evening Adhkar =====
  'sayyid-al-istighfar': {
    en: 'Shaddad ibn Aws (RA) narrated that the Prophet ﷺ called this the most superior form of seeking forgiveness. Whoever recites it with firm conviction during the day and dies before evening, or during the night and dies before morning, is among the people of Paradise.',
    ur: 'حضرت شداد بن اوسؓ سے روایت ہے کہ نبی اکرم ﷺ نے اسے استغفار کے تمام کلمات کا سردار قرار دیا اور فرمایا کہ جو شخص دن میں یقین کے ساتھ اسے پڑھے اور شام سے پہلے فوت ہو جائے، یا رات کو یقین کے ساتھ پڑھے اور صبح سے پہلے فوت ہو جائے، تو وہ جنتی ہے۔',
    refEn: 'Sahih al-Bukhari 6306',
    refUr: 'صحیح البخاری 6306',
    kind: 'hadith',
  },
  'bismillah-la-yadurru': {
    en: '‘Uthman ibn ‘Affan (RA) narrated that the Prophet ﷺ said whoever recites this three times in the morning and three times in the evening will not be harmed by anything during that time.',
    ur: 'حضرت عثمان بن عفانؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: جو شخص ہر صبح اور شام تین مرتبہ یہ دعا پڑھے تو اسے کوئی چیز نقصان نہیں پہنچاتی۔',
    refEn: 'Sunan Abu Dawud 5088; Jami at-Tirmidhi 3388',
    refUr: 'سنن ابی داؤد 5088؛ جامع الترمذی 3388',
    kind: 'hadith',
  },
  'morning-asbahna-mulk': {
    en: '‘Abdullah ibn Mas‘ud (RA) reported that the Prophet ﷺ regularly began the morning with this remembrance, acknowledging Allah’s sovereignty while asking for the good of the day and seeking refuge from laziness, bad old age, and the punishment of the Fire and grave.',
    ur: 'حضرت عبداللہ بن مسعودؓ بیان کرتے ہیں کہ نبی اکرم ﷺ صبح کے وقت یہ دعا باقاعدگی سے پڑھتے تھے، جس میں اللہ کی بادشاہت کا اقرار، دن کی خیر کی طلب، اور سستی، ناکارہ بڑھاپے اور آگ و قبر کے عذاب سے پناہ شامل ہے۔',
    refEn: 'Sahih Muslim 2723',
    refUr: 'صحیح مسلم 2723',
    kind: 'hadith',
  },
  'evening-amsayna-mulk': {
    en: '‘Abdullah ibn Mas‘ud (RA) narrated that the Prophet ﷺ recited this evening counterpart when nightfall arrived, asking for the good of the night and protection from its harm and from trials of this life and the Hereafter.',
    ur: 'حضرت عبداللہ بن مسعودؓ سے روایت ہے کہ نبی اکرم ﷺ شام کے وقت یہ کلمات فرماتے تھے، جن میں رات کی بھلائی کی دعا اور اس کے شر اور دنیا و آخرت کی آزمائشوں سے پناہ مانگی جاتی ہے۔',
    refEn: 'Sahih Muslim 2723',
    refUr: 'صحیح مسلم 2723',
    kind: 'hadith',
  },
  'morning-evening-afiyah': {
    en: '‘Abdullah ibn ‘Umar (RA) reported that the Prophet ﷺ never left out reciting this supplication every morning and evening, asking Allah for pardon and well-being (al-‘afiyah) in religion, worldly life, family, and wealth.',
    ur: 'حضرت عبداللہ بن عمرؓ بیان کرتے ہیں کہ نبی اکرم ﷺ صبح و شام کبھی یہ دعا نہیں چھوڑتے تھے، جس میں دین، دنیا، اہلِ خانہ اور مال میں عافیت اور ہر سمت سے حفاظت کی دعا کی گئی ہے۔',
    refEn: 'Sunan Abu Dawud 5074; Sunan Ibn Majah 3871',
    refUr: 'سنن ابی داؤد 5074؛ سنن ابن ماجہ 3871',
    kind: 'hadith',
  },
  'audhu-kalimatillah-tammat': {
    en: 'Abu Hurayrah (RA) reported that when a man complained of a scorpion sting at night, the Prophet ﷺ taught that reciting this refuge in Allah’s perfect words in the evening protects from harm.',
    ur: 'حضرت ابوہریرہؓ سے روایت ہے کہ جب ایک شخص نے رات میں بچھو کے ڈسنے کی شکایت کی تو نبی اکرم ﷺ نے شام کے وقت اللہ کے کامل کلمات سے پناہ مانگنے کا یہ ذکر سکھایا۔',
    refEn: 'Sahih Muslim 2708–2709',
    refUr: 'صحیح مسلم 2708–2709',
    kind: 'hadith',
  },
  'subhanallahi-wa-bihamdihi-100': {
    en: 'Abu Hurayrah (RA) narrated that the Prophet ﷺ said whoever says this one hundred times in a day will have their sins forgiven, even if they were like the foam of the sea.',
    ur: 'حضرت ابوہریرہؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: جو شخص دن میں سو مرتبہ یہ تسبیح کہے اس کے گناہ معاف کر دیے جاتے ہیں، خواہ سمندر کے جھاگ کے برابر ہوں۔',
    refEn: 'Sahih al-Bukhari 6405; Sahih Muslim 2691',
    refUr: 'صحیح البخاری 6405؛ صحیح مسلم 2691',
    kind: 'hadith',
  },
  'morning-evil-self': {
    en: 'Abu Bakr as-Siddiq (RA) asked the Prophet ﷺ to teach him words to say in the morning and evening, and the Prophet ﷺ taught him this supplication—also advising him to say it when going to bed.',
    ur: 'حضرت ابوبکر صدیقؓ نے نبی اکرم ﷺ سے صبح و شام پڑھنے کے لیے کوئی دعا سکھانے کی درخواست کی، تو آپ ﷺ نے انہیں یہ دعا سکھائی اور سونے سے پہلے بھی اسے پڑھنے کی ہدایت فرمائی۔',
    refEn: 'Sunan Abu Dawud 5067',
    refUr: 'سنن ابی داؤد 5067',
    kind: 'hadith',
  },
  'morning-bika-asbahna': {
    en: 'Abu Hurayrah (RA) reported that the Prophet ﷺ used to recite this wording in the morning and its corresponding wording in the evening, affirming that life, death, and resurrection are all by Allah’s will.',
    ur: 'حضرت ابوہریرہؓ سے روایت ہے کہ نبی اکرم ﷺ صبح کے وقت یہ کلمات اور شام کو اس کے مطابق الفاظ پڑھتے تھے، جو زندگی، موت اور دوبارہ اٹھائے جانے میں اللہ کے مکمل اختیار کا اعتراف ہیں۔',
    refEn: 'Sunan Abu Dawud 5068',
    refUr: 'سنن ابی داؤد 5068',
    kind: 'hadith',
  },
  'evening-bika-amsayna': {
    en: 'Reported alongside the morning wording by Abu Hurayrah (RA) as the daily remembrance the Prophet ﷺ recited when evening arrived.',
    ur: 'حضرت ابوہریرہؓ نے صبح کے ذکر کے ساتھ شام کے یہ الفاظ نقل کیے ہیں جنہیں نبی اکرم ﷺ شام ہونے پر پڑھا کرتے تھے۔',
    refEn: 'Sunan Abu Dawud 5068',
    refUr: 'سنن ابی داؤد 5068',
    kind: 'hadith',
  },
  'afini-fi-badani': {
    en: '‘Abdur-Rahman ibn Abi Bakrah asked his father why he repeated this supplication three times every morning and evening. His father explained that he heard the Prophet ﷺ supplicating with it and loved to follow his Sunnah.',
    ur: 'عبدالرحمٰن بن ابی بکرہ نے اپنے والد سے پوچھا کہ آپ ہر صبح و شام تین بار یہ دعا کیوں پڑھتے ہیں؟ انہوں نے جواب دیا کہ میں نے نبی اکرم ﷺ کو یہ دعا کرتے سنا ہے اور مجھے آپ ﷺ کی سنت پر عمل کرنا محبوب ہے۔',
    refEn: 'Sunan Abu Dawud 5090',
    refUr: 'سنن ابی داؤد 5090',
    kind: 'hadith',
  },
  'morning-evening-tahlil-10x': {
    en: 'Abu ‘Ayyash (RA) narrated that the Prophet ﷺ described reciting this declaration of tawhid in the morning (and similarly in the evening) as carrying reward like freeing a slave from the descendants of Isma‘il, having ten good deeds written, ten sins erased, ten ranks raised, and protection from Shaytan until evening.',
    ur: 'حضرت ابو عیاشؓ سے روایت ہے کہ نبی اکرم ﷺ نے صبح (اور اسی طرح شام) کے وقت یہ کلمۂ توحید پڑھنے کی فضیلت بیان فرمائی کہ اسے اولادِ اسماعیل سے ایک غلام آزاد کرنے کا ثواب ملتا ہے، دس نیکیاں لکھی جاتی ہیں، دس برائیاں مٹتی ہیں، دس درجے بلند ہوتے ہیں اور شام تک شیطان سے حفاظت رہتی ہے۔',
    refEn: 'Sunan Abu Dawud 5077; Sunan Ibn Majah 3867',
    refUr: 'سنن ابی داؤد 5077؛ سنن ابن ماجہ 3867',
    kind: 'hadith',
  },
  'raditu-billahi-rabba': {
    en: 'Recited three times in the morning and three times in the evening as a sincere pledge of contentment with Allah as Lord, Islam as religion, and Muhammad ﷺ as Prophet.',
    ur: 'صبح اور شام تین تین مرتبہ اللہ کے رب ہونے، اسلام کے دین ہونے اور حضرت محمد ﷺ کے نبی ہونے پر دل کی رضا مندی کے اظہار کے طور پر پڑھا جاتا ہے۔',
    refEn: 'Musnad Ahmad 18967',
    refUr: 'مسند احمد 18967',
    kind: 'hadith',
  },

  // ===== Wudu, Clothing & Home =====
  'wudu-before-bismillah': {
    en: 'Abu Hurayrah (RA) narrated that the Prophet ﷺ emphasized beginning wudu by mentioning Allah’s name (Bismillah).',
    ur: 'حضرت ابوہریرہؓ سے روایت ہے کہ نبی اکرم ﷺ نے وضو کا آغاز اللہ کے نام (بسم اللہ) سے کرنے کی تاکید فرمائی۔',
    refEn: 'Sunan Abu Dawud 101; Sunan Ibn Majah 397',
    refUr: 'سنن ابی داؤد 101؛ سنن ابن ماجہ 397',
    kind: 'hadith',
  },
  'wudu-after-shahadah': {
    en: '‘Umar ibn al-Khattab (RA) narrated that the Prophet ﷺ said whoever performs wudu well and then recites the Shahadah (with the addition seeking repentance and purity in at-Tirmidhi), all eight gates of Paradise are opened for them to enter by whichever they wish.',
    ur: 'حضرت عمر بن خطابؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: جو شخص اچھی طرح وضو کرے اور پھر یہ شہادت پڑھے (اور ترمذی کی روایت کے مطابق توبہ و پاکیزگی کی دعا بھی شامل ہے) تو اس کے لیے جنت کے آٹھوں دروازے کھول دیے جاتے ہیں کہ جس سے چاہے داخل ہو جائے۔',
    refEn: 'Sahih Muslim 234; Jami at-Tirmidhi 55',
    refUr: 'صحیح مسلم 234؛ جامع الترمذی 55',
    kind: 'hadith',
  },
  'toilet-entering': {
    en: 'Anas ibn Malik (RA) reported that whenever the Prophet ﷺ entered the place of relieving himself, he recited this supplication seeking Allah’s protection from harmful and impure influences.',
    ur: 'حضرت انس بن مالکؓ سے روایت ہے کہ نبی اکرم ﷺ جب بھی بیت الخلا میں داخل ہوتے تو ناپاک اور موذی شیاطین سے اللہ کی پناہ مانگتے ہوئے یہ دعا پڑھتے۔',
    refEn: 'Sahih al-Bukhari 142; Sahih Muslim 375',
    refUr: 'صحیح البخاری 142؛ صحیح مسلم 375',
    kind: 'hadith',
  },
  'toilet-leaving': {
    en: '‘A’ishah (RA), Mother of the Believers, narrated that whenever the Prophet ﷺ came out of the restroom, he would say “Ghufranaka” (I ask for Your forgiveness).',
    ur: 'ام المؤمنین حضرت عائشہؓ فرماتی ہیں کہ نبی اکرم ﷺ جب بیت الخلا سے باہر تشریف لاتے تو ”غفرانک“ (اے اللہ میں تجھ سے بخشش چاہتا ہوں) فرماتے۔',
    refEn: 'Sunan Abu Dawud 30; Jami at-Tirmidhi 7',
    refUr: 'سنن ابی داؤد 30؛ جامع الترمذی 7',
    kind: 'hadith',
  },
  'wearing-garment': {
    en: 'Mu‘adh ibn Anas (RA) reported that the Prophet ﷺ taught thanking Allah upon wearing a garment, acknowledging that clothing is provided solely through Allah’s power—and that past sins are forgiven for the one who recites it with gratitude.',
    ur: 'حضرت معاذ بن انسؓ سے روایت ہے کہ نبی اکرم ﷺ نے لباس پہننے پر اللہ کا شکر ادا کرنے کی تعلیم دی، اس اعتراف کے ساتھ کہ یہ لباس میری کسی طاقت یا قوت کے بغیر اللہ نے عطا فرمایا ہے۔',
    refEn: 'Sunan Abu Dawud 4023; Jami at-Tirmidhi 3458',
    refUr: 'سنن ابی داؤد 4023؛ جامع الترمذی 3458',
    kind: 'hadith',
  },
  'wearing-new-garment': {
    en: 'Abu Sa‘id al-Khudri (RA) reported that whenever the Prophet ﷺ wore a new garment—naming it such as a turban, shirt, or cloak—he praised Allah and asked for the goodness of it and protection from its harm.',
    ur: 'حضرت ابو سعید خدریؓ بیان کرتے ہیں کہ نبی اکرم ﷺ جب نیا لباس پہنتے تو اس کا نام لے کر (مثلاً عمامہ یا قمیص) اللہ کی حمد کرتے اور اس کی بھلائی مانگتے اور اس کے شر سے پناہ طلب فرماتے۔',
    refEn: 'Sunan Abu Dawud 4020; Jami at-Tirmidhi 1767',
    refUr: 'سنن ابی داؤد 4020؛ جامع الترمذی 1767',
    kind: 'hadith',
  },
  'undressing-bismillah': {
    en: '‘Ali ibn Abi Talib (RA) narrated that the Prophet ﷺ explained that saying “Bismillah” acts as a screen between the eyes of the jinn and the private parts of the children of Adam when undressing or entering the restroom.',
    ur: 'حضرت علی بن ابی طالبؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: ”بسم اللہ“ کہنا جنوں کی نظروں اور بنی آدم کی ستر کے درمیان پردہ بن جاتا ہے جب کوئی کپڑے اتارتا ہے یا بیت الخلا میں داخل ہوتا ہے۔',
    refEn: 'Jami at-Tirmidhi 606',
    refUr: 'جامع الترمذی 606',
    kind: 'hadith',
  },
  'new-garment-ish-hamida': {
    en: 'Ibn ‘Umar (RA) reported that when the Prophet ﷺ saw ‘Umar (RA) wearing a white garment, he prayed for him with these encouraging words: “Wear new clothes, live a praiseworthy life, and die a martyr.”',
    ur: 'حضرت عبداللہ بن عمرؓ سے روایت ہے کہ جب نبی اکرم ﷺ نے حضرت عمرؓ کو سفید لباس پہنے دیکھا تو انہیں یہ دعا دی: ”نیا لباس پہنو، قابلِ تعریف زندگی گزارو اور شہادت کی موت پاؤ۔“',
    refEn: 'Sunan Ibn Majah 3558',
    refUr: 'سنن ابن ماجہ 3558',
    kind: 'hadith',
  },
  'new-garment-for-other': {
    en: 'Abu Sa‘id al-Khudri (RA) narrated that this supplication is related to the Prophet’s ﷺ teaching regarding wearing a new garment and praying for its blessing and usefulness.',
    ur: 'حضرت ابو سعید خدریؓ کی روایت کی روشنی میں یہ دعا کسی مسلمان کو نیا لباس پہنے دیکھ کر اس کے لیے برکت و خیر مانگنے کے موقع پر پڑھی جاتی ہے۔',
    refEn: 'Sunan Abu Dawud 4020',
    refUr: 'سنن ابی داؤد 4020',
    kind: 'hadith',
  },
  'leaving-home': {
    en: 'Anas ibn Malik (RA) narrated that the Prophet ﷺ said when a person leaves their home and says these words—placing full trust in Allah—it is said to them: “You have been guided, sufficed (defended), and protected.” Shaytan then moves far away from that person, and another devil remarks: “How can you deal with someone who has been guided, defended, and protected?”',
    ur: 'حضرت انس بن مالکؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: جب آدمی گھر سے نکلتے وقت اللہ پر توکل کرتے ہوئے یہ کلمات کہتا ہے تو اس سے کہا جاتا ہے: ”تمہیں ہدایت دے دی گئی، تمہارے لیے کافی ہو گیا اور تمہیں بچا لیا گیا۔“ پھر شیطان اس سے دور ہٹ جاتا ہے اور دوسرا شیطان اس سے کہتا ہے: ”تم اس شخص کے ساتھ کیا کر سکتے ہو جسے ہدایت، کفایت اور حفاظت عطا کر دی گئی ہو؟“',
    refEn: 'Sunan Abu Dawud 5095; Jami at-Tirmidhi 3426',
    refUr: 'سنن ابی داؤد 5095؛ جامع الترمذی 3426',
    kind: 'hadith',
  },
  'leaving-home-protection': {
    en: 'Umm Salamah (RA), Mother of the Believers, reported that the Prophet ﷺ never went out of her house without lifting his gaze toward the sky and reciting this supplication, seeking refuge from straying, slipping, wronging others, or being wronged.',
    ur: 'ام المؤمنین حضرت ام سلمہؓ بیان کرتی ہیں کہ نبی اکرم ﷺ جب بھی ان کے گھر سے باہر نکلتے تو آسمان کی طرف نگاہ اٹھا کر یہ دعا فرماتے، جس میں گمراہی، لغزش، ظلم کرنے اور ظلم کا شکار ہونے سے اللہ کی پناہ مانگی گئی ہے۔',
    refEn: 'Sunan Abu Dawud 5094; Jami at-Tirmidhi 3427',
    refUr: 'سنن ابی داؤد 5094؛ جامع الترمذی 3427',
    kind: 'hadith',
  },
  'entering-home': {
    en: 'Jabir ibn ‘Abdullah (RA) narrated that the Prophet ﷺ taught that when a person enters their home and remembers Allah upon entering and upon eating, Shaytan tells his companions: “You have no lodging and no dinner.” (Note: The longer wording in Abu Dawud 5096 is graded weak and excluded from this verified collection.)',
    ur: 'حضرت جابر بن عبداللہؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: جب آدمی اپنے گھر میں داخل ہوتے وقت اور کھانا کھاتے وقت اللہ کا نام لے تو شیطان اپنے ساتھیوں سے کہتا ہے: ”تمہارے لیے یہاں نہ رات گزارنے کی جگہ ہے اور نہ کھانا۔“ (نوٹ: سنن ابی داؤد 5096 کی طویل روایت سنداً ضعیف ہونے کے باعث اس مستند مجموعے سے خارج ہے۔)',
    refEn: 'Sahih Muslim 2018',
    refUr: 'صحیح مسلم 2018',
    kind: 'hadith',
  },
  'looking-in-mirror': {
    en: 'Narrated in Musnad Ahmad 24392 as a general authentic supplication of the Prophet ﷺ asking Allah to make one’s character as good as one’s creation; commonly recited when looking in a mirror.',
    ur: 'یہ مسند احمد 24392 کی صحیح دعا ہے جس میں نبی اکرم ﷺ نے صورت کی طرح اخلاق بھی خوبصورت بنانے کی دعا فرمائی؛ عمومی طور پر آئینہ دیکھتے وقت پڑھی جاتی ہے۔',
    refEn: 'Musnad Ahmad 24392',
    refUr: 'مسند احمد 24392',
    kind: 'note',
  },

  // ===== Adhan & Mosque =====
  'after-adhan': {
    en: 'Jabir ibn ‘Abdullah (RA) narrated that the Prophet ﷺ said whoever recites this supplication after hearing the Adhan will be granted his intercession (shafa‘ah) on the Day of Resurrection.',
    ur: 'حضرت جابر بن عبداللہؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: جو شخص اذان سننے کے بعد یہ دعا پڑھے گا، قیامت کے دن اس کے لیے میری شفاعت واجب ہو جائے گی۔',
    refEn: 'Sahih al-Bukhari 614',
    refUr: 'صحیح البخاری 614',
    kind: 'hadith',
  },
  'adhan-reply-hayya': {
    en: 'Abu Sa‘id al-Khudri (RA) reported that the Prophet ﷺ instructed listeners to repeat what the mu’adhdhin says; and in Sahih Muslim, at “Hayya ‘alas-salah” and “Hayya ‘alal-falah,” the listener says “La hawla wa la quwwata illa billah.”',
    ur: 'حضرت ابو سعید خدریؓ سے روایت ہے کہ نبی اکرم ﷺ نے اذان سننے والوں کو مؤذن کے الفاظ دہرانے کا حکم دیا، اور صحیح مسلم کی روایت میں ہے کہ ”حی علی الصلاۃ“ اور ”حی علی الفلاح“ کے جواب میں ”لا حول ولا قوۃ الا باللہ“ کہا جائے۔',
    refEn: 'Sahih al-Bukhari 611; Sahih Muslim 385',
    refUr: 'صحیح البخاری 611؛ صحیح مسلم 385',
    kind: 'hadith',
  },
  'going-to-mosque-light': {
    en: 'Ibn ‘Abbas (RA) reported that when the Prophet ﷺ went out for the Fajr prayer, he would recite this comprehensive plea asking Allah to place light in his heart, senses, and every direction around him.',
    ur: 'حضرت عبداللہ بن عباسؓ بیان کرتے ہیں کہ نبی اکرم ﷺ جب نمازِ فجر کے لیے نکلتے تو اپنے دل، حواس اور چاروں اطراف نور مانگتے ہوئے یہ جامع دعا پڑھتے۔',
    refEn: 'Sahih Muslim 763',
    refUr: 'صحیح مسلم 763',
    kind: 'hadith',
  },
  'entering-mosque': {
    en: 'Abu Humayd or Abu Usayd (RA) narrated that the Prophet ﷺ taught entering the mosque with this supplication asking Allah to open the doors of His mercy.',
    ur: 'حضرت ابو حمید یا ابو اسیدؓ سے روایت ہے کہ نبی اکرم ﷺ نے مسجد میں داخل ہوتے وقت اللہ کی رحمت کے دروازے کھولنے کی یہ دعا سکھائی۔',
    refEn: 'Sahih Muslim 713',
    refUr: 'صحیح مسلم 713',
    kind: 'hadith',
  },
  'leaving-mosque': {
    en: 'From the same authentic narration teaching mosque etiquette: upon leaving the mosque, a believer asks Allah for His bounty (fadl), after sending peace upon the Prophet ﷺ.',
    ur: 'اسی صحیح روایت میں مسجد سے نکلنے کے آداب بیان ہوئے ہیں کہ نبی اکرم ﷺ پر درود و سلام کے بعد اللہ کا فضل مانگا جائے۔',
    refEn: 'Sahih Muslim 713; Sunan Ibn Majah 773',
    refUr: 'صحیح مسلم 713؛ سنن ابن ماجہ 773',
    kind: 'hadith',
  },
  'entering-mosque-satan': {
    en: 'It is reported that when the Prophet ﷺ entered the mosque, he sought refuge in Allah the Almighty from the accursed Shaytan. The narration adds that Shaytan then says: “He has been protected from me for the rest of the day.”',
    ur: 'روایت ہے کہ نبی اکرم ﷺ جب مسجد میں داخل ہوتے تو عظمت والے اللہ کے ذریعے شیطان مردود سے پناہ مانگتے، اور شیطان کہتا ہے کہ یہ بندہ سارا دن مجھ سے محفوظ ہو گیا۔',
    refEn: 'Sunan Abu Dawud 466',
    refUr: 'سنن ابی داؤد 466',
    kind: 'hadith',
  },
  'adhan-words-complete': {
    en: '‘Abdullah ibn Zayd (RA) saw the words of the Adhan in a dream and narrated them to the Prophet ﷺ, who affirmed it was a true vision and instructed Bilal (RA) to call the prayer with those words.',
    ur: 'حضرت عبداللہ بن زیدؓ نے خواب میں اذان کے الفاظ دیکھے اور نبی اکرم ﷺ سے بیان کیے، آپ ﷺ نے اسے سچا خواب قرار دیا اور حضرت بلالؓ کو ان الفاظ کے ساتھ اذان دینے کی ہدایت فرمائی۔',
    refEn: 'Sunan Abu Dawud 499, 501',
    refUr: 'سنن ابی داؤد 499، 501',
    kind: 'hadith',
  },
  'iqamah-words-complete': {
    en: 'Anas (RA) reported that Bilal (RA) was instructed to pronounce the wording of the Adhan twice and the Iqamah once (except “Qad qamatis-salah”). And the Prophet ﷺ taught that supplication between Adhan and Iqamah is not rejected.',
    ur: 'حضرت انسؓ سے روایت ہے کہ حضرت بلالؓ کو اذان کے کلمات دو دو بار اور اقامت کے کلمات ایک ایک بار کہنے کا حکم دیا گیا (سوائے قد قامت الصلاۃ کے)۔ نیز نبی اکرم ﷺ نے فرمایا کہ اذان اور اقامت کے درمیان دعا رد نہیں کی جاتی۔',
    refEn: 'Sahih al-Bukhari 605; Sunan Abu Dawud 521',
    refUr: 'صحیح البخاری 605؛ سنن ابی داؤد 521',
    kind: 'hadith',
  },

  // ===== Inside Salah & After Salah =====
  'istiftah-subhanaka': {
    en: 'Narrated from ‘A’ishah (RA) and others as an authentic opening supplication (istiftah) recited silently right after Takbir al-Ihram and before Surah al-Fatihah.',
    ur: 'ام المؤمنین حضرت عائشہؓ اور دیگر صحابہؓ سے یہ مستند دعائے استفتاح (ثناء) مروی ہے، جو تکبیرِ تحریمہ کے بعد اور سورہ فاتحہ سے پہلے آہستہ پڑھی جاتی ہے۔',
    refEn: 'Sunan Abu Dawud 776; Jami at-Tirmidhi 243',
    refUr: 'سنن ابی داؤد 776؛ جامع الترمذی 243',
    kind: 'hadith',
  },
  'istiftah-baid': {
    en: 'Abu Hurayrah (RA) asked the Prophet ﷺ what he recited during the silent pause after the opening Takbir. The Prophet ﷺ shared this supplication asking to be purified from sins as a white garment is cleaned of dirt.',
    ur: 'حضرت ابوہریرہؓ نے نبی اکرم ﷺ سے پوچھا کہ آپ تکبیرِ تحریمہ کے بعد خاموشی کے دوران کیا پڑھتے ہیں؟ آپ ﷺ نے یہ دعا بیان فرمائی جس میں گناہوں سے ایسے ہی صفائی کی دعا ہے جیسے سفید کپڑا میل سے صاف کیا جاتا ہے۔',
    refEn: 'Sahih al-Bukhari 744; Sahih Muslim 598',
    refUr: 'صحیح البخاری 744؛ صحیح مسلم 598',
    kind: 'hadith',
  },
  'ruku-sujud-forgiveness': {
    en: '‘A’ishah (RA) reported that after Surah an-Nasr was revealed, the Prophet ﷺ frequently recited this praise and plea for forgiveness in his bowing (ruku) and prostration (sujud), acting upon the Quran’s command.',
    ur: 'حضرت عائشہؓ بیان کرتی ہیں کہ سورہ نصر نازل ہونے کے بعد نبی اکرم ﷺ قرآن کے حکم پر عمل کرتے ہوئے اپنے رکوع اور سجدے میں کثرت سے یہ تسبیح اور استغفار پڑھا کرتے تھے۔',
    refEn: 'Sahih al-Bukhari 794; Sahih Muslim 484',
    refUr: 'صحیح البخاری 794؛ صحیح مسلم 484',
    kind: 'hadith',
  },
  'itidal-praise': {
    en: 'Rifa‘ah ibn Rafi‘ (RA) narrated that when a worshipper said these words aloud behind the Prophet ﷺ upon rising from bowing, the Prophet ﷺ said he saw over thirty angels rushing to be the first to record them.',
    ur: 'حضرت رفاعہ بن رافعؓ بیان کرتے ہیں کہ جب ایک صحابی نے رکوع سے اٹھتے وقت یہ کلمات پڑھے تو نبی اکرم ﷺ نے فرمایا کہ میں نے تیس سے زائد فرشتوں کو دیکھا جو سب سے پہلے انہیں لکھنے میں ایک دوسرے سے سبقت لے رہے تھے۔',
    refEn: 'Sahih al-Bukhari 799',
    refUr: 'صحیح البخاری 799',
    kind: 'hadith',
  },
  'between-sujud': {
    en: 'Ibn ‘Abbas (RA) reported that when the Prophet ﷺ sat between the two prostrations in prayer, he would ask Allah for forgiveness, mercy, well-being, guidance, and provision.',
    ur: 'حضرت عبداللہ بن عباسؓ سے روایت ہے کہ نبی اکرم ﷺ جب دو سجدوں کے درمیان بیٹھتے تو اللہ سے مغفرت، رحمت، عافیت، ہدایت اور رزق کی دعا فرماتے۔',
    refEn: 'Sunan Abu Dawud 850; Jami at-Tirmidhi 284',
    refUr: 'سنن ابی داؤد 850؛ جامع الترمذی 284',
    kind: 'hadith',
  },
  'tashahhud-attahiyyat': {
    en: '‘Abdullah ibn Mas‘ud (RA) reported that the Prophet ﷺ personally taught him this wording of Tashahhud—holding his hand just as he taught him a Surah of the Quran.',
    ur: 'حضرت عبداللہ بن مسعودؓ فرماتے ہیں کہ نبی اکرم ﷺ نے میرا ہاتھ پکڑ کر مجھے تشہد کے یہ الفاظ اس طرح سکھائے جیسے آپ قرآن کی کوئی سورت سکھاتے تھے۔',
    refEn: 'Sahih al-Bukhari 831; Sahih Muslim 402',
    refUr: 'صحیح البخاری 831؛ صحیح مسلم 402',
    kind: 'hadith',
  },
  'salawat-ibrahimiyyah': {
    en: 'When the Companions asked the Prophet ﷺ how they should send peace and blessings upon him in prayer after learning how to send salam, he taught them this wording through Ka‘b ibn ‘Ujrah (RA).',
    ur: 'جب صحابہ کرامؓ نے نبی اکرم ﷺ سے عرض کیا کہ سلام بھیجنا تو ہم نے سیکھ لیا، آپ پر درود کیسے بھیجیں؟ تو آپ ﷺ نے حضرت کعب بن عجرہؓ کی روایت کے مطابق درودِ ابراہیمی سکھایا۔',
    refEn: 'Sahih al-Bukhari 3370; Sahih Muslim 406',
    refUr: 'صحیح البخاری 3370؛ صحیح مسلم 406',
    kind: 'hadith',
  },
  'before-salam-four-refuges': {
    en: 'Abu Hurayrah (RA) narrated that the Prophet ﷺ instructed whoever finishes the final Tashahhud to seek refuge in Allah from four things: the punishment of Hell, the punishment of the grave, the trials of life and death, and the trial of al-Masih ad-Dajjal.',
    ur: 'حضرت ابوہریرہؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: جب تم آخری تشہد سے فارغ ہو جاؤ تو چار چیزوں سے اللہ کی پناہ مانگو: جہنم کے عذاب، قبر کے عذاب، زندگی اور موت کے فتنے، اور مسیح دجال کے فتنے سے۔',
    refEn: 'Sahih Muslim 588; Sahih al-Bukhari 1377',
    refUr: 'صحیح مسلم 588؛ صحیح البخاری 1377',
    kind: 'hadith',
  },
  'before-salam-abu-bakr': {
    en: 'Abu Bakr as-Siddiq (RA) asked the Prophet ﷺ to teach him a supplication to recite in his prayer. The Prophet ﷺ taught him these humble words confessing great wronging of the soul and asking for forgiveness and mercy from Allah alone.',
    ur: 'حضرت ابوبکر صدیقؓ نے نبی اکرم ﷺ سے نماز میں پڑھنے کے لیے ایک دعا سکھانے کی درخواست کی، تو آپ ﷺ نے انہیں عاجزی پر مبنی یہ دعا سکھائی جس میں نفس پر زیادتی کا اعتراف اور خالص اللہ کی طرف سے مغفرت و رحمت کی طلب ہے۔',
    refEn: 'Sahih al-Bukhari 834; Sahih Muslim 2705',
    refUr: 'صحیح البخاری 834؛ صحیح مسلم 2705',
    kind: 'hadith',
  },
  'qunut-witr': {
    en: 'Al-Hasan ibn ‘Ali (RA) reported that the Prophet ﷺ taught him these words to recite in the Qunut of the Witr prayer, seeking guidance, well-being, protection, and blessing.',
    ur: 'حضرت حسن بن علیؓ سے روایت ہے کہ نبی اکرم ﷺ نے انہیں وتر کی قنوت میں پڑھنے کے لیے یہ الفاظ سکھائے، جن میں ہدایت، عافیت، ولایت اور برکت کی دعا ہے۔',
    refEn: 'Sunan Abu Dawud 1425; Jami at-Tirmidhi 464',
    refUr: 'سنن ابی داؤد 1425؛ جامع الترمذی 464',
    kind: 'hadith',
  },
  'after-witr-dhikr': {
    en: 'Ubayy ibn Ka‘b (RA) reported that after finishing Witr with Salam, the Prophet ﷺ said “Subhanal-Malikil-Quddus” three times, raising and lengthening his voice on the third time.',
    ur: 'حضرت ابی بن کعبؓ بیان کرتے ہیں کہ نبی اکرم ﷺ وتر سے سلام پھیرنے کے بعد تین مرتبہ ”سبحان الملک القدوس“ کہتے اور تیسری بار آواز ذرا بلند اور دراز فرماتے۔',
    refEn: 'Sunan Abu Dawud 1430; Sunan an-Nasai 1732',
    refUr: 'سنن ابی داؤد 1430؛ سنن النسائی 1732',
    kind: 'hadith',
  },
  'istikharah-dua': {
    en: 'Jabir ibn ‘Abdullah (RA) said the Prophet ﷺ taught Istikharah for all important matters just as he taught a Surah of the Quran—instructing the believer to pray two voluntary rak‘ahs and then entrust the decision to Allah’s knowledge and power.',
    ur: 'حضرت جابر بن عبداللہؓ فرماتے ہیں کہ نبی اکرم ﷺ صحابہ کو تمام اہم معاملات میں استخارہ اسی طرح سکھاتے تھے جیسے قرآن کی سورت، یعنی دو نفل پڑھ کر یہ دعا کی جائے اور فیصلہ اللہ کے علم و قدرت کے سپرد کر دیا جائے۔',
    refEn: 'Sahih al-Bukhari 1166',
    refUr: 'صحیح البخاری 1166',
    kind: 'hadith',
  },
  'after-salam-antas-salam': {
    en: 'Thawban (RA) reported that whenever the Prophet ﷺ ended his prayer with Salam, he sought forgiveness three times (Astaghfirullah) and then recited this praise of Allah as the source of peace.',
    ur: 'حضرت ثوبانؓ بیان کرتے ہیں کہ نبی اکرم ﷺ جب نماز سے سلام پھیرتے تو تین بار استغفار کرتے اور پھر سلامتی والے اللہ کی حمد پر مشتمل یہ کلمات فرماتے۔',
    refEn: 'Sahih Muslim 591',
    refUr: 'صحیح مسلم 591',
    kind: 'hadith',
  },
  'after-salam-la-mani': {
    en: 'Al-Mughirah ibn Shu‘bah (RA) narrated that the Prophet ﷺ would recite this declaration after every obligatory prayer, affirming that none can withhold what Allah gives or give what He withholds.',
    ur: 'حضرت مغیرہ بن شعبہؓ نے نقل کیا کہ نبی اکرم ﷺ ہر فرض نماز کے بعد یہ کلمات فرماتے تھے، جس میں اس بات کا اقرار ہے کہ جو اللہ دے اسے کوئی روک نہیں سکتا اور جو وہ روکے اسے کوئی دے نہیں سکتا۔',
    refEn: 'Sahih al-Bukhari 844; Sahih Muslim 593',
    refUr: 'صحیح البخاری 844؛ صحیح مسلم 593',
    kind: 'hadith',
  },
  'after-salam-ainni-ala-dhikrika': {
    en: 'The Prophet ﷺ held the hand of Mu‘adh ibn Jabal (RA) and said, “By Allah, I love you, Mu‘adh. I advise you never to omit saying this supplication at the end of every prescribed prayer.”',
    ur: 'نبی اکرم ﷺ نے حضرت معاذ بن جبلؓ کا ہاتھ تھام کر فرمایا: ”اللہ کی قسم مجھے تم سے محبت ہے، اے معاذ! میں تمہیں نصیحت کرتا ہوں کہ ہر فرض نماز کے بعد یہ دعا پڑھنا کبھی نہ چھوڑنا۔“',
    refEn: 'Sunan Abu Dawud 1522; Sunan an-Nasai 1303',
    refUr: 'سنن ابی داؤد 1522؛ سنن النسائی 1303',
    kind: 'hadith',
  },
  'after-salam-tasbih-33': {
    en: 'Abu Hurayrah (RA) narrated that whoever says SubhanAllah 33 times, Alhamdulillah 33 times, and Allahu Akbar 33 times after every obligatory prayer, completing the hundred with La ilaha illallah, will have their sins forgiven even if like the foam of the sea.',
    ur: 'حضرت ابوہریرہؓ سے روایت ہے کہ جو ہر فرض نماز کے بعد 33 بار سبحان اللہ، 33 بار الحمد للہ اور 33 بار اللہ اکبر کہے اور سوواں کلمہ لا الہ الا اللہ سے پورا کرے، تو اس کے گناہ معاف کر دیے جاتے ہیں خواہ سمندر کے جھاگ کے برابر ہوں۔',
    refEn: 'Sahih Muslim 597',
    refUr: 'صحیح مسلم 597',
    kind: 'hadith',
  },
  'after-fajr-ilman-nafian': {
    en: 'Umm Salamah (RA) reported that after finishing the Fajr prayer with Salam, the Prophet ﷺ regularly asked Allah for three things: beneficial knowledge, wholesome provision, and accepted deeds.',
    ur: 'حضرت ام سلمہؓ بیان کرتی ہیں کہ نبی اکرم ﷺ فجر کی نماز میں سلام پھیرنے کے بعد نفع بخش علم، پاکیزہ رزق اور مقبول عمل کی یہ دعا مانگتے تھے۔',
    refEn: 'Sunan Ibn Majah 925',
    refUr: 'سنن ابن ماجہ 925',
    kind: 'hadith',
  },
  'after-salam-kufr-faqr-qabr': {
    en: 'Abu Bakrah (RA) used to recite this supplication following every prayer, seeking refuge from disbelief, poverty, and the punishment of the grave.',
    ur: 'حضرت ابو بکرہؓ ہر نماز کے بعد کفر، تنگدستی اور قبر کے عذاب سے اللہ کی پناہ مانگتے ہوئے یہ دعا پڑھا کرتے تھے۔',
    refEn: 'Sunan an-Nasai 1347',
    refUr: 'سنن النسائی 1347',
    kind: 'hadith',
  },
  'after-salam-takbir-ibn-abbas': {
    en: 'Ibn ‘Abbas (RA) narrated that during the Prophet’s ﷺ lifetime, people would recognize the conclusion of the congregational prayer by hearing the Takbir.',
    ur: 'حضرت عبداللہ بن عباسؓ بیان کرتے ہیں کہ نبی اکرم ﷺ کے زمانے میں فرض نماز کے مکمل ہونے کا علم تکبیر کی آواز سن کر ہوتا تھا۔',
    refEn: 'Sahih al-Bukhari 842; Sahih Muslim 583',
    refUr: 'صحیح البخاری 842؛ صحیح مسلم 583',
    kind: 'hadith',
  },
  'after-fajr-maghrib-tahlil-10x': {
    en: 'Abu Dharr (RA) narrated that the Prophet ﷺ spoke of the great reward for reciting this tahlil ten times after Fajr while still seated with legs folded and before speaking.',
    ur: 'حضرت ابوذرؓ سے روایت ہے کہ نبی اکرم ﷺ نے فجر کے بعد کلام کرنے سے پہلے اور اسی نشست میں یہ کلمۂ توحید دس مرتبہ پڑھنے کی بڑی فضیلت بیان فرمائی ہے۔',
    refEn: 'Jami at-Tirmidhi 3474',
    refUr: 'جامع الترمذی 3474',
    kind: 'hadith',
  },
  'surah-fatihah-salah': {
    en: 'The Prophet ﷺ affirmed that there is no valid prayer without reciting Surah al-Fatihah, the opening chapter of the Quran.',
    ur: 'نبی اکرم ﷺ نے واضح فرمایا کہ سورہ فاتحہ (ام الکتاب) کی تلاوت کے بغیر نماز درست نہیں ہوتی۔',
    refEn: 'Sahih al-Bukhari 756',
    refUr: 'صحیح البخاری 756',
    kind: 'hadith',
  },

  // ===== Food, Fasting & Eid =====
  'before-eating': {
    en: 'The Prophet ﷺ instructed young ‘Umar ibn Abi Salamah (RA) in eating manners: “Say Bismillah (mention the name of Allah), eat with your right hand, and eat from what is nearest to you.”',
    ur: 'نبی اکرم ﷺ نے کم عمر حضرت عمر بن ابی سلمہؓ کو کھانے کے آداب سکھاتے ہوئے فرمایا: ”اللہ کا نام لو (بسم اللہ پڑھو)، اپنے دائیں ہاتھ سے کھاؤ، اور اپنے سامنے سے کھاؤ۔“',
    refEn: 'Sahih al-Bukhari 5376; Sahih Muslim 2022',
    refUr: 'صحیح البخاری 5376؛ صحیح مسلم 2022',
    kind: 'hadith',
  },
  'forgot-bismillah-eating': {
    en: '‘A’ishah (RA) narrated that the Prophet ﷺ taught that if someone forgets to mention Allah’s name at the start of a meal, they should say these words when they remember.',
    ur: 'حضرت عائشہؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: اگر کوئی شخص کھانے کے شروع میں بسم اللہ کہنا بھول جائے تو جب یاد آئے یہ کلمات کہہ لے۔',
    refEn: 'Sunan Abu Dawud 3767; Jami at-Tirmidhi 1858',
    refUr: 'سنن ابی داؤد 3767؛ جامع الترمذی 1858',
    kind: 'hadith',
  },
  'after-eating-praise': {
    en: 'Abu Umamah (RA) reported that when the dining cloth was lifted after a meal, the Prophet ﷺ thanked Allah with abundant, pure, and blessed praise.',
    ur: 'حضرت ابو امامہؓ بیان کرتے ہیں کہ جب کھانے کے بعد دسترخوان اٹھایا جاتا تو نبی اکرم ﷺ پاکیزہ، کثیر اور برکت والی حمد کے ساتھ اللہ کا شکر ادا فرماتے۔',
    refEn: 'Sahih al-Bukhari 5458',
    refUr: 'صحیح البخاری 5458',
    kind: 'hadith',
  },
  'after-eating-razaqani': {
    en: 'Mu‘adh ibn Anas (RA) narrated that the Prophet ﷺ said whoever finishes a meal and recites this praise, recognizing the food came purely from Allah’s power, will have their past sins forgiven.',
    ur: 'حضرت معاذ بن انسؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: جو کھانے کے بعد یہ شکر ادا کرے کہ یہ رزق میری کسی طاقت و قوت کے بغیر اللہ نے عطا فرمایا، تو اس کے پچھلے گناہ معاف کر دیے جاتے ہیں۔',
    refEn: 'Sunan Abu Dawud 4023; Jami at-Tirmidhi 3458',
    refUr: 'سنن ابی داؤد 4023؛ جامع الترمذی 3458',
    kind: 'hadith',
  },
  'iftar-breaking-fast': {
    en: 'Ibn ‘Umar (RA) narrated that when the Prophet ﷺ broke his fast, he would recite these words celebrating the departure of thirst, refreshed veins, and the reward affirmed by Allah’s will.',
    ur: 'حضرت عبداللہ بن عمرؓ سے روایت ہے کہ نبی اکرم ﷺ جب روزہ افطار فرماتے تو یہ دعا پڑھتے، جس میں پیاس کے ختم ہونے، رگوں کے تر ہونے اور ان شاءاللہ اجر کے ثابت ہونے کا ذکر ہے۔',
    refEn: 'Sunan Abu Dawud 2357',
    refUr: 'سنن ابی داؤد 2357',
    kind: 'hadith',
  },
  'laylatul-qadr': {
    en: '‘A’ishah (RA) asked the Prophet ﷺ what supplication to make if she knew which night was Laylat al-Qadr. He taught her these concise, heartfelt words seeking Allah’s pardon.',
    ur: 'حضرت عائشہؓ نے نبی اکرم ﷺ سے عرض کیا کہ اگر مجھے معلوم ہو جائے کہ شبِ قدر کون سی رات ہے تو کیا دعا کروں؟ آپ ﷺ نے انہیں عفو و درگزر کی یہ مختصر اور جامع دعا سکھائی۔',
    refEn: 'Jami at-Tirmidhi 3513; Sunan Ibn Majah 3850',
    refUr: 'جامع الترمذی 3513؛ سنن ابن ماجہ 3850',
    kind: 'hadith',
  },
  'iftar-at-host-home': {
    en: 'Anas ibn Malik (RA) reported that when the Prophet ﷺ visited Sa‘d ibn ‘Ubadah (RA), who served him bread and olive oil, the Prophet ﷺ prayed for him with these blessed words.',
    ur: 'حضرت انسؓ بیان کرتے ہیں کہ نبی اکرم ﷺ حضرت سعد بن عبادہؓ کے گھر تشریف لے گئے تو انہوں نے روٹی اور زیتون کا تیل پیش کیا؛ کھانے کے بعد آپ ﷺ نے انہیں یہ برکت والی دعا دی۔',
    refEn: 'Sunan Abu Dawud 3854',
    refUr: 'سنن ابی داؤد 3854',
    kind: 'hadith',
  },
  'meal-barik-khayran-minhu': {
    en: 'Ibn ‘Abbas (RA) reported that when Maymunah (RA) served milk to the Prophet ﷺ, he drank and taught praying for blessing and even better provision—noting that nothing suffices as both food and drink like milk.',
    ur: 'حضرت عبداللہ بن عباسؓ بیان کرتے ہیں کہ حضرت میمونہؓ نے نبی اکرم ﷺ کی خدمت میں دودھ پیش کیا، تو آپ ﷺ نے نوش فرمانے کے بعد برکت اور مزید بہتر رزق کی یہ دعا سکھائی۔',
    refEn: 'Jami at-Tirmidhi 3455',
    refUr: 'جامع الترمذی 3455',
    kind: 'hadith',
  },
  'iftar-birahmatika-ibn-majah': {
    en: 'Narrated from ‘Abdullah ibn ‘Amr (RA), who affirmed that the fasting person has a supplication at the time of breaking the fast that is not turned back.',
    ur: 'حضرت عبداللہ بن عمروؓ کی روایت کے مطابق روزہ دار کی دعا افطار کے وقت رد نہیں کی جاتی۔',
    refEn: 'Sunan Ibn Majah 1753',
    refUr: 'سنن ابن ماجہ 1753',
    kind: 'hadith',
  },

  // ===== Travelling =====
  'travel-safar-full': {
    en: 'Ibn ‘Umar (RA) reported that whenever the Prophet ﷺ mounted his camel to set out on a journey, he would say Allahu Akbar three times and then recite this travel supplication asking for righteousness, ease, protection, and the safety of his family and wealth.',
    ur: 'حضرت عبداللہ بن عمرؓ بیان کرتے ہیں کہ نبی اکرم ﷺ جب سفر کے لیے اپنی سواری پر بیٹھتے تو تین بار اللہ اکبر کہتے اور پھر نیکی، تقویٰ، آسانی اور اپنے پیچھے اہل و مال کی حفاظت کی یہ دعا پڑھتے۔',
    refEn: 'Sahih Muslim 1342',
    refUr: 'صحیح مسلم 1342',
    kind: 'hadith',
  },

  // ===== Protection, Trials & Waswasah =====
  'protection-four-things': {
    en: 'Abu Hurayrah (RA) reported that the Prophet ﷺ regularly sought refuge in Allah from severe trials, being overtaken by ruin, an evil decree, and the gloating of enemies.',
    ur: 'حضرت ابوہریرہؓ بیان کرتے ہیں کہ نبی اکرم ﷺ سخت آزمائش، بدبختی کے لاحق ہونے، برے فیصلے اور دشمنوں کی خوشی سے اللہ کی پناہ مانگا کرتے تھے۔',
    refEn: 'Sahih al-Bukhari 6347',
    refUr: 'صحیح البخاری 6347',
    kind: 'hadith',
  },
  'refuge-fearing-people': {
    en: 'Abu Musa al-Ash‘ari (RA) reported that when the Prophet ﷺ feared harm from a group of people, he turned to Allah asking Him to stand between them and protect against their evil.',
    ur: 'حضرت ابو موسیٰ اشعریؓ بیان کرتے ہیں کہ جب نبی اکرم ﷺ کو کسی قوم یا گروہ سے اندیشہ ہوتا تو آپ اللہ کو ان کے مقابلے میں اپنا سہارا بنا کر ان کے شر سے پناہ مانگتے۔',
    refEn: 'Sunan Abu Dawud 1537',
    refUr: 'سنن ابی داؤد 1537',
    kind: 'hadith',
  },
  'refuge-poverty-wrong': {
    en: 'Abu Hurayrah (RA) reported that the Prophet ﷺ used to seek refuge in Allah from poverty, scarcity, humiliation, and from either committing injustice or suffering injustice.',
    ur: 'حضرت ابوہریرہؓ بیان کرتے ہیں کہ نبی اکرم ﷺ محتاجی، کمی، ذلت اور خود ظلم کرنے یا ظلم کا شکار ہونے سے اللہ کی پناہ مانگتے تھے۔',
    refEn: 'Sunan Abu Dawud 1544',
    refUr: 'سنن ابی داؤد 1544',
    kind: 'hadith',
  },
  'refuge-hunger-treachery': {
    en: 'Abu Hurayrah (RA) narrated that the Prophet ﷺ sought refuge from hunger—calling it an evil companion—and from treachery, calling it an evil inner trait.',
    ur: 'حضرت ابوہریرہؓ بیان کرتے ہیں کہ نبی اکرم ﷺ بھوک اور خیانت سے اللہ کی پناہ مانگا کرتے تھے۔',
    refEn: 'Sunan Abu Dawud 1547',
    refUr: 'سنن ابی داؤد 1547',
    kind: 'hadith',
  },
  'refuge-collapse-drowning-fire': {
    en: 'Abul-Yusr (RA) reported that the Prophet ﷺ sought refuge from sudden tragedies—being crushed by collapse, falling from height, drowning, burning, dying in a state of heedlessness, or being turned away by Shaytan at death.',
    ur: 'حضرت ابوالیسرؓ بیان کرتے ہیں کہ نبی اکرم ﷺ عمارت کے گرنے، بلندی سے گرنے، ڈوبنے، جلنے اور موت کے وقت شیطان کے بہکانے جیسے حادثات سے اللہ کی پناہ مانگتے تھے۔',
    refEn: 'Sunan Abu Dawud 1552',
    refUr: 'سنن ابی داؤد 1552',
    kind: 'hadith',
  },
  'refuge-severe-diseases': {
    en: 'Anas ibn Malik (RA) reported that the Prophet ﷺ used to seek Allah’s protection from severe and debilitating illnesses including leprosy, insanity, and other evil diseases.',
    ur: 'حضرت انسؓ بیان کرتے ہیں کہ نبی اکرم ﷺ برص، دیوانگی، جذام اور دیگر بری بیماریوں سے اللہ کی پناہ مانگا کرتے تھے۔',
    refEn: 'Sunan Abu Dawud 1554',
    refUr: 'سنن ابی داؤد 1554',
    kind: 'hadith',
  },
  'refuge-senses-evil': {
    en: 'Shakl ibn Humayd (RA) asked the Prophet ﷺ to teach him a supplication, and the Prophet ﷺ taught him to seek refuge from the evil of his hearing, sight, tongue, heart, and desires.',
    ur: 'حضرت شکل بن حمیدؓ نے نبی اکرم ﷺ سے دعا سکھانے کی درخواست کی تو آپ ﷺ نے انہیں کان، آنکھ، زبان، دل اور نفسانی خواہش کے شر سے پناہ مانگنے کی دعا سکھائی۔',
    refEn: 'Sunan Abu Dawud 1551',
    refUr: 'سنن ابی داؤد 1551',
    kind: 'hadith',
  },
  'refuge-bad-character': {
    en: 'Qutbah ibn Malik (RA) narrated that the Prophet ﷺ regularly sought refuge from bad character, bad deeds, and evil desires.',
    ur: 'حضرت قطبہ بن مالکؓ سے روایت ہے کہ نبی اکرم ﷺ برے اخلاق، برے اعمال اور بری خواہشات سے اللہ کی پناہ طلب فرماتے تھے۔',
    refEn: 'Jami at-Tirmidhi 3591',
    refUr: 'جامع الترمذی 3591',
    kind: 'hadith',
  },
  'refuge-five-old-age-grave': {
    en: 'Sa‘d ibn Abi Waqqas (RA) used to urge his children to remember these five protections that the Prophet ﷺ himself recommended: refuge from miserliness, cowardice, feeble old age, worldly trials, and the punishment of the grave.',
    ur: 'حضرت سعد بن ابی وقاصؓ ان پانچ باتوں سے پناہ کی تلقین فرماتے تھے جو نبی اکرم ﷺ سکھاتے تھے: بخل، بزدلی، ناکارہ عمر، دنیا کے فتنے اور قبر کے عذاب سے پناہ۔',
    refEn: 'Sahih al-Bukhari 6365',
    refUr: 'صحیح البخاری 6365',
    kind: 'hadith',
  },
  'refuge-fire-wealth-poverty': {
    en: '‘A’ishah (RA) reported that the Prophet ﷺ used to seek refuge from the trial and punishment of both Fire and the grave, and from the trials that come with wealth and poverty.',
    ur: 'حضرت عائشہؓ بیان کرتی ہیں کہ نبی اکرم ﷺ آگ اور قبر کے فتنے و عذاب سے اور مالداری و محتاجی دونوں کے شر سے پناہ مانگتے تھے۔',
    refEn: 'Sahih al-Bukhari 6377',
    refUr: 'صحیح البخاری 6377',
    kind: 'hadith',
  },
  'hasbunallah-wa-nimal-wakil': {
    en: 'Ibn ‘Abbas (RA) explained that Prophet Ibrahim (AS) uttered these words of complete reliance when thrown into the fire, and Prophet Muhammad ﷺ said them when enemies threatened the believers.',
    ur: 'حضرت عبداللہ بن عباسؓ بیان کرتے ہیں کہ یہ توکل بھرے کلمات حضرت ابراہیمؑ نے اس وقت کہے جب انہیں آگ میں ڈالا گیا، اور نبی اکرم ﷺ نے اس وقت کہے جب دشمنوں کی طرف سے دھمکی دی گئی۔',
    refEn: 'Sahih al-Bukhari 4563',
    refUr: 'صحیح البخاری 4563',
    kind: 'hadith',
  },
  'rooster-donkey-sound': {
    en: 'Abu Hurayrah (RA) narrated that the Prophet ﷺ said when hearing a rooster crow, ask Allah for His bounty because it has seen an angel; and when hearing a donkey bray, seek refuge from Shaytan because it has seen a devil.',
    ur: 'حضرت ابوہریرہؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: مرغ کی بانگ سنو تو اللہ سے اس کا فضل مانگو کیونکہ اس نے فرشتے کو دیکھا ہے، اور گدھے کی آواز سنو تو شیطان سے پناہ مانگو کیونکہ اس نے شیطان کو دیکھا ہے۔',
    refEn: 'Sahih al-Bukhari 3303',
    refUr: 'صحیح البخاری 3303',
    kind: 'hadith',
  },
  'dogs-bark-night': {
    en: 'Jabir ibn ‘Abdullah (RA) reported that the Prophet ﷺ advised seeking refuge in Allah when hearing dogs bark or donkeys bray at night, explaining that they perceive things unseen by humans.',
    ur: 'حضرت جابر بن عبداللہؓ سے روایت ہے کہ نبی اکرم ﷺ نے رات میں کتوں کے بھونکنے اور گدھوں کے رینکنے کی آواز پر اللہ کی پناہ مانگنے کا حکم دیا۔',
    refEn: 'Sunan Abu Dawud 5103',
    refUr: 'سنن ابی داؤد 5103',
    kind: 'hadith',
  },
  'seeing-afflicted-person': {
    en: 'Abu Hurayrah (RA) narrated that the Prophet ﷺ said whoever sees someone afflicted with a trial and quietly recites this praise of Allah for sparing them will be safeguarded from that affliction.',
    ur: 'حضرت ابوہریرہؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: جو کسی مصیبت زدہ شخص کو دیکھ کر (آہستہ سے) یہ کلمات کہے، تو اللہ اسے اس آزمائش سے محفوظ رکھتا ہے۔',
    refEn: 'Jami at-Tirmidhi 3432',
    refUr: 'جامع الترمذی 3432',
    kind: 'hadith',
  },
  'waswasah-faith-hadid-57-3': {
    en: 'When Abu Zumayl asked Ibn ‘Abbas (RA) about unsettling intrusive thoughts in his heart, Ibn ‘Abbas reassured him it was a sign of faith and guided him to remember Allah’s words from Surah al-Hadid (57:3).',
    ur: 'جب ابو زمیل نے حضرت عبداللہ بن عباسؓ سے دل میں آنے والے وسوسوں کا ذکر کیا تو انہوں نے تسلی دی اور سورہ الحدید (57:3) کی یہ آیت پڑھنے کی رہنمائی فرمائی۔',
    refEn: 'Sunan Abu Dawud 5110',
    refUr: 'سنن ابی داؤد 5110',
    kind: 'hadith',
  },
  'enemy-anta-adudi-nasiri': {
    en: 'Anas ibn Malik (RA) reported that when the Prophet ﷺ set out on an expedition against enemies, he recited this supplication placing all movement and victory in Allah’s help.',
    ur: 'حضرت انسؓ بیان کرتے ہیں کہ نبی اکرم ﷺ جب کسی مہم پر نکلتے تو مکمل نصرت و مدد اللہ سے مانگتے ہوئے یہ دعا پڑھتے۔',
    refEn: 'Sunan Abu Dawud 2632',
    refUr: 'سنن ابی داؤد 2632',
    kind: 'hadith',
  },

  // ===== Forgiveness, Distress & Debt =====
  'distress-allahu-allahu-rabbi': {
    en: 'The Prophet ﷺ asked Asma’ bint ‘Umays (RA): “Shall I not teach you words to say during distress?”—and taught her this affirmation of pure monotheism.',
    ur: 'نبی اکرم ﷺ نے حضرت اسماء بنت عمیسؓ سے فرمایا: ”کیا میں تمہیں ایسے کلمات نہ سکھاؤں جو تم پریشانی اور کرب کے وقت کہو؟“ اور پھر یہ توحید بھرے کلمات سکھائے۔',
    refEn: 'Sunan Abu Dawud 1525',
    refUr: 'سنن ابی داؤد 1525',
    kind: 'hadith',
  },
  'grief-ibnu-abdika-quran-rabia': {
    en: '‘Abdullah ibn Mas‘ud (RA) reported that the Prophet ﷺ taught this profound supplication for anyone struck by anxiety or grief, asking Allah to make the Quran the spring of their heart and the removal of their sorrow.',
    ur: 'حضرت عبداللہ بن مسعودؓ سے روایت ہے کہ نبی اکرم ﷺ نے غم و پریشانی میں مبتلا شخص کے لیے یہ عظیم دعا سکھائی جس میں قرآن کو دل کی بہار اور غم دور کرنے کا ذریعہ بنانے کی دعا ہے۔',
    refEn: 'Musnad Ahmad 3712',
    refUr: 'مسند احمد 3712',
    kind: 'hadith',
  },
  'calamity-inna-lillah': {
    en: 'Umm Salamah (RA) heard the Prophet ﷺ teach this supplication upon any calamity—promising Allah’s reward and something better in return. When her husband Abu Salamah passed away, she recited it and Allah later blessed her with marriage to the Prophet ﷺ.',
    ur: 'حضرت ام سلمہؓ نے نبی اکرم ﷺ سے سنا کہ کسی بھی مصیبت پر یہ دعا پڑھنے سے اللہ اجر اور اس سے بہتر نعمت عطا فرماتا ہے۔ اپنے شوہر حضرت ابو سلمہؓ کے انتقال پر انہوں نے یہ دعا پڑھی تو اللہ نے انہیں رسول اللہ ﷺ کی زوجیت عطا فرمائی۔',
    refEn: 'Sahih Muslim 918',
    refUr: 'صحیح مسلم 918',
    kind: 'hadith',
  },
  'forgiveness-good-character': {
    en: '‘Abdullah ibn ‘Umar (RA) narrated that the Companions would count the Prophet ﷺ asking for forgiveness and repentance with these words up to a hundred times in a single sitting.',
    ur: 'حضرت عبداللہ بن عمرؓ بیان کرتے ہیں کہ ہم ایک مجلس میں نبی اکرم ﷺ کو سو مرتبہ تک یہ استغفار اور توبہ کے کلمات پڑھتے ہوئے شمار کرتے تھے۔',
    refEn: 'Sunan Abu Dawud 1516; Jami at-Tirmidhi 3434',
    refUr: 'سنن ابی داؤد 1516؛ جامع الترمذی 3434',
    kind: 'hadith',
  },
  'majlis-rabbighfir-li-ghafur': {
    en: 'Ibn ‘Umar (RA) observed that before standing up from a sitting, the Prophet ﷺ could be counted saying this plea for forgiveness and repentance one hundred times.',
    ur: 'حضرت عبداللہ بن عمرؓ بیان کرتے ہیں کہ نبی اکرم ﷺ مجلس سے اٹھنے سے پہلے سو بار تک مغفرت اور توبہ کی یہ دعا فرماتے تھے۔',
    refEn: 'Jami at-Tirmidhi 3434',
    refUr: 'جامع الترمذی 3434',
    kind: 'hadith',
  },
  'debt-repaying-thanks': {
    en: 'After repaying a borrowed sum to ‘Abdullah ibn Abi Rabi‘ah (RA), the Prophet ﷺ thanked him with this prayer for blessings in his family and wealth, noting that the reward of a loan is gratitude and full repayment.',
    ur: 'نبی اکرم ﷺ نے حضرت عبداللہ بن ابی ربیعہؓ کا قرض ادا کرنے کے بعد انہیں ان کے اہل و مال میں برکت کی دعا دی اور فرمایا کہ قرض کا بدلہ شکر اور احسن ادائیگی ہے۔',
    refEn: 'Sunan an-Nasai 4683',
    refUr: 'سنن النسائی 4683',
    kind: 'hadith',
  },
  'an-salama-dunya-akhirah-tirmidhi-3487': {
    en: 'Anas (RA) reported that the Prophet ﷺ visited a severely weakened man who had been asking Allah for his punishment in this world instead of the Hereafter. The Prophet ﷺ instructed him to instead ask Allah for goodness in both worlds and protection from the Fire.',
    ur: 'حضرت انسؓ بیان کرتے ہیں کہ نبی اکرم ﷺ ایک نہایت کمزور مریض کی عیادت کو گئے تو معلوم ہوا کہ وہ دنیا ہی میں آخرت کی سزا کی دعا کرتا تھا؛ آپ ﷺ نے فرمایا ایسا مت مانگو بلکہ دنیا اور آخرت دونوں کی بھلائی اور آگ سے حفاظت کی دعا کرو۔',
    refEn: 'Jami at-Tirmidhi 3487',
    refUr: 'جامع الترمذی 3487',
    kind: 'hadith',
  },

  // ===== Illness, Death, Janazah & Graves =====
  'pain-hand-7-times': {
    en: 'When ‘Uthman ibn Abil-‘As (RA) complained of bodily pain, the Prophet ﷺ instructed him to place his hand on the painful spot, say Bismillah three times, and recite this refuge seven times.',
    ur: 'جب حضرت عثمان بن ابی العاصؓ نے جسم میں درد کی شکایت کی تو نبی اکرم ﷺ نے فرمایا: درد والی جگہ پر ہاتھ رکھ کر تین بار ”بسم اللہ“ اور سات بار یہ دعا پڑھو۔',
    refEn: 'Sahih Muslim 2202',
    refUr: 'صحیح مسلم 2202',
    kind: 'hadith',
  },
  'illness-despair-good-life': {
    en: 'Anas ibn Malik (RA) narrated that the Prophet ﷺ forbade wishing for death due to hardship; if a person feels overwhelmed, they should instead entrust life and death to whichever Allah knows is better for them.',
    ur: 'حضرت انسؓ سے روایت ہے کہ نبی اکرم ﷺ نے کسی مصیبت کی وجہ سے موت کی تمنا کرنے سے منع فرمایا، اور اگر کوئی مجبور ہو جائے تو زندگی یا موت میں سے جو بہتر ہو اس کی دعا کرے۔',
    refEn: 'Sahih al-Bukhari 5671',
    refUr: 'صحیح البخاری 5671',
    kind: 'hadith',
  },
  'despair-rafiq-ala': {
    en: '‘A’ishah (RA) reported that during the Prophet’s ﷺ final moments, while resting against her, he repeatedly prayed to be forgiven, shown mercy, and joined with the Highest Companions.',
    ur: 'حضرت عائشہؓ بیان کرتی ہیں کہ نبی اکرم ﷺ اپنے آخری اوقات میں مغفرت، رحمت اور رفیقِ اعلیٰ کے ساتھ ملا دیے جانے کی یہ دعا بار بار فرما رہے تھے۔',
    refEn: 'Sahih al-Bukhari 4449, 5674',
    refUr: 'صحیح البخاری 4449، 5674',
    kind: 'hadith',
  },
  'closing-eyes-deceased': {
    en: 'When Abu Salamah (RA) passed away and his eyes remained open, the Prophet ﷺ closed them and offered this supplication for his forgiveness, elevation, and spaciousness in the grave.',
    ur: 'جب حضرت ابو سلمہؓ کی وفات ہوئی تو نبی اکرم ﷺ نے ان کی آنکھیں بند کیں اور ان کی مغفرت، بلندیِ درجات اور قبر کی کشادگی کے لیے یہ دعا فرمائی۔',
    refEn: 'Sahih Muslim 920',
    refUr: 'صحیح مسلم 920',
    kind: 'hadith',
  },
  'janazah-adult': {
    en: '‘Awf ibn Malik (RA) reported that the Prophet ﷺ offered this moving funeral prayer with such sincerity that ‘Awf remarked he almost wished he were the one being prayed over.',
    ur: 'حضرت عوف بن مالکؓ بیان کرتے ہیں کہ نبی اکرم ﷺ نے ایک میت پر یہ دعا اس قدر اخلاص سے پڑھی کہ میں تمنا کرنے لگا کہ کاش یہ میت میں ہوتا۔',
    refEn: 'Sahih Muslim 963',
    refUr: 'صحیح مسلم 963',
    kind: 'hadith',
  },
  'visiting-graveyard': {
    en: 'The Prophet ﷺ taught greeting the believers resting in the graveyard with peace and praying for their mercy and our own well-being whenever visiting graves.',
    ur: 'نبی اکرم ﷺ نے قبرستان کی زیارت کے وقت اہلِ قبور کو سلام کرنے اور ان کے لیے رحمت و مغفرت اور اپنے لیے عافیت کی یہ دعا سکھائی۔',
    refEn: 'Sahih Muslim 975',
    refUr: 'صحیح مسلم 975',
    kind: 'hadith',
  },

  // ===== Parents, Family & Marriage =====
  'barakah-wealth-children-anas': {
    en: 'When Umm Sulaym (RA) asked the Prophet ﷺ to pray for her young son Anas (RA), the Prophet ﷺ supplicated for abundant wealth, offspring, and lasting blessing—a prayer Anas later witnessed fulfilled throughout his long life.',
    ur: 'جب حضرت ام سلیمؓ نے اپنے بیٹے حضرت انسؓ کے لیے دعا کی درخواست کی تو نبی اکرم ﷺ نے ان کے مال و اولاد میں کثرت اور برکت کی دعا فرمائی، جسے حضرت انسؓ نے اپنی زندگی میں پورا ہوتے دیکھا۔',
    refEn: 'Sahih al-Bukhari 6380',
    refUr: 'صحیح البخاری 6380',
    kind: 'hadith',
  },

  // ===== Weather & Nature =====
  'rain-istisqa-aghithna': {
    en: 'Anas ibn Malik (RA) reported that a man entered the mosque during the Friday khutbah pleading for rain during severe drought. The Prophet ﷺ raised his hands and prayed for relief, and clouds gathered and rain poured down.',
    ur: 'حضرت انسؓ بیان کرتے ہیں کہ قحط کے دوران جمعہ کے خطبے میں ایک شخص نے بارش کی دعا کی درخواست کی، تو نبی اکرم ﷺ نے ہاتھ اٹھا کر یہ دعا فرمائی اور جلد ہی بادل چھا گئے اور بارش شروع ہو گئی۔',
    refEn: 'Sahih al-Bukhari 1014',
    refUr: 'صحیح البخاری 1014',
    kind: 'hadith',
  },
  'windstorm-short': {
    en: 'Abu Hurayrah (RA) reported hearing the Prophet ﷺ explain that the wind comes from Allah’s mercy—sometimes bringing blessing and sometimes warning—so believers should not curse it, but rather ask Allah for its good and seek refuge from its evil.',
    ur: 'حضرت ابوہریرہؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: ہوا اللہ کی رحمت میں سے ہے، کبھی رحمت لاتی ہے اور کبھی عذاب؛ اسے برا مت کہو بلکہ اللہ سے اس کی خیر مانگو اور اس کے شر سے پناہ طلب کرو۔',
    refEn: 'Sunan Abu Dawud 5097',
    refUr: 'سنن ابی داؤد 5097',
    kind: 'hadith',
  },
  'rain-istisqa-ghaythan-mughithan': {
    en: 'Jabir ibn ‘Abdullah (RA) narrated that when people came to the Prophet ﷺ in distress from drought, he supplicated for nourishing, abundant, beneficial, and immediate rain.',
    ur: 'حضرت جابر بن عبداللہؓ سے روایت ہے کہ جب لوگ قحط سالی کی شکایت لے کر حاضر ہوئے تو نبی اکرم ﷺ نے نفع بخش، فراواں اور فوری بارش کی یہ دعا فرمائی۔',
    refEn: 'Sunan Abu Dawud 1169',
    refUr: 'سنن ابی داؤد 1169',
    kind: 'hadith',
  },
  'rain-istisqa-ibadaka-bahaimaka': {
    en: 'Reported from ‘Amr ibn Shu‘ayb that when praying for rain, the Prophet ﷺ asked Allah to water His servants and livestock, spread His mercy, and revive barren land.',
    ur: 'عمرو بن شعیبؒ کی روایت میں ہے کہ نبی اکرم ﷺ بارش کی دعا میں اللہ سے بندوں اور چوپایوں کو سیراب کرنے، رحمت پھیلانے اور خشک زمین کو زندہ کرنے کی التجا فرماتے تھے۔',
    refEn: 'Sunan Abu Dawud 1176',
    refUr: 'سنن ابی داؤد 1176',
    kind: 'hadith',
  },

  // ===== Greetings, Manners & Gatherings =====
  'sneezing-etiquette': {
    en: 'Abu Hurayrah (RA) narrated the etiquette of sneezing: the one who sneezes says “Alhamdulillah,” their Muslim companion responds “Yarhamukallah,” and the sneezer replies “Yahdikumullah wa yuslihu balakum.”',
    ur: 'حضرت ابوہریرہؓ سے روایت ہے کہ چھینکنے والا ”الحمد للہ“ کہے، اس کا مسلمان بھائی جواب میں ”یرحمک اللہ“ کہے، اور پھر چھینکنے والا ”یھدیکم اللہ و یصلح بالکم“ کہے۔',
    refEn: 'Sahih al-Bukhari 6224',
    refUr: 'صحیح البخاری 6224',
    kind: 'hadith',
  },
  'non-muslim-sneezing-reply': {
    en: 'Reported that when non-Muslims sneezed in the presence of the Prophet ﷺ, he responded by praying for their guidance and well-being.',
    ur: 'روایت ہے کہ جب غیر مسلم نبی اکرم ﷺ کے پاس چھینکتے تو آپ انہیں ہدایت اور اصلاحِ حال کی دعا دیتے تھے۔',
    refEn: 'Sunan Abu Dawud 5038; Jami at-Tirmidhi 2739',
    refUr: 'سنن ابی داؤد 5038؛ جامع الترمذی 2739',
    kind: 'hadith',
  },
  'thanking-someone': {
    en: 'Usamah ibn Zayd (RA) narrated that the Prophet ﷺ said whoever receives a favor and says “JazakAllahu khayran” (May Allah reward you with goodness) has offered the most complete form of praise.',
    ur: 'حضرت اسامہ بن زیدؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: جس کے ساتھ کوئی بھلائی کی جائے اور وہ ”جزاک اللہ خیراً“ کہہ دے، تو اس نے سب سے کامل تعریف و شکریہ ادا کر دیا۔',
    refEn: 'Jami at-Tirmidhi 2035',
    refUr: 'جامع الترمذی 2035',
    kind: 'hadith',
  },
  'greeting-salam': {
    en: 'Narrated that the Prophet ﷺ corrected the Companions from sending salam “upon Allah” to greeting one another with peace (“As-salamu ‘alaykum”), reminding them that Allah Himself is As-Salam.',
    ur: 'نبی اکرم ﷺ نے صحابہؓ کو اللہ پر سلام کہنے سے منع فرمایا اور ایک دوسرے کو سلامتی کی دعا دینے کا طریقہ سکھایا کیونکہ اللہ خود السلام ہے۔',
    refEn: 'Sahih al-Bukhari 6230; Sahih Muslim 54',
    refUr: 'صحیح البخاری 6230؛ صحیح مسلم 54',
    kind: 'hadith',
  },
  'anger-protection': {
    en: 'Sulayman ibn Surad (RA) reported that when two men furiously argued before the Prophet ﷺ, he said: “I know a phrase which, if he said it, his anger would leave him: ‘I seek refuge in Allah from the accursed Shaytan.’”',
    ur: 'حضرت سلیمان بن صردؓ بیان کرتے ہیں کہ نبی اکرم ﷺ کے سامنے دو آدمیوں نے جھگڑا کیا اور ایک سخت غصے میں آ گیا، تو آپ ﷺ نے فرمایا: ”میں ایک ایسا کلمہ جانتا ہوں کہ اگر وہ کہہ لے تو اس کا غصہ دور ہو جائے: اعوذ باللہ من الشیطان الرجیم۔“',
    refEn: 'Sahih al-Bukhari 6115; Sahih Muslim 2610',
    refUr: 'صحیح البخاری 6115؛ صحیح مسلم 2610',
    kind: 'hadith',
  },
  'kaffaratul-majlis': {
    en: 'Abu Barzah al-Aslami (RA) reported that when the Prophet ﷺ intended to rise from a gathering, he concluded with these words—seeking forgiveness for any slips or shortcomings that occurred during the assembly.',
    ur: 'حضرت ابو برزہ اسلمیؓ بیان کرتے ہیں کہ نبی اکرم ﷺ مجلس کے اختتام پر یہ کلمات فرماتے تھے تاکہ بیٹھنے کے دوران ہونے والی کسی لغزش یا کمی کی معافی ہو جائے۔',
    refEn: 'Sunan Abu Dawud 4859; Jami at-Tirmidhi 3433',
    refUr: 'سنن ابی داؤد 4859؛ جامع الترمذی 3433',
    kind: 'hadith',
  },
  'entering-market': {
    en: '‘Umar ibn al-Khattab (RA) narrated the virtue taught by the Prophet ﷺ for remembering Allah upon entering the marketplace—amidst worldly distraction and trade.',
    ur: 'حضرت عمر بن خطابؓ سے روایت ہے کہ نبی اکرم ﷺ نے بازار کی غفلت و مصروفیت کے ماحول میں اللہ کی وحدانیت اور حمد پر مشتمل یہ ذکر پڑھنے کی بڑی فضیلت بیان فرمائی۔',
    refEn: 'Jami at-Tirmidhi 3428; Sunan Ibn Majah 2235',
    refUr: 'جامع الترمذی 3428؛ سنن ابن ماجہ 2235',
    kind: 'hadith',
  },
  'gatherings-fear-of-allah': {
    en: 'Ibn ‘Umar (RA) reported that the Prophet ﷺ rarely stood up from a sitting without making this comprehensive supplication for his Companions.',
    ur: 'حضرت عبداللہ بن عمرؓ بیان کرتے ہیں کہ نبی اکرم ﷺ شاذ ہی کسی مجلس سے اٹھتے تھے مگر یہ کہ صحابہ کرامؓ کے لیے یہ جامع دعا فرماتے۔',
    refEn: 'Jami at-Tirmidhi 3502',
    refUr: 'جامع الترمذی 3502',
    kind: 'hadith',
  },
  'love-for-allah-expression': {
    en: 'Anas (RA) narrated that when a man sitting with the Prophet ﷺ said he loved a passing companion for Allah’s sake, the Prophet ﷺ encouraged him to go and tell him directly.',
    ur: 'حضرت انسؓ بیان کرتے ہیں کہ جب ایک شخص نے نبی اکرم ﷺ کی مجلس میں کسی ساتھی سے اللہ کے لیے محبت کا اظہار کیا، تو آپ ﷺ نے فرمایا: ”جاؤ اور اسے بتا دو۔“',
    refEn: 'Sunan Abu Dawud 5125',
    refUr: 'سنن ابی داؤد 5125',
    kind: 'hadith',
  },
  'love-for-allah-reply': {
    en: 'From the same narration of Anas ibn Malik (RA): this is the warm prophetic response taught when a fellow believer tells you they love you for the sake of Allah.',
    ur: 'حضرت انسؓ کی اسی روایت میں یہ حسین جواب سکھایا گیا ہے جب کوئی مسلمان بھائی اللہ کے لیے محبت کا اظہار کرے۔',
    refEn: 'Sunan Abu Dawud 5125',
    refUr: 'سنن ابی داؤد 5125',
    kind: 'hadith',
  },

  // ===== Comprehensive Prophetic Duas & Praise =====
  'steadfast-heart': {
    en: 'Anas (RA) reported that the Prophet ﷺ frequently made this plea for steadfastness of the heart. When asked about it, he explained that human hearts are between two fingers of the Most Merciful, turning them as He wills.',
    ur: 'حضرت انسؓ بیان کرتے ہیں کہ نبی اکرم ﷺ کثرت سے دل کے ثابت قدم رہنے کی یہ دعا فرماتے تھے، اور پوچھنے پر بتایا کہ دل رحمٰن کی دو انگلیوں کے درمیان ہیں، وہ جیسے چاہتا ہے انہیں پھیر دیتا ہے۔',
    refEn: 'Jami at-Tirmidhi 2140, 3522',
    refUr: 'جامع الترمذی 2140، 3522',
    kind: 'hadith',
  },
  'kalimat-two-beloved': {
    en: 'Abu Hurayrah (RA) narrated that the Prophet ﷺ called these two phrases “light on the tongue, heavy on the scale of deeds, and beloved to the Most Merciful.”',
    ur: 'حضرت ابوہریرہؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: دو کلمات ایسے ہیں جو زبان پر ہلکے، میزانِ عمل میں وزنی اور رحمٰن کو بہت محبوب ہیں۔',
    refEn: 'Sahih al-Bukhari 6406; Sahih Muslim 2694',
    refUr: 'صحیح البخاری 6406؛ صحیح مسلم 2694',
    kind: 'hadith',
  },
  'tahlil-100': {
    en: 'Abu Hurayrah (RA) narrated that saying this one hundred times in a day equals freeing ten slaves, earns one hundred good deeds, erases one hundred sins, and protects from Shaytan until evening.',
    ur: 'حضرت ابوہریرہؓ سے روایت ہے کہ اسے دن میں سو مرتبہ کہنے سے دس غلام آزاد کرنے کا ثواب ملتا ہے، سو نیکیاں لکھی جاتی ہیں، سو گناہ مٹتے ہیں اور شام تک شیطان سے حفاظت رہتی ہے۔',
    refEn: 'Sahih al-Bukhari 3293, 6403; Sahih Muslim 2691',
    refUr: 'صحیح البخاری 3293، 6403؛ صحیح مسلم 2691',
    kind: 'hadith',
  },
  'hawqalah-treasure': {
    en: 'During the journey to Khaybar, Abu Musa al-Ash‘ari (RA) heard the Prophet ﷺ describe “La hawla wa la quwwata illa billah” as a treasure from the treasures of Paradise.',
    ur: 'غزوہ خیبر کے سفر میں نبی اکرم ﷺ نے حضرت ابو موسیٰ اشعریؓ سے فرمایا کہ ”لا حول ولا قوۃ الا باللہ“ جنت کے خزانوں میں سے ایک خزانہ ہے۔',
    refEn: 'Sahih al-Bukhari 4205, 6384; Sahih Muslim 2704',
    refUr: 'صحیح البخاری 4205، 6384؛ صحیح مسلم 2704',
    kind: 'hadith',
  },
  'subhanallahil-azim-palm-jannah': {
    en: 'Jabir (RA) narrated that the Prophet ﷺ said whoever says “SubhanAllahil-‘Azim wa bihamdih” will have a date-palm tree planted for them in Paradise.',
    ur: 'حضرت جابرؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: جو شخص یہ کلمات کہے اس کے لیے جنت میں کھجور کا ایک درخت لگایا جاتا ہے۔',
    refEn: 'Jami at-Tirmidhi 3464',
    refUr: 'جامع الترمذی 3464',
    kind: 'hadith',
  },
  'best-dua-alhamdulillah': {
    en: 'Jabir ibn ‘Abdullah (RA) narrated that the Prophet ﷺ declared the best remembrance to be “La ilaha illallah” and the best supplication to be “Alhamdulillah.”',
    ur: 'حضرت جابر بن عبداللہؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: سب سے بہترین ذکر ”لا الہ الا اللہ“ اور سب سے بہترین دعا ”الحمد للہ“ ہے۔',
    refEn: 'Jami at-Tirmidhi 3383; Sunan Ibn Majah 3800',
    refUr: 'جامع الترمذی 3383؛ سنن ابن ماجہ 3800',
    kind: 'hadith',
  },
  'best-dhikr-la-ilaha-illallah': {
    en: 'From the same authentic narration of Jabir (RA), highlighting “La ilaha illallah” as the highest form of remembering Allah.',
    ur: 'حضرت جابرؓ کی اسی صحیح روایت میں ”لا الہ الا اللہ“ کو سب سے افضل ذکر قرار دیا گیا ہے۔',
    refEn: 'Jami at-Tirmidhi 3383; Sunan Ibn Majah 3800',
    kind: 'hadith',
  },
  'jawami-khayr-kullihi': {
    en: '‘A’ishah (RA) reported that the Prophet ﷺ taught her this comprehensive supplication asking Allah for all good—immediate and future, known and unknown—and seeking refuge from all evil.',
    ur: 'حضرت عائشہؓ بیان کرتی ہیں کہ نبی اکرم ﷺ نے انہیں یہ جامع ترین دعا سکھائی جس میں معلوم و نامعلوم، دنیا و آخرت کی ہر بھلائی کی طلب اور ہر شر سے پناہ شامل ہے۔',
    refEn: 'Sunan Ibn Majah 3846',
    refUr: 'سنن ابن ماجہ 3846',
    kind: 'hadith',
  },
  'afiyah-best-dua': {
    en: 'Abu Bakr (RA) wept as he reminded the Muslims of what the Prophet ﷺ had told them the previous year: after certainty of faith (yaqin), no one is given anything better than well-being (al-‘afiyah).',
    ur: 'حضرت ابوبکر صدیقؓ نے روتے ہوئے نبی اکرم ﷺ کا یہ فرمان یاد دلایا کہ ایمان کے یقین کے بعد کسی بندے کو عافیت سے بہتر کوئی نعمت نہیں دی گئی۔',
    refEn: 'Sunan Ibn Majah 3849',
    refUr: 'سنن ابن ماجہ 3849',
    kind: 'hadith',
  },
  'good-news-tatimmus-salihat': {
    en: '‘A’ishah (RA) narrated that whenever the Prophet ﷺ saw something pleasing, he praised Allah with these words; and when seeing something disliked, he said “Alhamdulillahi ‘ala kulli hal.”',
    ur: 'حضرت عائشہؓ بیان کرتی ہیں کہ جب نبی اکرم ﷺ کوئی خوشی کی چیز دیکھتے تو یہ حمد فرماتے، اور ناپسندیدہ بات پر ”الحمد للہ علی کل حال“ کہتے۔',
    refEn: 'Sunan Ibn Majah 3803',
    refUr: 'سنن ابن ماجہ 3803',
    kind: 'hadith',
  },
  'ism-azam-badi-samawat': {
    en: 'Anas (RA) reported that when the Prophet ﷺ heard a worshipper supplicating with these names of Allah, he said the man had called upon Allah by His Greatest Name (al-Ism al-A‘zam), by which He answers when called.',
    ur: 'حضرت انسؓ بیان کرتے ہیں کہ نبی اکرم ﷺ نے ایک نمازی کو ان اسمائے الٰہی سے دعا کرتے سنا تو فرمایا کہ اس نے اللہ کو اس کے اسمِ اعظم کے ساتھ پکارا ہے۔',
    refEn: 'Sunan Abu Dawud 1495; Sunan an-Nasai 1300',
    refUr: 'سنن ابی داؤد 1495؛ سنن النسائی 1300',
    kind: 'hadith',
  },
  'ism-azam-wahid-ahad-samad': {
    en: 'Mihjan ibn al-Adra‘ (RA) reported that when the Prophet ﷺ heard a man in the mosque finishing his Tashahhud with these words affirming Allah’s Oneness, he affirmed three times: “He has been forgiven.”',
    ur: 'حضرت محجن بن ادرعؓ بیان کرتے ہیں کہ جب نبی اکرم ﷺ نے مسجد میں ایک شخص کو تشہد کے بعد ان کلمات سے دعا کرتے سنا تو تین مرتبہ فرمایا: ”اس کی بخشش کر دی گئی۔“',
    refEn: 'Sunan an-Nasai 1301',
    refUr: 'سنن النسائی 1301',
    kind: 'hadith',
  },
  'salawat-short': {
    en: 'Abu Hurayrah (RA) narrated that the Prophet ﷺ said whoever sends blessings upon him once, Allah sends blessings upon that person ten times.',
    ur: 'حضرت ابوہریرہؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: جو مجھ پر ایک بار درود بھیجتا ہے، اللہ اس پر دس رحمتیں نازل فرماتا ہے۔',
    refEn: 'Sahih Muslim 408',
    refUr: 'صحیح مسلم 408',
    kind: 'hadith',
  },
  'thousand-hasanat-subhanallah-100': {
    en: 'Sa‘d ibn Abi Waqqas (RA) narrated that the Prophet ﷺ taught that saying SubhanAllah 100 times earns one thousand good deeds or erases one thousand sins.',
    ur: 'حضرت سعد بن ابی وقاصؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: سو بار سبحان اللہ کہنے سے ایک ہزار نیکیاں لکھی جاتی ہیں یا ایک ہزار گناہ مٹائے جاتے ہیں۔',
    refEn: 'Sahih Muslim 2698',
    refUr: 'صحیح مسلم 2698',
    kind: 'hadith',
  },
  'new-muslim-five-words': {
    en: 'When a man accepted Islam and asked the Prophet ﷺ what to say in prayer, he taught him five comprehensive words asking for forgiveness, mercy, guidance, well-being, and provision.',
    ur: 'جب ایک شخص نے اسلام قبول کیا اور پوچھا کہ دعا میں کیا کہوں، تو نبی اکرم ﷺ نے اسے مغفرت، رحمت، ہدایت، عافیت اور رزق پر مشتمل یہ پانچ جامع کلمات سکھائے۔',
    refEn: 'Sahih Muslim 2697',
    refUr: 'صحیح مسلم 2697',
    kind: 'hadith',
  },
  'bedouin-dua-four-words': {
    en: 'When a bedouin told the Prophet ﷺ he had difficulty memorizing long prayers, the Prophet ﷺ taught him these simple words gathering the good of both worlds.',
    ur: 'جب ایک اعرابی نے عرض کیا کہ میں طویل دعائیں یاد نہیں رکھ سکتا، تو نبی اکرم ﷺ نے اسے دنیا و آخرت کی خیر پر مشتمل یہ آسان کلمات سکھائے۔',
    refEn: 'Sahih Muslim 2696',
    refUr: 'صحیح مسلم 2696',
    kind: 'hadith',
  },
  'subhanallah-walhamdulillah': {
    en: 'Samurah ibn Jundab (RA) reported that the Prophet ﷺ named these four phrases—SubhanAllah, Alhamdulillah, La ilaha illallah, and Allahu Akbar—as the most beloved words to Allah.',
    ur: 'حضرت سمرہ بن جندبؓ سے روایت ہے کہ نبی اکرم ﷺ نے سبحان اللہ، الحمد للہ، لا الہ الا اللہ اور اللہ اکبر کو اللہ کے نزدیک سب سے محبوب کلمات قرار دیا۔',
    refEn: 'Sahih Muslim 2137',
    refUr: 'صحیح مسلم 2137',
    kind: 'hadith',
  },

  // ===== Quranic Supplications =====
  'ayat-al-kursi': {
    en: 'Ubayy ibn Ka‘b (RA) narrated that the Prophet ﷺ named Ayat al-Kursi the greatest verse in the Book of Allah. In Sahih al-Bukhari, reciting it before sleep provides Allah’s protection through the night; and an-Nasa’i records its virtue after obligatory prayers.',
    ur: 'حضرت ابی بن کعبؓ سے روایت ہے کہ نبی اکرم ﷺ نے آیۃ الکرسی کو قرآن کی سب سے عظیم آیت قرار دیا۔ صحیح البخاری میں سونے سے پہلے اور سنن النسائی میں فرض نمازوں کے بعد اس کی تلاوت کی فضیلت وارد ہے۔',
    refEn: 'Surah al-Baqarah 2:255; Sahih al-Bukhari 2311',
    refUr: 'سورہ البقرہ 2:255؛ صحیح البخاری 2311',
    kind: 'quran',
  },
  'last-two-baqarah': {
    en: 'Abu Mas‘ud al-Ansari (RA) narrated that the Prophet ﷺ said whoever recites the last two verses of Surah al-Baqarah at night, they will suffice them.',
    ur: 'حضرت ابو مسعود انصاریؓ سے روایت ہے کہ نبی اکرم ﷺ نے فرمایا: جو رات میں سورہ بقرہ کی آخری دو آیات پڑھ لے تو وہ اس کے لیے کافی ہو جاتی ہیں۔',
    refEn: 'Surah al-Baqarah 2:285–286; Sahih al-Bukhari 5009',
    refUr: 'سورہ البقرہ 2:285–286؛ صحیح البخاری 5009',
    kind: 'quran',
  },
  'surah-ikhlas': {
    en: 'Narrated in Sahih al-Bukhari that before sleeping, the Prophet ﷺ would blow gently into his palms, recite Surahs al-Ikhlas, al-Falaq, and an-Nas, and wipe over his body three times.',
    ur: 'صحیح البخاری میں ہے کہ نبی اکرم ﷺ سونے سے پہلے ہتھیلیوں میں پھونک کر معوذات (اخلاص، فلق، ناس) پڑھتے اور تین مرتبہ اپنے جسم پر پھیرتے۔',
    refEn: 'Surah al-Ikhlas 112; Sahih al-Bukhari 5017',
    refUr: 'سورہ الاخلاص 112؛ صحیح البخاری 5017',
    kind: 'quran',
  },
  'rabbana-atina': {
    en: 'Anas ibn Malik (RA) reported that this Quranic verse was the most frequent supplication of the Prophet ﷺ, asking for good in this world, good in the Hereafter, and protection from the Fire.',
    ur: 'حضرت انسؓ بیان کرتے ہیں کہ نبی اکرم ﷺ کی سب سے زیادہ پڑھی جانے والی دعا یہی قرآنی آیت تھی، جس میں دنیا و آخرت کی بھلائی اور آگ کے عذاب سے حفاظت مانگی گئی ہے۔',
    refEn: 'Surah al-Baqarah 2:201; Sahih al-Bukhari 6389',
    refUr: 'سورہ البقرہ 2:201؛ صحیح البخاری 6389',
    kind: 'quran',
  },
  'dua-yunus': {
    en: 'The Prophet ﷺ said that the supplication of Prophet Yunus (AS) inside the belly of the whale is answered whenever a Muslim calls upon Allah with it in distress.',
    ur: 'نبی اکرم ﷺ نے فرمایا کہ حضرت یونسؑ نے مچھلی کے پیٹ میں جو دعا کی تھی، کوئی مسلمان کسی بھی معاملے میں اس کے ذریعے دعا نہیں کرتا مگر اللہ اسے قبول فرما لیتا ہے۔',
    refEn: 'Surah al-Anbiya 21:87; Jami at-Tirmidhi 3505',
    refUr: 'سورہ الانبیاء 21:87؛ جامع الترمذی 3505',
    kind: 'quran',
  },
  'rabbana-zalamna': {
    en: 'The Quranic words of repentance recited by Prophet Adam (AS) and Hawwa’ after turning back to Allah, asking for forgiveness and mercy.',
    ur: 'حضرت آدمؑ اور حضرت حواءؑ کی طرف سے توبہ اور مغفرت و رحمت طلب کرنے کے قرآنی کلمات۔',
    refEn: 'Surah al-A‘raf 7:23',
    refUr: 'سورہ الاعراف 7:23',
    kind: 'quran',
  },
  'dua-ayyub': {
    en: 'The humble plea of Prophet Ayyub (AS) during prolonged illness and hardship, acknowledging his affliction while affirming Allah’s unmatched mercy.',
    ur: 'طویل بیماری اور آزمائش میں حضرت ایوبؑ کی عاجزانہ دعا، جس میں تکلیف کا اظہار اور اللہ کی بے پناہ رحمت کا اقرار ہے۔',
    refEn: 'Surah al-Anbiya 21:83',
    refUr: 'سورہ الانبیاء 21:83',
    kind: 'quran',
  },
  'rabbi-ishrah-sadri': {
    en: 'The supplication of Prophet Musa (AS) when entrusted with delivering Allah’s message to Pharaoh, asking for an open heart, ease in his task, and clarity of speech.',
    ur: 'حضرت موسیٰؑ کی دعا جب انہیں فرعون کی طرف پیغامِ حق پہنچانے کا حکم ملا، جس میں شرحِ صدر، آسانی اور فصاحتِ کلام کی التجا ہے۔',
    refEn: 'Surah Ta-Ha 20:25–28',
    refUr: 'سورہ طہ 20:25–28',
    kind: 'quran',
  },
  'rabbi-zidni-ilma': {
    en: 'Allah directly instructed the Prophet ﷺ in the Quran to ask for an increase in beneficial knowledge with these concise words.',
    ur: 'قرآنِ مجید میں اللہ تعالیٰ نے نبی اکرم ﷺ کو براہِ راست ان مختصر الفاظ میں علم میں اضافے کی دعا کرنے کا حکم دیا۔',
    refEn: 'Surah Ta-Ha 20:114',
    refUr: 'سورہ طہ 20:114',
    kind: 'quran',
  },
  'rabbana-taqabbal': {
    en: 'The supplication of Prophet Ibrahim (AS) and Prophet Isma‘il (AS) as they raised the foundations of the Ka‘bah, humbly asking Allah to accept their deed.',
    ur: 'حضرت ابراہیمؑ اور حضرت اسماعیلؑ کی دعا جب وہ کعبۃ اللہ کی بنیادیں بلند کر رہے تھے اور عاجزی سے اپنے عمل کی قبولیت مانگ رہے تھے۔',
    refEn: 'Surah al-Baqarah 2:127',
    refUr: 'سورہ البقرہ 2:127',
    kind: 'quran',
  },
  'rabbi-inni-lima-anzalta': {
    en: 'The humble plea of Prophet Musa (AS) after arriving in Madyan tired and without shelter, turning solely to Allah for whatever good He sends down.',
    ur: 'حضرت موسیٰؑ کی عاجزانہ التجا جب وہ تھکے ماندے مدین پہنچے اور ہر خیر کے لیے صرف اللہ کی طرف متوجہ ہوئے۔',
    refEn: 'Surah al-Qasas 28:24',
    refUr: 'سورہ القصص 28:24',
    kind: 'quran',
  },
  'rabbi-irhamhuma': {
    en: 'Allah’s Quranic command teaching children to lower the wing of humility before their parents and pray for Allah’s mercy upon them.',
    ur: 'قرآنِ مجید میں والدین کے ساتھ حسنِ سلوک اور تواضع کے حکم کے ساتھ ان کے لیے رحمت کی یہ دعا سکھائی گئی ہے۔',
    refEn: 'Surah al-Isra 17:24',
    refUr: 'سورہ الاسراء 17:24',
    kind: 'quran',
  },
  'rabbana-ghfir-li-walidayya': {
    en: 'The closing supplication of Prophet Ibrahim (AS) in Surah Ibrahim, asking forgiveness for himself, his parents, and all believers on the Day of Reckoning.',
    ur: 'سورہ ابراہیم میں حضرت ابراہیمؑ کی دعا، جس میں قیامت کے دن اپنے، والدین اور تمام مؤمنوں کی بخشش کی التجا ہے۔',
    refEn: 'Surah Ibrahim 14:41',
    refUr: 'سورہ ابراہیم 14:41',
    kind: 'quran',
  },
  'rabbana-hab-lana-azwaj': {
    en: 'Described in the Quran as the heartfelt prayer of the righteous servants of the Most Merciful, asking for comfort of the eyes in spouses and offspring.',
    ur: 'قرآنِ مجید میں عبادالرحمٰن (اللہ کے نیک بندوں) کی یہ دعا بیان کی گئی ہے، جس میں ازواج اور اولاد کی آنکھوں کی ٹھنڈک اور نیکی کی التجا ہے۔',
    refEn: 'Surah al-Furqan 25:74',
    refUr: 'سورہ الفرقان 25:74',
    kind: 'quran',
  },
  'rabbi-hab-li-salihin': {
    en: 'The concise supplication of Prophet Ibrahim (AS) asking Allah to bless him with righteous offspring.',
    ur: 'حضرت ابراہیمؑ کی مختصر دعا جس میں اللہ سے نیک اور صالح اولاد کی عطا کا سوال ہے۔',
    refEn: 'Surah as-Saffat 37:100',
    refUr: 'سورہ الصافات 37:100',
    kind: 'quran',
  },
  'rabbana-kahf-rahmah': {
    en: 'The supplication of the believing youth of the Cave as they sought refuge in Allah, asking for mercy and righteous guidance in their affair.',
    ur: 'اصحابِ کہف کے مؤمن نوجوانوں کی دعا، جب انہوں نے اللہ کی پناہ میں جا کر رحمت اور درست رہنمائی کی التجا کی۔',
    refEn: 'Surah al-Kahf 18:10',
    refUr: 'سورہ الکہف 18:10',
    kind: 'quran',
  },
};

export interface ResolvedHadithContext {
  text: string;
  ref?: string;
  kind: 'hadith' | 'quran' | 'note';
}

/**
 * Resolves the authentic Hadith/Quranic context for a Dua card in the user's
 * selected Translation Language ('en' | 'ur'). Returns null when no verified
 * contextual narration is established — never fabricates content.
 */
export function resolveDuaHadithContext(
  dua: DuaItem,
  activePlacement: DuaPlacement | undefined,
  translationLang: 'en' | 'ur'
): ResolvedHadithContext | null {
  const mapped = DUA_HADITH_CONTEXT[dua.id];
  if (mapped) {
    const text = translationLang === 'ur' ? mapped.ur : mapped.en;
    const ref = translationLang === 'ur' ? (mapped.refUr || mapped.refEn) : mapped.refEn;
    if (text && text.trim()) {
      return { text: text.trim(), ref, kind: mapped.kind };
    }
  }

  // Fallback to verified placement context or dataset introEn / introUr if present
  const placementText =
    translationLang === 'ur' ? activePlacement?.contextUr : activePlacement?.contextEn;
  const introText =
    dua.ar.trim().length > 0
      ? (translationLang === 'ur' ? dua.introUr : dua.introEn)
      : undefined;
  const combined = (placementText || introText || '').trim();
  if (!combined) return null;

  const isQuran = /^Surah /i.test(dua.ref || '');
  return {
    text: combined,
    kind: isQuran ? 'quran' : 'hadith',
  };
}
