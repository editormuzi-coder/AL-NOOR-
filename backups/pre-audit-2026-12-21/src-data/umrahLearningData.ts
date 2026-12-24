import type { ExtendedSalahStep } from './extraNamazTypes';

export const UMRAH_STEPS: ExtendedSalahStep[] = [
  {
    id: 'umrah-step-1-hygiene-ghusl',
    stepNumber: 1,
    sectionKey: 'umrah-prep',
    sectionEn: 'Umrah · Preparation',
    sectionUr: 'عمرہ · تیاری و صفائی',
    titleEn: 'Cleanliness, Sunnah Fitrah & Ghusl Before Ihram',
    titleUr: 'احرام سے پہلے صفائی، سنتِ فطرت اور غسلِ مسنون',
    summaryEn:
      'Before entering Ihram at or prior to the Miqat, perform personal grooming (clip nails, trim moustache, remove unwanted hair), take a Sunnah Ghusl, and apply modest perfume only to the body (never to the Ihram sheets).',
    summaryUr:
      'میقات پر یا اس سے پہلے احرام باندھنے سے قبل ناخن و غیر ضروری بال صاف کریں، سنت غسل کریں اور صرف جسم پر ہلکی خوشبو لگائیں (احرام کی چادروں پر خوشبو نہ لگائیں)۔',
    whatToDoEn: [
      'Take care of Sunnah personal hygiene before entering Ihram (trimming nails, moustache, underarms, and pubic hair), since nail-cutting and hair-trimming become restricted in Ihram.',
      'Perform a full Sunnah Ghusl with the intention of preparing cleanly for Ihram — even women experiencing menstruation or postpartum bleeding are commanded to take Ghusl before Ihram.',
      'If desired, apply clean musk/perfume to your body or scalp before putting on the Ihram garments, ensuring no perfume touches the white Ihram sheets.',
    ],
    whatToDoUr: [
      'احرام باندھنے سے پہلے ناخن تراشیں، مونچھیں کم کریں اور بغل و زیرِ ناف بال صاف کریں کیونکہ احرام میں بال و ناخن کاٹنا ممنوع ہے۔',
      'احرام کی تیاری کے لیے سنت کے مطابق مکمل غسل کریں — حائضہ یا نفاس والی خواتین کو بھی احرام سے پہلے غسل کرنے کا حکم ہے۔',
      'احرام کی چادریں پہننے سے پہلے صرف جسم یا سر پر خوشبو لگا سکتے ہیں، لیکن احرام کے کپڑوں پر خوشبو ہرگز نہ لگائیں۔',
    ],
    postureChecklist: [
      { en: 'Nails & unwanted hair trimmed beforehand', ur: 'احرام سے پہلے ناخن و بال صاف کر لیے' },
      { en: 'Sunnah Ghusl performed cleanly', ur: 'احرام کے لیے غسلِ مسنون کر لیا' },
      { en: 'Zero perfume applied to Ihram sheets', ur: 'احرام کی چادروں پر خوشبو نہیں لگائی' },
    ],
    animationId: 'umrah_prep_ghusl',
    animationLabelEn: 'Calm purification posture preparing cleanly before wearing Ihram',
    animationLabelUr: 'احرام پہننے سے قبل غسل و طہارت کی تیاری کی کیفیت',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1538',
        grade: 'Sahih',
        noteEn: 'Ibn Umar (RA) narrated perfume rules before Ihram; Aishah (RA) scented the Prophet (ﷺ) before Ihram',
        noteUr: 'احرام سے پہلے خوشبو لگانے اور احرام کے کپڑوں کو خوشبو سے بچانے کا بیان',
      },
      {
        book: 'Sahih Muslim',
        reference: '2951 (Ref. 1218a)',
        grade: 'Sahih',
        noteEn: 'Asma bint Umays commanded to perform Ghusl and enter Ihram even during postpartum bleeding',
        noteUr: 'اسماء بنت عمیسؓ کو نفاس میں بھی غسل کر کے احرام باندھنے کا حکم',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '5889',
        grade: 'Sahih',
        noteEn: 'Five acts of Fitrah including trimming nails & removing unwanted hair',
        noteUr: 'فطرت کی پانچ سنتیں (ناخن اور بالوں کی صفائی)',
      },
    ],
    cautionEn: 'Do not apply scented soap, cologne, or itr after making the Ihram intention, nor smear perfume onto the Ihram cloth itself.',
    cautionUr: 'احرام کی نیت کر لینے کے بعد خوشبو، پرفیوم یا خوشبودار صابن استعمال نہ کریں اور نہ احرام کی چادر پر عطر لگائیں۔',
  },
  {
    id: 'umrah-step-2-wear-ihram',
    stepNumber: 2,
    sectionKey: 'umrah-ihram',
    sectionEn: 'Umrah · Ihram Garment',
    sectionUr: 'عمرہ · احرام کا لباس',
    titleEn: 'Putting on the Ihram Garments Properly (Men & Women)',
    titleUr: 'احرام کا لباس صحیح طریقے سے پہننا (مرد و خواتین)',
    summaryEn:
      'Men wear two clean, unstitched white sheets (Izar around the waist and Rida over the shoulders) with uncovered head and open sandals exposing the ankle and top foot joints. Women wear their normal modest, unornamented stitched dress without niqab/gloves.',
    summaryUr:
      'مرد دو سادہ بغیر سلی سفید چادریں (تہبند اور اوپر کی چادر) پہنیں، سر ننگا رکھیں اور ایسی چپل پہنیں جس سے ٹخنے اور پاؤں کے اوپر کی ہڈی کھلی رہے۔ خواتین اپنا عام باوقار لباس پہنیں، مگر دستانے اور چہرے سے چپکا نقاب نہ پہنیں۔',
    whatToDoEn: [
      'Men remove all stitched form-fitted clothing (shirts, trousers, underwear, socks, and caps/Kufi) and wrap the lower sheet (Izar) securely around the waist.',
      'Drape the upper sheet (Rida) cleanly over both shoulders before starting Tawaf — keeping your head completely uncovered.',
      'Wear simple open sandals that leave your ankle bones and upper foot joints visible (never closed shoes or socks for men in Ihram).',
      'Women wear normal modest Islamic clothing covering the whole body cleanly, avoiding gloves and a stitched face-veil (niqab), though they may drape a scarf loosely from the head when non-mahram men pass nearby.',
    ],
    whatToDoUr: [
      'مرد تمام سلا ہوا لباس (قمیص، شلوار، انڈرگارمنٹ، موزے اور ٹوپی) اتار کر ناف سے نیچے تہبند (ازار) مضبوطی سے باندھیں۔',
      'دوسری چادر (رداء) دونوں کندھوں پر برابر ڈال لیں اور سر مکمل طور پر کھلا رکھیں۔',
      'ایسی سادہ کھلی چپل پہنیں جس سے ٹخنے اور پاؤں کی پشت کی ابھری ہوئی ہڈی کھلی رہے۔',
      'خواتین اپنا عام باپردہ اور سادہ سلا ہوا لباس پہنیں، دستانے اور چہرے پر نقاب نہ باندھیں (البتہ نامحرم کے سامنے سر سے دوپٹہ آگے لٹکا سکتی ہیں)۔',
    ],
    postureChecklist: [
      { en: 'Head completely uncovered (no cap/turban)', ur: 'سر مکمل کھلا ہے (کوئی ٹوپی یا عمامہ نہیں)' },
      { en: 'Two white unstitched sheets secured (Izar & Rida)', ur: 'دو سفید غیر سلی چادریں (ازار و رداء) درست بندھی ہیں' },
      { en: 'Open sandals leaving ankle joints uncovered', ur: 'کھلی چپل جس سے ٹخنے اور پاؤں کی ہڈی نمایاں ہے' },
    ],
    animationId: 'umrah_wear_ihram',
    animationLabelEn: 'Worshipper standing in two white Ihram sheets with head & ankles uncovered',
    animationLabelUr: 'دو سفید احرام چادروں میں ننگے سر اور کھلے ٹخنوں کے ساتھ قیام',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1542',
        grade: 'Sahih',
        noteEn: 'The Muhrim must not wear a shirt, turban, trousers, hooded cloak, leather socks, or saffron/dyed cloth',
        noteUr: 'محرم قمیص، پگڑی، شلوار، ٹوپی والا لباس، موزے اور زعفرانی رنگ کا کپڑا نہ پہنے',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '1838',
        grade: 'Sahih',
        noteEn: 'A woman in Ihram must not cover her face with a niqab nor wear gloves',
        noteUr: 'احرام کی حالت میں عورت نقاب اور دستانے نہ پہنے',
      },
    ],
    scholarlyNoteEn:
      'Belt/waist-pouch: Wearing an unperfumed money belt or safety pin over the Izar is permissible according to authentic scholars so your wallet/phone and Izar stay secure during crowds.',
    scholarlyNoteUr:
      'بیگ یا بیلٹ: ازار کو مضبوط رکھنے یا پاسپورٹ/رقم سنبھالنے کے لیے سادہ بیلٹ یا سیفٹی پن لگانے میں علماء کے نزدیک کوئی حرج نہیں۔',
  },
  {
    id: 'umrah-step-3-miqat-boundaries',
    stepNumber: 3,
    sectionKey: 'umrah-miqat',
    sectionEn: 'Umrah · Miqat',
    sectionUr: 'عمرہ · میقات کی حد',
    titleEn: 'Respecting the 5 Appointed Miqat Boundaries',
    titleUr: 'مقررہ پانچ میقات اور حدودِ حرم کا احترام',
    summaryEn:
      'Every pilgrim intending Umrah or Hajj must enter Ihram (making Niyyah and beginning Talbiyah) BEFORE crossing the appointed Miqat boundary — never pass the Miqat without Ihram.',
    summaryUr:
      'عمرہ یا حج کا ارادہ رکھنے والے ہر شخص پر لازم ہے کہ میقات کی مقررہ حد عبور کرنے سے پہلے احرام (نیت اور تلبیہ) میں داخل ہو جائے — بغیر احرام کے میقات ہرگز نہ گزاریں۔',
    whatToDoEn: [
      'Identify the Miqat corresponding to your travel route: Dhul-Hulaifah (Abyar Ali, for Madinah), Al-Juhfah/Rabigh (Syria/Egypt/West), Qarn al-Manazil/Al-Sayl (Najd/Riyadh/East), Yalamlam (Yemen/South Asia by sea), and Dhat Irq (Iraq/North-East).',
      'If travelling by air (e.g., directly to Jeddah), change into Ihram sheets BEFORE boarding or mid-flight, and formulate Niyyah + Talbiyah when the captain announces approaching the Miqat boundary (~20–30 minutes before landing).',
      'Do NOT delay Ihram until reaching Jeddah Airport if your flight crossed the Miqat earlier without entering Ihram.',
      'If already living inside Makkah (Hil/Haram residents), step outside the Haram boundary (such as Masjid Aishah at Taneem) to enter Ihram for Umrah.',
    ],
    whatToDoUr: [
      'اپنے سفر کے راستے کے مطابق میقات پہچانیں: ذوالحلیفہ/ابیاری علی (اہلِ مدینہ)، جحفہ/رابغ (شام و مغرب)، قرن المنازل/السلیل (نجد و ریاض)، یلملم (یمن و برصغیر بحری راستہ) اور ذات عرق (عراق)۔',
      'اگر ہوائی جہاز سے جدہ آ رہے ہیں تو پرواز سے پہلے یا جہاز میں احرام پہن لیں، اور کپتان کے میقات کے قریب ہونے کے اعلان پر فوراً نیت اور تلبیہ شروع کر دیں۔',
      'میقات گزر جانے کے بعد جدہ ائیرپورٹ پر پہنچ کر احرام باندھنے کی غلطی نہ کریں۔',
      'جو لوگ پہلے سے حدودِ حرم (مکہ) میں مقیم ہوں وہ عمرہ کے احرام کے لیے حل (جیسے مسجدِ عائشہ تنعیم) جا کر احرام باندھیں۔',
    ],
    postureChecklist: [
      { en: 'Correct Miqat identified for your route', ur: 'اپنے سفر کے راستے کی میقات کی پہچان کر لی' },
      { en: 'Ihram worn & Niyyah made BEFORE crossing Miqat', ur: 'میقات عبور کرنے سے پہلے احرام اور نیت کر لی' },
    ],
    animationId: 'umrah_miqat_boundary',
    animationLabelEn: 'Worshipper approaching and pausing respectfully at the Miqat boundary arch',
    animationLabelUr: 'میقات کی حد پر پہنچ کر احرام و نیت کے لیے توقف کا منظر',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1524',
        grade: 'Sahih',
        noteEn: 'The Prophet (ﷺ) appointed Dhul-Hulaifah, Al-Juhfah, Qarn al-Manazil, and Yalamlam as Mawaqit',
        noteUr: 'نبی کریم ﷺ نے چاروں سمتوں کے لیے میقات کی حدود متعین فرمائیں',
      },
      {
        book: 'Sahih Muslim',
        reference: '2812',
        grade: 'Sahih',
        noteEn: 'Detailed specification of the appointed Mawaqit boundaries',
        noteUr: 'مواقیت کے تعین کی تفصیلی حدیث',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '1562',
        grade: 'Sahih',
        noteEn: 'Aishah (RA) was taken outside the Haram to Taneem to enter Ihram for Umrah from Makkah',
        noteUr: 'مکہ میں موجود شخص کا عمرہ کے لیے حدودِ حرم سے باہر (تنعیم) جا کر احرام باندھنا',
      },
    ],
    cautionEn: 'Crossing the Miqat intentionally without Ihram while intending Umrah or Hajj violates an obligatory limit and requires returning to the Miqat or offering Dam (expiatory sacrifice).',
    cautionUr: 'عمرہ یا حج کے ارادے سے جان بوجھ کر بغیر احرام میقات پار کرنا واجب کی خلاف ورزی ہے جس پر میقات واپس لوٹنا یا دم لازم آتا ہے۔',
  },
  {
    id: 'umrah-step-4-niyyah-talbiyah',
    stepNumber: 4,
    sectionKey: 'umrah-talbiyah',
    sectionEn: 'Umrah · Niyyah & Talbiyah',
    sectionUr: 'عمرہ · نیت اور تلبیہ',
    titleEn: 'Umrah Niyyah at Miqat & Reciting Talbiyah',
    titleUr: 'میقات پر عمرہ کی نیت اور تلبیہ کا آغاز',
    summaryEn:
      'There are no special 2 Rak‘ahs prescribed exclusively for Ihram; pray your current Fard or Sunnah Salah if at an appointed prayer time (or 2 Nafl at Dhul-Hulaifah as blessed valley), make the Sunnah utterance "Labbayka Umrah", and proclaim the Talbiyah.',
    summaryUr:
      'احرام کے لیے کوئی الگ فرض یا خاص نفل نماز شرط نہیں؛ اگر فرض نماز کا وقت ہو تو وہ ادا کریں (یا ذوالحلیفہ میں وادیِ مبارک کی نسبت سے دو رکعت پڑھ لیں)، پھر "لَبَّيْكَ عُمْرَةً" کہہ کر بلند آواز (خواتین آہستہ) سے تلبیہ پکاریں۔',
    whatToDoEn: [
      'Face Qiblah if convenient (at Dhul-Hulaifah / Miqat), pray any regular prayer due at that time (no dedicated "two Rak‘ahs of Ihram" Hadith exists; Dhul-Hulaifah had special virtue in Bukhari 1534).',
      'Declare your specific ritual intention aloud gently: "Labbayk Allahumma Umrah" (Here I am, O Allah, for Umrah).',
      'Begin reciting the authentic Prophetic Talbiyah repeatedly — men clearly aloud so companions hear and gain the spirit of Tawheed, and women quietly so only those next to them hear.',
      'Continue reciting Talbiyah throughout your journey until you see the Kaaba / begin Tawaf.',
    ],
    whatToDoUr: [
      'میقات پر فرض نماز کا وقت ہو تو نماز پڑھ لیں (احرام کے لیے الگ دو رکعت "نفل احرام" کسی صحیح حدیث سے ثابت نہیں؛ وادیِ عقیق/ذوالحلیفہ میں نماز خاص فضیلت تھی)۔',
      'دل کی نیت کے ساتھ زبان سے تلبیہِ عمرہ کہیں: "لَبَّيْكَ اللّٰهُمَّ عُمْرَةً" (اے اللہ میں عمرہ کے لیے حاضر ہوں)۔',
      'اب مسنون تلبیہ کثرت سے پکاریں: مرد بلند آواز سے اور خواتین آہستہ آواز میں پڑھیں۔',
      'مسجدِ حرام پہنچ کر طواف شروع کرنے تک سفر میں تلبیہ جاری رکھیں۔',
    ],
    postureChecklist: [
      { en: 'Declared "Labbayka Umrah" cleanly at Miqat', ur: 'میقات پر "لَبَّيْكَ عُمْرَةً" کہہ کر نیت کی' },
      { en: 'Men recite Talbiyah clearly aloud; women softly', ur: 'مرد بلند آواز اور خواتین آہستہ تلبیہ پڑھیں' },
    ],
    animationId: 'umrah_niyyah_talbiyah',
    animationLabelEn: 'Muhrim facing Qiblah at Miqat declaring Niyyah & proclaiming Talbiyah',
    animationLabelUr: 'میقات پر قبلہ رخ کھڑے ہو کر نیتِ عمرہ اور تلبیہ پڑھنے کا منظر',
    supplicationCards: [
      {
        id: 'umrah-niyyah-phrase',
        labelEn: 'Entering Umrah Ihram (Nusuk Utterance)',
        labelUr: 'عمرہ کے احرام کا اعلان',
        arabic: 'لَبَّيْكَ اللّٰهُمَّ عُمْرَةً',
        transliteration: 'Labbayk Allahumma ‘Umrah',
        translationEn: 'Here I am, O Allah, for Umrah.',
        translationUr: 'اے اللہ! میں عمرہ کے لیے حاضر ہوں۔',
        reference: {
          book: 'Sahih al-Bukhari',
          reference: '1563',
          grade: 'Sahih',
          noteEn: 'Pronouncing Labbayka Umrah/Hajj at the Miqat (Ihlal)',
          noteUr: 'میقات پر عمرہ یا حج کے لیے تلبیہ پکارنا (اہلال)',
        },
      },
      {
        id: 'umrah-talbiyah-main',
        labelEn: 'Authentic Prophetic Talbiyah',
        labelUr: 'مسنون تلبیہ',
        arabic:
          'لَبَّيْكَ اللّٰهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيْكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيْكَ لَكَ',
        transliteration:
          'Labbayk Allahumma labbayk, labbayka la sharika laka labbayk, innal-hamda wan-ni‘mata laka wal-mulk, la sharika lak',
        translationEn:
          'Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Verily all praise, grace, and dominion belong solely to You; You have no partner.',
        translationUr:
          'حاضر ہوں اے اللہ میں حاضر ہوں، حاضر ہوں تیرا کوئی شریک نہیں، میں حاضر ہوں؛ بے شک تمام تعریف، نعمت اور بادشاہی تیرے ہی لیے ہے، تیرا کوئی شریک نہیں۔',
        reference: {
          book: 'Sahih al-Bukhari',
          reference: '1549 (also Muslim 2811 / Ref. 1184a)',
          grade: 'Sahih',
          noteEn: 'Keep purely to the Prophetic wording; do not turn Talbiyah into group singing choruses',
          noteUr: 'مسنون تلبیہ کو اجتماعی نعروں یا ترانوں کے بجائے سنت کے مطابق پڑھیں',
        },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '1549', grade: 'Sahih', noteEn: 'Exact Prophetic wording of the Talbiyah', noteUr: 'نبی کریم ﷺ کے تلبیہ کے عین مسنون الفاظ' },
      { book: 'Sahih Muslim', reference: '2811 (Ref. 1184a)', grade: 'Sahih', noteEn: 'Talbiyah of the Prophet (ﷺ)', noteUr: 'نبی کریم ﷺ کے تلبیہ کی صحیح روایت' },
      { book: 'Sahih al-Bukhari', reference: '1534', grade: 'Sahih', noteEn: 'Al-Aqiq / Dhul-Hulaifah prayer context (no general "2 Rak‘ah Ihram" obligation)', noteUr: 'ذوالحلیفہ (وادیِ عقیق) میں نماز کا پس منظر؛ احرام کے لیے الگ ۲ رکعت واجب نہیں' },
    ],
    scholarlyNoteEn:
      'If someone genuinely fears being prevented by serious illness or travel obstacle, Sunnah allows adding the conditional phrase "Mahilli haythu habastani" (Bukhari 5089, Muslim 2895) — if blocked, they can exit Ihram without penalty.',
    scholarlyNoteUr:
      'اگر شدید بیماری یا سفر میں رکاوٹ کا اندیشہ ہو تو نیت کے ساتھ یہ شرط لگانا سنت سے ثابت ہے: "فَإِنْ حَبَسَنِي حَابِسٌ فَمَحِلِّي حَيْثُ حَبَسْتَنِي" (صحیح بخاری ۵۰۸۹، مسلم ۲۸۹۵)۔',
  },
  {
    id: 'umrah-step-5-ihram-prohibitions',
    stepNumber: 5,
    sectionKey: 'umrah-prohibitions',
    sectionEn: 'Umrah · Ihram Etiquette',
    sectionUr: 'عمرہ · احرام کی پابندیاں',
    titleEn: 'Observing Ihram Prohibitions & Preserving Character',
    titleUr: 'احرام کی پابندیاں، اخلاق اور احتیاطی احکام',
    summaryEn:
      'Once you declare Umrah, stay clear of Mahzurat al-Ihram: no cutting hair/nails, no perfume, no stitched clothes/head-cover for men, no hunting land animals, and no marital intimacy, obscenity, sin, or quarreling.',
    summaryUr:
      'احرام کی نیت کے بعد ممنوعاتِ احرام سے مکمل پرہیز کریں: بال یا ناخن نہ کاٹیں، خوشبو نہ لگائیں، مرد سلا ہوا لباس یا سر ڈھانپنے والی چیز استعمال نہ کریں، شکار نہ کریں، اور بیہودہ بات، گناہ اور لڑائی جھگڑے سے بچیں۔',
    whatToDoEn: [
      'Avoid cutting, shaving, or plucking any hair or clipping nails until Halq/Qasr at Step 19.',
      'Do not apply perfume, scented soaps, or perfumed oils to your body, food, or sheets.',
      'Men keep their head uncovered (umbrellas held overhead are permissible without touching the head) and avoid form-fitted stitched garments or closed shoes.',
      'Refrain strictly from sexual relations, marriage proposals, hunting land game, uprooting Haram plants, and futile arguments (Quran 2:197).',
      'What IS permitted in Ihram: bathing gently with unscented water/cloth, changing dirty Ihram sheets into clean ones, using an umbrella, wearing glasses/watches/ring/waist-belt.',
    ],
    whatToDoUr: [
      'مرحلہ ۱۹ (حلق یا قصر) تک سر، داڑھی یا جسم کا کوئی بال اور ناخن نہ کاٹیں۔',
      'خوشبو، عطر، خوشبودار صابن یا خوشبودار تیل کے استعمال سے مکمل گریز کریں۔',
      'مرد سر ننگا رکھیں (سر سے اوپر چھتری استعمال کرنا جائز ہے) اور سلا ہوا لباس یا بند جوتے نہ پہنیں۔',
      'میاں بیوی کے خاص تعلقات، فحش کلامی، گناہ اور جھگڑے سے سختی سے بچیں (سورۃ البقرہ ۱۹۷)۔',
      'جائز امور: بغیر خوشبو کے نہانا، میلا احرام بدل کر نیا احرام پہننا، چھتری، عینک، گھڑی اور کمر بند استعمال کرنا۔',
    ],
    postureChecklist: [
      { en: 'Hair, nails & perfume completely avoided', ur: 'بال، ناخن کاٹنے اور خوشبو سے مکمل اجتناب' },
      { en: 'Patience, kindness & zero quarreling maintained', ur: 'صبر، نرمی اور بحث و تکرار سے مکمل پرہیز' },
    ],
    animationId: 'umrah_ihram_prohibitions',
    animationLabelEn: 'Composed Muhrim standing mindfully guarding speech and Ihram boundaries',
    animationLabelUr: 'احرام کے آداب اور پابندیوں کا خیال رکھتے ہوئے پُرسکون وقار کی کیفیت',
    supplicationCards: [
      {
        id: 'umrah-quran-2-197',
        labelEn: 'Quranic Command on Conduct During Pilgrimage',
        labelUr: 'احرام و حج میں اخلاقی ضابطے کا قرآنی حکم',
        arabic: 'فَلَا رَفَثَ وَلَا فُسُوۡقَۙ وَلَا جِدَالَ فِى الۡحَجِّ',
        transliteration: 'Fala rafatha wa la fusuqa wa la jidala fil-Hajj',
        translationEn:
          'There is to be no sexual intimacy, no wickedness/disobedience, and no quarreling during the pilgrimage.',
        translationUr: 'پھر (احرام میں) نہ کوئی شہوانی بات ہو، نہ گناہ و نافرمانی اور نہ ہی کوئی لڑائی جھگڑا۔',
        reference: {
          book: 'Quran',
          reference: '2:197',
          grade: 'Quran',
        },
      },
    ],
    references: [
      { book: 'Quran', reference: '2:197', grade: 'Quran', noteEn: 'Core moral boundaries of Ihram & pilgrimage', noteUr: 'احرام اور حج و عمرہ کے بنیادی اخلاقی حدود و آداب' },
      { book: 'Sahih al-Bukhari', reference: '1542', grade: 'Sahih', noteEn: 'Garment and fragrance boundaries in Ihram', noteUr: 'احرام میں لباس اور خوشبو سے متعلق پابندیوں کا بیان' },
      { book: 'Sahih Muslim', reference: '2811 (Ref. 1184a)', grade: 'Sahih', noteEn: 'Continuation of Talbiyah and avoidance of prohibited acts', noteUr: 'تلبیہ جاری رکھنے اور ممنوعاتِ احرام سے بچنے کا بیان' },
    ],
  },
  {
    id: 'umrah-step-6-enter-masjid-haram',
    stepNumber: 6,
    sectionKey: 'umrah-arrival',
    sectionEn: 'Umrah · Entering Masjid al-Haram',
    sectionUr: 'عمرہ · مسجدِ حرام میں داخلہ',
    titleEn: 'Stop Talbiyah & Enter Masjid al-Haram With Right Foot',
    titleUr: 'تلبیہ روکنا اور دایاں قدم رکھ کر مسجدِ حرام میں داخل ہونا',
    summaryEn:
      'Upon arriving at Masjid al-Haram with Wuzu, stop reciting Talbiyah when beginning Tawaf, step in respectfully with your right foot first, send Salam upon the Prophet (ﷺ), and recite the Masjid entry Dua.',
    summaryUr:
      'باوضو مسجدِ حرام پہنچ کر طواف شروع کرنے پر تلبیہ بند کر دیں، ادب و وقار کے ساتھ دایاں قدم پہلے اندر رکھیں، نبی کریم ﷺ پر درود و سلام بھیجیں اور مسجد میں داخلے کی مسنون دعا پڑھیں۔',
    whatToDoEn: [
      'Ensure you are in a state of Wuzu before stepping in for Tawaf (purification from minor & major impurity is required for Tawaf according to authentic Sunnah).',
      'Step across the threshold with your RIGHT foot first, calmly and humbly without pushing crowds.',
      'Recite Durood/Salam upon the Prophet (ﷺ) and say: "Allahummaftah li abwaba rahmatik" (O Allah, open for me the doors of Your mercy).',
      'Cease Talbiyah as you reach the Baitullah and prepare to commence Tawaf.',
    ],
    whatToDoUr: [
      'طواف کے لیے باوضو ہونا یقینی بنائیں، کیونکہ صحیح سنت کے مطابق طواف کے لیے وضو و طہارت ضروری ہے۔',
      'ہجوم میں دھکم پیل کیے بغیر سکون اور عاجزی سے پہلے دایاں قدم مسجد کے اندر رکھیں۔',
      'درودِ پاک پڑھ کر مسجد میں داخلے کی مسنون دعا پڑھیں: "اَللّٰهُمَّ افْتَحْ لِيْ أَبْوَابَ رَحْمَتِكَ"۔',
      'کعبۃ اللہ کے قریب پہنچ کر طواف کا آغاز کرتے وقت تلبیہ بند کر دیں۔',
    ],
    postureChecklist: [
      { en: 'In full Wuzu before starting Tawaf', ur: 'طواف سے پہلے باوضو ہونے کی تصدیق' },
      { en: 'Entered humbly with right foot + Masjid entry Dua', ur: 'دایاں قدم رکھ کر اور مسنون دعا پڑھ کر داخل ہوئے' },
    ],
    animationId: 'umrah_enter_haram',
    animationLabelEn: 'Pilgrim stepping gently forward with right foot reciting Masjid entry Dua',
    animationLabelUr: 'دایاں قدم آگے بڑھا کر مسجد میں داخل ہونے کی دعا پڑھنے کی کیفیت',
    supplicationCards: [
      {
        id: 'umrah-masjid-entry-dua',
        labelEn: 'Sunnah Dua Upon Entering Any Mosque',
        labelUr: 'مسجد میں داخل ہونے کی مسنون دعا',
        arabic: 'بِسْمِ اللّٰهِ وَالصَّلَاةُ وَالسَّلَامُ عَلٰى رَسُوْلِ اللّٰهِ، اَللّٰهُمَّ افْتَحْ لِيْ أَبْوَابَ رَحْمَتِكَ',
        transliteration: 'Bismillahi was-salatu was-salamu ‘ala Rasulillah, Allahummaftah li abwaba rahmatik',
        translationEn:
          'In the name of Allah, and blessings and peace be upon the Messenger of Allah. O Allah, open for me the doors of Your mercy.',
        translationUr:
          'اللہ کے نام سے اور اللہ کے رسول پر درود و سلام ہو؛ اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے۔',
        reference: {
          book: 'Sahih Muslim',
          reference: '1652 (Ref. 713a)',
          grade: 'Sahih',
          noteEn: 'Sunnah Dua for entering any Masjid (no special Makkah-only entry verse is prescribed)',
          noteUr: 'ہر مسجد (بشمول مسجدِ حرام) میں داخلے کی یہی مسنون دعا ہے',
        },
      },
    ],
    references: [
      { book: 'Sahih Muslim', reference: '1652 (Ref. 713a)', grade: 'Sahih', noteEn: 'Prophetic Dua upon entering a Masjid', noteUr: 'مسجد میں داخل ہوتے وقت کی مسنون نبوی دعا' },
      { book: 'Sahih al-Bukhari', reference: '1613', grade: 'Sahih', noteEn: 'Right-foot preference and clean state for Tawaf', noteUr: 'طواف کے لیے طہارت اور دائیں طرف سے آغاز و آداب کا بیان' },
      { book: 'Sahih al-Bukhari', reference: '1544', grade: 'Sahih', noteEn: 'Talbiyah continues up to Hajar al-Aswad / start of Tawaf', noteUr: 'حجرِ اسود کے استلام اور طواف کے آغاز تک تلبیہ جاری رہتا ہے' },
    ],
  },
  {
    id: 'umrah-step-7-first-sight-kaaba',
    stepNumber: 7,
    sectionKey: 'umrah-kaaba-sight',
    sectionEn: 'Umrah · First Sight of Kaaba',
    sectionUr: 'عمرہ · بیت اللہ پر پہلی نظر',
    titleEn: 'First Sight of the Kaaba — Pause, Reflect & Make Personal Dua',
    titleUr: 'بیت اللہ پر پہلی نظر — عاجزی اور دل کی دعائیں',
    summaryEn:
      'There is NO fixed authentic Prophetic Dua prescribed specifically for the moment you first behold the Kaaba. Pause with awe and gratitude, raise your hands if you wish outside Tawaf, and make any sincere personal Dua.',
    summaryUr:
      'بیت اللہ پر پہلی نظر پڑنے کی کوئی مخصوص مسنون دعا صحیح حدیث سے ثابت نہیں۔ عاجزی و شکر کے ساتھ توقف کریں اور جو دل چاہے دنیا و آخرت کی بھلائی کی دعا مانگیں۔',
    whatToDoEn: [
      'Avoid obstructing the pathway right inside the gate; step gently into the courtyard where you can see the Kaaba safely.',
      'Do NOT search through booklets for invented "first-sight Duas" — pause in gratitude, praise Allah, and supplicate in your own language for forgiveness, parents, and guidance.',
      'Remember that the Mataf courtyard is for continuous movement around the Kaaba; after a brief heartfelt pause, proceed smoothly toward the Black Stone corner.',
    ],
    whatToDoUr: [
      'دروازے کے بالکل اندر رک کر راستہ بند نہ کریں بلکہ صحن میں مناسب جگہ کھڑے ہو کر کعبۃ اللہ کا دیدار کریں۔',
      'من گھڑت کتابچوں کی مخصوص دعائیں پڑھنے کے بجائے دل کی گہرائی سے اللہ کی حمد و ثنا کریں اور اپنی زبان میں مغفرت و خیر کی دعائیں مانگیں۔',
      'مطاف میں لوگوں کا راستہ روکے بغیر مختصر دعا کے بعد حجرِ اسود کے کونے کی طرف بڑھیں۔',
    ],
    postureChecklist: [
      { en: 'Pausing safely without blocking Mataf entry', ur: 'راستہ روکے بغیر محفوظ جگہ پر توقف' },
      { en: 'Heartfelt personal Dua (no invented formula)', ur: 'خالص دل سے ذاتی دعا، من گھڑت الفاظ سے گریز' },
    ],
    animationId: 'umrah_first_sight_kaaba',
    animationLabelEn: 'Pilgrim beholding the Kaaba with raised open palms in silent personal Dua',
    animationLabelUr: 'کعبۃ اللہ کے سامنے پہلی نظر پر ہاتھ اٹھا کر عاجزی سے دعا مانگنے کا منظر',
    references: [
      {
        book: 'Quran',
        reference: '3:97',
        grade: 'Quran',
        noteEn: 'Clear signs in the Sacred House including Maqam Ibrahim and sanctuary of peace',
        noteUr: 'بیت اللہ میں واضح نشانیاں اور مقامِ ابراہیم ہیں',
      },
      {
        book: 'Scholarly Verification',
        reference: 'Fiqh al-Sunnah / Albani Manasik',
        grade: 'Scholarly Note',
        noteEn: 'Hadith reporting a fixed "Allahumma zid hadhal-bayta tashrifan..." directly from the Prophet (ﷺ) are weak/Mursal; personal Dua is always welcome',
        noteUr: 'پہلی نظر کی مخصوص دعا والی روایات مرفوعاً صحیح نہیں؛ البتہ عام دعا کرنا بلاشبہ مستحب و باعثِ برکت ہے',
      },
    ],
  },
  {
    id: 'umrah-step-8-idtiba-shoulder',
    stepNumber: 8,
    sectionKey: 'umrah-idtiba',
    sectionEn: 'Umrah · Idtiba',
    sectionUr: 'عمرہ · اضطباع',
    titleEn: 'Idtiba for Men Before Beginning Tawaf (Uncover Right Shoulder)',
    titleUr: 'طواف شروع کرنے سے پہلے مردوں کا اضطباع (دایاں کندھا کھلا رکھنا)',
    summaryEn:
      'Just before starting the Umrah Tawaf, men pass the upper Ihram sheet (Rida) underneath their right armpit and drape it over their left shoulder, leaving the right shoulder bare throughout the 7 Tawaf circuits ONLY.',
    summaryUr:
      'عمرہ کا طواف شروع کرنے سے عین پہلے مرد احرام کی اوپر والی چادر (رداء) دائیں بغل کے نیچے سے نکال کر بائیں کندھے پر ڈال لیں تاکہ پورا طواف کرتے وقت دایاں کندھا کھلا رہے (یہ صرف طوافِ عمرہ میں ہے، نماز میں نہیں)۔',
    whatToDoEn: [
      'Take the middle of your upper white sheet (Rida) and pass it underneath your RIGHT arm.',
      'Throw both ends securely over your LEFT shoulder so your entire right shoulder and upper arm remain uncovered.',
      'Maintain Idtiba ONLY during the 7 circuits of this Tawaf; immediately cover both shoulders once Tawaf finishes before praying behind Maqam Ibrahim.',
      'Women do NOT perform Idtiba — their clothing stays fully covered as normal.',
    ],
    whatToDoUr: [
      'اوپر والی سفید چادر (رداء) کا درمیانی حصہ اپنی دائیں بغل کے نیچے سے گزاریں۔',
      'چادر کے دونوں سرے بائیں کندھے پر مضبوطی سے ڈال لیں تاکہ دایاں کندھا کھلا رہے۔',
      'اضطباع صرف طواف کے سات چکروں میں سنت ہے؛ طواف مکمل ہوتے ہی مقامِ ابراہیم کے پیچھے نماز سے پہلے دونوں کندھے ڈھانپ لیں۔',
      'خواتین اضطباع نہیں کرتیں، وہ مکمل پردے میں رہیں۔',
    ],
    postureChecklist: [
      { en: 'Right shoulder bare, Rida resting over left shoulder', ur: 'دایاں کندھا کھلا اور چادر بائیں کندھے پر ہے' },
      { en: 'Remember to cover shoulders immediately after Tawaf', ur: 'طواف کے فوراً بعد دونوں کندھے ڈھانپنے کا خیال رکھا' },
    ],
    animationId: 'umrah_idtiba',
    animationLabelEn: 'Male pilgrim uncovering right shoulder with Rida draped over left shoulder (Idtiba)',
    animationLabelUr: 'مرد محرم کا اضطباع کی حالت میں دایاں کندھا کھلا اور چادر بائیں کندھے پر رکھنا',
    references: [
      {
        book: 'Sunan Abi Dawud',
        reference: '1883',
        grade: 'Hasan',
        noteEn: 'The Prophet (ﷺ) performed Tawaf wearing a green burd with Idtiba — uncovering his right shoulder',
        noteUr: 'نبی کریم ﷺ نے اضطباع (دایاں کندھا کھلا رکھ کر) طواف فرمایا',
      },
      {
        book: 'Jami at-Tirmidhi',
        reference: '859',
        grade: 'Hasan',
        noteEn: 'Supporting Hasan narration that the Prophet (ﷺ) and Companions observed Idtiba in Tawaf of Umrah',
        noteUr: 'عمرہ کے طواف میں اضطباع کی تائیدی حسن حدیث',
      },
    ],
    scholarlyNoteEn:
      'Transparent Hadith note: Idtiba is authentically established in Sunan Abi Dawud (1883) and Jami at-Tirmidhi (859) at Hasan grade (and not directly narrated with this phrasing in Bukhari/Muslim); never wear a bare shoulder during Salah.',
    scholarlyNoteUr:
      'تحقیقی وضاحت: اضطباع کا عمل سنن ابی داود (۱۸۸۳) اور جامع ترمذی (۸۵۹) میں حسن درجہ کی احادیث سے ثابت ہے؛ لیکن نماز میں ہرگز دایاں کندھا کھلا نہ رکھیں۔',
  },
  {
    id: 'umrah-step-9-hajar-aswad-istilam',
    stepNumber: 9,
    sectionKey: 'umrah-tawaf-start',
    sectionEn: 'Umrah · Starting Tawaf',
    sectionUr: 'عمرہ · حجرِ اسود سے طواف کا آغاز',
    titleEn: 'Align With Hajar al-Aswad, Face Kaaba & Perform Istilam',
    titleUr: 'حجرِ اسود کے سامنے آ کر استقبال اور استلام کرنا',
    summaryEn:
      'Stand parallel to the Black Stone corner (Hajar al-Aswad) with the Kaaba on your left, face the stone (green floor/wall line marks the corner), kiss or touch it ONLY if uncrowded, otherwise simply raise your right hand toward it and say "Bismillahi Allahu Akbar".',
    summaryUr:
      'کعبۃ اللہ کو اپنی بائیں جانب رکھتے ہوئے حجرِ اسود کے مقابل آئیں (سبز پٹی نشان دہی کرتی ہے)؛ ہجوم نہ ہو تو بوسہ دیں یا چھو کر چومیں، ورنہ بغیر دھکم پیل کیے دور ہی سے دایاں ہاتھ بلند کر کے اشارہ کریں اور "بِسْمِ اللّٰهِ، اَللّٰهُ أَكْبَرُ" کہیں۔',
    whatToDoEn: [
      'Position yourself in line with Hajar al-Aswad (guided by the green wall light/floor marker) with the Kaaba to your LEFT.',
      'Best option when spacious: kiss the Black Stone lightly without harming anyone. Second option: touch it with your right hand and kiss your hand (Istilam).',
      'Standard practical Sunnah in crowds: face the Black Stone corner from a distance, point your RIGHT palm smoothly toward it WITHOUT kissing your hand afterward (Bukhari 1613), and say: "Bismillahi Allahu Akbar" (or "Allahu Akbar").',
      'Then turn slightly so the Kaaba remains directly on your LEFT shoulder and begin walking counter-clockwise (Circuit 1 starts here).',
    ],
    whatToDoUr: [
      'حجرِ اسود کی سیدھ میں (سبز نشان کے مطابق) کھڑے ہوں تاکہ کعبہ آپ کی بائیں جانب رہے۔',
      'اگر بالکل آسانی ہو تو بوسہ دیں یا ہاتھ سے چھو کر چوم لیں (استلام)۔',
      'بھیڑ میں ہرگز دھکا نہ دیں: دور ہی سے حجرِ اسود کی طرف رخ کر کے صرف دایاں ہاتھ اٹھائیں (دور سے اشارہ کر کے ہاتھ کو چومنا سنت سے ثابت نہیں) اور کہیں: "بِسْمِ اللّٰهِ، اَللّٰهُ أَكْبَرُ"۔',
      'پھر کعبہ کو بائیں جانب رکھ کر گھڑی کی مخالف سمت میں پہلا چکر شروع کریں۔',
    ],
    postureChecklist: [
      { en: 'Started strictly in line with Hajar al-Aswad corner', ur: 'طواف کی ابتدا ٹھیک حجرِ اسود کے مقابل سے کی' },
      { en: 'Right hand raised smoothly without pushing anyone', ur: 'بغیر دھکم پیل صرف دائیں ہاتھ سے اشارہ کیا' },
      { en: 'Kaaba kept strictly on your LEFT side', ur: 'کعبۃ اللہ ہمیشہ بائیں جانب رکھا' },
    ],
    animationId: 'umrah_hajar_aswad_start',
    animationLabelEn: 'Pilgrim facing Hajar al-Aswad corner raising right palm cleanly saying Bismillahi Allahu Akbar',
    animationLabelUr: 'حجرِ اسود کے سامنے دایاں ہاتھ بلند کر کے استلام و تکبیر کہنے کا منظر',
    supplicationCards: [
      {
        id: 'umrah-istilam-takbeer',
        labelEn: 'At Hajar al-Aswad at the Start of Each Circuit',
        labelUr: 'ہر چکر کے آغاز پر حجرِ اسود کے سامنے',
        arabic: 'بِسْمِ اللّٰهِ، اَللّٰهُ أَكْبَرُ',
        transliteration: 'Bismillahi, Allahu Akbar',
        translationEn: 'In the name of Allah; Allah is the Greatest.',
        translationUr: 'اللہ کے نام سے، اللہ سب سے بڑا ہے۔',
        reference: {
          book: 'Sahih al-Bukhari',
          reference: '1613 (and 1608–1610)',
          grade: 'Sahih',
          noteEn: 'The Prophet (ﷺ) pointed toward Hajar al-Aswad with what was in his hand (staff) and said Takbeer',
          noteUr: 'نبی کریم ﷺ نے حجرِ اسود کی طرف اشارہ فرما کر اللہ اکبر کہا',
        },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '1613', grade: 'Sahih', noteEn: 'Pointing from a distance toward Hajar al-Aswad and saying Allahu Akbar', noteUr: 'دور سے حجرِ اسود کی طرف اشارہ کر کے اللہ اکبر کہنے کا مسنون طریقہ' },
      { book: 'Sahih al-Bukhari', reference: '1603', grade: 'Sahih', noteEn: 'Umar (RA): kissing Hajar al-Aswad strictly because the Prophet (ﷺ) did so', noteUr: 'حضرت عمرؓ کا بیان: حجرِ اسود کو بوسہ صرف نبی کریم ﷺ کی اتباع میں دیا جاتا ہے' },
      { book: 'Sahih Muslim', reference: '2951 (Ref. 1218a)', grade: 'Sahih', noteEn: 'Starting Tawaf from Hajar al-Aswad with Kaaba on the left', noteUr: 'کعبہ کو بائیں طرف رکھتے ہوئے حجرِ اسود سے طواف شروع کرنے کا بیان' },
    ],
    cautionEn: 'NEVER kiss your hand after merely gesturing toward Hajar al-Aswad from afar; only kiss your hand if your hand physically touched the stone itself.',
    cautionUr: 'دور سے اشارہ کر کے اپنا ہاتھ چومنا ثابت نہیں؛ ہاتھ کو صرف اس صورت چوما جاتا ہے جب ہاتھ واقعی حجرِ اسود کو چھوئے۔',
  },
  {
    id: 'umrah-step-10-tawaf-first-three-raml',
    stepNumber: 10,
    sectionKey: 'umrah-tawaf-raml',
    sectionEn: 'Umrah · Tawaf Circuits 1–3',
    sectionUr: 'عمرہ · پہلے تین چکر (رمل)',
    titleEn: 'Walk Briskly (Raml) in Circuits 1–3 — Outside Hatim!',
    titleUr: 'پہلے ۳ چکروں میں رمل (مردوں کے لیے) اور حطیم کے باہر سے گزرنا',
    summaryEn:
      'In the first 3 circuits of this Umrah Tawaf, men perform Raml (brisk, proud short-paced walking without running) whenever crowd flow permits, staying COMPLETELY OUTSIDE the curved Hatim wall (Hijr Isma‘il) because it is part of the Kaaba.',
    summaryUr:
      'عمرہ کے طواف کے پہلے تین چکروں میں مرد حضرات رمل کریں (شانے ہلاتے ہوئے تیز چھوٹے قدم چلنا، دوڑنا نہیں) اور حطیم کی گول دیوار کے لازماً باہر سے گزریں کیونکہ حطیم بیت اللہ کا حصہ ہے۔',
    whatToDoEn: [
      'Men walk briskly with quick, short steps and upright chest/shoulders during Circuits 1, 2, and 3 (women walk at a calm natural pace throughout all 7 circuits).',
      'Pass strictly OUTSIDE the semi-circular Hatim wall (Hijr Isma‘il) on every single circuit — cutting inside Hatim renders that circuit invalid!',
      'Recite Quran, Istighfar, SubhanAllah, Alhamdulillah, Allahu Akbar, Durood, or personal Duas in any language — there are NO fixed Prophetic Duas assigned to Circuit 1, 2, or 3.',
      'Perform Istilam (raise right hand & say Bismillahi Allahu Akbar) every time you complete a circuit at Hajar al-Aswad.',
    ],
    whatToDoUr: [
      'مرد پہلے ۳ چکروں میں تیز اور چھوٹے قدموں سے باوقار انداز میں چلیں (بھاگنا نہیں)؛ خواتین تمام ۷ چکروں میں اپنی عام رفتار سے چلیں۔',
      'ہر چکر میں حطیم (حجرِ اسماعیل کی گول دیوار) کے لازماً باہر سے گزریں — حطیم کے اندر سے گزرنے پر چکر شمار نہیں ہوتا۔',
      'چکروں میں مسنون اذکار، قرآن، استغفار اور اپنی زبان میں دل کی دعائیں پڑھیں — ہر چکر کی الگ مقررہ دعا احادیث سے ثابت نہیں۔',
      'ہر چکر پورا کر کے حجرِ اسود کے سامنے دایاں ہاتھ اٹھا کر تکبیر کہیں۔',
    ],
    postureChecklist: [
      { en: 'Brisk short steps (Raml) for men in rounds 1–3', ur: 'پہلے ۳ چکروں میں مردوں کا تیز چھوٹے قدم چلنا (رمل)' },
      { en: 'Passed completely OUTSIDE the Hatim curved wall', ur: 'حطیم کی دیوار کے مکمل باہر سے گزرے' },
      { en: 'Counted rounds accurately (1, 2, 3)', ur: 'پہلے تین چکروں کی درست گنتی کی' },
    ],
    animationId: 'umrah_tawaf_raml',
    animationLabelEn: 'Pilgrim performing brisk Tawaf walk counter-clockwise outside the Kaaba & Hatim',
    animationLabelUr: 'کعبہ و حطیم کے باہر گھڑی کی مخالف سمت رمل کرتے ہوئے طواف کا منظر',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1603',
        grade: 'Sahih',
        noteEn: 'The Prophet (ﷺ) performed Raml in the first 3 circuits of Tawaf around the House and walked calmly in the remaining 4',
        noteUr: 'نبی کریم ﷺ نے طواف کے پہلے تین چکروں میں رمل اور باقی چار میں عام رفتار سے چلے',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '1584',
        grade: 'Sahih',
        noteEn: 'Hatim (al-Hijr) is part of the House of Allah — you must circle outside it',
        noteUr: 'حطیم بیت اللہ ہی کا حصہ ہے اس لیے طواف اس کے باہر سے ہو گا',
      },
    ],
    cautionEn: 'Do not push others to rush during Raml; if the Mataf is crowded, walk calmly without harming anyone.',
    cautionUr: 'بھیڑ کی وجہ سے رمل ممکن نہ ہو تو لوگوں کو تکلیف دیے بغیر آرام سے چلیں۔',
  },
  {
    id: 'umrah-step-11-tawaf-remaining-four',
    stepNumber: 11,
    sectionKey: 'umrah-tawaf-walk',
    sectionEn: 'Umrah · Tawaf Circuits 4–7',
    sectionUr: 'عمرہ · چوتھے سے ساتواں چکر',
    titleEn: 'Complete Circuits 4 to 7 at a Calm, Steady Pace',
    titleUr: 'چوتھے سے ساتویں چکر تک پُرسکون چال کے ساتھ طواف مکمل کرنا',
    summaryEn:
      'From Circuit 4 through Circuit 7, stop Raml and walk calmly at a dignified natural pace around the Kaaba while maintaining sincere remembrance and Dua.',
    summaryUr:
      'چوتھے چکر سے ساتویں چکر تک رمل بند کر کے پُرسکون، فطری اور باوقار رفتار سے طواف جاری رکھیں اور ذکر و دعا میں مشغول رہیں۔',
    whatToDoEn: [
      'Lower your walking pace cleanly from Circuit 4 onward through Circuit 7.',
      'Keep your heart focused on remembrance of Allah rather than reading long memorized scripts that distract from humility.',
      'If Wuzu breaks mid-Tawaf, exit respectfully, renew Wuzu, and resume carefully according to Sunnah.',
    ],
    whatToDoUr: [
      'چوتھے چکر سے لے کر ساتویں چکر تک تیز چال (رمل) ختم کر کے پُرسکون رفتار سے چلیں۔',
      'کاغذ یا کتابچہ دیکھ کر رٹی ہوئی دعاؤں کے بجائے دل کی توجہ سے تسبیح، تہلیل، استغفار اور اپنی ضروریات کی دعا مانگیں۔',
      'اگر طواف کے دوران وضو ٹوٹ جائے تو وضو کر کے باقی چکر پورے کریں۔',
    ],
    postureChecklist: [
      { en: 'Calm dignified walking speed for rounds 4–7', ur: 'چوتھے سے ساتویں چکر میں پُرسکون رفتار' },
      { en: 'Sincere unscripted Dhikr & personal Dua', ur: 'عاجزی و توجہ سے ذکر اور ذاتی دعائیں' },
    ],
    animationId: 'umrah_tawaf_remaining',
    animationLabelEn: 'Calm steady counter-clockwise Tawaf stride for circuits 4 through 7',
    animationLabelUr: 'چوتھے سے ساتویں چکر تک پُرسکون طواف کی چال',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1603',
        grade: 'Sahih',
        noteEn: 'Walking normally during the remaining four circuits after three rounds of Raml',
        noteUr: 'تین چکروں کے بعد بقیہ چار چکروں میں فطری رفتار سے چلنا',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '1649',
        grade: 'Sahih',
        noteEn: 'Ibn Abbas (RA) confirmed walking calmly in the last 4 circuits',
        noteUr: 'آخری چار چکروں میں آرام سے چلنے کی حدیث',
      },
    ],
  },
  {
    id: 'umrah-step-12-rukn-yamani-rabbana',
    stepNumber: 12,
    sectionKey: 'umrah-rukn-yamani',
    sectionEn: 'Umrah · Between the Two Corners',
    sectionUr: 'عمرہ · رکنِ یمانی اور دعائے رَبَّنَا آتِنَا',
    titleEn: 'Rukn al-Yamani & Reciting "Rabbana Atina..." to Hajar al-Aswad',
    titleUr: 'رکنِ یمانی اور وہاں سے حجرِ اسود تک "رَبَّنَآ اٰتِنَا..." پڑھنا',
    summaryEn:
      'In EVERY circuit (1–7), when passing the Yemeni Corner (Rukn al-Yamani, just before Hajar al-Aswad), touch it gently ONLY if within reach without crowding — NEVER point at or kiss Rukn al-Yamani. Between Rukn al-Yamani and Hajar al-Aswad, recite "Rabbana atina fid-dunya hasanatan...".',
    summaryUr:
      'ہر چکر میں رکنِ یمانی (حجرِ اسود سے پچھلا کونا) پر پہنچیں تو آسانی ہو تو ہاتھ سے چھو لیں، ورنہ دور سے اشارہ یا بوسہ ہرگز نہ کریں؛ اور رکنِ یمانی سے حجرِ اسود کے درمیان مسنون دعا "رَبَّنَآ اٰتِنَا فِى الدُّنۡيَا حَسَنَةً..." پڑھیں۔',
    whatToDoEn: [
      'When reaching Rukn al-Yamani (the third corner), lightly touch it with your right hand ONLY if you are right beside it without shoving.',
      'If far away or crowded, just walk past normally — DO NOT raise your hand to wave/point at Rukn al-Yamani and DO NOT kiss it (unlike Hajar al-Aswad).',
      'From Rukn al-Yamani until reaching Hajar al-Aswad in every circuit, recite the Quranic prayer from Surah Al-Baqarah 2:201.',
    ],
    whatToDoUr: [
      'رکنِ یمانی کے بالکل قریب ہوں اور بھیڑ نہ ہو تو صرف دائیں ہاتھ سے چھو لیں۔',
      'اگر ہجوم ہو تو رکنِ یمانی کی طرف دور سے اشارہ نہ کریں اور نہ اسے بوسہ دیں (اشارہ صرف حجرِ اسود کے لیے ہے)۔',
      'رکنِ یمانی سے حجرِ اسود پہنچنے تک ہر چکر میں قرآن کی یہ جامع دعا پڑھیں۔',
    ],
    postureChecklist: [
      { en: 'NO waving/pointing at Rukn al-Yamani from afar', ur: 'رکنِ یمانی کی طرف دور سے ہاتھ کا اشارہ نہیں کیا' },
      { en: 'Recited Rabbana Atina between the two corners', ur: 'رکنِ یمانی اور حجرِ اسود کے درمیان رَبَّنَآ اٰتِنَا پڑھی' },
    ],
    animationId: 'umrah_rukn_yamani_dua',
    animationLabelEn: 'Passing Rukn al-Yamani calmly without waving, reciting Rabbana Atina toward Hajar al-Aswad',
    animationLabelUr: 'رکنِ یمانی سے حجرِ اسود کی طرف پُرسکون چال اور رَبَّنَآ اٰتِنَا کی تلاوت',
    supplicationCards: [
      {
        id: 'umrah-rabbana-atina',
        labelEn: 'Between Rukn al-Yamani & Hajar al-Aswad (Every Circuit)',
        labelUr: 'رکنِ یمانی اور حجرِ اسود کے درمیان مسنون دعا',
        arabic: 'رَبَّنَآ اٰتِنَا فِى الدُّنۡيَا حَسَنَةً وَّفِى الۡاٰخِرَةِ حَسَنَةً وَّقِنَا عَذَابَ النَّارِ',
        transliteration:
          'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina ‘adhaban-nar',
        translationEn:
          'Our Lord, grant us good in this world, good in the Hereafter, and protect us from the punishment of the Fire.',
        translationUr:
          'اے ہمارے رب! ہمیں دنیا میں بھی بھلائی عطا فرما اور آخرت میں بھی بھلائی عطا فرما، اور ہمیں آگ کے عذاب سے بچا لے۔',
        reference: {
          book: 'Quran 2:201 · Sunan Abi Dawud',
          reference: '1892',
          grade: 'Hasan',
          noteEn: 'Authentic recitation of the Prophet (ﷺ) specifically between the two Yamani corners',
          noteUr: 'دونوں کونوں کے درمیان نبی کریم ﷺ یہی دعا پڑھا کرتے تھے',
        },
      },
    ],
    references: [
      { book: 'Quran', reference: '2:201', grade: 'Quran', noteEn: 'Text of Rabbana Atina', noteUr: 'ربّنا آتنا فی الدنیا کی قرآنی دعا کا متن' },
      { book: 'Sunan Abi Dawud', reference: '1892', grade: 'Hasan', noteEn: 'Prophetic practice between Rukn al-Yamani & Hajar al-Aswad', noteUr: 'رکنِ یمانی اور حجرِ اسود کے درمیان نبی کریم ﷺ کا مسنون عمل' },
      { book: 'Sahih al-Bukhari', reference: '1609', grade: 'Sahih', noteEn: 'Touching Rukn al-Yamani without touching other non-Yamani corners', noteUr: 'صرف رکنِ یمانی اور حجرِ اسود کا استلام کرنا اور باقی دو کونوں کو نہ چھونا' },
    ],
  },
  {
    id: 'umrah-step-13-finish-tawaf-cover',
    stepNumber: 13,
    sectionKey: 'umrah-tawaf-end',
    sectionEn: 'Umrah · Completing Tawaf',
    sectionUr: 'عمرہ · طواف کا اختتام',
    titleEn: 'Complete 7th Circuit at Hajar al-Aswad & Cover Both Shoulders',
    titleUr: 'حجرِ اسود پر ۷ چکر مکمل کرنا اور دونوں کندھے ڈھانپنا',
    summaryEn:
      'Finish Circuit 7 cleanly at Hajar al-Aswad (no extra 8th Istilam is required by majority, though touching/gesturing to end is practiced by some), then IMMEDIATELY adjust your Rida to cover BOTH shoulders before praying.',
    summaryUr:
      'حجرِ اسود کی سیدھ میں آ کر ساتواں چکر مکمل کریں، اور نماز سے پہلے فوراً اپنی چادر (رداء) درست کر کے دونوں کندھے اچھی طرح ڈھانپ لیں — کیونکہ نماز میں کندھا کھلا رکھنا مکروہ و منع ہے۔',
    whatToDoEn: [
      'Ensure you completed 7 full circuits around the Kaaba (outside Hatim), ending squarely back at Hajar al-Aswad.',
      'Step smoothly out of the swirling inner Tawaf flow toward Maqam-e-Ibrahim.',
      'Men immediately remove Idtiba by spreading the white Rida cleanly across BOTH shoulders (never pray 2 Rak‘ahs with your right shoulder exposed).',
    ],
    whatToDoUr: [
      'یقینی بنائیں کہ حطیم کے باہر سے ۷ مکمل چکر پورے ہو گئے ہیں اور حجرِ اسود کی سیدھ پر آ گئے ہیں۔',
      'مطاف کے گول چکر سے نرمی سے باہر نکل کر مقامِ ابراہیم کی جانب بڑھیں۔',
      'مرد حضرات فوراً اضطباع ختم کر کے چادر سے اپنے دونوں کندھے ڈھانپ لیں — ننگے کندھے کے ساتھ نماز نہ پڑھیں۔',
    ],
    postureChecklist: [
      { en: '7 full circuits verified around Kaaba & Hatim', ur: 'حطیم کے باہر سے ۷ چکر مکمل ہونے کا یقین' },
      { en: 'Idtiba ended — both shoulders covered cleanly', ur: 'اضطباع ختم کر کے دونوں کندھے ڈھانپ لیے' },
    ],
    animationId: 'umrah_finish_tawaf_cover',
    animationLabelEn: 'Pilgrim stepping clear of Tawaf and covering both shoulders neatly before Salah',
    animationLabelUr: 'طواف مکمل کر کے نماز سے قبل دونوں کندھے ڈھانپنے کا منظر',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '359',
        grade: 'Sahih',
        noteEn: 'The Prophet (ﷺ) forbade praying in a single garment with nothing over the shoulders',
        noteUr: 'ایسے ایک کپڑے میں نماز پڑھنے کی ممانعت جس میں کندھے کھلے ہوں',
      },
      {
        book: 'Sahih Muslim',
        reference: '2951 (Ref. 1218a)',
        grade: 'Sahih',
        noteEn: 'After finishing 7 circuits, the Prophet (ﷺ) proceeded directly to Maqam Ibrahim',
        noteUr: 'سات چکر مکمل کر کے نبی کریم ﷺ مقامِ ابراہیم کی طرف تشریف لائے',
      },
    ],
  },
  {
    id: 'umrah-step-14-maqam-ibrahim-prayer',
    stepNumber: 14,
    sectionKey: 'umrah-maqam-prayer',
    sectionEn: 'Umrah · Maqam Ibrahim Prayer',
    sectionUr: 'عمرہ · مقامِ ابراہیم پر دو رکعت نماز',
    titleEn: 'Recite Verse 2:125 & Pray 2 Rak‘ahs Behind Maqam-e-Ibrahim',
    titleUr: 'مقامِ ابراہیم کے پیچھے دو رکعت نمازِ طواف ادا کرنا',
    summaryEn:
      'Proceed toward Maqam Ibrahim reciting "Wattakhidhu min Maqami Ibrahima musalla" (Quran 2:125). Place Maqam Ibrahim between yourself and the Kaaba if safe — or pray anywhere inside Masjid al-Haram if crowded — reciting Al-Kafirun (109) in Rak‘ah 1 and Al-Ikhlas (112) in Rak‘ah 2.',
    summaryUr:
      'آیت "وَاتَّخِذُوۡا مِنۡ مَّقَامِ اِبۡرٰهٖمَ مُصَلًّى" پڑھتے ہوئے مقامِ ابراہیم کے پیچھے آئیں (بھیڑ ہو تو مسجدِ حرام میں کہیں بھی پڑھ سکتے ہیں)، اور دو رکعت نماز میں پہلی رکعت میں سورۃ الکافرون اور دوسری میں سورۃ الاخلاص پڑھیں۔',
    whatToDoEn: [
      'Walk calmly toward Maqam-e-Ibrahim reciting the middle clause of Quran 2:125.',
      'Ensure both shoulders are covered. If the area right behind Maqam Ibrahim is too crowded and blocks Tawaf walkers, move farther back anywhere inside Masjid al-Haram — your prayer is equally valid.',
      'Perform 2 Rak‘ahs of Salah just like regular Sunnah prayer: Surah Al-Fatihah + Surah Al-Kafirun (109) in Rak‘ah 1; Surah Al-Fatihah + Surah Al-Ikhlas (112) in Rak‘ah 2.',
      'Do NOT touch, kiss, or circumambulate the glass housing of Maqam-e-Ibrahim.',
    ],
    whatToDoUr: [
      'مقامِ ابراہیم کی طرف بڑھتے ہوئے آیت "وَاتَّخِذُوۡا مِنۡ مَّقَامِ اِبۡرٰهٖمَ مُصَلًّى" تلاوت کریں۔',
      'دونوں کندھے ڈھانپ کر مقامِ ابراہیم کے پیچھے جگہ ملے تو وہاں، ورنہ طواف کرنے والوں کا راستہ روکے بغیر مسجدِ حرام میں کہیں بھی دو رکعت پڑھ لیں۔',
      'پہلی رکعت میں سورۃ الفاتحہ کے بعد سورۃ الکافرون (قل یا ایھا الکافرون) اور دوسری میں سورۃ الاخلاص (قل هو اللہ احد) پڑھیں۔',
      'مقامِ ابراہیم کے شیشے کو چھونے، بوسہ دینے یا اس سے تبرک ملنے سے بچیں۔',
    ],
    postureChecklist: [
      { en: 'Both shoulders covered during 2-Rak‘ah prayer', ur: 'نماز کے دوران دونوں کندھے ڈھکے ہوئے ہیں' },
      { en: 'Prayed calmly without blocking active Mataf circle', ur: 'مطاف کا راستہ روکے بغیر پُرسکون جگہ دو رکعت ادا کی' },
    ],
    animationId: 'umrah_maqam_ibrahim_prayer',
    animationLabelEn: 'Worshipper performing 2-Rak‘ah prayer cleanly behind Maqam-e-Ibrahim toward Kaaba',
    animationLabelUr: 'مقامِ ابراہیم کے پیچھے کعبۃ اللہ کی جانب رخ کر کے دو رکعت نماز ادا کرنے کا منظر',
    supplicationCards: [
      {
        id: 'umrah-maqam-ayah',
        labelEn: 'Recite While Proceeding to Maqam-e-Ibrahim',
        labelUr: 'مقامِ ابراہیم کی طرف بڑھتے ہوئے تلاوت',
        arabic: 'وَاتَّخِذُوۡا مِنۡ مَّقَامِ اِبۡرٰهٖمَ مُصَلًّى',
        transliteration: 'Wattakhidhu min Maqami Ibrahima musalla',
        translationEn: 'And take the Standing Place of Ibrahim as a place of prayer.',
        translationUr: 'اور مقامِ ابراہیم کو نماز کی جگہ بناؤ۔',
        reference: {
          book: 'Quran 2:125 · Sahih Muslim',
          reference: '2951 (Ref. 1218a)',
          grade: 'Sahih',
          noteEn: 'Followed by Surah Al-Kafirun in Rak‘ah 1 & Surah Al-Ikhlas in Rak‘ah 2',
          noteUr: 'دو رکعت میں سورۃ الکافرون اور سورۃ الاخلاص پڑھنا سنت ہے',
        },
      },
    ],
    references: [
      { book: 'Quran', reference: '2:125', grade: 'Quran', noteEn: 'Taking Maqam Ibrahim as a place of prayer', noteUr: 'مقامِ ابراہیم کو نماز کی جگہ بنانے کا قرآنی حکم' },
      { book: 'Sahih Muslim', reference: '2951 (Ref. 1218a)', grade: 'Sahih', noteEn: 'The Prophet (ﷺ) recited Al-Kafirun and Al-Ikhlas in the 2 Rak‘ahs of Tawaf', noteUr: 'نبی کریم ﷺ نے طواف کی دو رکعتوں میں سورۃ الکافرون اور سورۃ الاخلاص تلاوت فرمائیں' },
      { book: 'Sahih al-Bukhari', reference: '1600 / 1627', grade: 'Sahih', noteEn: 'Praying two Rak‘ahs after Tawaf behind Maqam Ibrahim', noteUr: 'طواف کے بعد مقامِ ابراہیم کے پیچھے دو رکعت نماز ادا کرنے کا بیان' },
    ],
  },
  {
    id: 'umrah-step-15-drink-zamzam',
    stepNumber: 15,
    sectionKey: 'umrah-zamzam',
    sectionEn: 'Umrah · Drinking Zamzam',
    sectionUr: 'عمرہ · آبِ زمزم نوش فرمانا',
    titleEn: 'Drink Zamzam Water & Supplicate Sincerely',
    titleUr: 'آبِ زمزم پینا اور دل کی دعا مانگنا',
    summaryEn:
      'After the 2 Rak‘ahs, walk to the Zamzam stations, drink your fill of blessed Zamzam water with Bismillah in three sips (pouring a little on your head is also narrated), and make sincere Dua — "The water of Zamzam is for whatever it is drunk for."',
    summaryUr:
      'دو رکعت نمازِ طواف کے بعد آبِ زمزم پر جائیں، بسم اللہ پڑھ کر پیٹ بھر کر زمزم نوش کریں (مستند احادیث کے مطابق اس وقت مانگی جانے والی دعا اور نیت قبول ہوتی ہے)۔',
    whatToDoEn: [
      'Say "Bismillah" before drinking and drink calmly (standing or sitting cleanly — sitting when convenient is general etiquette, while Bukhari 1637 proves the Prophet (ﷺ) drank Zamzam standing).',
      'Make sincere personal Dua asking Allah for beneficial knowledge, abundant lawful sustenance, and healing.',
      'Note: Return briefly to Hajar al-Aswad for one more Istilam ONLY if very easy without crowding before walking to Safa (Muslim 2951); do not push into crowds for it.',
    ],
    whatToDoUr: [
      'بسم اللہ پڑھ کر اطمینان سے آبِ زمزم پئیں (مسجدِ حرام میں کھڑے ہو کر زمزم پینا بخاری ۱۶۳۷ سے ثابت ہے، یا سہولت ہو تو بیٹھ کر پئیں)۔',
      'زمزم پیتے وقت نفع بخش علم، حلال رزق اور بیماریوں سے شفا کی دعا مانگیں۔',
      'نوٹ: سعی کے لیے جانے سے پہلے اگر آسانی سے ممکن ہو تو حجرِ اسود پر دوبارہ استلام کر لیں ورنہ سیدھے صفا کی طرف چلے جائیں۔',
    ],
    postureChecklist: [
      { en: 'Said Bismillah & drank Zamzam peacefully', ur: 'بسم اللہ پڑھ کر اطمینان سے آبِ زمزم پیا' },
      { en: 'Sincere Dua made for knowledge, healing & piety', ur: 'علمِ نافع، شفا اور تقویٰ کی دعا کی' },
    ],
    animationId: 'umrah_drink_zamzam',
    animationLabelEn: 'Pilgrim holding cup calmly beside Zamzam station reciting Bismillah & drinking',
    animationLabelUr: 'زمزم ڈسپنسر کے پاس کپ میں آبِ زمزم لے کر پینے کا منظر',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1637',
        grade: 'Sahih',
        noteEn: 'Ibn Abbas (RA) gave Zamzam to the Prophet (ﷺ) and he drank while standing',
        noteUr: 'نبی کریم ﷺ نے بیت اللہ کے پاس کھڑے ہو کر آبِ زمزم نوش فرمایا',
      },
      {
        book: 'Sunan Ibn Majah',
        reference: '3062',
        grade: 'Hasan',
        noteEn: '"The water of Zamzam is for whatever purpose it is drunk for" (also Ahmad 14849)',
        noteUr: 'آبِ زمزم جس نیت سے پیا جائے اسی کے لیے نفع بخش ہوتا ہے',
      },
    ],
    scholarlyNoteEn:
      'Wait before walking: The widely cited Dua "Allahumma inni as’aluka ‘ilman nafi‘an..." is narrated from Ibn Abbas (RA) (Al-Daraqutni) rather than directly Marfu‘ from the Prophet (ﷺ), though it is an excellent permissible Dua to say.',
    scholarlyNoteUr:
      'تحقیقی وضاحت: زمزم پیتے وقت مشہور دعا "اَللّٰهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا..." حضرت ابنِ عباسؓ سے موقوفاً مروی ہے؛ معنی کے لحاظ سے نہایت عمدہ دعا ہے، اور اس کے علاوہ کوئی بھی خیر کی دعا کی جا سکتی ہے۔',
  },
  {
    id: 'umrah-step-16-safa-opening-dhikr',
    stepNumber: 16,
    sectionKey: 'umrah-safa-start',
    sectionEn: 'Umrah · Mount Safa',
    sectionUr: 'عمرہ · کوہِ صفا پر دعا و آغاز',
    titleEn: 'Climb Safa, Face Kaaba & Recite 3x Takbeer, Tahleel & Dua',
    titleUr: 'صفا پر چڑھ کر کعبہ رخ ہونا اور تین بار تکبیر و دعا پڑھنا',
    summaryEn:
      'Proceed to the Mas‘a reciting Quran 2:158 and "Abda’u bima bada’Allahu bih". Ascend Safa until seeing the Kaaba, raise BOTH hands facing the Kaaba, say "Allahu Akbar" 3 times, recite the authentic Tahleel/Tawheed praise, and make long personal Dua three times.',
    summaryUr:
      'صفا کے قریب پہنچ کر آیت "اِنَّ الصَّفَا وَالۡمَرۡوَةَ..." اور "أَبْدَأُ بِمَا بَدَأَ اللّٰهُ بِهِ" کہیں۔ صفا پر چڑھ کر کعبے کی طرف رخ کریں، دونوں ہاتھ اٹھا کر تین بار "اَللّٰهُ أَكْبَرُ" اور مسنون تہلیل پڑھیں اور درمیان میں خوب لمبی دعائیں مانگیں۔',
    whatToDoEn: [
      'Recite Quran 2:158 and "Abda’u bima bada’Allahu bih" (I begin with what Allah began with) ONLY ONCE when approaching Safa for the first time.',
      'Walk up the slope of Safa, turn toward the Kaaba, raise both hands in Dua (do NOT point outward as if starting Salah!).',
      'Say "Allahu Akbar, Allahu Akbar, Allahu Akbar", then recite the Tahleel declaration ("La ilaha illAllahu wahdahu...").',
      'Make long heartfelt personal Dua (1st set) -> repeat the Tahleel praise -> long personal Dua (2nd set) -> repeat the Tahleel praise a 3rd time, then descend cleanly toward Marwah.',
    ],
    whatToDoUr: [
      'صرف پہلی مرتبہ صفا پر جاتے ہوئے آیتِ صفا و مروہ (۲:۱۵۸) اور "أَبْدَأُ بِمَا بَدَأَ اللّٰهُ بِهِ" پڑھیں۔',
      'صفا پر چڑھ کر بیت اللہ کی سمت رخ کریں اور دعا کی طرح دونوں ہاتھ اٹھائیں (نماز کی تکبیرِ تحریمہ کی طرح کانوں تک ہاتھ نہ اٹھائیں)۔',
      'تین بار "اَللّٰهُ أَكْبَرُ" اور مسنون تہلیل ("لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ...") پڑھیں۔',
      'پہلی طویل ذاتی دعا مانگیں -> دوبارہ تہلیل پڑھیں -> دوسری طویل دعا مانگیں -> تیسری بار تہلیل پڑھ کر مروہ کی طرف روانہ ہو جائیں۔',
    ],
    postureChecklist: [
      { en: 'Quran 2:158 recited ONLY once upon starting at Safa', ur: 'صفا کے آغاز پر صرف ایک بار آیتِ صفا پڑھی' },
      { en: 'Raised both hands in Dua facing Kaaba (3x Dhikr cycle)', ur: 'کعبہ رخ ہاتھ اٹھا کر ۳ بار مسنون ذکر و دعا کا حلقہ مکمل کیا' },
    ],
    animationId: 'umrah_safa_start',
    animationLabelEn: 'Pilgrim standing on Safa slope facing Kaaba with hands raised in long Tawheed Dua',
    animationLabelUr: 'کوہِ صفا پر کعبہ رخ کھڑے ہو کر ہاتھ اٹھا کر تہلیل و دعا کرنے کا منظر',
    supplicationCards: [
      {
        id: 'umrah-safa-ayah',
        labelEn: 'Approaching Safa (Once at the Beginning of Sa‘i)',
        labelUr: 'سعی کے آغاز میں کوہِ صفا کے قریب',
        arabic: 'اِنَّ الصَّفَا وَالۡمَرۡوَةَ مِنۡ شَعَآىِٕرِ اللّٰهِ، أَبْدَأُ بِمَا بَدَأَ اللّٰهُ بِهِ',
        transliteration: 'Innas-Safa wal-Marwata min sha‘a’irillah; abda’u bima bada’Allahu bih',
        translationEn:
          'Indeed Safa and Marwah are among the symbols of Allah; I begin with that which Allah began.',
        translationUr:
          'بے شک صفا اور مروہ اللہ کی نشانیوں میں سے ہیں؛ میں اسی سے آغاز کرتا ہوں جس سے اللہ نے آغاز فرمایا۔',
        reference: {
          book: 'Quran 2:158 · Sahih Muslim',
          reference: '2951 (Ref. 1218a)',
          grade: 'Sahih',
        },
      },
      {
        id: 'umrah-safa-marwah-dhikr',
        labelEn: 'At the Summit of Safa & Marwah (Repeat 3x With Long Dua)',
        labelUr: 'صفا اور مروہ کی بلندی پر تین بار کا مسنون ذکر',
        arabic:
          'اَللّٰهُ أَكْبَرُ، اَللّٰهُ أَكْبَرُ، اَللّٰهُ أَكْبَرُ، لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ، لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ',
        transliteration:
          'Allahu Akbar (3x). La ilaha illAllahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa ‘ala kulli shay’in qadir. La ilaha illAllahu wahdah, anjaza wa‘dah, wa nasara ‘abdah, wa hazamal-ahzaba wahdah',
        translationEn:
          'Allah is Greatest (3x). None has the right to be worshipped except Allah alone without partner; to Him belongs all sovereignty and praise, and He has power over all things. He fulfilled His promise, gave victory to His servant, and defeated the confederates alone.',
        translationUr:
          'اللہ سب سے بڑا ہے (۳ بار)۔ اللہ کے سوا کوئی معبود نہیں وہ اکیلا ہے اس کا کوئی شریک نہیں، اسی کی بادشاہت اور اسی کی تعریف ہے اور وہ ہر چیز پر قادر ہے۔ اس نے اپنا وعدہ سچ کر دکھایا، اپنے بندے کی مدد فرمائی اور تمام لشکروں کو تنہا شکست دی۔',
        reference: {
          book: 'Sahih Muslim',
          reference: '2951 (Ref. 1218a)',
          grade: 'Sahih',
        },
      },
    ],
    references: [
      { book: 'Quran', reference: '2:158', grade: 'Quran', noteEn: 'Safa and Marwah as symbols of Allah', noteUr: 'صفا اور مروہ کو اللہ کی نشانیوں (شعائر اللہ) میں شمار کرنے کا قرآنی بیان' },
      { book: 'Sahih Muslim', reference: '2951 (Ref. 1218a)', grade: 'Sahih', noteEn: 'Exact Dhikr & 3-round Dua sequence at Safa and Marwah', noteUr: 'صفا اور مروہ پر تکبیر، تہلیل اور تین مرتبہ دعا کی مسنون ترتیب' },
    ],
  },
  {
    id: 'umrah-step-17-sai-green-markers',
    stepNumber: 17,
    sectionKey: 'umrah-sai-lights',
    sectionEn: 'Umrah · Green Light Zone',
    sectionUr: 'عمرہ · سبز ستونوں کے درمیان دوڑنا',
    titleEn: 'Sa‘i Walk & Jogging Between the Green Lights (Men Only)',
    titleUr: 'سعی اور سبز روشنیوں (میلین اخضرین) کے درمیان دوڑنا (صرف مرد)',
    summaryEn:
      'Walk calmly from Safa toward Marwah while remembering Allah. When reaching the two bright green lights (Milayn Akhdarayn), men jog briskly if safe until passing the second green light, then resume normal walking — women ALWAYS walk steadily.',
    summaryUr:
      'صفا سے مروہ کی طرف ذکر و دعا کرتے ہوئے چلیں؛ جب دو سبز روشنیاں (میلین اخضرین) آئیں تو مرد حضرات راستہ کھلا ہونے پر درمیانی رفتار سے دوڑیں (ہلکی دوڑ)، جبکہ خواتین تمام راستے پُرسکون چال سے ہی چلیں۔',
    whatToDoEn: [
      'Walk calmly from Safa until reaching the overhead GREEN light strip marking the historic valley bed (Batn al-Masīl).',
      'Men jog at a controlled moderate pace from the first green marker to the second green marker (never sprinting wildly or bumping elderly/wheelchair pilgrims).',
      'As soon as you cross the second green marker, immediately slow back down to a normal walk up toward Marwah.',
      'Women NEVER jog between the green lights — maintain a modest walking pace throughout all 7 laps.',
    ],
    whatToDoUr: [
      'صفا سے عام رفتار میں ذکر کرتے ہوئے آگے بڑھیں یہاں تک کہ چھت اور ستونوں پر سبز لائٹ نظر آئے۔',
      'پہلی سبز لائٹ سے دوسری سبز لائٹ تک صرف مرد حضرات درمیانی رفتار سے دوڑیں (بزرگوں اور ویل چیئر والوں کو دھکا نہ دیں)۔',
      'دوسری سبز لائٹ گزرتے ہی دوڑنا بند کر دیں اور مروہ کی طرف عام چال سے چلیں۔',
      'خواتین سبز لائٹوں کے درمیان ہرگز نہ دوڑیں بلکہ ہمیشہ وقار سے پیدل چلیں۔',
    ],
    postureChecklist: [
      { en: 'Men jog ONLY between the two green markers', ur: 'مرد صرف دو سبز روشنیوں کے درمیان ہلکی دوڑ لگائیں' },
      { en: 'Women maintain calm dignified walk throughout', ur: 'خواتین پورے مسعیٰ میں وقار سے پیدل چلیں' },
    ],
    animationId: 'umrah_sai_green_lights',
    animationLabelEn: 'Male pilgrim jogging moderately beneath the glowing green light pillars in Mas‘a',
    animationLabelUr: 'مسعیٰ میں سبز روشنیوں کے ستونوں کے درمیان مرد کا ہلکی دوڑ لگانے کا منظر',
    references: [
      {
        book: 'Sahih Muslim',
        reference: '2951 (Ref. 1218a)',
        grade: 'Sahih',
        noteEn: 'The Prophet (ﷺ) walked normally and ran quickly across the valley bed (Batn al-Masil)',
        noteUr: 'نبی کریم ﷺ وادی کے نشیبی حصے میں تیز چال (دوڑ) اختیار فرماتے اور عام جگہ پیدل چلتے',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '1617 / 1643',
        grade: 'Sahih',
        noteEn: 'Raml/brisk run in the valley of the Mas‘a',
        noteUr: 'مسعیٰ کے نشیب میں تیز چلنے کا بیان',
      },
    ],
  },
  {
    id: 'umrah-step-18-sai-complete-7-marwah',
    stepNumber: 18,
    sectionKey: 'umrah-sai-finish',
    sectionEn: 'Umrah · 7 Laps of Sa‘i',
    sectionUr: 'عمرہ · ۷ چکر مکمل اور مروہ پر اختتام',
    titleEn: 'Count Each Crossing Carefully & Finish 7th Lap at Marwah',
    titleUr: 'صفا تا مروہ گنتی کی درست احتیاط اور مروہ پر ساتواں چکر مکمل کرنا',
    summaryEn:
      'From Safa to Marwah is Lap 1; from Marwah back to Safa is Lap 2. Repeat the same 3x Takbeer, Tahleel & personal Dua whenever ascending Marwah and Safa, finishing your 7th and final lap at Marwah.',
    summaryUr:
      'صفا سے مروہ تک پہلا چکر، اور مروہ سے واپس صفا تک دوسرا چکر شمار ہوتا ہے۔ ہر بار مروہ اور صفا پر چڑھ کر وہی ۳ بار تکبیر و تہلیل اور لمبی دعا پڑھیں؛ ساتواں آخری چکر مروہ پر ختم ہو گا۔',
    whatToDoEn: [
      'Verify lap count strictly: Safa→Marwah (1), Marwah→Safa (2), Safa→Marwah (3), Marwah→Safa (4), Safa→Marwah (5), Marwah→Safa (6), Safa→Marwah (7).',
      'Whenever ascending Marwah (on laps 1, 3, 5) or returning to Safa (laps 2, 4, 6), face the Kaaba direction, raise hands, say Allahu Akbar 3x, recite the Tawheed praise 3x, and make personal Dua between them.',
      'On finishing the 7th lap at Marwah, you may pause briefly for personal Dua before stepping out for Halq or Qasr.',
    ],
    whatToDoUr: [
      'چکروں کی گنتی درست رکھیں: صفا سے مروہ (۱، ۳، ۵، ۷) اور مروہ سے صفا (۲، ۴، ۶)۔ اس طرح کل ۷ چکر مروہ پر پورے ہوں گے۔',
      'ہر بار مروہ اور صفا پر پہنچ کر کعبے کی طرف رخ کر کے ہاتھ اٹھائیں، ۳ بار تکبیر و تہلیل اور درمیان میں دعائیں مانگیں۔',
      'مروہ پر ساتواں چکر پورا کر کے مختصر دعا مانگیں اور بال کٹوانے (حلق یا قصر) کے لیے باہر تشریف لے جائیں۔',
    ],
    postureChecklist: [
      { en: 'Started at Safa (Lap 1) & finished at Marwah (Lap 7)', ur: 'صفا سے پہلا اور مروہ پر ساتواں چکر مکمل کیا' },
      { en: 'Repeated Kaaba-facing 3x Dhikr at each hill', ur: 'ہر چکر میں صفا اور مروہ پر تکبیر و دعا دہرائی' },
    ],
    animationId: 'umrah_sai_7_laps',
    animationLabelEn: 'Ascending Marwah cleanly at the end of Lap 7 facing Kaaba direction for concluding Dua',
    animationLabelUr: 'مروہ پر ساتواں چکر پورا کر کے کعبہ سمت رخ کر کے اختتامی دعا کرنے کا منظر',
    references: [
      {
        book: 'Sahih Muslim',
        reference: '2951 (Ref. 1218a)',
        grade: 'Sahih',
        noteEn: 'At Marwah he (ﷺ) did exactly as he did at Safa, until finishing at Marwah',
        noteUr: 'مروہ پر بھی آپ ﷺ نے وہی عمل فرمایا جو صفا پر کیا تھا',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '1643',
        grade: 'Sahih',
        noteEn: 'Sa‘i begins at Safa and ends at Marwah across seven traverses',
        noteUr: 'صفا سے مروہ تک ۷ چکروں کی ترتیب کا بیان',
      },
    ],
    cautionEn: 'Common mistake: mistaking Safa → Marwah → Safa as 1 lap instead of 2! Each one-way trip counts as 1 lap.',
    cautionUr: 'عام غلطی: صفا سے مروہ جا کر واپس صفا آنے کو ۱ چکر سمجھ لینا! حالانکہ صفا سے مروہ ۱ چکر اور واپسی دوسرا چکر ہے۔',
  },
  {
    id: 'umrah-step-19-halq-or-qasr',
    stepNumber: 19,
    sectionKey: 'umrah-halq',
    sectionEn: 'Umrah · Halq or Qasr',
    sectionUr: 'عمرہ · حلق یا قصر',
    titleEn: 'Men: Complete Shave (Halq) or Trim All Around · Women: Fingertip Trim',
    titleUr: 'مرد: پورا سر منڈوانا (حلق) یا سب بال چھوٹے کرانا · خواتین: ایک پورے جتنے بال کاٹنا',
    summaryEn:
      'To exit Ihram validly, men either shave the entire head cleanly (Halq — far greater reward, Prophet ﷺ made Dua 3x for those who shave vs 1x for those who trim!) OR trim hair evenly from ALL sides of the head (Qasr). Women gather their hair ends and trim ONLY one fingertip-length (~1–2 cm).',
    summaryUr:
      'احرام سے حلال ہونے کے لیے مرد پورا سر منڈوائیں (حلق کی فضیلت بہت زیادہ ہے؛ نبی کریم ﷺ نے حلق کرانے والوں کے لیے ۳ بار اور قصر کرانے والوں کے لیے ۱ بار دعا فرمائی) یا پورے سر کے بال یکساں چھوٹے کرائیں (قصر)۔ خواتین اپنے بالوں کے سروں سے صرف ایک انگلی کے پورے کے برابر بال کاٹیں۔',
    whatToDoEn: [
      'For men performing Umrah alone (or NOT close to Hajj Day of 8th Dhul-Hijjah): shaving the entire head (Halq) carries triple Prophetic Dua (Bukhari 1727). If doing Umrah right before Tamattu Hajj, trimming (Qasr) saves hair for Halq on 10th Dhul-Hijjah.',
      'If choosing Qasr (trimming), ensure ALL parts of the head are trimmed evenly (left, right, back, crown) — cutting a few tiny snips from one corner does NOT validly complete Qasr!',
      'Women NEVER shave their head; they gather all hair tips cleanly together in private and snip the length of one fingertip (~1–2 cm).',
    ],
    whatToDoUr: [
      'عام عمرہ میں مردوں کے لیے پورا سر منڈوانا (حلق) افضل ترین ہے کیونکہ اس پر نبی کریم ﷺ نے تین مرتبہ دعا فرمائی (جبکہ حجِ تمتع میں ۸ ذوالحجہ قریب ہو تو عمرہ کے بعد قصر کر کے حج کے حلق کے لیے بال رکھنا بہتر ہے)۔',
      'اگر قصر (بال چھوٹے) کروائیں تو پورے سر کے ہر حصے کے بال برابر کٹوائیں — صرف ایک طرف سے ذرا سے بال کاٹ لینا کافی نہیں۔',
      'خواتین سر نہ منڈوائیں بلکہ پردے میں تمام بالوں کے سروں کو جمع کر کے صرف ایک انگلی کے پورے (تقریباً ۲ سینٹی میٹر) کے برابر کاٹ لیں۔',
    ],
    postureChecklist: [
      { en: 'Full head shaved (Halq) OR evenly trimmed all around', ur: 'یا پورا سر منڈوایا (حلق) یا ہر جانب سے برابر بال کٹوائے' },
      { en: 'Women trimmed ONLY one fingertip-length (~1–2 cm)', ur: 'خواتین نے صرف ایک پورے کے برابر سرے کاٹے' },
    ],
    animationId: 'umrah_halq_qasr',
    animationLabelEn: 'Calm gesture above head symbolizing Halq (full shave) or even Qasr (trimming)',
    animationLabelUr: 'عمرہ کے اختتام پر حلق (سر منڈوانے) یا پورے سر کے قصر کی علامتی حرکت',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1727',
        grade: 'Sahih',
        noteEn: '"O Allah, have mercy on those who shave" repeated 3 times, then "and those who shorten" once',
        noteUr: 'سر منڈوانے والوں کے لیے ۳ بار اور بال کٹوانے والوں کے لیے ۱ بار دعائے رحمت',
      },
      {
        book: 'Quran',
        reference: '48:27',
        grade: 'Quran',
        noteEn: '"With your heads shaved and [hair] shortened, not fearing"',
        noteUr: 'اپنے سر منڈواتے ہوئے اور بال کٹواتے ہوئے بے خوف داخل ہوں گے',
      },
      {
        book: 'Sunan Abi Dawud',
        reference: '1984',
        grade: 'Sahih',
        noteEn: 'Women shorten only the length of a fingertip (Anmulah) rather than shaving',
        noteUr: 'خواتین کے لیے سر منڈوانا نہیں بلکہ ایک پورے کے برابر قصر کرنا',
      },
    ],
    cautionEn: 'Avoid the common error of letting someone snip just 3 tiny hairs over one ear! Qasr requires shortening hair across the entire head.',
    cautionUr: 'ایک کونے سے صرف دو چار بال کتروا کر احرام کھولنے کی غلطی سے بچیں؛ قصر پورے سر کے بالوں پر ہوتا ہے۔',
  },
  {
    id: 'umrah-step-20-exit-ihram-completion',
    stepNumber: 20,
    sectionKey: 'umrah-complete',
    sectionEn: 'Umrah · Completion',
    sectionUr: 'عمرہ · تکمیل و احرام سے حلال ہونا',
    titleEn: 'Umrah Complete — Exit Ihram & Live Its Spirit of Tawheed',
    titleUr: 'عمرہ مکمل — احرام کھولنا اور تقویٰ و تشکر اختیار کرنا',
    summaryEn:
      'Immediately upon completing Halq or Qasr, your Umrah is complete and ALL Ihram restrictions lift: put on normal stitched clothes, bathe, wear perfume, and return home grateful, praying Allah grants a Makbul Umrah.',
    summaryUr:
      'حلق یا قصر مکمل ہوتے ہی آپ کا عمرہ کامل ہو گیا اور احرام کی تمام پابندیاں ختم ہو گئیں۔ اب اپنا معمول کا سلا ہوا لباس پہنیں، خوشبو و طہارت اختیار کریں اور اللہ کا شکر ادا کرتے ہوئے عمرہ کی مقبولیت کی دعا کریں۔',
    whatToDoEn: [
      'Change back into your regular clean stitched clothing (kurta, shalwar, shoes, and cap/kufi) once Halq/Qasr is completed.',
      'All previously restricted actions (scent, cutting nails, stitched garments, marital relations) become lawful again.',
      'Express heartfelt gratitude to Allah, maintain regular prayers inside Masjid al-Haram, and remember the Hadith: from one Umrah to the next is expiation for sins in between.',
    ],
    whatToDoUr: [
      'حلق یا قصر کے فوراً بعد اپنا معمول کا صاف سلا ہوا لباس پہن لیں۔',
      'احرام کی تمام پابندیاں (خوشبو، ناخن، سلا لباس وغیرہ) اب مکمل طور پر ختم ہو چکی ہیں۔',
      'اللہ تعالیٰ کا شکر ادا کریں، مسجدِ حرام میں باجماعت نمازوں کا اہتمام کریں اور نیکی پر استقامت کی دعا مانگیں۔',
    ],
    postureChecklist: [
      { en: 'Normal clean stitched clothing restored', ur: 'معمول کا صاف سلا ہوا لباس دوبارہ پہن لیا' },
      { en: 'Gratitude & humble prayers for acceptance', ur: 'شکر گزاری اور قبولیتِ عمرہ کی دعا' },
    ],
    animationId: 'umrah_complete_exit',
    animationLabelEn: 'Worshipper standing cleanly in Kurta & Kufi expressing gratitude upon completing Umrah',
    animationLabelUr: 'عمرہ مکمل کر کے احرام سے نکلنے کے بعد کرتہ و ٹوپی میں شکر گزاری کا وقار',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1773',
        grade: 'Sahih',
        noteEn: '"One Umrah to the next is an expiation for whatever (minor sins) came between them"',
        noteUr: 'ایک عمرہ سے دوسرے عمرے تک کے درمیان کے گناہوں کا کفارہ بن جاتا ہے',
      },
      {
        book: 'Sahih Muslim',
        reference: '3289 (Ref. 1349a)',
        grade: 'Sahih',
        noteEn: 'Expiatory virtue of Umrah and reward of accepted pilgrimage',
        noteUr: 'عمرے کی فضیلت اور قبولیت کا مژدہ',
      },
    ],
  },
];
