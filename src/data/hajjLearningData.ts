import type { ExtendedSalahStep } from './extraNamazTypes';

export const HAJJ_STEPS: ExtendedSalahStep[] = [
  {
    id: 'hajj-step-1-types-tamattu-qiran-ifrad',
    stepNumber: 1,
    sectionKey: 'hajj-types',
    sectionEn: 'Hajj · Three Forms & Overview',
    sectionUr: 'حج · اقسامِ حج اور بنیادی ترتیب',
    titleEn: 'Understand the 3 Valid Forms of Hajj (Tamattu, Qiran & Ifrad)',
    titleUr: 'حج کی تین اقسام (تمتع، قران اور افراد) کی صحیح پہچان',
    summaryEn:
      'Before crossing the Miqat in the months of Hajj (Shawwal, Dhul-Qa‘dah, Dhul-Hijjah), decide your valid Hajj type. The Prophet (ﷺ) encouraged pilgrims arriving without a sacrificial animal (Hadi) to choose Hajj al-Tamattu because it eases Ihram between Umrah and 8th Dhul-Hijjah.',
    summaryUr:
      'اشہرِ حج (شوال، ذوالقعدہ، ذوالحجہ) میں میقات سے پہلے اپنی نیت متعین کریں۔ جن حاجیوں کے ساتھ قربانی کا جانور (ہدی) نہ ہو، نبی کریم ﷺ نے ان کے لیے حجِ تمتع کو پسند فرمایا تاکہ عمرہ کے بعد ۸ ذوالحجہ تک احرام کی پابندیوں میں آسانی رہے۔',
    whatToDoEn: [
      'Hajj al-Tamattu (Recommended if no Hadi brought from home): Enter Umrah Ihram at Miqat ("Labbayka Umrah"), finish Umrah and exit Ihram completely, then re-enter Hajj Ihram from your Makkah residence on 8th Dhul-Hijjah. Requires Hadi sacrifice (Quran 2:196).',
      'Hajj al-Qiran: Enter Ihram for BOTH Umrah & Hajj together at Miqat ("Labbayka Umratan wa Hajjan"), and stay continuously in Ihram until 10th Dhul-Hijjah. Also requires Hadi sacrifice.',
      'Hajj al-Ifrad (common for Makkah residents or travelers wishing Hajj only): Enter Ihram for Hajj alone at Miqat ("Labbayka Hajjan"), staying in Ihram until 10th Dhul-Hijjah. Hadi sacrifice is optional (not obligatory).',
    ],
    whatToDoUr: [
      'حجِ تمتع (اکثر حجاج کے لیے آسان اور مسنون): میقات سے صرف عمرہ کا احرام باندھیں، عمرہ پورا کر کے بال کٹوا کر احرام کھول دیں، پھر ۸ ذوالحجہ کو مکہ ہی سے حج کا نیا احرام باندھیں۔ اس پر قربانی (ہدی) واجب ہے۔',
      'حجِ قران: میقات سے ایک ساتھ عمرہ و حج دونوں کا احرام باندھیں ("لَبَّيْكَ عُمْرَةً وَحَجًّا") اور ۱۰ ذوالحجہ تک احرام ہی میں رہیں۔ اس پر بھی ہدی واجب ہے۔',
      'حجِ افراد: میقات سے صرف حج کا احرام باندھیں ("لَبَّيْكَ حَجًّا") اور ۱۰ ذوالحجہ تک احرام میں رہیں؛ اس میں دمِ شکر (ہدی) واجب نہیں۔',
    ],
    postureChecklist: [
      { en: 'Chosen valid form: Tamattu, Qiran, or Ifrad', ur: 'اپنی حج کی قسم (تمتع، قران یا افراد) متعین کر لی' },
      { en: 'Understand whether Hadi sacrifice applies (Tamattu & Qiran)', ur: 'ہدی (قربانی) کے واجب ہونے کا فرق واضح ہے' },
    ],
    animationId: 'hajj_types_overview',
    animationLabelEn: 'Pilgrim in clean Ihram sheets facing Kaaba reviewing the 3 Sunnah Hajj paths',
    animationLabelUr: 'احرام میں کعبۃ اللہ کے سامنے حج کی تینوں مسنون اقسام کی ترتیب سمجھنے کا منظر',
    methodVariants: {
      headingEn: 'Verified Sunnah Comparison: Tamattu vs Qiran vs Ifrad',
      headingUr: 'حج کی تینوں اقسام کا مختصر و مستند تقابل',
      items: [
        {
          badge: 'Tamattu (Recommended)',
          titleEn: 'Umrah First → Exit Ihram → Re-enter Hajj Ihram on 8th',
          titleUr: 'پہلے عمرہ → احرام کھولنا → ۸ ذوالحجہ کو حج کا احرام',
          detailEn: 'Requires Hadi sacrifice on 10th (or fasting 3+7 days if unable, Quran 2:196). Performs a separate Sa‘i for Umrah AND a second Sa‘i for Hajj.',
          detailUr: '۱۰ ذوالحجہ کو ہدی (قربانی) واجب ہے (استطاعت نہ ہو تو ۳+۷ روزے)؛ عمرہ کی سعی الگ اور حج کی سعی الگ ہو گی۔',
          referenceEn: 'Sahih al-Bukhari 1564 · Muslim 2951 (Ref. 1218a)',
          grade: 'Sahih',
        },
        {
          badge: 'Qiran',
          titleEn: 'Combined Umrah & Hajj in One Continuous Ihram',
          titleUr: 'ایک ہی احرام میں عمرہ و حج دونوں اکٹھے',
          detailEn: 'Stays in Ihram from Miqat until 10th Dhul-Hijjah; performs Tawaf al-Qudum + Sa‘i upon arrival (one Sa‘i suffices for both). Requires Hadi sacrifice.',
          detailUr: 'میقات سے ۱۰ ذوالحجہ تک احرام میں رہتے ہیں؛ ایک ہی سعی دونوں کے لیے کافی ہے اور ہدی واجب ہے۔',
          referenceEn: 'Sahih Muslim 2911 (Ref. 1211/1216) · Quran 2:196',
          grade: 'Sahih',
        },
        {
          badge: 'Ifrad',
          titleEn: 'Hajj Only in One Continuous Ihram (No Hadi Required)',
          titleUr: 'صرف حج کا احرام (ہدی واجب نہیں)',
          detailEn: 'Stays in Ihram until 10th Dhul-Hijjah; performs Tawaf al-Qudum + single Sa‘i upon arrival or defers Sa‘i after Tawaf al-Ifadah. Hadi is optional.',
          detailUr: '۱۰ ذوالحجہ تک احرام جاری رہتا ہے، ایک ہی سعی ہوتی ہے اور ہدی واجب نہیں۔',
          referenceEn: 'Sahih Muslim 2911 (Ref. 1211/1216)',
          grade: 'Sahih',
        },
      ],
    },
    references: [
      { book: 'Quran', reference: '2:196', grade: 'Quran', noteEn: 'Tamattu rule & Hadi sacrifice (or 3 days in Hajj + 7 at home if unable)', noteUr: 'حجِ تمتع کا حکم اور ہدی کی قربانی (یا استطاعت نہ ہونے پر حج میں ۳ اور واپسی پر ۷ روزے)' },
      { book: 'Sahih Muslim', reference: '2911 (Ref. 1211/1216)', grade: 'Sahih', noteEn: 'Valid performance of Tamattu, Qiran, and Ifrad among the Companions', noteUr: 'صحابہ کرامؓ میں حجِ تمتع، قران اور افراد تینوں طریقوں کا درست و مسنون ثبوت' },
      { book: 'Sahih al-Bukhari', reference: '1568', grade: 'Sahih', noteEn: 'The Prophet (ﷺ) urged Companions without Hadi to make theirs Tamattu Umrah', noteUr: 'نبی کریم ﷺ نے جن صحابہ کے ساتھ ہدی نہ تھی انہیں عمرہ کر کے تمتع کرنے کی ترغیب دی' },
    ],
  },
  {
    id: 'hajj-step-2-tamattu-pre-umrah',
    stepNumber: 2,
    sectionKey: 'hajj-pre-umrah',
    sectionEn: 'Hajj · Pre-Hajj Arrival',
    sectionUr: 'حج · مکہ آمد (عمرہ / طوافِ قدوم)',
    titleEn: 'Complete Pre-Hajj Umrah (Tamattu) or Tawaf al-Qudum (Qiran/Ifrad)',
    titleUr: 'تمتع والوں کا عمرہ اور قران/افراد والوں کا طوافِ قدوم',
    summaryEn:
      'Before 8th Dhul-Hijjah, Tamattu pilgrims complete their Umrah (Ihram before Miqat, Tawaf, 2 Rak‘ahs, Safa-Marwah Sa‘i, and Qasr/shortening hair evenly) and live normally in Makkah until the 8th. Qiran/Ifrad pilgrims perform Tawaf al-Qudum + Sa‘i while staying in Ihram.',
    summaryUr:
      '۸ ذوالحجہ سے پہلے حجِ تمتع والے اپنا عمرہ (احرام، طواف، ۲ رکعت، صفا مروہ سعی اور پورے سر کا قصر) پورا کر کے حلال ہو جاتے ہیں؛ جبکہ قران و افراد والے طوافِ قدوم اور سعی کر کے احرام ہی میں رہتے ہیں۔',
    whatToDoEn: [
      'Tamattu Pilgrims: Complete all 20 steps of our Umrah guide upon reaching Makkah; shorten hair evenly (Qasr) rather than shaving bald so hair remains for Halq on 10th Dhul-Hijjah.',
      'Qiran & Ifrad Pilgrims: Upon reaching Makkah in Ihram, perform the 7-circuit arrival Tawaf (Tawaf al-Qudum) with Idtiba/Raml and your Hajj Sa‘i — then remain in Ihram without cutting hair or wearing stitched clothing.',
      'Between Umrah and 8th Dhul-Hijjah, keep worship sincere: pray in Masjid al-Haram, make extra voluntary Tawafs, and preserve strength for the 5 days of Hajj.',
    ],
    whatToDoUr: [
      'حجِ تمتع والے: مکہ پہنچ کر عمرہ مکمل کریں، بہتر ہے کہ سر منڈوانے (حلق) کے بجائے پورے سر کے بال چھوٹے کرائیں (قصر) تاکہ ۱۰ ذوالحجہ کو حلق کر سکیں۔',
      'حجِ قران اور افراد والے: مکہ پہنچ کر طوافِ قدوم (اضطباع و رمل کے ساتھ) اور حج کی سعی کر لیں، مگر بال نہ کٹوائیں اور احرام کی حالت برقرار رکھیں۔',
      '۸ ذوالحجہ تک مسجدِ حرام میں نمازوں، تلاوت اور نفلی طواف کا اہتمام کریں اور حج کے ۵ ایام کے لیے صحت محفوظ رکھیں۔',
    ],
    postureChecklist: [
      { en: 'Tamattu: Umrah + Qasr done cleanly, exited Ihram', ur: 'تمتع: عمرہ و قصر مکمل کر کے احرام کھول لیا' },
      { en: 'Qiran/Ifrad: Tawaf al-Qudum done, still in Ihram', ur: 'قران/افراد: طوافِ قدوم کر کے احرام برقرار رکھا' },
    ],
    animationId: 'hajj_tamattu_umrah',
    animationLabelEn: 'Arrival Tawaf around Kaaba before the 8th of Dhul-Hijjah',
    animationLabelUr: '۸ ذوالحجہ سے قبل کعبۃ اللہ کے گرد آمد کا طواف و تیاری',
    references: [
      { book: 'Sahih Muslim', reference: '2951 (Ref. 1218a)', grade: 'Sahih', noteEn: 'Prophetic arrival sequence in Makkah before departing to Mina on 8th Dhul-Hijjah', noteUr: '۸ ذوالحجہ کو منیٰ روانگی سے قبل مکہ مکرمہ میں آمد اور طواف کی مسنون ترتیب' },
      { book: 'Sahih al-Bukhari', reference: '1568', grade: 'Sahih', noteEn: 'Permissibility and virtue of exiting Ihram after Umrah in Tamattu', noteUr: 'حجِ تمتع میں عمرہ مکمل کرنے کے بعد احرام کھول کر حلال ہونے کا جواز و فضیلت' },
    ],
  },
  {
    id: 'hajj-step-3-8th-mina-ihram',
    stepNumber: 3,
    sectionKey: 'hajj-8th',
    sectionEn: 'Hajj · 8th Dhul-Hijjah (Yawm al-Tarwiyah)',
    sectionUr: 'حج · ۸ ذوالحجہ (یوم الترویہ · منیٰ)',
    titleEn: 'Enter Hajj Ihram (Tamattu), Proceed to Mina & Pray 5 Qasr Prayers',
    titleUr: '۸ ذوالحجہ: حج کا احرام باندھ کر منیٰ جانا اور ۵ قصر نمازیں',
    summaryEn:
      'On 8th Dhul-Hijjah morning (Yawm al-Tarwiyah), Tamattu pilgrims bathe, wear Ihram from their Makkah residence saying "Labbayka Hajjan" and Talbiyah. All pilgrims move to Mina and pray Zuhr, Asr, Maghrib, Isha, and 9th-morning Fajr each in its own time, shortening 4-Rak‘ah prayers to 2 (Qasr) WITHOUT combining.',
    summaryUr:
      '۸ ذوالحجہ کی صبح حجِ تمتع والے غسل کر کے مکہ میں اپنی قیام گاہ ہی سے حج کا احرام باندھیں اور "لَبَّيْكَ حَجًّا" کہہ کر تلبیہ شروع کریں۔ تمام حجاج منیٰ پہنچ کر ظہر، عصر، مغرب، عشاء اور ۹ تاریخ کی فجر اپنے اپنے وقت پر قصر (۴ کی جگہ ۲ رکعت، بغیر جمع کیے) ادا کریں۔',
    whatToDoEn: [
      'Tamattu Pilgrims ONLY: Take Ghusl, put on two clean white Ihram sheets, make Niyyah in your residence ("Labbayk Allahumma Hajjan"), and proclaim Talbiyah continuously. (Qiran/Ifrad pilgrims are ALREADY in Ihram.)',
      'Proceed to Mina before Zuhr. Spend the day and night of 8th Dhul-Hijjah inside your Mina tent in Talbiyah, Dhikr, and Quran.',
      'Pray Zuhr (2 Rak‘ahs), Asr (2 Rak‘ahs), Maghrib (3 Rak‘ahs), Isha (2 Rak‘ahs), and 9th Fajr (2 Rak‘ahs) separately at each appointed prayer time — shorten (Qasr) without combining!',
    ],
    whatToDoUr: [
      'صرف تمتع والے: مکہ میں اپنی رہائش گاہ ہی سے غسل کر کے دو چادریں پہنیں، "لَبَّيْكَ اللّٰهُمَّ حَجًّا" کی نیت کریں اور تلبیہ پکاریں (قران و افراد والے پہلے سے احرام میں ہیں)۔',
      'ظہر سے پہلے منیٰ پہنچ کر خیموں میں قیام کریں اور تلبیہ، ذکر اور تلاوت میں مصروف رہیں۔',
      'منیٰ میں ظہر (۲ رکعت)، عصر (۲)، مغرب (۳)، عشاء (۲) اور ۹ تاریخ کی فجر (۲) ہر نماز اپنے وقت پر قصر پڑھیں — منیٰ میں نمازیں جمع نہیں کی جاتیں۔',
    ],
    postureChecklist: [
      { en: 'Tamattu Hajj Ihram entered cleanly from Makkah residence', ur: 'تمتع والوں نے مکہ میں قیام گاہ سے حج کا احرام باندھا' },
      { en: '5 prayers in Mina shortened (Qasr) at separate times', ur: 'منیٰ میں پانچوں نمازیں الگ الگ وقت پر قصر ادا کیں' },
    ],
    animationId: 'hajj_8_mina_ihram',
    animationLabelEn: 'Muhrim standing calmly at white Mina tents praying Qasr Salah in Hajj Ihram',
    animationLabelUr: '۸ ذوالحجہ کو منیٰ کے سفید خیموں میں احرام کے ساتھ قصر نماز ادا کرنے کا منظر',
    supplicationCards: [
      {
        id: 'hajj-niyyah-labbayk',
        labelEn: '8th Dhul-Hijjah Hajj Ihram Declaration',
        labelUr: '۸ ذوالحجہ کو حج کے احرام کا اعلان',
        arabic: 'لَبَّيْكَ اللّٰهُمَّ حَجًّا',
        transliteration: 'Labbayk Allahumma Hajjan',
        translationEn: 'Here I am, O Allah, for Hajj.',
        translationUr: 'اے اللہ! میں حج کے لیے حاضر ہوں۔',
        reference: {
          book: 'Sahih Muslim',
          reference: '2951 (Ref. 1218a)',
          grade: 'Sahih',
        },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '1655', grade: 'Sahih', noteEn: 'Prophet (ﷺ) led Zuhr, Asr, Maghrib, Isha & Fajr in Mina on 8th–9th Dhul-Hijjah', noteUr: 'نبی کریم ﷺ نے ۸ اور ۹ ذوالحجہ کو منیٰ میں ظہر، عصر، مغرب، عشاء اور فجر کی نمازیں پڑھائیں' },
      { book: 'Sahih Muslim', reference: '2951 (Ref. 1218a)', grade: 'Sahih', noteEn: 'Entering Hajj Ihram on Yawm al-Tarwiyah and praying 5 prayers at Mina', noteUr: 'یوم الترویہ کو حج کا احرام باندھنا اور منیٰ میں پانچوں نمازیں ادا کرنا' },
      { book: 'Sahih al-Bukhari', reference: '1083', grade: 'Sahih', noteEn: 'Praying 2-Rak‘ah Qasr in Mina behind the Prophet (ﷺ)', noteUr: 'منیٰ میں نبی کریم ﷺ کے پیچھے ۲ رکعت قصر نماز ادا کرنے کا بیان' },
    ],
  },
  {
    id: 'hajj-step-4-9th-move-arafat',
    stepNumber: 4,
    sectionKey: 'hajj-9th-travel',
    sectionEn: 'Hajj · 9th Dhul-Hijjah Morning',
    sectionUr: 'حج · ۹ ذوالحجہ صبح (میدانِ عرفات روانگی)',
    titleEn: 'Depart Mina for Arafat After Sunrise on 9th Dhul-Hijjah',
    titleUr: '۹ ذوالحجہ طلوعِ آفتاب کے بعد منیٰ سے عرفات کی طرف روانگی',
    summaryEn:
      'After praying Fajr at Mina and AFTER sunrise on 9th Dhul-Hijjah, depart calmly for Arafat reciting Talbiyah and Takbeer aloud without rushing or quarreling — remembering the Prophet (ﷺ) taught: "Al-Hajju Arafah".',
    summaryUr:
      '۹ ذوالحجہ کو منیٰ میں فجر پڑھ کر سورج نکلنے کے بعد تلبیہ اور تکبیر پکارتے ہوئے اطمینان سے عرفات کی جانب روانہ ہوں؛ یاد رہے نبی کریم ﷺ نے فرمایا: "اَلْحَجُّ عَرَفَةُ" (عرفات کا وقوف ہی حج ہے)۔',
    whatToDoEn: [
      'Pray Fajr at Mina and wait until the sun has risen (even if buses depart earlier via logistics, remain in Talbiyah and Dhikr).',
      'Proceed peacefully toward the plain of Arafat reciting Talbiyah ("Labbayk Allahumma labbayk...") and "Allahu Akbar".',
      'CRITICAL: Verify carefully with GPS/signs that your camp/halting spot is STRICTLY INSIDE the borders of Arafat — NOT inside Wadi Uranah!',
    ],
    whatToDoUr: [
      '۹ تاریخ کی فجر منیٰ میں ادا کر کے طلوعِ آفتاب کے بعد تلبیہ و تکبیر کہتے ہوئے عرفات روانہ ہوں۔',
      'سفر میں ہجوم کے اندر صبر و سکون رکھیں اور زبان کو اللہ کے ذکر سے تر رکھیں۔',
      'انتہائی اہم: یقینی بنائیں کہ آپ کا خیمہ یا قیام حدودِ عرفات کے اندر ہے — وادیِ عرنہ حدودِ عرفات سے باہر ہے۔',
    ],
    postureChecklist: [
      { en: 'Continued Talbiyah & Takbeer toward Arafat', ur: 'عرفات کی طرف سفر میں تلبیہ اور تکبیر جاری رکھی' },
      { en: 'Confirmed camp is strictly INSIDE Arafat boundary', ur: 'حدودِ عرفات کے اندر موجودگی کی تصدیق کی' },
    ],
    animationId: 'hajj_9_to_arafat',
    animationLabelEn: 'Pilgrim walking calmly reciting Talbiyah toward the sunlit plain of Arafat',
    animationLabelUr: '۹ ذوالحجہ کی صبح تلبیہ پڑھتے ہوئے میدانِ عرفات کی طرف روانگی کا منظر',
    references: [
      { book: 'Sahih al-Bukhari', reference: '1655', grade: 'Sahih', noteEn: 'Departed from Mina to Arafat after sunrise reciting Talbiyah and Takbeer', noteUr: 'طلوعِ آفتاب کے بعد تلبیہ اور تکبیر کہتے ہوئے منیٰ سے عرفات کی طرف روانگی' },
      { book: 'Sunan Abi Dawud', reference: '1949', grade: 'Sahih', noteEn: '"Al-Hajju Arafah" — Hajj stands upon being present in Arafat (also Tirmidhi 889 Sahih)', noteUr: 'وقوفِ عرفات ہی حج کا بنیادی رکن ہے (ترمذی ۸۸۹ میں بھی صحیح روایت ہے)' },
      { book: 'Sahih Muslim', reference: '2951 (Ref. 1218a)', grade: 'Sahih', noteEn: 'Staying strictly outside Wadi Uranah within the Arafat borders', noteUr: 'وادیِ عرنہ سے باہر رہتے ہوئے حدودِ عرفات کے اندر قیام کرنا' },
    ],
  },
  {
    id: 'hajj-step-5-9th-namirah-zuhr-asr',
    stepNumber: 5,
    sectionKey: 'hajj-9th-prayers',
    sectionEn: 'Hajj · 9th Noon Prayers',
    sectionUr: 'حج · عرفات میں ظہر و عصر جمع و قصر',
    titleEn: 'Listen to Arafah Khutbah & Pray Combined Qasr Zuhr + Asr',
    titleUr: 'خطبۂ عرفہ سننا اور ظہر و عصر کو جمع و قصر ادا کرنا',
    summaryEn:
      'At midday (Zawal), listen attentively to the Masjid Namirah Khutbah, then perform ONE Adhan and TWO Iqamahs to pray Zuhr (2 Rak‘ahs) and Asr (2 Rak‘ahs) COMBINED together early at Zuhr time (Jam‘ Taqdim & Qasr), leaving the entire afternoon free for unbroken Dua.',
    summaryUr:
      'زوال کے بعد مسجدِ نمرہ کا خطبہ سنیں، پھر ظہر کے وقت ہی ایک اذان اور دو الگ اقامتوں کے ساتھ ظہر (۲ رکعت) اور عصر (۲ رکعت) جمعِ تقدیم و قصر کے ساتھ ادا کریں تاکہ پورا دوپہر دعا و استغفار کے لیے فارغ رہے۔',
    whatToDoEn: [
      'If camped outside Masjid Namirah (inside Arafat), hear or follow the Khutbah sermon when available.',
      'At Zuhr time, pray 2 Rak‘ahs of Zuhr + immediately after Salam pray 2 Rak‘ahs of Asr (with 1 Adhan & 2 Iqamahs, NO Sunnah Nafl between them).',
      'Do NOT delay until Asr time — praying both shortened together at Zuhr gives uninterrupted time for Wuquf until sunset!',
    ],
    whatToDoUr: [
      'زوال کے وقت خطبۂ حج توجہ سے سنیں۔',
      'پھر ظہر کے وقت ۱ اذان اور ۲ اقامتوں کے ساتھ ۲ رکعت ظہر اور فوراً بعد ۲ رکعت عصر (بغیر کسی نفل کے) جمع و قصر ادا کریں۔',
      'اس طرح عصر کا پورا وقت بغیر کسی تعطل کے وقوفِ عرفہ اور دعاؤں کے لیے وقف ہو جاتا ہے۔',
    ],
    postureChecklist: [
      { en: 'Prayed 2+2 combined Qasr Zuhr & Asr at Zuhr time', ur: 'ظہر کے وقت ۲+۲ رکعت ظہر و عصر جمع و قصر ادا کیں' },
      { en: 'Zero Nafl prayers prayed between Zuhr & Asr', ur: 'ظہر و عصر کے درمیان کوئی نفل نماز نہیں پڑھی' },
    ],
    animationId: 'hajj_9_namirah_prayers',
    animationLabelEn: 'Worshipper bowing & praying combined Qasr Zuhr + Asr on the Arafat plain',
    animationLabelUr: 'میدانِ عرفات میں ظہر اور عصر جمع و قصر ادا کرنے کا منظر',
    references: [
      {
        book: 'Sahih Muslim',
        reference: '2951 (Ref. 1218a)',
        grade: 'Sahih',
        noteEn: 'One Adhan & two Iqamahs: 2 Rak‘ahs Zuhr then 2 Rak‘ahs Asr with nothing prayed between them at Namirah',
        noteUr: 'میدانِ عرفات میں ۱ اذان اور ۲ اقامتوں سے ۲+۲ رکعت ظہر و عصر بغیر نفل کے',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '1662',
        grade: 'Sahih',
        noteEn: 'Ibn Umar (RA) confirmed praying Zuhr and Asr combined together at Arafat',
        noteUr: 'عرفات میں ظہر اور عصر جمع کر کے پڑھنے کا ثبوت',
      },
    ],
  },
  {
    id: 'hajj-step-6-9th-wuquf-arafat',
    stepNumber: 6,
    sectionKey: 'hajj-9th-wuquf',
    sectionEn: 'Hajj · Wuquf-e-Arafat (Greatest Pillar)',
    sectionUr: 'حج · وقوفِ عرفات (حج کا رکنِ اعظم)',
    titleEn: 'Stand Inside Arafat Facing Qiblah in Heartfelt Dua Until Sunset',
    titleUr: 'میدانِ عرفات میں قبلہ رخ ہو کر غروبِ آفتاب تک دعا و مناجات',
    summaryEn:
      'Wuquf-e-Arafat is the supreme pinnacle of Hajj! Do NOT fast on Arafah if standing as a Hajj pilgrim (follow the Prophet ﷺ who drank milk so he had full energy for Dua). Spend all hours until Maghrib facing Qiblah — NOT facing Jabal al-Rahmah unless Qiblah lies that way — repeating "La ilaha illAllahu wahdahu..." and begging Allah’s mercy.',
    summaryUr:
      'وقوفِ عرفات حج کا سب سے بڑا رکن ہے! حاجی کو ۹ ذوالحجہ کا روزہ نہیں رکھنا چاہیے تاکہ پوری توانائی سے غروبِ آفتاب تک دعائیں مانگ سکے۔ جبلِ رحمت کی طرف نہیں بلکہ قبلہ (کعبہ) کی طرف رخ کر کے ہاتھ اٹھائیں اور کثرت سے دعا و تہلیل پڑھیں۔',
    whatToDoEn: [
      'Ensure your feet stay STRICTLY INSIDE Arafat borders from Zuhr until sunset (avoid Wadi Uranah).',
      'Face the QIBLAH (Makkah direction) — NOT climbing or facing Jabal al-Rahmah if it turns your back to Qiblah!',
      'Raise your palms humbly above chest/shoulder height, shed tears in repentance, recite the special Day of Arafah Dhikr ("La ilaha illAllahu wahdahu..."), and ask for pardon, Jannah, family, and the entire Ummah.',
      'Do NOT fast on 9th Dhul-Hijjah while you are a pilgrim standing in Arafat (fasting on Yawm al-Arafah is Sunnah for non-pilgrims back home, Bukhari 1658 / 1988).',
    ],
    whatToDoUr: [
      'غروبِ آفتاب تک حدودِ عرفات کے اندر قیام لازم ہے (سواری یا خیمے کی قید نہیں، بس حدودِ عرفات میں ہوں)۔',
      'جبلِ رحمت پر چڑھنے یا اس کی طرف رخ کرنے کے بجائے کعبۃ اللہ (قبلہ) کی سمت رخ کر کے ہاتھ اٹھائیں۔',
      'بغیر روزہ رکھے پوری توانائی سے نبی کریم ﷺ کا بتایا ہوا بہترین کلمہ "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ..." اور رو رو کر اپنی اور پوری امت کی بخشش کی دعا مانگیں۔',
      'عرفات میں ۹ ذوالحجہ کا روزہ نہ رکھیں (یہ روزہ غیر حاجیوں کے لیے سنت ہے، حاجی کے لیے روزہ چھوڑنا سنت ہے)۔',
    ],
    postureChecklist: [
      { en: 'Facing Qiblah (NOT Jabal al-Rahmah)', ur: 'جبلِ رحمت کے بجائے قبلہ (کعبہ) کی طرف رخ کیا' },
      { en: 'Remaining inside Arafat continuously until sunset', ur: 'سورج غروب ہونے تک حدودِ عرفات میں قیام کیا' },
      { en: 'Pilgrim stays hydrated (no fast on Arafah for pilgrims)', ur: 'دعا کی طاقت کے لیے حاجی نے عرفہ کا روزہ نہیں رکھا' },
    ],
    animationId: 'hajj_9_wuquf_arafat',
    animationLabelEn: 'Pilgrim in Ihram standing facing Qiblah at Arafat with palms raised high in earnest Dua',
    animationLabelUr: 'میدانِ عرفات میں قبلہ رخ دونوں ہاتھ بلند کر کے عاجزی سے وقوف و دعا کا منظر',
    supplicationCards: [
      {
        id: 'hajj-arafah-best-dhikr',
        labelEn: 'The Best Supplication on the Day of Arafah',
        labelUr: 'عرفات کے دن کا سب سے بہترین کلمہ و ذکر',
        arabic:
          'لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ',
        transliteration:
          'La ilaha illAllahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa ‘ala kulli shay’in qadir',
        translationEn:
          'None has the right to be worshipped except Allah alone without any partner; to Him belongs all sovereignty and praise, and He has power over all things.',
        translationUr:
          'اللہ کے سوا کوئی معبودِ برحق نہیں، وہ اکیلا ہے اس کا کوئی شریک نہیں، اسی کی بادشاہی اور اسی کی حمد ہے اور وہ ہر چیز پر قادر ہے۔',
        reference: {
          book: 'Jami at-Tirmidhi',
          reference: '3585',
          grade: 'Hasan',
          noteEn: '"The best supplication is the supplication on the Day of Arafah, and the best thing I and the Prophets before me said is..."',
          noteUr: 'سب سے بہترین دعا عرفہ کے دن کی دعا ہے',
        },
      },
    ],
    references: [
      {
        book: 'Sahih Muslim',
        reference: '3288 (Ref. 1348)',
        grade: 'Sahih',
        noteEn: 'There is no day on which Allah frees more servants from the Fire than the Day of Arafah',
        noteUr: 'عرفہ کے دن سب سے زیادہ بندوں کو جہنم سے آزادی عطا کی جاتی ہے',
      },
      { book: 'Sahih al-Bukhari', reference: '1658', grade: 'Sahih', noteEn: 'Prophet (ﷺ) drank milk publicly at Arafat proving pilgrims do not fast on 9th Dhul-Hijjah', noteUr: 'نبی کریم ﷺ نے عرفات میں دودھ نوش فرمایا جس سے ثابت ہوا کہ حاجی ۹ ذوالحجہ کا روزہ نہ رکھے' },
      { book: 'Jami at-Tirmidhi', reference: '3585', grade: 'Hasan', noteEn: 'Best Dhikr on the Day of Arafah', noteUr: 'یومِ عرفہ کا سب سے افضل ذکر اور کلمۂ توحید' },
    ],
  },
  {
    id: 'hajj-step-7-9th-depart-sunset',
    stepNumber: 7,
    sectionKey: 'hajj-9th-depart',
    sectionEn: 'Hajj · Sunset Departure',
    sectionUr: 'حج · غروبِ آفتاب کے بعد مزدلفہ روانگی',
    titleEn: 'Depart Arafat ONLY After Sunset — Delay Maghrib Until Muzdalifah!',
    titleUr: 'غروبِ آفتاب کے بعد عرفات سے روانگی اور مغرب مزدلفہ جا کر پڑھنا',
    summaryEn:
      'Wait in Arafat until the disk of the sun completely sets! Do NOT pray Maghrib inside Arafat or along the road — walk/ride calmly toward Muzdalifah reciting Talbiyah and Quran 2:199, keeping patience despite traffic ("As-Sakinah!").',
    summaryUr:
      'سورج مکمل غروب ہونے کے بعد ہی عرفات سے نکلیں! راستے میں یا عرفات میں مغرب نہ پڑھیں بلکہ سکون و وقار ("اَلسَّكِيْنَةَ") کے ساتھ مزدلفہ پہنچ کر ہی مغرب اور عشاء اکٹھی پڑھیں۔',
    whatToDoEn: [
      'Confirm the sun has set completely before exiting Arafat bounds (leaving before sunset violates the Sunnah time).',
      'Move calmly toward Muzdalifah reciting Talbiyah and "Astaghfirullah" without honking, pushing, or anger ("O people, maintain calmness!").',
      'Do NOT stop halfway to pray Maghrib; both Maghrib & Isha are combined and prayed upon arrival at Muzdalifah (Jam‘ Ta’khir).',
    ],
    whatToDoUr: [
      'یقینی بنائیں کہ سورج مکمل غروب ہو گیا ہے، تب عرفات سے روانہ ہوں (غروب سے پہلے نکلنا جائز نہیں)۔',
      'راستے میں بے صبری یا دھکم پیل کے بجائے تلبیہ اور استغفار پڑھتے ہوئے اطمینان سے مزدلفہ جائیں۔',
      'راستے میں مغرب کی نماز نہ پڑھیں، بلکہ مزدلفہ پہنچ کر ہی مغرب اور عشاء جمعِ تاخیر سے ادا کریں۔',
    ],
    postureChecklist: [
      { en: 'Exited Arafat strictly AFTER complete sunset', ur: 'سورج مکمل غروب ہونے کے بعد عرفات سے نکلے' },
      { en: 'Maghrib deferred for Muzdalifah arrival', ur: 'مغرب کی نماز مزدلفہ پہنچنے تک مؤخر رکھی' },
    ],
    animationId: 'hajj_9_depart_arafat',
    animationLabelEn: 'Calm dusk departure from Arafat heading steadily toward Muzdalifah',
    animationLabelUr: 'غروبِ آفتاب کے بعد وقار و سکون سے عرفات سے مزدلفہ روانگی کا منظر',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1671',
        grade: 'Sahih',
        noteEn: '"Calmness, O people!" — Prophet (ﷺ) proceeded peacefully after sunset toward Muzdalifah',
        noteUr: 'اے لوگو سکون اختیار کرو — نبی کریم ﷺ غروب کے بعد اطمینان سے مزدلفہ روانہ ہوئے',
      },
      { book: 'Quran', reference: '2:199', grade: 'Quran', noteEn: 'Pour forth from where the people pour forth and seek Allah’s forgiveness', noteUr: 'عرفات سے اسی طرح لوٹو جہاں سے لوگ لوٹتے ہیں اور اللہ سے مغفرت طلب کرو' },
    ],
  },
  {
    id: 'hajj-step-8-muzdalifah-night-mashar',
    stepNumber: 8,
    sectionKey: 'hajj-muzdalifah',
    sectionEn: 'Hajj · Muzdalifah Night',
    sectionUr: 'حج · شبِ مزدلفہ اور مشعرِ حرام',
    titleEn: 'Combine Maghrib+Isha, Sleep Under Open Sky, Pray Early Fajr & Pick Pebbles',
    titleUr: 'مزدلفہ میں مغرب و عشاء جمع، کھلے آسمان تلے آرام، فجر اور کنکریاں چننا',
    summaryEn:
      'Upon reaching Muzdalifah, IMMEDIATELY combine Maghrib (3) + Isha (2 Qasr) with 1 Adhan and 2 Iqamahs, then rest/sleep until Fajr (weak/elderly/women may leave late night after moonset). Pray early Fajr at dawn, stand facing Qiblah at Mash‘ar al-Haram in long Dua until bright morning, and collect 7 (or up to 70) chickpea-sized pebbles.',
    summaryUr:
      'مزدلفہ پہنچ کر سب سے پہلے ۱ اذان اور ۲ اقامتوں سے مغرب (۳) اور عشاء قصر (۲) ادا کریں، پھر فجر تک آرام کریں (کمزور، بیمار اور خواتین آدھی رات کے بعد منیٰ جا سکتے ہیں)۔ فجر اول وقت میں پڑھ کر مشعرِ حرام پر روشنی پھیلنے تک قبلہ رخ دعا کریں اور چنے کے برابر ۷ (یا ۷۰) کنکریاں چن لیں۔',
    whatToDoEn: [
      'As soon as you enter Muzdalifah, pray Maghrib (3 Rak‘ahs) + Isha (2 Rak‘ahs Qasr) together with 1 Adhan and 2 Iqamahs (leave out Witr or pray only Witr if preferred after rest, no extra Nafl between them).',
      'Sleep cleanly through the night so you have full stamina for the busiest 10th day. (Elderly, women, and caretakers may depart after the moon disappears in the final third of the night.)',
      'Pray Fajr right as dawn breaks, face Qiblah near Mash‘ar al-Haram (Quran 2:198), and glorify & supplicate Allah until bright morning before moving to Mina.',
      'Pick 7 small pebbles (~chickpea/hazelnut size — NEVER huge stones!) cleanly from the ground at Muzdalifah (or Mina); no special washing of pebbles is needed.',
    ],
    whatToDoUr: [
      'مزدلفہ پہنچتے ہی ۱ اذان اور ۲ اقامتوں سے ۳ رکعت مغرب اور ۲ رکعت عشاء قصر (بغیر درمیان میں کسی نفل کے) اکٹھی پڑھیں۔',
      'پھر فجر تک نیند اور آرام کریں تاکہ ۱۰ ذوالحجہ کے بڑے اعمال کی طاقت رہے (البتہ خواتین، بزرگ اور معذور افراد آدھی رات کے بعد منیٰ جا سکتے ہیں)۔',
      'اول وقت میں فجر پڑھ کر مشعرِ حرام کے پاس قبلہ رخ ہو کر خوب روشن ہونے تک ذکر و دعا کریں۔',
      'مزدلفہ یا منیٰ سے چنے یا چھوٹے بادام کے برابر ۷ (یا مجموعی ۷۰) کنکریاں چن لیں — کنکریوں کو دھونا ضروری نہیں۔',
    ],
    postureChecklist: [
      { en: 'Maghrib (3) + Isha Qasr (2) prayed upon arrival', ur: 'مزدلفہ پہنچتے ہی مغرب (۳) اور عشاء قصر (۲) ادا کی' },
      { en: 'Early Fajr + morning Dua until bright daylight', ur: 'فجر اول وقت اور روشنی تک قبلہ رخ دعا کی' },
      { en: 'Pebbles strictly small chickpea-size (no big rocks)', ur: 'کنکریاں صرف چنے کے برابر چھوٹی چنیں' },
    ],
    animationId: 'hajj_muzdalifah_night',
    animationLabelEn: 'Evening Muzdalifah station: praying combined night Salah & gathering small pebbles calmly',
    animationLabelUr: 'مزدلفہ کی شب میں نمازِ عشاء کے بعد آرام اور صبح کی کنکریاں چننے کا منظر',
    supplicationCards: [
      {
        id: 'hajj-quran-2-198',
        labelEn: 'Quranic Command at Mash‘ar al-Haram (Muzdalifah)',
        labelUr: 'مزدلفہ (مشعرِ حرام) میں ذکر کا قرآنی حکم',
        arabic: 'فَاِذَآ اَفَضۡتُمۡ مِّنۡ عَرَفٰتٍ فَاذۡکُرُوا اللّٰهَ عِنۡدَ الۡمَشۡعَرِ الۡحَـرَامِ',
        transliteration: 'Fa’idha afadtum min ‘Arafatin fadhkurullaha ‘indal-Mash‘aril-Haram',
        translationEn:
          'When you depart from Arafat, remember Allah at al-Mash‘ar al-Haram.',
        translationUr: 'پھر جب تم عرفات سے لوٹو تو مشعرِ حرام (مزدلفہ) کے پاس اللہ کا ذکر کرو۔',
        reference: {
          book: 'Quran',
          reference: '2:198',
          grade: 'Quran',
        },
      },
    ],
    references: [
      { book: 'Sahih al-Bukhari', reference: '1674', grade: 'Sahih', noteEn: 'Combining Maghrib & Isha at Muzdalifah with 1 Adhan and 2 Iqamahs', noteUr: 'مزدلفہ میں ۱ اذان اور ۲ اقامتوں کے ساتھ مغرب اور عشاء جمع کر کے پڑھنا' },
      { book: 'Sahih al-Bukhari', reference: '1679', grade: 'Sahih', noteEn: 'Permission for weak & women to depart Muzdalifah late at night', noteUr: 'کمزوروں اور خواتین کو رات کے آخری حصے میں مزدلفہ سے منیٰ جانے کی رخصت' },
      { book: 'Sahih al-Bukhari', reference: '1680', grade: 'Sahih', noteEn: 'Early Fajr & standing at Mash‘ar al-Haram before departing for Mina', noteUr: 'فجر اول وقت میں ادا کر کے منیٰ روانگی سے پہلے مشعرِ حرام پر وقوف و دعا' },
      { book: 'Sahih Muslim', reference: '2951 (Ref. 1218a)', grade: 'Sahih', noteEn: 'Prophetic sleep through night & early dawn Dhikr at Muzdalifah', noteUr: 'مزدلفہ میں رات کو آرام فرمانا اور صبح صادق کے وقت دعا و ذکر میں مشغول رہنا' },
    ],
  },
  {
    id: 'hajj-step-9-10th-rami-aqabah',
    stepNumber: 9,
    sectionKey: 'hajj-10th-rami',
    sectionEn: 'Hajj · 10th Dhul-Hijjah (Yawm al-Nahr)',
    sectionUr: 'حج · ۱۰ ذوالحجہ — رمی جمرہ عقبہ (بڑا شیطان)',
    titleEn: 'Throw 7 Pebbles ONE by ONE at Jamrat al-Aqabah & Stop Talbiyah',
    titleUr: 'بڑے جمرہ (عقبہ) پر ایک ایک کر کے ۷ کنکریاں مارنا اور تلبیہ بند کرنا',
    summaryEn:
      'On 10th Dhul-Hijjah (Eid morning), move to Jamrat al-Aqabah (the largest pillar closest to Makkah). Stop reciting Talbiyah upon beginning Rami. Throw 7 small pebbles INDIVIDUALLY (never all 7 together!), saying "Allahu Akbar" with each throw into the basin, and leave immediately WITHOUT pausing for Dua.',
    summaryUr:
      '۱۰ ذوالحجہ کی صبح منیٰ میں سب سے بڑے جمرہ (جمرہ عقبہ) پر پہنچ کر تلبیہ بند کر دیں۔ پھر ۷ چھوٹی کنکریاں ایک ایک کر کے الگ الگ حوض کے اندر ماریں، ہر کنکری پر "اَللّٰهُ أَكْبَرُ" کہیں اور یہاں دعا کے لیے رکے بغیر فوراً آگے بڑھ جائیں۔',
    whatToDoEn: [
      'Stop reciting Talbiyah right as you cast the first pebble at Jamrat al-Aqabah (Bukhari 1544).',
      'Stand facing the elliptical wall/basin (keeping Makkah to your left and Mina to your right if possible), then cast ONE pebble at a time — 7 distinct throws — saying "Allahu Akbar" each time.',
      'Ensure each pebble drops cleanly into the sunken basin (hitting the column directly is NOT required so long as it lands inside the basin).',
      'Do NOT stop at Jamrat al-Aqabah to make Dua; move smoothly forward toward your Qurbani/Halq area. And NEVER curse, scream, or throw shoes!',
    ],
    whatToDoUr: [
      'جمرہ عقبہ (بڑے جمرے) پر پہلی کنکری مارتے ہی تلبیہ بند کر دیں۔',
      'ہاتھ میں تمام ۷ کنکریاں لے کر ایک ساتھ ہرگز نہ پھینکیں — بلکہ ایک ایک کر کے الگ الگ ۷ کنکریاں حوض میں ڈالیں اور ہر بار "اَللّٰهُ أَكْبَرُ" کہیں۔',
      'کنکری کا دیوار سے ٹکرانا ضروری نہیں، بس حوض کے اندر گرنی چاہیے۔',
      'بڑے جمرے کے بعد دعا کے لیے نہ ٹھہریں، اور جوتے چپل پھینکنے یا گالی گلوچ سے سختی سے پرہیز کریں۔',
    ],
    postureChecklist: [
      { en: '7 pebbles thrown INDIVIDUALLY (one by one)', ur: 'ساتوں کنکریاں ایک ایک کر کے الگ پھینکیں' },
      { en: 'Said Allahu Akbar on each pebble + stopped Talbiyah', ur: 'ہر کنکری پر اللہ اکبر کہا اور تلبیہ بند کیا' },
      { en: 'Did NOT pause after Jamrat al-Aqabah for Dua', ur: 'جمرہ عقبہ کے بعد دعا کے لیے نہیں رکے' },
    ],
    animationId: 'hajj_10_rami_aqabah',
    animationLabelEn: 'Muhrim casting one small pebble gracefully into the Jamarat basin saying Allahu Akbar',
    animationLabelUr: 'جمرہ عقبہ کے حوض میں ایک ایک کنکری اللہ اکبر کہتے ہوئے مارنے کا منظر',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1748',
        grade: 'Sahih',
        noteEn: 'Positioned Kaaba on left & Mina on right, threw 7 pebbles saying Allahu Akbar with each pebble',
        noteUr: 'ہر کنکری پھینکتے وقت اللہ اکبر کہنے کا مسنون طریقہ',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '1751',
        grade: 'Sahih',
        noteEn: 'Paused for long Dua after Small & Middle Jamarat on 11–13th, NEVER after Jamrat al-Aqabah',
        noteUr: 'جمرہ عقبہ (بڑے جمرے) کے بعد دعا کے لیے نہ ٹھہرنے کا بیان',
      },
      {
        book: 'Sahih Muslim',
        reference: '3140 (Ref. 1299a)',
        grade: 'Sahih',
        noteEn: 'Throwing pebbles size of al-Khadhf (chickpea/broad-bean) & avoiding large stones',
        noteUr: 'چھوٹی کنکریاں مارنے اور بڑے پتھروں سے ممانعت',
      },
    ],
    cautionEn: 'Throwing all 7 pebbles in a single fistful counts as ONLY ONE throw! Always throw 7 separate times, one pebble per throw.',
    cautionUr: 'مٹھی بھر کر ساتوں کنکریاں ایک ساتھ پھینکنے سے صرف ۱ کنکری شمار ہوتی ہے؛ لازماً ۷ بار الگ الگ ایک ایک کنکری پھینکیں۔',
  },
  {
    id: 'hajj-step-10-10th-qurbani-hadi',
    stepNumber: 10,
    sectionKey: 'hajj-10th-hadi',
    sectionEn: 'Hajj · 10th Dhul-Hijjah (Qurbani / Hadi)',
    sectionUr: 'حج · ۱۰ ذوالحجہ — ہدی (قربانی)',
    titleEn: 'Offer or Confirm Hadi Sacrifice (Obligatory for Tamattu & Qiran)',
    titleUr: 'دمِ شکر / ہدی کی قربانی (تمتع و قران والوں پر واجب)',
    summaryEn:
      'On 10th Dhul-Hijjah after Rami, pilgrims performing Tamattu or Qiran must offer their sacrificial Hadi (one sheep/goat per person, or 1/7th share of a camel/cow — authorized bank/Adahi vouchers are completely valid). If someone genuinely cannot afford Hadi, they fast 3 days during Hajj + 7 days back home (Quran 2:196).',
    summaryUr:
      '۱۰ ذوالحجہ کو رمی کے بعد تمتع اور قران والے حجاج اپنی قربانی (ہدی) پیش کریں (ایک بکری/دنبہ یا بڑے جانور میں ساتواں حصہ؛ مستند سرکاری/اداہی واؤچر کے ذریعے بھی ادائیگی درست ہے)۔ اگر استطاعت نہ ہو تو ۳ روزے ایامِ حج میں اور ۷ گھر واپسی پر رکھیں۔',
    whatToDoEn: [
      'Confirm your Hadi slaughter (personally at authorized slaughterhouses or via verified Adahi/official bank sacrifice receipt) if you are doing Tamattu or Qiran.',
      'Reordering note (Bukhari 1736 & Muslim 3161): The Sunnah order on 10th Dhul-Hijjah is (1) Rami → (2) Qurbani → (3) Halq/Qasr → (4) Tawaf al-Ifadah, yet if anyone performs them out of order ("I shaved before sacrificing", etc.), the Prophet (ﷺ) explicitly said: "Do it, there is no harm!"',
      'Ifrad pilgrims (and local Makkah residents) do not owe an obligatory Hadi sacrifice.',
    ],
    whatToDoUr: [
      'تمتع اور قران والے حجاج اپنی ہدی کی قربانی مکمل کریں یا مستند سرکاری واؤچر کے ذبح ہونے کی تصدیق کر لیں (حجِ افراد پر ہدی واجب نہیں)۔',
      'ترتیب میں آسانی (بخاری ۱۷۳۶، مسلم ۳۱۶۱): ۱۰ تاریخ کی مسنون ترتیب (۱) رمی → (۲) قربانی → (۳) حلق/قصر → (۴) طوافِ افاضہ ہے؛ لیکن اگر کسی نے آگے پیچھے کر لیا تو نبی کریم ﷺ نے فرمایا: "کوئی حرج نہیں، کر لو"۔',
      'اگر کوئی ہدی کی استطاعت نہ رکھتا ہو تو قرآن (۲:۱۹۶) کے مطابق ۳ روزے حج کے دنوں میں اور ۷ گھر لوٹ کر رکھے۔',
    ],
    postureChecklist: [
      { en: 'Confirmed Hadi (Tamattu/Qiran) or noted 3+7 fasting fallback', ur: 'تمتع/قران کی قربانی (یا استطاعت نہ ہونے پر ۳+۷ روزوں) کا حکم واضح ہے' },
      { en: 'Aware of prophetic flexibility in 10th-day sequence', ur: '۱۰ ذوالحجہ کے اعمال کی ترتیب میں شرعی آسانی سے واقف' },
    ],
    animationId: 'hajj_10_qurbani_hadi',
    animationLabelEn: 'Pilgrim calmly reciting Bismillahi Allahu Akbar in gratitude on the Day of Sacrifice',
    animationLabelUr: 'یوم النحر (۱۰ ذوالحجہ) پر قربانیِ ہدی کی تکمیل و تشکر کی کیفیت',
    references: [
      { book: 'Quran', reference: '2:196', grade: 'Quran', noteEn: 'Hadi sacrifice obligation for Tamattu & fallback 3+7 fasting', noteUr: 'تمتع پر ہدی واجب ہونے اور استطاعت نہ ہونے پر ۳+۷ روزوں کا قرآنی حکم' },
      { book: 'Sahih al-Bukhari', reference: '1736', grade: 'Sahih', noteEn: '"Do it, there is no harm" when asked about reordering Rami, Hadi, Halq & Tawaf', noteUr: 'رمی، قربانی، حلق اور طواف کی ترتیب آگے پیچھے ہونے پر نبی کریم ﷺ نے فرمایا: کوئی حرج نہیں، کر لو' },
      { book: 'Sahih Muslim', reference: '3161 (Ref. 1306)', grade: 'Sahih', noteEn: 'Repeated Prophetic assurance of "La haraj" (no blame) on 10th-day order variations', noteUr: '۱۰ ذوالحجہ کے اعمال کی ترتیب بدل جانے پر بار بار "لا حرج" (کوئی حرج نہیں) کی بشارت' },
    ],
  },
  {
    id: 'hajj-step-11-10th-halq-qasr-tahallul',
    stepNumber: 11,
    sectionKey: 'hajj-10th-halq',
    sectionEn: 'Hajj · 10th Dhul-Hijjah (Halq & First Tahallul)',
    sectionUr: 'حج · ۱۰ ذوالحجہ — حلق/قصر اور تحللِ اول',
    titleEn: 'Perform Halq (Best) or Full-Head Qasr → Achieve First Tahallul!',
    titleUr: 'حلق (افضل) یا مکمل قصر کرائیں اور تحللِ اول حاصل کریں',
    summaryEn:
      'Once you complete Rami AND Halq/Qasr, you achieve Tahallul al-Awwal (Partial Exit from Ihram): men may immediately bathe, wear normal stitched clothes, and use perfume! Only marital intimacy remains prohibited until completing Tawaf al-Ifadah (Tahallul al-Akbar).',
    summaryUr:
      'رمی اور حلق/قصر مکمل ہوتے ہی "تحللِ اول" حاصل ہو جاتا ہے: اب آپ معمول کا سلا ہوا لباس پہن سکتے ہیں، غسل و خوشبو استعمال کر سکتے ہیں — صرف میاں بیوی کے تعلقات طوافِ افاضہ (اور سعی) کی تکمیل تک ممنوع رہیں گے۔',
    whatToDoEn: [
      'Men: Shaving the entire head (Halq) earns the Prophet’s (ﷺ) triple prayer of mercy (Bukhari 1727); trimming evenly across all hair (Qasr) is also valid.',
      'Women: Trim ONLY one fingertip-length (~1–2 cm) from gathered hair tips privately.',
      'Right after Rami + Halq/Qasr, remove Ihram sheets, put on fresh stitched clothes & modest perfume before going to Makkah for Tawaf al-Ifadah!',
    ],
    whatToDoUr: [
      'مرد حضرات پورا سر منڈوائیں (حلق پر ۳ بار دعائے رحمت ہے) یا پورے سر کے بال یکساں چھوٹے کرائیں۔',
      'خواتین اپنے بالوں کے سروں سے صرف ایک انگلی کے پورے کے برابر بال کاٹیں۔',
      'رمی اور حلق/قصر کے بعد احرام کی چادریں اتار کر عام صاف سلا ہوا لباس اور خوشبو لگا لیں، پھر طوافِ افاضہ کے لیے مکہ جائیں۔',
    ],
    postureChecklist: [
      { en: 'Halq or even full-head Qasr completed cleanly', ur: 'مکمل سر کا حلق یا پورے سر کا قصر کر لیا' },
      { en: 'Stitched clothing allowed upon First Tahallul', ur: 'تحللِ اول کے بعد معمول کا سلا لباس پہننے کی اجازت مل گئی' },
    ],
    animationId: 'hajj_10_halq_qasr',
    animationLabelEn: 'Performing Halq/Qasr to enter First Tahallul on 10th Dhul-Hijjah',
    animationLabelUr: '۱۰ ذوالحجہ کو تحللِ اول کے لیے حلق یا قصر کرانے کی علامتی حرکت',
    references: [
      { book: 'Sahih al-Bukhari', reference: '1727', grade: 'Sahih', noteEn: 'Triple Dua for Halq vs single Dua for Qasr', noteUr: 'حلق کرانے والوں کے لیے تین مرتبہ اور قصر کرانے والوں کے لیے ایک مرتبہ دعائے رحمت' },
      { book: 'Sunan Abi Dawud', reference: '1978', grade: 'Sahih', noteEn: 'Aishah (RA): Once they threw at Jamrah and shaved/trimmed, everything became lawful except intimacy until Tawaf', noteUr: 'سیدہ عائشہؓ کا بیان: رمی اور حلق کے بعد طواف تک صرف ازدواجی تعلق کے سوا باقی سب کچھ حلال ہو گیا' },
      { book: 'Quran', reference: '22:29', grade: 'Quran', noteEn: 'Fulfilling rites and circumambulating the Ancient House', noteUr: 'اپنے مناسکِ حج و صفائی مکمل کرنے اور بیتِ عتیق (کعبہ) کا طواف کرنے کا حکم' },
    ],
  },
  {
    id: 'hajj-step-12-10th-tawaf-ifadah',
    stepNumber: 12,
    sectionKey: 'hajj-ifadah',
    sectionEn: 'Hajj · Obligatory Pillar (Tawaf al-Ifadah)',
    sectionUr: 'حج · رکنِ حج (طوافِ افاضہ / طوافِ زیارت)',
    titleEn: 'Perform Tawaf al-Ifadah (7 Circuits + 2 Rak‘ahs Behind Maqam Ibrahim)',
    titleUr: 'بیت اللہ جا کر طوافِ افاضہ (۷ چکر اور ۲ رکعت نماز) ادا کرنا',
    summaryEn:
      'Tawaf al-Ifadah (also called Tawaf al-Ziyarah) is an obligatory PILLAR (Rukn) of Hajj without which Hajj is incomplete! Perform 7 clean circuits around the Kaaba (outside Hatim) followed by 2 Rak‘ahs near Maqam Ibrahim. Men wearing regular clothes do NOT perform Idtiba or Raml here.',
    summaryUr:
      'طوافِ افاضہ (طوافِ زیارت) حج کا لازمی رکن ہے جس کے بغیر حج مکمل نہیں ہوتا! معمول کے کپڑوں میں حطیم کے باہر سے ۷ چکر لگائیں اور مقامِ ابراہیم کے پیچھے ۲ رکعت پڑھیں (اس طواف میں عام لباس کی وجہ سے اضطباع یا رمل نہیں ہوتا)۔',
    whatToDoEn: [
      'You may perform Tawaf al-Ifadah on 10th Dhul-Hijjah (Sunnah best), OR defer it calmly to 11th/12th/13th Dhul-Hijjah if crowds on the 10th are overwhelming.',
      'Circle the Kaaba 7 times cleanly in Wuzu outside the curved Hatim wall, keeping Kaaba on your left.',
      'Since you have exited First Tahallul and are wearing normal Kurta/clothing, there is NO Idtiba and NO Raml in Tawaf al-Ifadah.',
      'Pray 2 Rak‘ahs behind Maqam Ibrahim (or anywhere in Masjid al-Haram), and drink Zamzam.',
    ],
    whatToDoUr: [
      'طوافِ افاضہ ۱۰ ذوالحجہ کو کرنا سنت و افضل ہے، البتہ شدید رش کی صورت میں ۱۱، ۱۲ یا ۱۳ ذوالحجہ کو بھی کیا جا سکتا ہے۔',
      'باوضو ہو کر حطیم کے باہر سے ۷ چکر مکمل کریں اور پھر مقامِ ابراہیم کے پیچھے یا مسجدِ حرام میں ۲ رکعت نماز پڑھیں۔',
      'چونکہ اب آپ تحللِ اول کے بعد عام لباس میں ہیں، اس لیے طوافِ افاضہ میں اضطباع اور رمل نہیں ہوتا۔',
      'طوافِ افاضہ (اور واجب سعی) مکمل ہوتے ہی تحللِ اکبر حاصل ہو جاتا ہے اور تمام پابندیاں ختم ہو جاتی ہیں۔',
    ],
    postureChecklist: [
      { en: '7 full circuits completed cleanly outside Hatim', ur: 'حطیم کے باہر سے ۷ چکر مکمل کیے' },
      { en: 'No Idtiba or Raml in normal stitched clothing', ur: 'معمول کے لباس میں اضطباع و رمل نہیں کیا' },
      { en: '2 Rak‘ahs performed after Tawaf al-Ifadah', ur: 'طوافِ افاضہ کے بعد دو رکعت نماز ادا کی' },
    ],
    animationId: 'hajj_10_tawaf_ifadah',
    animationLabelEn: 'Worshipper in Kurta & Kufi performing 7-circuit Tawaf al-Ifadah around the Kaaba',
    animationLabelUr: 'سلا ہوا لباس پہن کر طوافِ افاضہ کے ۷ چکر مکمل کرنے کا منظر',
    references: [
      { book: 'Quran', reference: '22:29', grade: 'Quran', noteEn: 'Command to perform Tawaf of the Ancient House after removing unkempt state', noteUr: 'احرام کھولنے اور صفائی کے بعد بیت اللہ کا طواف (طوافِ افاضہ) کرنے کا قرآنی حکم' },
      { book: 'Sahih al-Bukhari', reference: '1732 / 1733', grade: 'Sahih', noteEn: 'The Prophet (ﷺ) performed Tawaf al-Ifadah on Yawm al-Nahr (10th) and returned to Mina', noteUr: 'نبی کریم ﷺ نے ۱۰ ذوالحجہ کو طوافِ افاضہ ادا فرمایا اور پھر منیٰ واپس تشریف لے گئے' },
      { book: 'Sahih Muslim', reference: '2951 (Ref. 1218a)', grade: 'Sahih', noteEn: 'Returning to pray Zuhr in Mina or Makkah on 10th Dhul-Hijjah after Tawaf al-Ifadah', noteUr: '۱۰ ذوالحجہ کو طوافِ افاضہ کے بعد منیٰ یا مکہ میں نمازِ ظہر کی ادائیگی کا بیان' },
    ],
  },
  {
    id: 'hajj-step-13-hajj-sai-safa-marwah',
    stepNumber: 13,
    sectionKey: 'hajj-sai',
    sectionEn: 'Hajj · Sa‘i Between Safa & Marwah',
    sectionUr: 'حج · حج کی سعی (تمتع بمقابلہ قران و افراد)',
    titleEn: 'Perform Hajj Sa‘i (Required for Tamattu; Waived If Qiran/Ifrad Did It Earlier)',
    titleUr: 'حج کی سعی — تمتع والوں کے لیے لازمی (قران/افراد پہلے کر چکے تو معاف)',
    summaryEn:
      'Immediately after Tawaf al-Ifadah: if you are a TAMATTU pilgrim, you MUST perform a complete 7-lap Hajj Sa‘i between Safa and Marwah! If you are QIRAN or IFRAD and already performed Sa‘i after Tawaf al-Qudum, you do NOT repeat Sa‘i — completing Tawaf al-Ifadah finishes your Full Tahallul!',
    summaryUr:
      'طوافِ افاضہ کے فوراً بعد: حجِ تمتع والوں پر حج کی ۷ چکر سعی (صفا و مروہ) لازمی ہے! جبکہ قران اور افراد والے اگر طوافِ قدوم کے بعد سعی کر چکے تھے تو انہیں دوبارہ سعی نہیں کرنی۔',
    whatToDoEn: [
      'Tamattu Pilgrims: Walk cleanly from Safa to Marwah (7 laps, men jogging between the two green lights, ending at Marwah) just like Umrah Sa‘i.',
      'Qiran & Ifrad Pilgrims: If you already performed Sa‘i right after Tawaf al-Qudum, skip Sa‘i here (Muslim 2951 / Bukhari 1568). Only do Sa‘i now if you skipped it earlier.',
      'Upon completing Tawaf al-Ifadah + this Hajj Sa‘i, Full Exit (Tahallul al-Akbar) is achieved — everything, including marital life, is lawful.',
    ],
    whatToDoUr: [
      'تمتع والے حجاج: عمرہ کی طرح صفا سے مروہ تک ۷ چکر سعی مکمل کریں (مرد سبز روشنیوں کے درمیان دوڑیں، اختتام مروہ پر)۔',
      'قران و افراد والے حجاج: اگر طوافِ قدوم کے بعد سعی کر لی تھی تو اب دوبارہ سعی نہ کریں (اور اگر پہلے نہیں کی تھی تو اب کر لیں)۔',
      'طوافِ افاضہ اور اس سعی کے بعد حج کا تحللِ اکبر مکمل ہو جاتا ہے اور تمام پابندیاں ختم ہو جاتی ہیں۔',
    ],
    postureChecklist: [
      { en: 'Tamattu: 2nd Sa‘i performed cleanly for Hajj', ur: 'تمتع والوں نے حج کی دوسری سعی مکمل کی' },
      { en: 'Qiran/Ifrad: Single earlier Sa‘i verified (not repeated)', ur: 'قران/افراد کی پہلی سعی کافی ہونے کی تصدیق' },
    ],
    animationId: 'hajj_sai_rule',
    animationLabelEn: 'Tamattu pilgrim completing 7-lap Hajj Sa‘i at Safa-Marwah corridor',
    animationLabelUr: 'مسعیٰ میں حجِ تمتع کی سعی مکمل کرنے کا منظر',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1647 / 1556',
        grade: 'Sahih',
        noteEn: 'Ibn Umar (RA): Whoever does Qiran performs one Tawaf and one Sa‘i; Aishah (RA): Tamattu performs Sa‘i for Umrah and Sa‘i for Hajj',
        noteUr: 'تمتع میں دو سعی (عمرہ و حج) جبکہ قران و افراد میں ایک سعی کا بیان',
      },
      { book: 'Sahih Muslim', reference: '2951 (Ref. 1218a)', grade: 'Sahih', noteEn: 'Jabir (RA) narrated one Sa‘i sufficed when performed after arrival Tawaf in Qiran/Ifrad', noteUr: 'حضرت جابرؓ کی روایت: قران و افراد میں آمد کے طواف کے بعد کی گئی ایک ہی سعی کافی رہی' },
    ],
  },
  {
    id: 'hajj-step-14-11-12-mina-three-jamarat',
    stepNumber: 14,
    sectionKey: 'hajj-tashriq',
    sectionEn: 'Hajj · Days of Tashriq (11–13 Dhul-Hijjah)',
    sectionUr: 'حج · ایامِ تشریق (۱۱، ۱۲، ۱۳ ذوالحجہ · تینوں جمرات)',
    titleEn: 'Stay Nights in Mina & Throw 7x3 Pebbles AFTER Zawal Each Day',
    titleUr: 'منیٰ میں راتوں کا قیام اور زوال کے بعد تینوں جمرات پر ۷-۷ کنکریاں مارنا',
    summaryEn:
      'Return to Mina for the Days of Tashriq (11th, 12th, and 13th if staying). Each afternoon STRICTLY AFTER Zawal (solar noon), stone all 3 Jamarat in order: (1) Small Pillar → long Dua facing Qiblah, (2) Middle Pillar → long Dua facing Qiblah, (3) Large Pillar (Aqabah) → throw 7 pebbles & depart immediately.',
    summaryUr:
      'طوافِ افاضہ کے بعد منیٰ واپس آ کر ۱۱ اور ۱۲ ذوالحجہ (اور ۱۳ اگر ٹھہریں) کی راتیں وہیں گزاریں۔ روزانہ دوپہر زوال کے بعد ترتیب سے تینوں جمرات کو ۷-۷ کنکریاں ماریں: (۱) چھوٹا جمرہ → قبلہ رخ لمبی دعا، (۲) درمیانی جمرہ → قبلہ رخ لمبی دعا، (۳) بڑا جمرہ → ۷ کنکریاں مار کر فوراً چلے جائیں۔',
    whatToDoEn: [
      'Wait strictly until Zawal (Zuhr prayer time begins) before stoning on the 11th, 12th, and 13th — throwing before midday Zawal violates the Sunnah time!',
      '1st — Jamrat al-Sughra (Small): Throw 7 pebbles one by one saying "Allahu Akbar", step gently aside right, face Qiblah, raise both hands and make a LONG personal Dua.',
      '2nd — Jamrat al-Wusta (Middle): Throw 7 pebbles one by one saying "Allahu Akbar", step gently aside left, face Qiblah, raise both hands and make another LONG personal Dua.',
      '3rd — Jamrat al-Aqabah (Large): Throw 7 pebbles one by one saying "Allahu Akbar", and walk away immediately WITHOUT stopping for Dua (21 pebbles/day total).',
    ],
    whatToDoUr: [
      '۱۱، ۱۲ اور ۱۳ ذوالحجہ کو رمی کا وقت ٹھیک زوالِ آفتاب (ظہر کا وقت) شروع ہونے کے بعد ہے — زوال سے پہلے رمی نہ کریں۔',
      'پہلے چھوٹے جمرے (صغریٰ) کو ایک ایک کر کے ۷ کنکریاں اللہ اکبر کہتے ہوئے ماریں، پھر تھوڑا دائیں ہٹ کر قبلہ رخ ہاتھ اٹھا کر خوب لمبی دعا مانگیں۔',
      'پھر درمیانی جمرے (وسطیٰ) کو ۷ کنکریاں ماریں، تھوڑا بائیں ہٹ کر قبلہ رخ دوبارہ لمبی دعا مانگیں۔',
      'آخر میں بڑے جمرے (عقبہ) کو ۷ کنکریاں ماریں اور یہاں دعا کے لیے رکے بغیر فوراً آگے بڑھ جائیں (روزانہ کل ۲۱ کنکریاں)۔',
    ],
    postureChecklist: [
      { en: 'Started Rami strictly AFTER Zawal (midday) on 11th & 12th', ur: '۱۱ اور ۱۲ کو رمی ٹھیک زوالِ آفتاب کے بعد کی' },
      { en: 'Strict order: Small (+Dua) → Middle (+Dua) → Large (Leave)', ur: 'درست ترتیب: صغریٰ (دعا) ← وسطیٰ (دعا) ← عقبہ (بغیر دعا روانگی)' },
    ],
    animationId: 'hajj_11_12_mina_rami',
    animationLabelEn: 'Throwing 7 pebbles individually at the Jamarat pillars and pausing in Qiblah Dua',
    animationLabelUr: 'تینوں جمرات کو ۷-۷ کنکریاں مارنے اور چھوٹے و درمیانی جمرے کے بعد دعا کا منظر',
    references: [
      {
        book: 'Sahih al-Bukhari',
        reference: '1751',
        grade: 'Sahih',
        noteEn: 'Ibn Umar (RA): Stoned Small -> long Dua, Middle -> long Dua, Large -> departed directly without standing',
        noteUr: 'چھوٹے اور درمیانی جمرے کے بعد لمبی دعا اور بڑے جمرے کے بعد فوراً روانگی',
      },
      {
        book: 'Sahih Muslim',
        reference: '3131 (Ref. 1296)',
        grade: 'Sahih',
        noteEn: 'Stoning on the Days of Tashriq strictly after Zawal (sun passes zenith)',
        noteUr: 'ایامِ تشریق میں زوالِ آفتاب کے بعد رمی کا مسنون وقت',
      },
    ],
  },
  {
    id: 'hajj-step-15-12-vs-13-nafar',
    stepNumber: 15,
    sectionKey: 'hajj-12-13',
    sectionEn: 'Hajj · Departure from Mina (12th vs 13th)',
    sectionUr: 'حج · ۱۲ یا ۱۳ ذوالحجہ کو منیٰ سے روانگی',
    titleEn: 'Depart Before Sunset on 12th (Nafar Awwal) OR Stay Through 13th',
    titleUr: '۱۲ ذوالحجہ غروب سے پہلے واپسی (نفرِ اول) یا ۱۳ تاریخ تک قیام (نفرِ ثانی)',
    summaryEn:
      'Quran 2:203 explicitly permits leaving Mina on the 12th Dhul-Hijjah after midday Rami (Nafar Awwal) — provided you exit Mina boundaries BEFORE Maghrib sunset. Otherwise stay the night of the 13th, stone all 3 Jamarat after Zawal on 13th, and depart gratefully (Nafar Sani — the Prophet’s ﷺ own fuller Sunnah).',
    summaryUr:
      'قرآنِ مجید (۲:۲۰۳) کے مطابق ۱۲ ذوالحجہ کو زوال کے بعد رمی کر کے سورج غروب ہونے سے پہلے منیٰ سے نکل جانا بالکل جائز ہے؛ البتہ اگر ۱۲ تاریخ کو غروب تک منیٰ میں رہ گئے تو ۱۳ تاریخ کا قیام اور زوال کے بعد رمی کر کے نکلنا لازم ہے (اور خود نبی کریم ﷺ نے ۱۳ تاریخ تک قیام فرمایا)۔',
    whatToDoEn: [
      'Nafar Awwal (12th Departure): Complete afternoon Rami of the 12th cleanly, then leave Mina borders BEFORE Maghrib sunset.',
      'Nafar Sani (13th Departure — Preferred Sunnah): Stay the 3rd night in Mina, perform the final 21-pebble Rami after Zawal on 13th Dhul-Hijjah, then leave Mina for Makkah.',
      'Verify with your group schedule ahead of time so your luggage and transport match your exit timing smoothly.',
    ],
    whatToDoUr: [
      'نفرِ اول (۱۲ تاریخ کی واپسی): ۱۲ ذوالحجہ کو زوال کے بعد تینوں جمرات کی رمی کر کے سورج غروب ہونے سے پہلے حدودِ منیٰ سے نکل جائیں۔',
      'نفرِ ثانی (۱۳ تاریخ کی واپسی — مسنون و افضل): ۱۳ ذوالحجہ کی رات منیٰ میں گزار کر زوال کے بعد آخری ۲۱ کنکریاں مار کر اطمینان سے مکہ لوٹیں۔',
      'اگر ۱۲ تاریخ کو غروبِ آفتاب تک منیٰ میں رہ گئے (مگر ٹریفک میں پھنسنے کا عذر نہ ہو) تو ۱۳ کی رمی بھی مکمل کریں۔',
    ],
    postureChecklist: [
      { en: 'Exited Mina BEFORE sunset if leaving on 12th', ur: '۱۲ تاریخ کو نکلنے کی صورت میں غروب سے پہلے منیٰ چھوڑا' },
      { en: 'Completed 13th Zawal Rami if remaining for Nafar Sani', ur: '۱۳ تاریخ تک رکنے کی صورت میں ۱۳ کی رمی بھی مکمل کی' },
    ],
    animationId: 'hajj_12_13_nafar',
    animationLabelEn: 'Calm departure from Mina valley upon completing the Days of Tashriq',
    animationLabelUr: 'ایامِ تشریق مکمل کر کے منیٰ کے خیموں سے باوقار روانگی کا منظر',
    supplicationCards: [
      {
        id: 'hajj-quran-2-203',
        labelEn: 'Quranic Ruling on Leaving 12th vs Staying 13th',
        labelUr: '۱۲ اور ۱۳ ذوالحجہ کو منیٰ چھوڑنے کا قرآنی حکم',
        arabic: 'فَمَنۡ تَعَجَّلَ فِىۡ يَوۡمَيۡنِ فَلَاۤ اِثۡمَ عَلَيۡهِ ۚ وَمَنۡ تَاَخَّرَ فَلَاۤ اِثۡمَ عَلَيۡهِ ۙ لِمَنِ اتَّقٰى',
        transliteration: 'Faman ta‘ajjala fi yawmayni fala ithma ‘alayh, wa man ta’akhkhara fala ithma ‘alayhi limanit-taqa',
        translationEn:
          'Whoever hurries away in two days, there is no sin upon him; and whoever stays longer, there is no sin upon him — for whoever fears Allah.',
        translationUr:
          'پس جو شخص جلدی کر کے دو دن میں لوٹ جائے اس پر کوئی گناہ نہیں، اور جو ٹھہرا رہے اس پر بھی کوئی گناہ نہیں — یہ اس کے لیے ہے جو تقویٰ اختیار کرے۔',
        reference: {
          book: 'Quran',
          reference: '2:203',
          grade: 'Quran',
        },
      },
    ],
    references: [
      { book: 'Quran', reference: '2:203', grade: 'Quran', noteEn: 'Explicit equality of permissibility for departing 12th vs staying 13th', noteUr: '۱۲ ذوالحجہ کو لوٹ جانے یا ۱۳ تاریخ تک قیام کرنے دونوں کے جائز ہونے کی قرآنی صراحت' },
      { book: 'Sahih Muslim', reference: '2951 (Ref. 1218a)', grade: 'Sahih', noteEn: 'The Prophet (ﷺ) stayed through the 13th of Dhul-Hijjah', noteUr: 'نبی کریم ﷺ ۱۳ ذوالحجہ تک منیٰ میں مقیم رہے اور رمی کے بعد روانہ ہوئے' },
    ],
  },
  {
    id: 'hajj-step-16-tawaf-wida-completion',
    stepNumber: 16,
    sectionKey: 'hajj-wida',
    sectionEn: 'Hajj · Farewell Tawaf & Completion',
    sectionUr: 'حج · طوافِ وداع اور حج کی تکمیل',
    titleEn: 'Perform Farewell Tawaf (Tawaf al-Wida) & Depart Humbly',
    titleUr: 'طوافِ وداع (الوداعی طواف) اور باوقار واپسی',
    summaryEn:
      'Before leaving Makkah for home, make your final act in Makkah the 7-circuit Farewell Tawaf (Tawaf al-Wida) + 2 Rak‘ahs (NO Raml, NO Idtiba, NO Sa‘i). Menstruating and postpartum women are explicitly EXEMPTED from Tawaf al-Wida by the Prophet (ﷺ).',
    summaryUr:
      'مکہ مکرمہ سے وطن واپسی کے وقت اپنا آخری عمل بیت اللہ کا ۷ چکر والا طوافِ وداع اور ۲ رکعت نماز بنائیں (اس میں رمل، اضطباع یا سعی نہیں ہوتی)۔ حیض و نفاس والی خواتین کو نبی کریم ﷺ نے طوافِ وداع سے واضح رخصت (معافی) عطا فرمائی ہے۔',
    whatToDoEn: [
      'Pack your bags and keep Tawaf al-Wida as the very last worship act before departing Makkah.',
      'Perform 7 calm circuits in regular clothing (outside Hatim) + 2 Rak‘ahs behind Maqam Ibrahim, pray for acceptance (Hajj Mabrur), and exit respectfully (walking backward is NOT from Sunnah).',
      'EXEMPTION: Women experiencing menstruation or postpartum bleeding are completely excused from Tawaf al-Wida with ZERO penalty or Dam (Bukhari 1755, Muslim 3220).',
      'Pray Allah grants you Hajj Mabrur — returning sinless like a newborn child, preserving piety and honesty for life.',
    ],
    whatToDoUr: [
      'سامانِ سفر باندھ کر مکہ مکرمہ چھوڑنے سے بالکل پہلے ۷ چکروں والا طوافِ وداع اور ۲ رکعت نماز ادا کریں۔',
      'عام لباس میں پُرسکون طواف کریں (اس میں رمل، اضطباع یا سعی نہیں، اور الٹے پاؤں پیچھے ہٹتے ہوئے نکلنا سنت سے ثابت نہیں)۔',
      'اہم رخصت: حیض یا نفاس والی خواتین پر طوافِ وداع معاف ہے، ان پر نہ طوافِ وداع لازم ہے اور نہ کوئی دم (بخاری ۱۷۵۵، مسلم ۳۲۲۰)۔',
      'اللہ سے حجِ مبرور کی قبولیت اور ساری زندگی تقویٰ و سچائی پر استقامت کی دعا کرتے ہوئے رخصت ہوں۔',
    ],
    postureChecklist: [
      { en: 'Tawaf al-Wida performed as final act before departing Makkah', ur: 'مکہ چھوڑنے سے پہلے آخری عمل کے طور پر طوافِ وداع ادا کیا' },
      { en: 'Menstruating/postnatal women excused without Dam', ur: 'حائضہ/نفاس والی خواتین کے لیے طوافِ وداع کی معافی واضح ہے' },
    ],
    animationId: 'hajj_tawaf_wida',
    animationLabelEn: 'Pilgrim performing calm farewell Tawaf and heartfelt concluding Dua before Kaaba',
    animationLabelUr: 'کعبۃ اللہ کے گرد پُرسکون طوافِ وداع اور قبولیتِ حج کی اختتامی دعا کا منظر',
    references: [
      {
        book: 'Sahih Muslim',
        reference: '3219 (Ref. 1327)',
        grade: 'Sahih',
        noteEn: '"Let none of you depart until their last covenant/act is at the House" (obligatory except menstruating women)',
        noteUr: 'کوئی شخص اس وقت تک روانہ نہ ہو جب تک اس کا آخری عمل بیت اللہ کا طواف نہ ہو',
      },
      {
        book: 'Sahih al-Bukhari',
        reference: '1755 (also Muslim 3220 / Ref. 1328a)',
        grade: 'Sahih',
        noteEn: 'Explicit Prophetic exemption for menstruating women from Tawaf al-Wida',
        noteUr: 'حائضہ عورت کو طوافِ وداع سے واضح رخصت کا بیان',
      },
      {
        book: 'Sahih Muslim',
        reference: '3289 (Ref. 1349a)',
        grade: 'Sahih',
        noteEn: 'An accepted Hajj (Hajj Mabrur) has no reward less than Paradise (and Bukhari 1521: returns sinless like newborn)',
        noteUr: 'حجِ مبرور کا بدلہ صرف جنت ہے اور حاجی گناہوں سے نومولود بچے کی طرح پاک لوٹتا ہے',
      },
    ],
    cautionEn: 'Do NOT walk backward out of Masjid al-Haram after Tawaf al-Wida — walk out normally facing forward with calm reverence.',
    cautionUr: 'طوافِ وداع کے بعد کعبے کی طرف منہ کر کے الٹے پاؤں چل کر باہر نکلنے کا کوئی ثبوت نہیں؛ وقار کے ساتھ سیدھے چلتے ہوئے نکلیں۔',
  },
];
