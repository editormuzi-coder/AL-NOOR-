import type { ExtendedSalahStep } from './extraNamazTypes';

export const EID_STEPS: ExtendedSalahStep[] = [
  {
    id: 'eid-step-1-overview-prep',
    stepNumber: 1,
    sectionKey: 'eid-prep',
    sectionEn: 'Overview & Sunnah Preparation',
    sectionUr: 'تعارف اور عید کی مسنون تیاری',
    titleEn: 'Eid Prayer Overview & Eid-ul-Fitr vs Eid-ul-Adha Sunnahs',
    titleUr: 'عید کی نماز کا تعارف اور عید الفطر و عید الاضحیٰ کی الگ سنتیں',
    summaryEn:
      'Both Eid-ul-Fitr and Eid-ul-Adha prayers consist of 2 joyful congregational Rak‘ahs offered shortly after full sunrise (until just before Dhuhr), followed by the Eid Khutbah. While the 2-Rak‘ah prayer itself is identical, preparation before leaving home differs between the two Eids.',
    summaryUr:
      'عید الفطر اور عید الاضحیٰ دونوں کی نماز دو رکعت باجماعت ہے جو سورج بلند ہونے کے بعد سے زوال سے پہلے تک ادا کی جاتی ہے، اور خطبہ نماز کے بعد ہوتا ہے۔ دونوں نمازوں کا طریقہ ایک ہی ہے، تاہم گھر سے نکلنے کی تیاری میں چند اہم فرق ہیں۔',
    whatToDoEn: [
      'Perform Ghusl (full ritual bath), brush teeth/use Miswak, wear your cleanest best attire, and apply pleasant fragrance (for men).',
      'Check the toggleable Eid-ul-Fitr vs Eid-ul-Adha differences box below so you follow the exact pre-prayer Sunnah for your Eid.',
      'Preferably walk calmly to the open Eidgah (prayer ground) or Masjid together with family while reciting Takbeerat aloud softly.',
    ],
    whatToDoUr: [
      'عید کے دن غسل کریں، مسواک کریں، سب سے عمدہ صاف لباس پہنیں اور (مرد حضرات) خوشبو لگائیں۔',
      'نیچے دیے گئے عید الفطر اور عید الاضحیٰ کے فرق والے حصے سے اپنی عید کے مطابق تیاری کی سنتیں دیکھ لیں۔',
      'ممکن ہو تو عیدگاہ (کھلے میدان) یا مسجد کی طرف وقار سے پیدل چلتے ہوئے آہستہ آواز سے تکبیرات پڑھیں۔',
    ],
    eidOccasionNotes: {
      fitrTitleEn: 'Before Eid-ul-Fitr Prayer',
      fitrTitleUr: 'عید الفطر کی نماز سے پہلے کی سنتیں',
      fitrPointsEn: [
        'Eat an odd number of dates (1, 3, or 5) or something sweet BEFORE leaving for Eid prayer (Sahih al-Bukhari 953).',
        'Ensure Sadaqatul-Fitr (Fitrana) has been paid to the poor BEFORE the Eid prayer begins (Sahih al-Bukhari 1503).',
        'Prayer is traditionally held slightly later in the morning than Eid-ul-Adha so believers have extra time to settle Fitrana.',
      ],
      fitrPointsUr: [
        'عیدگاہ نکلنے سے پہلے طاق عدد (1، 3 یا 5) کھجوریں یا کوئی میٹھی چیز کھا کر جانا سنت ہے (صحیح بخاری 953)۔',
        'صدقۃ الفطر (فطرانہ) عید کی نماز شروع ہونے سے پہلے مستحقین تک ادا کرنا لازم ہے (صحیح بخاری 1503)۔',
        'عید الفطر کی نماز عید الاضحیٰ کی نسبت ذرا تاخیر سے پڑھنا مستحب ہے تاکہ لوگ آسانی سے فطرانہ ادا کر سکیں۔',
      ],
      adhaTitleEn: 'Before Eid-ul-Adha Prayer',
      adhaTitleUr: 'عید الاضحیٰ کی نماز سے پہلے کی سنتیں',
      adhaPointsEn: [
        'Do NOT eat breakfast before leaving; delay your first meal until AFTER Eid-ul-Adha prayer (ideally eating first from your Qurbani if offering sacrifice — Jami‘ at-Tirmidhi 542).',
        'Never slaughter your Qurbani/Udhiyah animal BEFORE Eid prayer completes; any sacrifice beforehand counts as ordinary meat, not Qurbani (Sahih al-Bukhari 955).',
        'Prayer is typically scheduled earlier right after sunrise so families have full daylight time for Qurbani.',
      ],
      adhaPointsUr: [
        'عید الاضحیٰ کی نماز سے پہلے کچھ نہ کھائیں؛ نماز سے واپسی کے بعد کھائیں (اور اگر قربانی کرنی ہو تو قربانی کے گوشت سے کھانا مسنون ہے — ترمذی 542)۔',
        'قربانی کا جانور ہرگز عید کی نماز سے پہلے ذبح نہ کریں؛ نماز سے پہلے کیا گیا ذبیحہ قربانی شمار نہیں ہوتا (صحیح بخاری 955)۔',
        'عید الاضحیٰ کی نماز سورج نکلنے کے بعد جلد پڑھنا مسنون ہے تاکہ قربانی کے لیے پورا وقت میسر ہو۔',
      ],
    },
    postureChecklist: [
      {
        en: 'Valid only from ~15–20 minutes after sunrise until right before Zawal (zenith)',
        ur: 'وقت: سورج اچھی طرح بلند ہونے (تقریباً 15–20 منٹ بعد) سے زوال سے پہلے تک',
      },
      {
        en: 'Respect exact Eid eating & charity/Qurbani rules for Fitr vs Adha',
        ur: 'عید الفطر میں پہلے کھانا و فطرانہ، اور عید الاضحیٰ میں نماز کے بعد کھانا و قربانی کا خیال رکھیں',
      },
    ],
    animationId: 'eid_prep_takbeer',
    animationLabelEn: 'Clean Attire & Calm Sunnah Readiness Before Heading for Eid Prayer',
    animationLabelUr: 'صاف ستھرے لباس اور وقار کے ساتھ عید کی نماز کے لیے تیاری',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '953',
        grade: 'Sahih',
        noteEn: 'Prophet ﷺ did not go out on Eid-ul-Fitr until he ate odd dates.',
        noteUr: 'عید الفطر کے دن نبی ﷺ طاق عدد کھجوریں کھا کر نکلتے تھے۔',
      },
      {
        book: 'Jami\' at-Tirmidhi',
        reference: '542',
        grade: 'Sahih',
        noteEn: 'Prophet ﷺ did not eat on Eid-ul-Adha until returning and eating from his sacrifice.',
        noteUr: 'عید الاضحیٰ میں نبی ﷺ نماز اور قربانی کے بعد کھاتے تھے۔',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '955',
        grade: 'Sahih',
        noteEn: 'Whoever sacrifices before Eid prayer must sacrifice another afterwards.',
        noteUr: 'نماز سے پہلے قربانی کرنے والے کو دوبارہ قربانی کرنی ہوگی۔',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '1503',
        grade: 'Sahih',
        noteEn: 'Command to pay Sadaqatul-Fitr before going out to Eid-ul-Fitr prayer.',
        noteUr: 'عید الفطر کی نماز سے قبل فطرانہ ادا کرنے کا حکم۔',
      },
    ],
  },
  {
    id: 'eid-step-2-takbeerat-timing',
    stepNumber: 2,
    sectionKey: 'eid-prep',
    sectionEn: 'Eid Takbeerat',
    sectionUr: 'عید کی تکبیرات',
    titleEn: 'Reciting Eid Takbeerat & Occasion Timing Differences',
    titleUr: 'عید کی تکبیرات اور عید الفطر بمقابلہ عید الاضحیٰ کا وقت',
    summaryEn:
      'Gladden the journey to the Eid prayer by chanting the Sunnah Takbeerat proclaiming Allah’s greatness. Notice the important calendar timing distinction between Eid-ul-Fitr and the extended days of Eid-ul-Adha.',
    summaryUr:
      'عیدگاہ جاتے ہوئے اللہ کی کبریائی بیان کرنے والی تکبیرات پڑھنا مسنون ہے۔ عید الفطر اور عید الاضحیٰ میں تکبیرات کے آغاز اور اختتام کا وقت الگ الگ ہے۔',
    whatToDoEn: [
      'Recite the verified Companion Takbeerat aloud calmly while walking to the Eidgah and waiting until the Imam begins.',
      'Check the Eid-ul-Fitr vs Eid-ul-Adha timing cards below so you know when the Takbeerat begin and end on each occasion.',
      'Men recite moderately aloud with dignity; women recite softly in privacy or within gathering.',
    ],
    whatToDoUr: [
      'عیدگاہ جاتے ہوئے اور امام کے نماز شروع کرنے تک تکبیرات پڑھتے رہیں۔',
      'نیچے عید الفطر اور عید الاضحیٰ کے تکبیرات کے اوقات کا فرق دیکھ لیں۔',
      'مرد معتدل بلند آواز سے وقار کے ساتھ اور خواتین آہستہ آواز میں تکبیرات پڑھیں۔',
    ],
    eidOccasionNotes: {
      fitrTitleEn: 'Eid-ul-Fitr Takbeerat Window',
      fitrTitleUr: 'عید الفطر کی تکبیرات کا وقت',
      fitrPointsEn: [
        'Starts at sunset on the last night of Ramadan (once Shawwal moon is confirmed).',
        'Ends as soon as the Imam arrives and begins the Eid-ul-Fitr prayer.',
      ],
      fitrPointsUr: [
        'رمضان کی آخری شام چاند نظر آتے ہی مغرب سے شروع ہو جاتی ہیں۔',
        'عید کی نماز شروع ہونے تک جاری رہتی ہیں۔',
      ],
      adhaTitleEn: 'Eid-ul-Adha Takbeerat Window',
      adhaTitleUr: 'عید الاضحیٰ کی تکبیرات (مطلق و مقید / تشریق)',
      adhaPointsEn: [
        'Unrestricted (Mutlaq) Takbeerat throughout the first 10–13 days of Dhul-Hijjah in homes, markets, and streets (Sahih al-Bukhari — Ibn ‘Umar & Abu Hurayrahؓ).',
        'Restricted (Muqayyad / Takbeer-e-Tashreeq): recited immediately after every Fard prayer from Fajr of 9th Dhul-Hijjah (Day of ‘Arafah) until Asr of 13th Dhul-Hijjah (5 days total, established from the Companions).',
      ],
      adhaPointsUr: [
        'تکبیراتِ مطلقہ: یکم سے 13 ذوالحجہ تک بازاروں، گھروں اور راستوں میں کثرت سے پڑھنا (صحیح بخاری میں ابن عمرؓ و ابوہریرہؓ کا عمل)۔',
        'تکبیراتِ تشریق (مقید): 9 ذوالحجہ کی فجر سے 13 ذوالحجہ کی عصر تک ہر فرض نماز کے فوراً بعد پڑھنا (صحابہؓ کا متفقہ عمل)۔',
      ],
    },
    postureChecklist: [
      {
        en: 'Stop congregational audible chanting once the Imam starts Takbeer-e-Tahreema for prayer',
        ur: 'امام کے تکبیرِ تحریمہ کہتے ہی اضافی تکبیرات روک کر نماز میں شامل ہوں',
      },
      {
        en: 'Keep Takbeer-e-Tashreeq going after every Fard Salah through 13th Dhul-Hijjah Asr on Eid-ul-Adha',
        ur: 'عید الاضحیٰ میں 13 ذوالحجہ کی عصر تک ہر فرض نماز کے بعد تکبیرِ تشریق پڑھیں',
      },
    ],
    animationId: 'eid_takbeerat_arrival',
    animationLabelEn: 'Arriving Calmly at the Eidgah While Chanting Eid Takbeerat',
    animationLabelUr: 'تکبیراتِ عید پڑھتے ہوئے پُرسکون انداز میں عیدگاہ پہنچنا',
    supplicationCards: [
      {
        id: 'eid-takbeerat-ibn-masud',
        labelEn: 'Authentic Eid Takbeerat (Narrated from Ibn Mas‘ud & Ibn ‘Abbasؓ)',
        labelUr: 'مسنون تکبیراتِ عید (صحابہؓ سے ثابت شدہ الفاظ)',
        arabic:
          'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، وَلِلَّهِ الْحَمْدُ',
        transliteration:
          'Allāhu Akbar, Allāhu Akbar, lā ilāha illallāh, wallāhu Akbar, Allāhu Akbar, wa lillāhil-ḥamd.',
        translationEn:
          'Allah is the Greatest, Allah is the Greatest; there is no deity worthy of worship except Allah; Allah is the Greatest, Allah is the Greatest, and to Allah belongs all praise.',
        translationUr:
          'اللہ سب سے بڑا ہے، اللہ سب سے بڑا ہے، اللہ کے سوا کوئی سچا معبود نہیں، اور اللہ سب سے بڑا ہے، اللہ سب سے بڑا ہے، اور تمام تعریفیں اللہ ہی کے لیے ہیں۔',
        reference: {
          book: 'Musannaf Ibn Abi Shaybah',
          reference: '5651–5653 (Authenticated by scholars)',
          grade: 'Sahih',
          noteEn: 'Established authentic Athar of ‘Abdullah ibn Mas‘udؓ; some narrations repeat "Allahu Akbar" three times initially (also valid).',
          noteUr: 'حضرت عبداللہ بن مسعودؓ سے صحیح سند کے ساتھ مروی؛ شروع میں تین بار «اللہ اکبر» کہنا بھی ثابت ہے۔',
        },
      },
    ],
    references: [
      {
        book: 'Al-Quran',
        reference: '2:185',
        grade: 'Quran',
        noteEn: '"...so that you complete the period and glorify Allah for that to which He has guided you..."',
        noteUr: '«تاکہ تم گنتی پوری کرو اور اللہ کی ہدایت پر اس کی کبریائی بیان کرو۔»',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: 'Book 13, Bab 11–12',
        grade: 'Sahih',
        noteEn: 'Ibn ‘Umar and Abu Hurayrahؓ went to the marketplace in Dhul-Hijjah proclaiming Takbeer.',
        noteUr: 'ابن عمرؓ اور ابوہریرہؓ ذوالحجہ میں بازاروں میں تکبیریں کہتے تھے۔',
      },
    ],
  },
  {
    id: 'eid-step-3-no-adhan-no-nafl',
    stepNumber: 3,
    sectionKey: 'eid-entry',
    sectionEn: 'No Adhan / No Nafl',
    sectionUr: 'بغیر اذان و اقامت اور نیت',
    titleEn: 'Line Up: No Adhan, No Iqamah, No Nafl Before/After Eid Prayer',
    titleUr: 'صف بندی: نہ اذان نہ اقامت، اور عیدگاہ میں آگے پیچھے کوئی نفل نہیں',
    summaryEn:
      'Eid prayer begins directly with the congregation without Adhan, Iqamah, or calls like "As-Salatu Jami‘ah", and the Prophet ﷺ did not pray Nafl/Sunnah prayers before or after Eid prayer at the Eidgah.',
    summaryUr:
      'عید کی نماز بغیر اذان اور بغیر اقامت کے شروع ہوتی ہے، اور عیدگاہ میں عید کی نماز سے پہلے یا بعد کوئی سنت یا نفل نماز نہیں پڑھی جاتی۔',
    whatToDoEn: [
      'Sit calmly listening/reciting Takbeerat until the Imam stands up — do NOT expect an Adhan or Iqamah.',
      'Stand shoulder-to-shoulder facing Qiblah in straight rows as soon as the Imam steps forward.',
      'Intend silently in your heart: 2 Rak‘ahs of Eid-ul-Fitr (or Eid-ul-Adha) prayer behind the Imam for Allah.',
      'At an open Eidgah: do NOT pray Nafl before or after the Eid prayer. (Note: if prayed inside an actual Masjid, scholars differ on 2 Rak‘ahs Tahiyyatul-Masjid upon entry per Bukhari 444.)',
    ],
    whatToDoUr: [
      'عیدگاہ میں بیٹھ کر تکبیرات پڑھتے رہیں — عید کی نماز کے لیے کوئی اذان یا اقامت نہیں دی جاتی۔',
      'جیسے ہی امام آگے کھڑا ہو، کندھے سے کندھا ملا کر قبلہ رُخ سیدھی صفیں بنا لیں۔',
      'دل میں خاموش نیت کریں کہ آپ اللہ کے لیے امام کے پیچھے دو رکعت نمازِ عید الفطر (یا عید الاضحیٰ) پڑھ رہے ہیں۔',
      'عیدگاہ میں عید کی نماز سے پہلے یا بعد کوئی نفل نہ پڑھیں۔ (مسجد کے اندر داخل ہونے پر تحیۃ المسجد میں علماء کا اختلاف موجود ہے۔)',
    ],
    postureChecklist: [
      {
        en: 'Zero Adhan and zero Iqamah before Eid prayer starts',
        ur: 'عید کی نماز سے پہلے کوئی اذان یا اقامت نہیں ہوتی',
      },
      {
        en: 'Zero Nafl before or after Eid prayer at the Eidgah (Sahih al-Bukhari 989)',
        ur: 'عیدگاہ میں عید سے پہلے یا بعد کوئی نفل نہیں (صحیح بخاری 989)',
      },
    ],
    animationId: 'stand_feet_shoulder',
    animationLabelEn: 'Standing Straight in Straight Eid Rows Facing Qiblah (Feet Shoulder-Width)',
    animationLabelUr: 'قبلہ رُخ سیدھی صفوں میں پُرسکون انداز میں کھڑا ہونا',
    references: [
      {
        book: 'Sahih Muslim',
        reference: '885b',
        grade: 'Sahih',
        noteEn: 'Prophet ﷺ prayed both Eids before the Khutbah without Adhan and without Iqamah.',
        noteUr: 'نبی ﷺ خطبے سے پہلے بغیر اذان اور بغیر اقامت کے عید پڑھاتے تھے۔',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '989',
        grade: 'Sahih',
        noteEn: 'Ibn ‘Abbasؓ reported the Prophet ﷺ prayed 2 Rak‘ahs on Eid and did NOT pray before or after.',
        noteUr: 'ابن عباسؓ فرماتے ہیں کہ نبی ﷺ نے عید کی دو رکعتیں پڑھیں اور ان سے پہلے یا بعد کوئی نماز نہیں پڑھی۔',
      },
    ],
  },
  {
    id: 'eid-step-4-rakat1-takbeers',
    stepNumber: 4,
    sectionKey: 'eid-rakat1',
    sectionEn: 'Rak‘ah 1 · Extra Takbeers',
    sectionUr: 'پہلی رکعت · زائد تکبیریں',
    titleEn: '1st Rak‘ah: Takbeer-e-Tahreema + 7 Extra Takbeers',
    titleUr: 'پہلی رکعت: تکبیرِ تحریمہ اور 7 زائد تکبیریں',
    summaryEn:
      'In the primary Sunnah method, begin with Takbeer-e-Tahreema (saying Allāhu Akbar to enter prayer), then follow the Imam through 7 extra Takbeers BEFORE Surah Al-Fatihah — raising hands cleanly with each Takbeer.',
    summaryUr:
      'مسنون طریقے کے مطابق پہلے تکبیرِ تحریمہ («اللہ اکبر») کہہ کر نماز شروع کریں، اور پھر سورۃ الفاتحہ شروع کرنے سے پہلے امام کے ساتھ 7 زائد تکبیریں کہیں۔',
    whatToDoEn: [
      'Say opening **Takbeer-e-Tahreema** ("Allāhu Akbar") raising both hands to shoulders/ears, and fold hands briefly reciting Thana silently.',
      'Then follow the Imam for **7 extra Takbeers** one by one BEFORE Al-Fatihah is recited (raising both hands smoothly on each Takbeer).',
      'Wait briefly in peaceful silence between each extra Takbeer (or whisper short praise like "Subḥānallāhi wal-ḥamdulillāhi wa lā ilāha illallāhu wallāhu Akbar").',
      'After the 7th extra Takbeer, fold right hand over left on your chest calmly and listen to the Imam’s recitation.',
    ],
    whatToDoUr: [
      'پہلے **تکبیرِ تحریمہ** («اللہ اکبر») کہہ کر ہاتھ اٹھائیں اور ثنا آہستہ پڑھیں۔',
      'اس کے بعد سورۃ الفاتحہ سے پہلے امام کے ساتھ ایک ایک کر کے **7 زائد تکبیریں** کہیں (ہر تکبیر پر ہاتھ اٹھانا مسنون ہے)۔',
      'ہر دو تکبیروں کے درمیان مختصر لمحہ خاموش رہیں یا آہستہ تسبیح («سبحان اللہ والحمد للہ ولا الہ الا اللہ واللہ اکبر») پڑھ لیں۔',
      'ساتویں تکبیر کے بعد دایاں ہاتھ بائیں پر سینے پر باندھ لیں اور امام کی قراءت سنیں۔',
    ],
    postureChecklist: [
      {
        en: 'Count carefully with the Imam: 1 opening Takbeer-e-Tahreema + 7 extra Takbeers = 8 "Allahu Akbar" total before Qira‘at',
        ur: 'تعداد دھیان میں رکھیں: 1 تکبیرِ تحریمہ + 7 زائد تکبیریں (قراءت سے پہلے کل 8 مرتبہ اللہ اکبر)',
      },
      {
        en: 'Keep pace calm with the Imam; drop arms naturally between Takbeers before folding after the final one',
        ur: 'ہر زائد تکبیر کے درمیان ہاتھ نرمی سے چھوڑیں اور آخری تکبیر کے بعد سینے پر باندھ لیں',
      },
    ],
    animationId: 'eid_rakat1_7_takbeers',
    animationLabelEn: '1st Rak‘ah · Takbeer-e-Tahreema Followed by 7 Extra Takbeers Before Recitation',
    animationLabelUr: 'پہلی رکعت · تکبیرِ تحریمہ کے بعد قراءت سے پہلے 7 زائد تکبیریں',
    methodVariants: {
      headingEn: 'Scholarly Methods for Eid Extra Takbeers (Transparent Comparison)',
      headingUr: 'عید کی زائد تکبیرات کے مستند فقہی طریقے',
      items: [
        {
          badge: 'Primary Sunnah · 7 + 5',
          titleEn: '7 Extra in 1st Rak‘ah (Before Qira‘at) + 5 Extra in 2nd (Before Qira‘at)',
          titleUr: 'پہلی رکعت میں قراءت سے پہلے 7 اور دوسری میں قراءت سے پہلے 5 زائد تکبیریں',
          detailEn:
            'Supported by direct Hadith narrations from ‘Aishah and ‘Amr ibn Shu‘ayb from his father and grandfatherؓ — demonstrated clearly in the 3D steps here.',
          detailUr:
            'حضرت عائشہؓ اور عمرو بن شعیبؓ کی مرفوع احادیث سے ثابت؛ اسی عملی طریقے کا 3D مظاہرہ یہاں پیش کیا گیا ہے۔',
          referenceEn: 'Jami\' at-Tirmidhi 536 · Sunan Abi Dawud 1149 · Sunan Ibn Majah 1277',
          grade: 'Hasan Sahih',
        },
        {
          badge: 'Hanafi Tradition · 3 + 3',
          titleEn: '3 Extra in 1st (After Thana) + 3 Extra in 2nd (After Qira‘at Before Ruku)',
          titleUr: 'پہلی میں ثنا کے بعد 3 تکبیریں، دوسری میں قراءت کے بعد رکوع سے پہلے 3 تکبیریں',
          detailEn:
            'Reported from Companion ‘Abdullah ibn Mas‘udؓ and practiced widely in South Asia: always follow the Imam leading your local Masjid/Eidgah peacefully.',
          detailUr:
            'حضرت عبداللہ بن مسعودؓ سے مروی اثر؛ برصغیر کی اکثر مساجد میں رائج ہے — جماعت میں امام کی پیروی کریں۔',
          referenceEn: 'Musannaf ‘Abd ar-Razzaq / Ibn Abi Shaybah (Ibn Mas‘udؓ)',
          grade: 'Scholarly Note',
        },
      ],
    },
    references: [
      {
        book: 'Jami\' at-Tirmidhi',
        reference: '536',
        grade: 'Hasan Sahih',
        noteEn: 'Takbeer in Eid prayers: 7 in the first Rak‘ah and 5 in the second before recitation.',
        noteUr: 'عیدین کی نماز میں پہلی رکعت میں 7 اور دوسری میں قراءت سے پہلے 5 تکبیریں۔',
      },
      {
        book: 'Sunan Abi Dawud',
        reference: '1149',
        grade: 'Sahih',
        noteEn: 'Prophet ﷺ pronounced 7 Takbeers in the first and 5 in the other.',
        noteUr: 'نبی ﷺ نے پہلی میں 7 اور دوسری میں 5 تکبیریں کہیں۔',
      },
      {
        book: 'Sunan Ibn Majah',
        reference: '1277',
        grade: 'Sahih',
        noteEn: '7 in first Rak‘ah and 5 in second Rak‘ah before Quran recitation.',
        noteUr: 'قراءت سے پہلے پہلی میں 7 اور دوسری میں 5 تکبیریں۔',
      },
    ],
    scholarlyNoteEn:
      'Scholars also note two authentic opinions on raising hands during extra Takbeers: raising hands on every extra Takbeer (reported from Ibn ‘Umarؓ and standard in Hanafi/Shafi‘i/Hanbali/Ahl al-Hadith practice) vs leaving hands still except the opening Takbeer (Maliki view). Follow your Imam smoothly — Imam Ahmad said following the Muslim Imam in whichever Takbeer count he leads is part of unity.',
    scholarlyNoteUr:
      'زائد تکبیرات میں ہاتھ اٹھانے کے بارے میں جمہور (احناف، شوافع، حنابلہ اور اہلِ حدیث) ہر زائد تکبیر پر ہاتھ اٹھاتے ہیں جبکہ مالکیہ صرف پہلی تکبیر پر اٹھاتے ہیں۔ اگر مقامی امام 3+3 یا 7+5 میں سے جو بھی طریقہ پڑھائے، جماعت کے اتحاد کے لیے اسی کی پیروی کریں۔',
  },
  {
    id: 'eid-step-5-rakat1-recite',
    stepNumber: 5,
    sectionKey: 'eid-rakat1',
    sectionEn: 'Rak‘ah 1 · Recitation',
    sectionUr: 'پہلی رکعت · قراءت',
    titleEn: '1st Rak‘ah Recitation: Al-Fatihah + Surah Al-A‘la (or Surah Qaf)',
    titleUr: 'پہلی رکعت کی تلاوت: سورۃ الفاتحہ اور سورۃ الاعلیٰ (یا سورۃ ق)',
    summaryEn:
      'Once the extra Takbeers finish, the Imam recites Surah Al-Fatihah aloud followed by one of the two Sunnah Surahs for Rak‘ah 1: either Surah Al-A‘la (87) or Surah Qaf (50).',
    summaryUr:
      'زائد تکبیریں مکمل ہونے کے بعد امام جہری (بلند) آواز سے سورۃ الفاتحہ اور اس کے بعد عید کی مسنون سورت — سورۃ الاعلیٰ (87) یا سورۃ ق (50) — کی تلاوت کرتا ہے۔',
    whatToDoEn: [
      'Keep hands folded calmly (right over left on chest) while standing straight in Qiyam.',
      'Listen attentively when the Imam recites Surah Al-Fatihah aloud and say "Āmīn" aloud at the end of Al-Fatihah.',
      'Listen humbly as the Imam recites Surah Al-A‘la (87) or Surah Qaf (50) — both are explicitly verified in Sahih Muslim (other Surahs remain valid if praying alone or leading briefly).',
    ],
    whatToDoUr: [
      'قیام میں دایاں ہاتھ بائیں پر سینے پر باندھے پُرسکون کھڑے رہیں۔',
      'امام کی بلند آواز تلاوتِ الفاتحہ غور سے سنیں اور «الضآلین» کے بعد «آمین» کہیں۔',
      'پھر توجہ اور خشوع سے سورۃ الاعلیٰ یا سورۃ ق کی تلاوت سنیں (دونوں صحیح مسلم سے ثابت ہیں)۔',
    ],
    postureChecklist: [
      {
        en: 'Recitation is aloud (Jahri) in both Eid-ul-Fitr and Eid-ul-Adha',
        ur: 'دونوں عیدوں میں قراءت بلند آواز (جہر) سے کی جاتی ہے',
      },
      {
        en: 'Keep gaze lowered to the spot of Sajdah during Imam’s recitation',
        ur: 'تلاوت سنتے وقت نگاہ سجدے کی جگہ پر مرکوز رکھیں',
      },
    ],
    animationId: 'eid_qiyam_recite',
    animationLabelEn: '1st Rak‘ah Qiyam · Listening Attentively to Al-Fatihah & Al-A‘la',
    animationLabelUr: 'پہلی رکعت کا قیام · سورۃ الفاتحہ اور سورۃ الاعلیٰ سننا',
    supplicationCards: [
      {
        id: 'eid-surah-ala-opening',
        labelEn: '1st Rak‘ah Sunnah Surah Opening: Surah Al-A‘la (87:1–5)',
        labelUr: 'پہلی رکعت کی مسنون سورت: سورۃ الاعلیٰ (ابتدائی آیات)',
        arabic:
          'سَبِّحِ ٱسْمَ رَبِّكَ ٱلْأَعْلَى ۝ ٱلَّذِى خَلَقَ فَسَوَّىٰ ۝ وَٱلَّذِى قَدَّرَ فَهَدَىٰ ۝ وَٱلَّذِىٓ أَخْرَجَ ٱلْمَرْعَىٰ ۝ فَجَعَلَهُۥ غُثَآءً أَحْوَىٰ ۝',
        transliteration:
          'Sabbiḥisma Rabbikal-A‘lā, alladhī khalaqa fasawwā, walladhī qaddara fahadā, walladhī akhrajal-mar‘ā, faja‘alahu ghuthā’an aḥwā...',
        translationEn:
          'Exalt the name of your Lord, the Most High, Who created and proportioned, and Who destined and [then] guided...',
        translationUr:
          'اپنے سب سے بلند رب کے نام کی تسبیح کیجیے، جس نے پیدا کیا پھر درست فرمایا، اور جس نے اندازہ مقرر کیا پھر راہ دکھائی...',
        reference: {
          book: 'Sahih Muslim',
          reference: '878a',
          grade: 'Sahih',
          noteEn: 'Prophet ﷺ regularly recited Al-A‘la (87) and Al-Ghashiyah (88) in Friday and Eid prayers.',
          noteUr: 'نبی ﷺ عیدین اور جمعہ میں سورۃ الاعلیٰ اور سورۃ الغاشیہ پڑھتے تھے۔',
        },
      },
    ],
    references: [
      {
        book: 'Sahih Muslim',
        reference: '878a',
        grade: 'Sahih',
        noteEn: 'Pair 1: Surah Al-A‘la (87) in Rak‘ah 1 + Surah Al-Ghashiyah (88) in Rak‘ah 2.',
        noteUr: 'پہلی جوڑی: پہلی رکعت میں سورۃ الاعلیٰ اور دوسری میں الغاشیہ۔',
      },
      {
        book: 'Sahih Muslim',
        reference: '891a',
        grade: 'Sahih',
        noteEn: 'Pair 2: Surah Qaf (50) in Rak‘ah 1 + Surah Al-Qamar (54) in Rak‘ah 2.',
        noteUr: 'دوسری جوڑی: پہلی رکعت میں سورۃ ق اور دوسری میں سورۃ القمر۔',
      },
    ],
  },
  {
    id: 'eid-step-6-rakat1-ruku-sajdah',
    stepNumber: 6,
    sectionKey: 'eid-rakat1',
    sectionEn: 'Rak‘ah 1 · Ruku & Sajdah',
    sectionUr: 'پہلی رکعت · رکوع و سجدہ',
    titleEn: 'Complete 1st Rak‘ah: Ruku, Qawmah & Two Sajdahs',
    titleUr: 'پہلی رکعت کی تکمیل: رکوع، قومہ اور دو سجدے',
    summaryEn:
      'Once 1st Rak‘ah recitation ends, perform Ruku, rise upright into Qawmah, and complete both Sajdahs calmly — identical to daily obligatory Salah.',
    summaryUr:
      'پہلی رکعت کی قراءت مکمل ہونے پر روزانہ کی نماز کی طرح اطمینان سے رکوع، سیدھا قومہ اور دو سجدے ادا کریں۔',
    whatToDoEn: [
      'Say "Allāhu Akbar" (with Raf‘ al-Yadayn as in daily Salah), bow into Ruku with level back and hands gripping knees, and say "Subḥāna Rabbiyal-‘Aẓīm" 3x.',
      'Rise smoothly into standing Qawmah saying "Sami‘Allāhu liman ḥamidah — Rabbanā wa lakal-ḥamd".',
      'Perform the first Sajdah resting on all seven bones saying "Subḥāna Rabbiyal-A‘lā" 3x, sit calmly saying "Rabbigh-fir lī", and perform the second Sajdah.',
      'Wait briefly for the Imam’s Takbeer to stand up into the 2nd Rak‘ah.',
    ],
    whatToDoUr: [
      '«اللہ اکبر» کہہ کر رکوع میں جائیں، کمر سیدھی رکھیں اور تین بار «سبحان ربي العظيم» پڑھیں۔',
      '«سمع الله لمن حمده» اور «ربنا ولك الحمد» کہتے ہوئے سیدھے کھڑے ہو جائیں۔',
      'پہلے سجدے میں تین بار «سبحان ربي الأعلى»، درمیان میں بیٹھ کر «رب اغفر لي»، اور پھر دوسرا سجدہ ادا کریں۔',
      'دوسری رکعت میں کھڑے ہونے کے لیے امام کی تکبیر کے ساتھ اٹھیں۔',
    ],
    postureChecklist: [
      {
        en: 'Same calm pause (Itmi’nan) in every posture as daily prayers',
        ur: 'روزانہ کی نماز کی طرح ہر رکن میں پورا اطمینان رکھیں',
      },
      {
        en: 'Keep elbows raised off the prayer mat in Sajdah',
        ur: 'سجدے میں کہنیاں زمین سے اوپر اٹھائی ہوئی رکھیں',
      },
    ],
    animationId: 'eid_ruku_sajdah',
    animationLabelEn: 'Completing 1st Rak‘ah · Calm Ruku, Standing Qawmah & Sajdah',
    animationLabelUr: 'پہلی رکعت کی تکمیل · رکوع، قومہ اور سجدہ',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '793',
        grade: 'Sahih',
        noteEn: 'Complete Ruku, Qawmah, Sajdah, and sitting with full calmness.',
        noteUr: 'ہر رکن میں اطمینان و سکون کے ساتھ رکوع اور سجدے کی ادائیگی۔',
      },
    ],
  },
  {
    id: 'eid-step-7-rakat2-takbeers-recite',
    stepNumber: 7,
    sectionKey: 'eid-rakat2',
    sectionEn: 'Rak‘ah 2 · 5 Extra Takbeers',
    sectionUr: 'دوسری رکعت · 5 زائد تکبیریں',
    titleEn: '2nd Rak‘ah: Stand Up + 5 Extra Takbeers + Al-Ghashiyah / Al-Qamar',
    titleUr: 'دوسری رکعت: قیام + 5 زائد تکبیریں + سورۃ الغاشیہ یا القمر',
    summaryEn:
      'As you rise from the 2nd Sajdah into standing for the 2nd Rak‘ah (counting the rising Takbeer itself separately), perform 5 extra Takbeers before the Imam begins reciting Surah Al-Fatihah and Surah Al-Ghashiyah (or Al-Qamar).',
    summaryUr:
      'دوسرے سجدے سے کھڑے ہونے کی تکبیر کے بعد، دوسری رکعت میں قراءت شروع ہونے سے پہلے امام کے ساتھ 5 زائد تکبیریں کہیں، اور پھر سورۃ الفاتحہ مع سورۃ الغاشیہ (یا القمر) سنیں۔',
    whatToDoEn: [
      'Rise to standing from the 2nd Sajdah of Rak‘ah 1 with the rising "Allāhu Akbar" (this rising Takbeer is NOT one of the 5 extra Takbeers).',
      'Follow the Imam for **5 extra Takbeers** BEFORE Surah Al-Fatihah begins, raising both hands smoothly on each Takbeer (or note: if your Imam follows the 3+3 Hanafi order, you recite Al-Fatihah & Surah first, then perform 3 extra Takbeers before Ruku).',
      'After the 5th extra Takbeer, fold hands on the chest and listen calmly to Surah Al-Fatihah and Surah Al-Ghashiyah (88) — or Surah Al-Qamar (54).',
    ],
    whatToDoUr: [
      'پہلی رکعت کے دوسرے سجدے سے «اللہ اکبر» کہتے ہوئے سیدھے کھڑے ہو جائیں (یہ اٹھنے والی تکبیر 5 زائد تکبیروں میں شمار نہیں)۔',
      'اب دوسری رکعت کی قراءت شروع ہونے سے پہلے امام کے ساتھ **5 زائد تکبیریں** ہاتھ اٹھا کر کہیں (اگر امام 3+3 والے طریقے پر ہو تو پہلے قراءت اور پھر رکوع سے پہلے 3 تکبیریں کہی جائیں گی)۔',
      'پانچویں تکبیر کے بعد ہاتھ سینے پر باندھ لیں اور سورۃ الفاتحہ کے ساتھ سورۃ الغاشیہ یا سورۃ القمر کی تلاوت سنیں۔',
    ],
    postureChecklist: [
      {
        en: 'Do NOT count the Takbeer used to stand up from Sajdah among the 5 extra Takbeers',
        ur: 'سجدے سے کھڑے ہونے والی تکبیر کو 5 زائد تکبیروں میں شمار نہ کریں',
      },
      {
        en: 'Stay aligned calmly in rows with the Imam before Ruku',
        ur: 'امام کے ساتھ صفوں کا تسلسل اور سکون برقرار رکھیں',
      },
    ],
    animationId: 'eid_rakat2_5_takbeers',
    animationLabelEn: 'Rising From Sajdah -> 5 Extra Takbeers in 2nd Rak‘ah -> Folding Hands',
    animationLabelUr: 'سجدے سے اٹھ کر دوسری رکعت میں 5 زائد تکبیرات اور قیام',
    supplicationCards: [
      {
        id: 'eid-surah-ghashiyah-opening',
        labelEn: '2nd Rak‘ah Sunnah Surah Opening: Surah Al-Ghashiyah (88:1–4)',
        labelUr: 'دوسری رکعت کی مسنون سورت: سورۃ الغاشیہ (ابتدائی آیات)',
        arabic:
          'هَلْ أَتَىٰكَ حَدِيثُ ٱلْغَـٰشِيَةِ ۝ وُجُوهٌ يَوْمَئِذٍ خَـٰشِعَةٌ ۝ عَامِلَةٌ نَّاصِبَةٌ ۝ تَصْلَىٰ نَارًا حَامِيَةً ۝',
        transliteration:
          'Hal atāka ḥadīthul-ghāshiyah, wujūhun yawma’idhin khāshi‘ah, ‘āmilatun nāṣibah, taṣlā nāran ḥāmiyah...',
        translationEn:
          'Has there reached you the report of the Overwhelming [event]? Some faces, that Day, will be humbled, working [hard] and exhausted...',
        translationUr:
          'کیا آپ کے پاس چھا جانے والی (قیامت) کی خبر پہنچی ہے؟ اس دن کتنے ہی چہرے جھکے ہوئے، محنت کرنے والے اور تھکے ہوئے ہوں گے...',
        reference: {
          book: 'Sahih Muslim',
          reference: '878a',
          grade: 'Sahih',
          noteEn: 'Recited regularly after Surah Al-A‘la in Eid prayers.',
          noteUr: 'عیدین میں سورۃ الاعلیٰ کے بعد دوسری رکعت میں تلاوت مسنون ہے۔',
        },
      },
    ],
    references: [
      {
        book: 'Jami\' at-Tirmidhi',
        reference: '536',
        grade: 'Hasan Sahih',
        noteEn: 'Confirms 5 extra Takbeers before recitation in the second Rak‘ah.',
        noteUr: 'دوسری رکعت میں قراءت سے پہلے 5 زائد تکبیرات کا ثبوت۔',
      },
      {
        book: 'Sunan Abi Dawud',
        reference: '1152',
        grade: 'Sahih',
        noteEn: 'Rising Takbeer is distinct from the 5 extra Takbeers of the 2nd Rak‘ah.',
        noteUr: 'اٹھنے والی تکبیر کے علاوہ 5 زائد تکبیروں کی وضاحت۔',
      },
      {
        book: 'Sahih Muslim',
        reference: '878a',
        grade: 'Sahih',
        noteEn: 'Surah Al-Ghashiyah paired with Al-A‘la in Eid prayer.',
        noteUr: 'عید میں سورۃ الاعلیٰ کے ساتھ سورۃ الغاشیہ کا بیان۔',
      },
    ],
  },
  {
    id: 'eid-step-8-tashahhud-salam',
    stepNumber: 8,
    sectionKey: 'eid-rakat2',
    sectionEn: 'Final Tashahhud & Salam',
    sectionUr: 'تشہد اور سلام',
    titleEn: '2nd Rak‘ah Ruku, Sajdah, Tashahhud, Durood & Closing Salam',
    titleUr: 'دوسری رکعت کا رکوع و سجدہ، تشہد، درود اور سلام',
    summaryEn:
      'Complete the 2nd Rak‘ah with Ruku, Qawmah, two Sajdahs, final sitting (At-Tahiyyat, Durood-e-Ibrahimi, and Dua), and turn Salam right and left to complete the Eid prayer.',
    summaryUr:
      'دوسری رکعت کا رکوع، قومہ اور دو سجدے ادا کر کے آخری قعدے میں التحیات، درودِ ابراہیمی اور دعا پڑھیں، اور دائیں بائیں سلام پھیر کر نمازِ عید مکمل کریں۔',
    whatToDoEn: [
      'Bow smoothly into 2nd Rak‘ah Ruku, rise to Qawmah, and complete both Sajdahs calmly.',
      'Sit upright for final Tashahhud (Tawarruk or Iftirash cleanly) pointing softly with the right index finger while reciting At-Tahiyyat.',
      'Recite Durood-e-Ibrahimi and Prophetic Dua before Salam.',
      'Turn your head fully right saying "As-Salāmu ‘alaykum wa raḥmatullāh", then fully left saying "As-Salāmu ‘alaykum wa raḥmatullāh" — remain seated calmly for the Khutbah.',
    ],
    whatToDoUr: [
      'دوسری رکعت کا رکوع، قومہ اور دونوں سجدے پُرسکون انداز سے ادا کریں۔',
      'آخری قعدے میں بیٹھ کر شہادت کی انگلی کے اشارے کے ساتھ التحیات پڑھیں۔',
      'درودِ ابراہیمی اور سلام سے پہلے کی مسنون دعا پڑھیں۔',
      'دائیں اور بائیں پورا چہرہ پھیر کر «السلام عليكم ورحمة الله» کہیں — اور خطبے کے لیے اپنی جگہ بیٹھے رہیں۔',
    ],
    postureChecklist: [
      {
        en: 'Do NOT stand up and rush out immediately after Salam — the Khutbah begins next',
        ur: 'سلام پھیرتے ہی جلدی کھڑے ہو کر نہ چلیں بلکہ خطبہ سننے کے لیے بیٹھیں',
      },
      {
        en: 'Remember there are NO post-Eid Nafl prayers at the Eidgah',
        ur: 'عیدگاہ میں نمازِ عید کے بعد کوئی نفل نماز نہیں ہے',
      },
    ],
    animationId: 'eid_tashahhud_salam',
    animationLabelEn: 'Final Sitting Tashahhud & Turning Calmly Right & Left for Salam',
    animationLabelUr: 'آخری قعدہ، تشہد اور دائیں بائیں سلام پھیرنا',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '828',
        grade: 'Sahih',
        noteEn: 'Authentic sitting posture in final Tashahhud.',
        noteUr: 'آخری قعدے میں بیٹھنے کا مسنون طریقہ۔',
      },
      {
        book: 'Sahih Muslim',
        reference: '582',
        grade: 'Sahih',
        noteEn: 'Turning right and left for closing Salam.',
        noteUr: 'دائیں اور بائیں سلام پھیر کر نماز ختم کرنا۔',
      },
    ],
  },
  {
    id: 'eid-step-9-khutbah-completion',
    stepNumber: 9,
    sectionKey: 'eid-close',
    sectionEn: 'Khutbah & Occasion Completion',
    sectionUr: 'خطبہ عید اور واپسی',
    titleEn: 'Listen to the Post-Prayer Khutbah, Change Route & Celebrate Rightly',
    titleUr: 'نماز کے بعد خطبہ عید سننا، راستہ بدل کر واپس آنا اور عید کی تکمیل',
    summaryEn:
      'In authentic Sunnah order, the Eid Khutbah takes place strictly AFTER the 2 Rak‘ahs (unlike Jumu‘ah). Listen attentively if you stay, return home via a different road, and fulfill your Eid-ul-Fitr or Eid-ul-Adha Sunnahs.',
    summaryUr:
      'مسنون ترتیب کے مطابق عید کا خطبہ جمعہ کے برعکس ہمیشہ نماز کے **بعد** ہوتا ہے۔ توجہ سے خطبہ سنیں، واپسی پر راستہ تبدیل کریں، اور عید الفطر یا عید الاضحیٰ کی بقیہ سنتیں ادا کریں۔',
    whatToDoEn: [
      'Sit respectfully facing the Imam and listen to the post-prayer Eid Khutbah (listening is Sunnah Muakkadah; the Prophet ﷺ gave permission for those who had urgent travel/needs to leave after prayer, though staying for the Khutbah is far better).',
      'Greet fellow Muslims warmly (such as "Taqabbalallāhu minnā wa minkum" — reported from the Companions in sound narrations).',
      'Walk home from the Eidgah using a different route than the one you arrived on (Sahih al-Bukhari 986).',
      'Complete your specific Eid-ul-Fitr or Eid-ul-Adha deeds highlighted below.',
    ],
    whatToDoUr: [
      'امام کی طرف متوجہ ہو کر باادب بیٹھیں اور نماز کے بعد خطبہ سنیں (نبی ﷺ نے عید میں بیٹھ کر خطبہ سننے کا اختیار دیا، تاہم خطبہ سن کر جانا نہایت افضل ہے)۔',
      'مسلمان بھائیوں کو «تقبل اللہ منا ومنكم» (صحابہؓ سے ثابت شدہ مبارکباد) کہہ کر خوشی بانٹیں۔',
      'عیدگاہ سے گھر واپسی پر آنے والے راستے سے الگ دوسرا راستہ اختیار کریں (صحیح بخاری 986)۔',
      'ذیل میں دی گئی اپنی عید کے مطابق بقیہ مسنون ذمہ داریاں پوری کریں۔',
    ],
    eidOccasionNotes: {
      fitrTitleEn: 'Completing Eid-ul-Fitr After Prayer',
      fitrTitleUr: 'نماز کے بعد عید الفطر کی تکمیل',
      fitrPointsEn: [
        'Celebrate with gratitude, family meals, kinship visits (Silat ar-Rahim), and lawful joy after a month of fasting.',
        'Keep greetings respectful and avoid anything sinful or harmful to others.',
      ],
      fitrPointsUr: [
        'رمضان کے روزوں کی تکمیل پر اللہ کا شکر ادا کریں، اہلِ خانہ و رشتہ داروں سے ملیں (صلہ رحمی) اور حلال خوشی منائیں۔',
        'فضول خرچی اور گناہ کے کاموں سے بچتے ہوئے عید کی خوشی بانٹیں۔',
      ],
      adhaTitleEn: 'Completing Eid-ul-Adha After Prayer',
      adhaTitleUr: 'نماز کے بعد عید الاضحیٰ کی تکمیل',
      adhaPointsEn: [
        'Now perform your Qurbani/Udhiyah sacrifice humanely and promptly after the Eid prayer finishes (days of sacrifice run through sunset of 13th Dhul-Hijjah).',
        'Eat from your sacrifice, share generously with relatives, friends, and the needy (Al-Quran 22:28 & 22:36).',
        'Continue saying Takbeer-e-Tashreeq after every Fard prayer until Asr of 13th Dhul-Hijjah.',
      ],
      adhaPointsUr: [
        'اب نمازِ عید کے بعد خوش دلی اور احسان کے ساتھ قربانی کا فریضہ ادا کریں (قربانی کے ایام 10 سے 13 ذوالحجہ غروبِ آفتاب تک ہیں)۔',
        'قربانی کے گوشت میں سے خود کھائیں اور رشتہ داروں، دوستوں و مساکین میں تقسیم کریں (القرآن 22:28، 22:36)۔',
        '13 ذوالحجہ کی عصر تک ہر فرض نماز کے بعد تکبیراتِ تشریق جاری رکھیں۔',
      ],
    },
    postureChecklist: [
      {
        en: 'Khutbah is ALWAYS strictly AFTER the 2-Rak‘ah Eid prayer (never before)',
        ur: 'عید کا خطبہ ہمیشہ دو رکعت نماز کے **بعد** ہوتا ہے (پہلے نہیں)',
      },
      {
        en: 'Return home via a different street/route following the Prophetic Sunnah',
        ur: 'واپسی پر دوسرا راستہ اختیار کرنا مسنون عمل ہے',
      },
    ],
    animationId: 'eid_khutbah_listen',
    animationLabelEn: 'Seated Calmly Listening to Post-Prayer Eid Khutbah',
    animationLabelUr: 'نمازِ عید کے بعد پُرسکون بیٹھ کر خطبہ سننا',
    isPostSalah: true,
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '962',
        grade: 'Sahih',
        noteEn: 'Prophet ﷺ prayed the 2 Eid Rak‘ahs first, THEN delivered the Khutbah afterwards.',
        noteUr: 'نبی ﷺ نے پہلے عید کی دو رکعت نماز پڑھائی اور پھر خطبہ ارشاد فرمایا۔',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '986',
        grade: 'Sahih',
        noteEn: 'On the day of Eid, the Prophet ﷺ used to change his route when returning.',
        noteUr: 'نبی ﷺ عید کے دن واپسی میں راستہ تبدیل فرماتے تھے۔',
      },
      {
        book: 'Sunan Abi Dawud',
        reference: '1155',
        grade: 'Sahih',
        noteEn: 'After prayer, the Khutbah begins; whoever wishes to sit and listen may sit, and whoever needs to leave may depart.',
        noteUr: 'نماز کے بعد خطبہ ہے: جو سننے کے لیے بیٹھنا چاہے بیٹھے اور جسے ضرورت ہو وہ جا سکتا ہے۔',
      },
    ],
  },
];
