import type { FiqhArticle } from '@/src/types/fiqh';
import { hadithRef, makeResearchSources, quranRef } from '../helpers';

export const GROUP_4_MORE_ARTICLES: FiqhArticle[] = [
  // =========================================================================
  // 13. JANAZAH & DEATH RULINGS — 1 Remaining Topic
  // =========================================================================
  {
    id: 'taziyat-marhoom-walidain-huqooq',
    categoryId: 'janazah-aur-wafat',
    subcategoryId: 'condolences-deceased-rights',
    title: {
      ur: 'تعزیت، مرحومین کے لیے دعا، فوت شدہ والدین کے حقوق اور جنازہ کی غلطیاں',
      en: 'Condolence, Prayers for the Deceased, Parents’ Rights & Avoiding Funeral Mistakes',
    },
    shortSubtitle: {
      ur: 'تعزیت کے مسنون الفاظ و وقت، قرض و امانت کی فوری ادائیگی، والدین کے لیے ایصالِ ثواب کا صحیح طریقہ اور رسومات سے بچاؤ',
      en: 'Prophetic words of condolence, settling deceased debts immediately, true ways to benefit departed parents & avoiding un-Islamic rituals',
    },
    briefIntro: {
      ur: 'کسی مسلمان کے انتقال کے بعد اس کے اہلِ خانہ سے تعزیت کرنا اور مرحوم کے لیے مغفرت کی دعا کرنا سنتِ نبوی ہے۔ لیکن افسوس کہ ہمارے معاشرے میں مسنون تعزیت، میت کے قرض کی ادائیگی اور سادہ غمی کے بجائے کئی بے جا رسومات نے جگہ لے لی ہے۔ اس مضمون میں تعزیت کا صحیح طریقہ، فوت شدہ والدین کے جاری حقوق اور جنازے کی عام غلطیوں کی اصلاح بیان کی گئی ہے۔',
      en: 'Following a Muslim’s passing, comforting the bereaved and praying sincerely for the deceased’s forgiveness are cherished Sunnah duties. Unfortunately, cultural innovations and lavish mourning feasts often overshadow settling the deceased’s debts and offering heartfelt prayers. This guide presents prophetic condolence etiquette, ongoing duties toward departed parents, and common mistakes to avoid.',
    },
    explanationSections: [
      {
        id: 'condolence-sunnah-and-food',
        heading: { ur: 'تعزیت کا مسنون طریقہ اور غم زدہ خاندان کے لیے کھانا', en: 'Prophetic Condolence Etiquette & Supporting the Bereaved' },
        body: {
          ur: 'تعزیت کا مقصد غم زدہ خاندان کو صبر کی تلقین، تسلی اور میت کے لیے دعا ہے۔ صحیح بخاری و مسلم میں نبی ﷺ کے تعزیت کے جامع الفاظ یہ ہیں: "إِنَّ لِلَّهِ مَا أَخَذَ وَلَهُ مَا أَعْطَى وَكُلُّ شَيْءٍ عِنْدَهُ بِأَجَلٍ مُسَمًّى، فَلْتَصْبِرْ وَلْتَحْتَسِبْ"۔ عام حالات میں تعزیت تین دن تک مشروع ہے (البتہ مسافر یا بعد میں خبر پانے والا بعد میں بھی تعزیت کر سکتا ہے)۔',
          en: 'Condolence consoles the grieving family and reminds them of patience and hope in Allah using the Prophetic formula: "Indeed, to Allah belongs what He took and to Him belongs what He gave, and everything with Him has an appointed term—so be patient and seek reward" (Bukhari 1284). Generally observed within three days unless returning from travel.',
        },
        bullets: [
          {
            ur: 'اہلِ میت کے لیے کھانا: سنت یہ ہے کہ رشتہ دار اور پڑوسی غم زدہ گھرانے کے لیے کھانا تیار کر کے بھیجیں (جیسا کہ جعفرؓ کی شہادت پر نبی ﷺ نے فرمایا)، نہ کہ میت کے گھر والوں پر سینکڑوں مہمانوں کی دعوتوں کا بوجھ ڈال دیا جائے۔',
            en: 'Food for the Family: Neighbors and relatives send meals to support the grieving household (Abu Dawud 3132), rather than forcing bereaved families to host exhausting banquets for crowds.',
          },
          {
            ur: 'میت کا قرض فوراً اتاریں: تعزیت و دفن کے فوراً بعد سب سے اہم حق مرحوم کے قرضوں کی ادائیگی ہے کیونکہ حدیث میں ہے کہ مومن کی جان اس کے قرض کے بدلے معلق رہتی ہے جب تک ادا نہ ہو۔',
            en: 'Settle Debts First: Promptly clear any debts or unpaid obligations left by the deceased.',
          },
        ],
      },
      {
        id: 'deceased-parents-rights',
        heading: { ur: 'وفات کے بعد والدین کے حقوق اور ایصالِ ثواب کے مستند ذرائع', en: 'Serving Deceased Parents & Authentic Ways to Benefit Them' },
        body: {
          ur: 'جب ایک انصاری صحابیؓ نے پوچھا کہ والدین کی وفات کے بعد بھی ان کے ساتھ نیکی کا کوئی حق باقی ہے؟ تو نبی ﷺ نے پانچ کام بتائے (ابو داؤد ۵۱۴۲): ان کے لیے کثرت سے دعا و استغفار کرنا، ان کے جائز وعدے (قرض و وصیت) پورے کرنا، ان کے رشتہ داروں سے صلہ رحمی کرنا، ان کے دوستوں کا اکرام کرنا، اور ان کی طرف سے صدقہ جاریہ کرنا (جیسے پانی کا بندوبست، مسجد یا غریبوں کی مدد—بخاری ۲۷۶۶)۔',
          en: 'Authentic Sunnah details five lasting ways to honor deceased parents: constant Dua and seeking forgiveness for them, fulfilling their debts and lawful promises, maintaining ties with their relatives, honoring their lifelong friends, and offering charitable Sadaqah Jariyah (like clean water or aiding the needy) on their behalf (Bukhari 2766, Muslim 4223).',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'تعزیت پر مختصر وقت ٹھہریں اور بوجھ نہ بنیں', en: 'Keep Condolence Visits Brief & Supportive' },
        detail: {
          ur: 'میت کے گھر جا کر شور یا دنیاوی گپ شپ نہ کریں؛ مسنون دعا دیں، تسلی دیں اور اگر ہو سکے تو کھانا یا عملی مدد پیش کر کے رخصت ہو جائیں۔',
          en: 'Offer comforting prayers, avoid idle chatter, help practically with meals or guests, and give the family space to rest.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'ہر نماز میں والدین کے لیے رب ارحمہما پڑھیں', en: 'Include Departed Parents in Every Daily Prayer' },
        detail: {
          ur: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا—اولاد کی سچی دعا مرحومین کا سب سے بڑا سہارا ہے۔',
          en: 'Consistent sincere Dua from righteous children remains one of the greatest gifts reaching the deceased.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        17,
        24,
        'اور ان کے لیے عاجزی کے ساتھ رحم کا بازو جھکا دو اور دعا کرو: اے میرے رب! ان دونوں پر رحم فرما جیسا کہ انہوں نے مجھے بچپن میں پالا۔',
        'And lower to them the wing of humility out of mercy and say, "My Lord, have mercy upon them as they brought me up [when I was] small."',
        {
          ur: 'والدین کی حیات و وفات کے بعد ان کے لیے رحمت کی دعا کرنے کا قرآنی حکم۔',
          en: 'Teaches believers the timeless Quranic Dua of mercy for parents.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-1284', {
        ur: 'مصیبت و وفات کے وقت صبر کی تلقین اور تعزیت کے جامع مسنون الفاظ کا صحیح حوالہ۔',
        en: 'Preserves the Prophet’s exact words of consolation upon death.',
      }),
      hadithRef('bukhari-2766', {
        ur: 'فوت شدہ والدہ کی طرف سے صدقہ کرنے کا ثواب ان تک پہنچنے کا صحیحین سے ثبوت۔',
        en: 'Affirms voluntary charity on behalf of deceased parents brings them real benefit.',
      }),
      hadithRef('muslim-4223', {
        ur: 'موت کے بعد جاری رہنے والے تین اعمال—صدقہ جاریہ، مفید علم اور نیک اولاد کی دعا۔',
        en: 'Lists ongoing charity, beneficial knowledge, and righteous children’s Dua as enduring legacies.',
      }),
    ],
    faqs: [
      {
        id: 'tm-q1',
        question: { ur: 'کیا سوئم، دسواں یا چہلم کے نام پر مخصوص دنوں میں دعوتیں کرنا شریعت سے ثابت ہے؟', en: 'Are fixed-day mourning feasts like Soyem (3rd day) or Chehlum (40th day) from the Sunnah?' },
        answer: {
          ur: 'صحابہ کرامؓ اس بات کو میت پر نوحہ کے مشابہ شمار کرتے تھے کہ اہلِ میت کے ہاں مخصوص دنوں پر کھانا پکا کر لوگ جمع ہوں (مسند احمد/ابن ماجہ)؛ میت کو فائدہ صرف دعا، استغفار، قرض اتارنے اور بغیر دن کی قید کے غریبوں پر صدقہ کرنے سے پہنچتا ہے۔',
          en: 'The Companions regarded gathering at the deceased’s house for prepared mourning meals as improper; benefit reaches the deceased purely through sincere Dua, settling debts, and quiet charity to the poor anytime without fixed-day rituals.',
        },
        reference: 'Sunan Ibn Majah 1612 & Sunan Abi Dawud 3132',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'یتیموں یا بیوہ کے ترکے کے مال سے قرض ادا کیے بغیر رسمی کھانے اور ضیافتیں کھلانا۔', en: 'Funding large funeral feasts out of an undivided estate involving orphans or unpaid debts.' },
        correction: {
          ur: 'سب سے پہلے مرحوم کے قرض اتاریں اور ورثاء بالخصوص یتیموں کا ترکہ محفوظ رکھیں۔',
          en: 'Protect the estate strictly for debts and rightful heirs; charity must come solely from willing donors’ personal funds.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'کپڑے پھاڑنا اور بین کرنا ممنوع ہے', en: 'Avoid Excessive Wailing & Despair' },
        body: {
          ur: 'آنکھوں سے آنسو بہنا فطری رحمت ہے مگر چیخ و پکار، گریبان چاک کرنا اور اللہ سے شکوہ کرنا صحیح بخاری (۱۲۹۴) میں سخت منع ہے۔',
          en: 'Natural tears reflect mercy, whereas screaming, tearing clothes, or complaining against Allah’s decree are forbidden.',
        },
      },
    ],
    researchSources: makeResearchSources('taziyat marhoom walidain ke huqooq', 'Condolence & Parents’ Rights — Bukhari 1284, 2766', 'verified'),
    lastVerified: '2026-12-16',
  },

  // =========================================================================
  // 14. TRAVEL & TRAVELER RULINGS — 1 Remaining Topic
  // =========================================================================
  {
    id: 'safar-wuzu-mahram-duain',
    categoryId: 'safar-aur-musafir',
    subcategoryId: 'travel-purification-etiquette',
    title: {
      ur: 'سفر میں وضو و تیمم، خواتین کے لیے محرم، مسنون دعائیں اور سفر کے آداب',
      en: 'Travel Wudu & Tayammum, Mahram Rules, Authentic Travel Duas & Etiquette',
    },
    shortSubtitle: {
      ur: 'گاڑی، ٹرین اور جہاز میں طہارت و موزوں پر ۷۲ گھنٹے مسح، سفر کی مسنون دعائیں اور مسافر کے اخلاقی آداب',
      en: '72-hour sock wiping, purifying on planes/trains, woman’s Mahram safety rule & Sunnah supplications',
    },
    briefIntro: {
      ur: 'سفر زندگی کی ایک ناگزیر ضرورت ہے، چاہے تعلیم و روزگار کے لیے ہو یا عمرہ و صلہ رحمی کے لیے۔ اسلام نے مسافر کو نماز و روزے کی رخصت کے ساتھ ساتھ طہارت میں ۷۲ گھنٹے تک موزوں پر مسح کی سہولت اور پانی نہ ہونے پر تیمم کی اجازت دی ہے۔ ساتھ ہی خواتین کے تحفظ کے لیے محرم کا اصول اور سفر کے خوبصورت اذکار و آداب سکھائے ہیں۔',
      en: 'Travel—whether for work, study, family ties, or pilgrimage—brings unique logistical needs. Alongside prayer concessions, Islam eases purification with 72-hour sock wiping and Tayammum, protects women with clear travel guidelines, and anchors journeys in serenity through authentic Prophetic supplications.',
    },
    explanationSections: [
      {
        id: 'travel-wudu-socks-tayammum',
        heading: { ur: 'سفر میں وضو، موزوں پر ۷۲ گھنٹے مسح اور تیمم', en: 'Purification on the Road: 72-Hour Sock Wiping & Tayammum' },
        body: {
          ur: 'سفر سے نکلنے سے پہلے گھر میں مکمل وضو کر کے موزے (خفین یا موٹی پائیدار جرابیں) پہن لینے سے مسافر کے لیے ۷۲ گھنٹے (تین دن اور تین راتیں) تک ہر وضو میں پاؤں دھونے کے بجائے صرف موزوں کے اوپر گیلا ہاتھ پھیرنا جائز ہو جاتا ہے (صحیح مسلم)۔ اگر ٹرین، بس یا ہوائی جہاز میں پانی دستیاب نہ ہو یا واش روم استعمال کرنے سے شدید مشقت و نقصان ہو اور نماز کا وقت نکلنے والا ہو تو پاک مٹی یا گرد والی سطح سے تیمم کر کے نماز ادا کر لیں۔',
          en: 'Putting on leather socks or thick durable socks after full Wudu grants a traveler 72 continuous hours (3 days/nights) of simply wiping over the top during subsequent ablutions (Sahih Muslim). If water is genuinely inaccessible on transit and prayer time is about to expire, perform Tayammum and pray on time.',
        },
        bullets: [
          {
            ur: 'ہوائی جہاز کے چھوٹے واش بیسن میں پاؤں دھونا مشکل ہو تو پہلے سے باوضو ہو کر جرابیں پہن لیں—یہ سفر کی سب سے بہترین عملی سنت ہے۔',
            en: 'Practical Tip: Perform full Wudu and wear durable socks before boarding flights so renewing Wudu mid-flight takes seconds.',
          },
        ],
      },
      {
        id: 'mahram-and-travel-adab',
        heading: { ur: 'خواتین کے سفر، محرم کا اصول اور مسنون دعائیں', en: 'Mahram Protection, Travel Duas & Prophetic Manners' },
        body: {
          ur: 'صحیح بخاری و مسلم میں خواتین کے تحفظ و احترام کے لیے طویل سفر میں شوہر یا محرم (والد، بھائی، بیٹا، چچا، ماموں وغیرہ) کے ساتھ سفر کرنے کی تاکید آئی ہے؛ البتہ شدید مجبوری، امن یا حج و عمرہ کے محفوظ قافلے کے حوالے سے فقہاء کے ہاں شرائطِ امن کے تحت بحث و اجتہاد موجود ہے۔ سفر کی ابتدا میں سواری پر بیٹھ کر تین بار اللہ اکبر اور صحیح مسلم (۳۲۷۵) کی مشہور دعائے سفر پڑھنا، اکیلے سفر سے گریز کر کے نیک رفیقِ سفر چننا اور رات کے بجائے صبح نکلنا آدابِ نبوی میں سے ہے۔',
          en: 'Out of care for women’s safety, authentic Hadith direct traveling long distances with a husband or Mahram (Bukhari 1862); jurists discuss specific verified-safety exceptions for urgent needs or group Hajj. Start every trip reciting "Allahu Akbar" thrice and the authentic Dua in Muslim 3275, seek good companions, and return quickly to family once errands finish.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'سفر پر نکلنے سے پہلے باوضو ہو کر جرابیں پہنیں اور دعا پڑھیں', en: 'Wear Socks in Wudu Before Departure & Recite Travel Dua' },
        detail: {
          ur: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ پڑھ کر سفر شروع کریں۔',
          en: 'Recite Surah Az-Zukhruf 43:13–14 followed by the full Sunnah travel Dua from Sahih Muslim 3275.',
        },
        arabicDuaOrPhrase: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
        referenceNote: 'Sahih Muslim 3275',
      },
      {
        stepNumber: 2,
        title: { ur: 'سفر کی دعا کی قبولیت سے بھرپور فائدہ اٹھائیں', en: 'Make Abundant Dua Throughout Your Journey' },
        detail: {
          ur: 'حدیثِ صحیح کے مطابق مسافر کی دعا ان تین دعاؤں میں سے ہے جو کبھی رد نہیں ہوتیں—اپنے اہلِ خانہ اور امت کے لیے خوب دعا کریں۔',
          en: 'Authentic Sunnah teaches the traveler’s Dua is specially answered—pray for family and guidance on the road.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        43,
        13,
        'پاک ہے وہ ذات جس نے اس (سواری) کو ہمارے تابع کر دیا حالانکہ ہم اسے قابو میں لانے والے نہ تھے۔',
        'Exalted is He who has subjected this to us, and we could not have [otherwise] subdued it.',
        {
          ur: 'ہر سواری پر سوار ہوتے وقت اللہ کی نعمت کا شکر ادا کرنے والی قرآنی دعا۔',
          en: 'The Quranic formula of gratitude upon boarding any vehicle, train, or plane.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-3275', {
        ur: 'سواری پر بیٹھتے وقت تین بار تکبیر اور سفر کی مکمل مسنون دعا کا صحیح مسلم سے ثبوت۔',
        en: 'Preserves the complete prophetic travel supplication upon departing.',
      }),
      hadithRef('muslim-khuffain', {
        ur: 'سفر میں موزوں پر ۷۲ گھنٹے (تین دن و راتیں) مسح کرنے کی مسنون رخصت۔',
        en: 'Establishes the 72-hour sock-wiping concession for travelers.',
      }),
    ],
    faqs: [
      {
        id: 'sw-q1',
        question: { ur: 'اگر ٹرین یا ہوائی جہاز میں کوئی مٹی یا دیوار نہ ملے تو تیمم کیسے کریں؟', en: 'How can one perform Tayammum inside a modern airplane if water is unavailable?' },
        answer: {
          ur: 'اول تو ہوائی جہاز کے واش روم میں پانی موجود ہوتا ہے اور پہلے سے موزوں پر مسح کر کے وضو بہت آسان ہو جاتا ہے؛ تاہم اگر واقعی پانی تک رسائی ناممکن ہو تو فقہاء کے مطابق سیٹ یا کپڑے پر موجود ہلکی سی قدرتی گرد پر ہاتھ مار کر تیمم کر لیں، یا اگر بالکل گرد بھی نہ ہو تو "فاقد الطہورین" کے اصول پر نماز وقت پر ضرور پڑھیں۔',
          en: 'Plane restrooms normally have water and sock-wiping handles feet easily. If truly unable to reach water before prayer time ends, tap any clean dusty fabric/surface or offer Salah on time rather than missing it.',
        },
        reference: 'Qur’an 4:43 & 64:16 (fear Allah as much as you are able)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'سفر کے دوران راستے کی تھکن یا سستی کی وجہ سے پوری پنجگانہ نمازیں چھوڑ دینا کہ گھر جا کر اکٹھی پڑھ لیں گے۔', en: 'Skipping all daily prayers during a trip intending to combine or make them up at home.' },
        correction: {
          ur: 'اسلام نے سفر میں قصر اور جمع بین الصلاتین کی سہولت اسی لیے دی ہے تاکہ نماز کبھی قضا نہ ہو—مسافر پر بھی وقت کے اندر نماز فرض ہے۔',
          en: 'Qasr and combining prayers exist specifically so travel never causes missed prayers.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'ٹریفک قوانین کی پابندی اور دوسروں کی جان کی حفاظت', en: 'Road Safety Is a Moral Duty' },
        body: {
          ur: 'تیز رفتاری، غلط اوورٹیکنگ یا نیند کی حالت میں ڈرائیونگ کر کے اپنی اور مسافروں کی جان خطرے میں ڈالنا شرعی اصولِ حفاظتِ نفس کے خلاف ہے۔',
          en: 'Respect speed limits and traffic safety laws to protect lives.',
        },
      },
    ],
    researchSources: makeResearchSources('safar mein wuzu mahram aur duain', 'Travel Purification & Duas — Muslim 3275', 'verified'),
    lastVerified: '2026-12-16',
  },

  // =========================================================================
  // 15. AKHLAQ & SOCIAL RIGHTS — 1 Remaining Topic
  // =========================================================================
  {
    id: 'padosi-musalman-haq-maarna',
    categoryId: 'akhlaq-muashrati-masail',
    subcategoryId: 'social-rights-conduct',
    title: {
      ur: 'پڑوسیوں اور مسلمانوں کے حقوق، درگزر اور کسی کا حق مارنے کی وعید',
      en: 'Rights of Neighbors & Fellow Muslims, Forgiveness & Sin of Usurping Rights',
    },
    shortSubtitle: {
      ur: 'ہمسائے (مسلم و غیر مسلم) کے ساتھ حسنِ سلوک، مسلمان کے چھ حقوق، معاف کرنے کی عظمت اور آخرت میں مفلس کی مثال',
      en: 'Honoring neighbors (Muslim & non-Muslim), 6 duties toward fellow Muslims, forgiving others & the bankrupt person Hadith',
    },
    briefIntro: {
      ur: 'عبادات کی قبولیت اور معاشرے کے امن کا گہرا تعلق انسان کے اخلاق اور حقوق العباد کی ادائیگی سے ہے۔ نبی اکرم ﷺ نے فرمایا کہ جبریلؑ مجھے پڑوسی کے بارے میں اتنی وصیت کرتے رہے کہ مجھے گمان ہونے لگا شاید اسے وارث بنا دیں گے۔ اور صحیح مسلم کی حدیث میں روزِ قیامت کا سب سے بڑا "مفلس" وہ شخص بتایا گیا جو نماز، روزہ اور زکوٰۃ کے باوجود لوگوں کے حقوق مار کر آیا ہو۔ اس مضمون میں ہمسایوں و مسلمانوں کے حقوق اور درگزر کی تعلیم پیش کی گئی ہے۔',
      en: 'True religiosity shines through social ethics and fulfilling others’ rights. The Prophet ﷺ noted Angel Jibril emphasized neighborly kindness so persistently that he thought neighbors might be made heirs. Conversely, Sahih Muslim warns that the "bankrupt" person on Judgment Day is one arriving with mountains of prayers yet burdened by slandering, striking, or stealing others’ rights. This guide summarizes these core social duties.',
    },
    explanationSections: [
      {
        id: 'neighbors-and-six-rights',
        heading: { ur: 'پڑوسیوں کے حقوق اور مسلمان کے چھ باہمی حقوق', en: 'Neighborly Kindness & Six Duties Toward Fellow Muslims' },
        body: {
          ur: 'قرآنِ مجید (۴:۳۶) نے قریبی اور دور کے پڑوسی دونوں سے حسنِ سلوک کا حکم دیا ہے۔ صحیح بخاری (۶۰۱۸) میں ارشاد ہے: جو اللہ اور آخرت پر ایمان رکھتا ہو وہ اپنے پڑوسی کو ہرگز تکلیف نہ دے۔ اسی طرح صحیح مسلم میں ایک مسلمان کے دوسرے مسلمان پر چھ حقوق بیان ہوئے: جب ملو تو سلام کرو، دعوت دے تو قبول کرو، نصیحت مانگے تو خیر خواہی کرو، چھینک کر الحمدللہ کہے تو یرحمک اللہ کہو، بیمار ہو تو عیادت کرو، اور وفات پا جائے تو جنازے میں شریک ہو۔',
          en: 'Qur’an 4:36 mandates kindness toward both near and distant neighbors—whether Muslim or non-Muslim. Bukhari 6018 warns never to harm a neighbor. Sahih Muslim lists six mutual rights among Muslims: greeting with Salam, accepting sincere invitations, offering honest advice, replying upon sneezing, visiting the sick, and attending funerals.',
        },
        bullets: [
          {
            ur: 'جدید ہمسائیگی کے مسائل: گھر کے سامنے گاڑی پارک کر کے پڑوسی کا راستہ روکنا، اونچی آواز میں میوزک/شور کرنا، یا اپنا کچرا پڑوسی کے دروازے کے پاس پھینکنا پڑوسی کو ایذا دینا اور حرام ہے۔',
            en: 'Modern Neighborhood Care: Avoid blocking driveways, playing loud late-night noise, dumping garbage near neighbors, or spying over balconies.',
          },
        ],
      },
      {
        id: 'forgiveness-and-usurpation-warning',
        heading: { ur: 'درگزر کی فضیلت اور حق تلفی کا انجام', en: 'Nobility of Forgiveness vs Consequence of Usurping Rights' },
        body: {
          ur: 'جو شخص کسی کا مالی، زمینی یا عزت کا حق مارتا ہے تو اللہ تعالیٰ حقوق العباد اس وقت تک معاف نہیں فرماتا جب تک حقدار خود معاف نہ کرے یا اس کا حق واپس نہ ملے (صحیح مسلم: مفلس کی حدیث)۔ دوسری طرف جب کوئی ظلم کے باوجود انتقام لینے کی قدرت رکھتے ہوئے معاف کر دے تو اللہ اس کی عزت بڑھا دیتا ہے اور جنت کی بشارت عطا فرماتا ہے (۳:۱۳۴)۔',
          en: 'While Allah generously forgives sins between Himself and a servant, usurped human rights (land, money, dignity, gossip) require restitution or forgiveness from the wronged person—otherwise one’s good deeds transfer to them on Judgment Day. Simultaneously, forgiving others when able to retaliate elevates honor before Allah (Qur’an 3:134).',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'ہفتے میں کم از کم ایک بار پڑوسیوں کی خیر خیریت دریافت کریں', en: 'Check In Kindly on Your Neighbors' },
        detail: {
          ur: 'گھر میں کوئی اچھی چیز بنے تو تھوڑا سا حصہ ہمسائے کے گھر بھجوا دینا محبت بڑھانے کی پیاری سنت ہے۔',
          en: 'Sharing modest dishes or greetings with neighbors strengthens community trust and safety.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'سونے سے پہلے دل سے دوسروں کی چھوٹی خطائیں معاف کر دیں', en: 'Cleanse Your Heart Before Sleeping' },
        detail: {
          ur: 'بغض و کینہ دل کی عبادت کھا جاتا ہے؛ چھوٹی باتوں پر درگزر کی عادت اپنائیں۔',
          en: 'Let go of minor grudges nightly for inner peace and Allah’s mercy.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        4,
        36,
        'اور اللہ کی عبادت کرو اور اس کے ساتھ کسی کو شریک نہ ٹھہراؤ، اور والدین، رشتہ داروں، یتیموں، مسکینوں، قریبی پڑوسی اور اجنبی پڑوسی سے اچھا سلوک کرو۔',
        'Worship Allah and associate nothing with Him, and to parents do good, and to relatives, orphans, the needy, the near neighbor, the neighbor farther away...',
        {
          ur: 'توحید کے فوراً بعد والدین اور قریبی و دور کے تمام پڑوسیوں کے حقوق کا قرآنی حکم۔',
          en: 'Places neighborly kindness immediately alongside worship and honoring parents.',
        }
      ),
      quranRef(
        49,
        11,
        'اے ایمان والو! کوئی قوم دوسری قوم کا مذاق نہ اڑائے، ممکن ہے وہ ان سے بہتر ہوں۔۔۔ اور نہ آپس میں ایک دوسرے کو طعنہ دو اور نہ برے القاب سے پکارو۔',
        'O you who have believed, let not a people ridicule [another] people; perhaps they may be better than them... And do not insult one another and do not call each other by [offensive] nicknames.',
        {
          ur: 'مسلمان کی عزتِ نفس کے تحفظ، تمسخر اور برے القاب کی قرآنی ممانعت۔',
          en: 'Forbids mockery, insults, and demeaning labels in Muslim society.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-6018', {
        ur: 'پڑوسی کو تکلیف نہ دینے اور ایمان کے باہمی تعلق پر صحیح بخاری کی واضح حدیث۔',
        en: 'Ties refraining from harming neighbors directly to true Iman.',
      }),
      hadithRef('muslim-muslim-rights', {
        ur: 'مسلمان کے دوسرے مسلمان پر حقوق اور اس کے خون، مال و عزت کی حرمت کا صحیح مسلم کا بیان۔',
        en: 'Establishes the inviolability of every Muslim’s life, wealth, and honor.',
      }),
    ],
    faqs: [
      {
        id: 'pm-q1',
        question: { ur: 'اگر کوئی پڑوسی بار بار بدتمیزی کرے یا تکلیف دے تو کیا کریں؟', en: 'How should one respond if a neighbor behaves rudely repeatedly?' },
        answer: {
          ur: 'پہلے صبر اور نرمی سے اچھا سلوک جاری رکھیں کیونکہ قرآن (۴۱:۳۴) کے مطابق بھلائی سے برائی کا جواب دینے پر جانی دشمن بھی دوست بن جاتا ہے؛ اگر حد سے زیادہ قانونی یا جسمانی نقصان ہو تو شرعی و قانونی طریقے سے امن سے روکا جائے۔',
          en: 'Respond with patience and dignity first (Qur’an 41:34); if serious safety or legal boundary violations persist, address them peacefully through proper community or legal channels.',
        },
        reference: 'Qur’an 41:34 & Sahih al-Bukhari 6018',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'نفلی تہجد و عمرے باقاعدگی سے کرنا مگر پڑوسیوں سے جھگڑا، بہنوں کا حق مارنا اور ماتحتوں پر ظلم جاری رکھنا۔', en: 'Prioritizing voluntary rituals while quarreling with neighbors and withholding others’ rights.' },
        correction: {
          ur: 'نبی ﷺ نے فرمایا کہ تہجد و صدقے کے باوجود پڑوسی کو زبان سے تکلیف دینے والی عورت جہنم میں جائے گی (مسند احمد/ادب المفرد)—حقوق العباد کی ادائیگی اول ہے۔',
          en: 'Voluntary prayers cannot compensate for harming neighbors or cheating people; make restitution first.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'تین دن سے زیادہ قطع تعلقی حرام ہے', en: 'Boycotting a Muslim Over 3 Days Is Forbidden' },
        body: {
          ur: 'صحیح بخاری (۶۰۷۷) کے مطابق کسی مسلمان کے لیے جائز نہیں کہ اپنے بھائی سے تین دن سے زیادہ بول چال بند رکھے—دونوں میں بہتر وہ ہے جو سلام میں پہل کرے۔',
          en: 'Never sever speaking ties with a fellow Muslim over personal disputes for more than three days; the better person initiates Salam first.',
        },
      },
    ],
    researchSources: makeResearchSources('padosi aur musalman ke huqooq', 'Neighbors & Mutual Rights — Bukhari 6018, Qur’an 4:36', 'verified'),
    lastVerified: '2026-12-16',
  },

  // =========================================================================
  // 16. QASAM, MANNAT & TAWBAH — 1 Remaining Topic
  // =========================================================================
  {
    id: 'tawbah-istighfar-haq-wapsi',
    categoryId: 'qasam-mannat-tawbah',
    subcategoryId: 'tawbah-huqooq-ul-ibad',
    title: {
      ur: 'سچی توبہ، استغفار، گناہ کے بعد اصلاح اور حقوق کی واپسی کا طریقہ',
      en: 'Sincere Repentance (Tawbah), Istighfar & Returning Usurped Rights',
    },
    shortSubtitle: {
      ur: 'توبۂ نصوح کی چار شرائط، اللہ کی رحمت سے مایوس نہ ہونا، اگر بار بار گناہ ہو جائے اور بندوں کا حق لوٹانے کے عملی طریقے',
      en: 'Four conditions of Tawbah Nasuh, never despairing of Allah’s mercy, falling repeatedly & discreetly returning stolen rights',
    },
    briefIntro: {
      ur: 'انسان خطا کا پتلا ہے مگر بہترین خطاکار وہ ہیں جو توبہ کر کے اللہ کی طرف لوٹ آتے ہیں۔ قرآنِ مجید (۳۹:۵۳) تمام گناہگاروں کو پکار کر کہتا ہے کہ اللہ کی رحمت سے کبھی مایوس نہ ہو، بے شک وہ سب گناہ معاف کر دیتا ہے۔ تاہم سچی توبہ کے لیے ندامت، گناہ چھوڑنے کے عزم اور اگر کسی انسان کا حق مارا ہو تو اس کی واپسی یا معافی لازم ہے۔ اس مضمون میں توبہ کے مکمل اصول بیان کیے گئے ہیں۔',
      en: 'Every human slips into error, yet the best of sinners are those who repent sincerely. Qur’an 39:53 calls all servants back without despair, promising complete forgiveness. However, valid repentance distinguishes between sins purely against Allah and injustices committed against fellow humans, which require restitution or forgiveness. This guide details the exact path of sincere Tawbah.',
    },
    explanationSections: [
      {
        id: 'conditions-of-tawbah-nasuh',
        heading: { ur: 'سچی توبہ (توبۂ نصوح) کی تین اور چار لازمی شرائط', en: 'The Three Essential Conditions—Plus a Fourth for Human Rights' },
        body: {
          ur: 'امام نوویؒ نے قرآن و سنت کی روشنی میں سچی توبہ کی شرائط یوں بیان فرمائی ہیں: اگر گناہ کا تعلق صرف بندے اور اللہ کے درمیان ہو تو تین شرائط کافی ہیں: (۱) گناہ کو فی الفور چھوڑ دینا، (۲) ماضی کے گناہ پر دل سے ندامت و شرمندگی محسوس کرنا، اور (۳) آئندہ کبھی دوبارہ نہ کرنے کا پختہ عزم کرنا۔ لیکن اگر گناہ میں کسی انسان کی حق تلفی شامل ہو تو چوتھی شرط لازم ہے: (۴) حقدار کا حق واپس کرنا یا اس سے معافی مانگنا۔',
          en: 'Classical scholars derive three pillars for sins purely against Allah: 1) cease the sin immediately, 2) feel genuine remorse, and 3) resolve firmly never to return to it. When a sin harmed another person (stolen money, damaged property, slander), a fourth pillar applies: 4) restore their right or obtain their pardon.',
        },
        bullets: [
          {
            ur: 'اگر پیسے چوری کیے یا حق مارا ہو اور مالک کا نام بتانا شرمندگی یا نئے فتنے کا سبب ہو: تو گمنام طور پر کسی بھی بہانے (مثلاً ہدیہ یا پرانا حساب یا ڈاک کے ذریعے) اس کا مال اس تک پہنچا دیں، بتانا ضروری نہیں کہ میں نے چرایا تھا۔',
            en: 'Discreet Restitution: If returning stolen funds openly would ignite worse conflict or family ruin, return the full amount anonymously or politely as a "gift/repayment"—the key duty is restoring the asset.',
          },
          {
            ur: 'غیبت یا بہتان سے توبہ: جس کی غیبت کی ہو اگر اسے بتانے سے دلوں میں مزید نفرت پھیلنے کا ڈر ہو تو علماء کے راجح قول کے مطابق اسے بتانے کے بجائے جن لوگوں کے سامنے برائی کی تھی ان کے سامنے اس کی تعریف و صفائی کریں اور اس کے لیے خوب مغفرت کی دعا مانگیں۔',
            en: 'Repenting From Backbiting: If informing the victim would stir worse pain/enmity, clear their reputation in front of the same listeners and pray abundantly for their forgiveness.',
          },
        ],
      },
      {
        id: 'repeated-sin-and-mercy',
        heading: { ur: 'اگر توبہ کے بعد دوبارہ گناہ ہو جائے تو کیا کریں؟', en: 'What If Someone Stumbles Again After Repenting?' },
        body: {
          ur: 'شیطان کا سب سے بڑا ہتھیار مایوسی ہے کہ "اب تیری توبہ قبول نہیں ہوگی"۔ صحیح مسلم میں ہے کہ بندہ گناہ کرتا ہے پھر سچی توبہ کرتا ہے، پھر پھسل جاتا ہے پھر ندامت سے توبہ کرتا ہے تو اللہ فرماتا ہے: میرا بندہ جانتا ہے کہ اس کا رب گناہ بخشنے والا اور پکڑنے والا ہے، میں نے اپنے بندے کو بخش دیا! جب تک سانس جاری ہے، مایوس ہوئے بغیر بار بار توبہ و اصلاح جاری رکھیں اور گناہ کے ماحول و اسباب کو بدلیں۔',
          en: 'Never let Satan whisper that repeated slipping makes you hopeless. Authentic Hadith in Sahih Bukhari & Muslim depict a servant who sincerely repents after each slip—and Allah forgives every time sincerity returns, until death’s final rattle or sunrise from the west. Pair repeated repentance with practical changes to friends, habits, and environment.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'توبہ کے فوراً بعد دو رکعت صلوٰۃ التوبہ ادا کریں', en: 'Pray Two Rakats of Tawbah Sincerely' },
        detail: {
          ur: 'جامع ترمذی و ابو داؤد کے مطابق گناہ سرزد ہونے پر اچھی طرح وضو کر کے دو رکعت نماز پڑھنا اور مغفرت مانگنا بخشش کا سبب ہے۔',
          en: 'Perform thorough Wudu, pray two calm rakats, and pour out your remorse to Allah (Tirmidhi 406).',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'بُری صحبت، گناہ والے موبائل پیجز اور ماحول سے فوراً کٹ جائیں', en: 'Cut Off Sin Triggers & Change Environment' },
        detail: {
          ur: 'صرف زبان سے استغفار کے ساتھ عملی زندگی میں برے دوست، ناجائز آمدنی یا تنہائی کے اسباب ختم کرنا ضروری ہے۔',
          en: 'Delete harmful apps/contacts and replace bad circles with righteous companionship.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        39,
        53,
        'آپ کہہ دیجیے: اے میرے بندو جنہوں نے اپنی جانوں پر زیادتی کی ہے! اللہ کی رحمت سے ناامید نہ ہو، بے شک اللہ سارے گناہ معاف فرما دیتا ہے۔',
        'Say, "O My servants who have transgressed against themselves [by sinning], do not despair of the mercy of Allah. Indeed, Allah forgives all sins."',
        {
          ur: 'ناامیدی کے خلاف قرآنِ مجید کی سب سے بڑی امید بخش آیت۔',
          en: 'The Qur’an’s most hopeful call inviting every sinner back without despair.',
        }
      ),
      quranRef(
        66,
        8,
        'اے ایمان والو! اللہ کے حضور سچی خالص توبہ (توبۂ نصوح) کرو۔',
        'O you who have believed, repent to Allah with sincere repentance.',
        {
          ur: 'خالص اور پختہ توبہ کا واضح قرآنی حکم۔',
          en: 'Commands sincere, committed repentance returning permanently to obedience.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-6953', {
        ur: 'بندے کی توبہ پر اللہ تعالیٰ کی غیر معمولی خوشی و رحمت کا صحیح مسلم کا عظیم بیان۔',
        en: 'Reveals how immensely Allah rejoices over His servant’s sincere repentance.',
      }),
      hadithRef('tirmidhi-2499', {
        ur: 'ہر انسان کے خطاکار ہونے اور بہترین خطاکاروں کے توبہ کرنے والے ہونے کی حدیث۔',
        en: 'Confirms every child of Adam errs, and the finest are those who continuously repent.',
      }),
    ],
    faqs: [
      {
        id: 'tw-q1',
        question: { ur: 'اگر کسی ایسے شخص کا حق کھایا ہو جس کا اب انتقال ہو چکا یا پتا نہیں چل رہا تو کیسے لوٹائیں؟', en: 'How do I repay someone whose right I usurped if they died or are untraceable?' },
        answer: {
          ur: 'اگر ان کا انتقال ہو چکا ہو تو وہ رقم یا چیز ان کے شرعی ورثاء کو لوٹائی جائے؛ اور اگر پوری تلاش کے باوجود نہ وہ ملیں نہ ان کے ورثاء، تو اتنی رقم ان کی طرف سے صدقہ کر دیں اور اللہ سے دعا کریں کہ ان تک اجر پہنچا دے۔',
          en: 'Pay their surviving heirs if deceased; if genuinely untraceable after exhausting search, donate that exact sum in charity on their behalf intending Allah transfers the reward to them.',
        },
        reference: 'Classical Fiqh rules on returning usurped rights (Huqooq al-Ibad)',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'توبہ کو بڑھاپے یا حج پر ٹالتے رہنا، یا "اللہ غفور الرحیم ہے" کہہ کر ڈھٹائی سے گناہ جاری رکھنا۔', en: 'Postponing repentance until old age/Hajj, or abusing Allah’s mercy as a license to keep sinning.' },
        correction: {
          ur: 'موت کا وقت کسی کو معلوم نہیں؛ سچی توبہ آج اور ابھی لازم ہے۔',
          en: 'Nobody knows their final hour—turn back immediately while breath remains.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'نیکی سے برائی مٹتی ہے', en: 'Follow Every Slip Immediately With Good Deeds' },
        body: {
          ur: 'قرآن (۱۱:۱۱۴) اور حدیثِ معاذؓ کے مطابق گناہ کے فوراً بعد صدقہ، نماز یا کسی کی خدمت کر دیں، نیکیاں برائیوں کو مٹا دیتی ہیں۔',
          en: 'Immediately follow any slip with charity, prayer, or kindness to erase its stain (Qur’an 11:114).',
        },
      },
    ],
    researchSources: makeResearchSources('sachi tawbah istighfar aur haq wapsi', 'Sincere Repentance & Restitution — Qur’an 39:53, Muslim 6953', 'verified'),
    lastVerified: '2026-12-16',
  },

  // =========================================================================
  // 17. MASJID & ADDITIONAL IBADAT — 1 Remaining Topic
  // =========================================================================
  {
    id: 'quran-tilawat-sajda-tilawat-itikaf',
    categoryId: 'masjid-ibadat-additional',
    subcategoryId: 'quran-dua-itikaf',
    title: {
      ur: 'تلاوتِ قرآن کے آداب، سجدہ تلاوت، مسجد کی صفائی اور اعتکاف کے اصول',
      en: 'Quran Recitation Etiquette, Sajda Tilawat, Mosque Cleanliness & Itikaf Rules',
    },
    shortSubtitle: {
      ur: 'تجوید و تدبر کے ساتھ تلاوت، ۱۴ یا ۱۵ سجدہ تلاوت کا مسنون طریقہ (بغیر تکبیرِ تحریمہ یا ایک تکبیر؟)، اور مسجد کا احترام',
      en: 'Proper Tajweed & reflection, how to perform Sajda Tilawat (standing/sitting, Wudu & greeting), mosque hygiene & brief Itikaf',
    },
    briefIntro: {
      ur: 'قرآنِ مجید اللہ کا زندہ کلام ہے جس کے ہر حرف کی تلاوت پر دس نیکیاں ملتی ہیں۔ تلاوتِ قرآن کے دوران سجدہ کی آیات آنے پر سجدہ تلاوت کرنا، قرآن کے مصحف کا ادب کرنا، اللہ کے گھروں یعنی مساجد کو صاف و معطر رکھنا اور وقت نکال کر مسجد میں اعتکاف کرنا عظیم عبادات ہیں۔ اس مضمون میں ان چاروں موضوعات کے مستند شرعی احکام سادہ الفاظ میں پیش کیے گئے ہیں۔',
      en: 'Every letter recited from the Noble Qur’an carries tenfold reward. Revering Allah’s speech includes performing Sajda Tilawat upon reciting prostration verses, maintaining mosque cleanliness, and observing moments of serene Itikaf inside the House of Allah. This guide brings together all authentic rulings on Quranic etiquette, Sajda Tilawat, mosque care, and voluntary Itikaf.',
    },
    explanationSections: [
      {
        id: 'quran-recitation-and-sajda-tilawat',
        heading: { ur: 'تلاوتِ قرآن کے آداب اور سجدہ تلاوت کا صحیح طریقہ', en: 'Quran Recitation Etiquette & Performing Sajda Tilawat' },
        body: {
          ur: 'تلاوتِ قرآن سے پہلے اعوذ باللہ پڑھنا (۱۶:۹۸)، ٹھہر ٹھہر کر خوش الحانی اور معانی میں غور و تدبر کے ساتھ پڑھنا مسنون ہے۔ قرآنِ مجید میں ۱۴ (اور سورۂ حج میں دوسرے سجدے کے اعتبار سے ۱۵) مقامات پر سجدہ تلاوت آتا ہے، جو پڑھنے والے اور توجہ سے سننے والے دونوں پر سنتِ مؤکدہ (اور فقہِ حنفی میں واجب) ہے۔',
          en: 'Begin recitation seeking refuge with Allah (16:98) and read calmly with reflection rather than rushing mechanically. The Qur’an contains 14 (or 15) verses of prostration (Sajda Tilawat), strongly Sunnah (obligatory in Hanafi fiqh) for both reciter and attentive listener.',
        },
        bullets: [
          {
            ur: 'سجدہ تلاوت کا طریقہ: قبلہ رخ ہو کر "اللہ اکبر" کہتے ہوئے ایک سجدہ کریں، سجدے میں "سُبْحَانَ رَبِّيَ الْأَعْلَى" اور مسنون دعا "سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ وَصَوَّرَهُ وَشَقَّ سَمْعَهُ وَبَصَرَهُ..." پڑھیں، پھر اللہ اکبر کہتے ہوئے اٹھ جائیں—اس میں نہ شروع کی تکبیرِ تحریمہ کے لیے ہاتھ اٹھانے ہیں اور نہ تشہد و سلام ہے (نماز سے باہر کی صورت میں)۔',
            en: 'How to Perform: Face the Qiblah, say "Allahu Akbar," go directly into one prostration reciting "Subhana Rabbiyal-A’la" and the Prophetic Sajda Dua (Sajada wajhiya lilladhi khalaqahu...), then rise saying "Allahu Akbar"—no standing Takbir hands-raise, Tashahhud, or Salam outside prayer.',
          },
          {
            ur: 'کیا سجدہ تلاوت کے لیے وضو اور ستر پوشی ضروری ہے؟ جمہور فقہاء کے نزدیک باوضو ہونا شرط ہے، جبکہ بعض محققین (جیسے امام بخاریؒ کا ذکر کردہ اثر ابن عمرؓ) بوقتِ ضرورت بغیر وضو بھی گنجائش بتاتے ہیں—احتیاط و ادب باوضو ہو کر کرنے ہی میں ہے۔',
            en: 'Wudu Requirement: Four Sunni schools require Wudu and modest attire just like prayer; keeping Wudu whenever reciting from a Mushaf ensures readiness.',
          },
        ],
      },
      {
        id: 'mosque-cleanliness-and-itikaf',
        heading: { ur: 'مسجد کی صفائی، ادب اور مسنون اعتکاف', en: 'Mosque Cleanliness, Respect & Voluntary Itikaf' },
        body: {
          ur: 'مساجد اللہ کے گھر ہیں؛ نبی ﷺ نے مسجد سے ایک معمولی تنکا یا گندگی صاف کرنے والی صحابیہ کی اتنی قدر فرمائی کہ ان کے انتقال پر ان کی قبر پر جا کر نمازِ جنازہ ادا فرمائی۔ مسجد میں لہسن پیاز کی بو کے ساتھ آنا، بلند آواز سے دنیاوی شور مچانا اور گندگی پھیلانا منع ہے؛ البتہ جب بھی مسجد میں داخل ہوں نیت کر کے تھوڑی دیر ذکر، تلاوت یا نفلی اعتکاف کرنا بے پناہ اجر رکھتا ہے۔',
          en: 'Mosques are sacred sanctuaries of Allah; the Prophet ﷺ deeply honored the woman who swept the mosque cleanly. Avoid entering with foul odors (raw garlic/onion), dirty socks, or loud worldly chatter. Make a habit of intending voluntary Itikaf whenever sitting inside the mosque for prayer, Qur’an, or reflection.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'تلاوت میں تیز رفتاری کے بجائے روزانہ ایک رکوع سمجھ کر پڑھیں', en: 'Prioritize Comprehension Alongside Daily Recitation' },
        detail: {
          ur: 'رمضان کے علاوہ بھی روزانہ ۱۰-۱۵ آیات ترجمے کے ساتھ پڑھنے کا معمول بنائیں۔',
          en: 'Read even 10–15 verses daily with translation so the Qur’an transforms heart and action.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'ریکارڈ شدہ آڈیو سن کر سجدہ تلاوت کا حکم سمجھیں', en: 'Recorded Audio Recitations & Sajda Tilawat' },
        detail: {
          ur: 'موبائل یا ریڈیو پر ریکارڈنگ سننے سے سجدہ واجب نہیں ہوتا (سوائے براہِ راست تلاوت کے)، البتہ احترام میں کر لینے میں حرج نہیں۔',
          en: 'Pre-recorded audio does not obligate Sajda Tilawat, whereas live recitation listened to attentively does.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        73,
        20,
        'پس قرآن میں سے جتنا آسانی سے میسر ہو پڑھا کرو۔',
        'So recite what is easy [for you] of the Qur’an.',
        {
          ur: 'اپنی استطاعت کے مطابق پابندی سے تلاوتِ قرآن کرنے کی آسان قرآنی ہدایت۔',
          en: 'Encourages steady, manageable daily recitation of the Qur’an.',
        }
      ),
      quranRef(
        16,
        98,
        'پس جب تم قرآن پڑھنے لگو تو اللہ کی پناہ مانگو شیطان مردود سے۔',
        'So when you recite the Qur’an, [first] seek refuge in Allah from Satan, the expelled [from His mercy].',
        {
          ur: 'تلاوت شروع کرتے وقت تعوذ (اعوذ باللہ) پڑھنے کا قرآنی حکم۔',
          en: 'Mandates beginning Qur’an recitation with Isti’adhah.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('tirmidhi-2910', {
        ur: 'قرآنِ مجید کے ہر ایک حرف کی تلاوت پر دس نیکیوں کے وعدے کی صحیح حدیث۔',
        en: 'Promises ten rewards for every single letter recited from the Book of Allah.',
      }),
      hadithRef('muslim-244', {
        ur: 'ابنِ آدم کے سجدۂ تلاوت کرنے پر شیطان کے حسرت سے رونے اور جنت کی بشارت کی صحیح حدیث۔',
        en: 'Reveals how performing Sajda Tilawat humbles Satan and affirms sincere submission.',
      }),
      hadithRef('bukhari-5027', {
        ur: 'بہترین شخص وہ ہے جو خود قرآن سیکھے اور دوسروں کو سکھائے—صحیح بخاری کی جامع حدیث۔',
        en: 'Honors learning and teaching the Qur’an as the finest pursuit.',
      }),
    ],
    faqs: [
      {
        id: 'qt-q1',
        question: { ur: 'اگر دورانِ تلاوت سجدہ کی آیت آئے اور اس وقت قبلہ یا وضو کی سہولت نہ ہو تو کیا بعد میں سجدہ کر سکتے ہیں؟', en: 'Can Sajda Tilawat be delayed slightly if read while traveling or without Wudu?' },
        answer: {
          ur: 'جی ہاں! فوراً کرنا سنت و بہتر ہے، لیکن اگر کسی عذر سے تاخیر ہو جائے تو بعد میں باوضو ہو کر وہ سجدہ ادا کیا جا سکتا ہے، گناہ نہیں۔',
          en: 'Yes. Performing it immediately is best, yet making it up later once Wudu and Qiblah direction are available is completely valid.',
        },
        reference: 'Classical Fiqh on Sajda Tilawat outside prayer',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'موبائل میں بغیر وضو قرآن نہ کھولنا (بے جا وہم)، یا کاغذی قرآن کو پھاڑ پھینکنے کے بجائے پرانے بوسیدہ اوراق کا بے ادبی سے کوڑے میں ڈال دینا۔', en: 'Either fearing phone reading without Wudu or carelessly discarding worn Quranic pages into regular trash.' },
        correction: {
          ur: 'موبائل اسکرین پر بغیر وضو پڑھنا جائز ہے؛ اور بوسیدہ قرآنی اوراق کو احترام سے پاک زمین میں دفن کر دیں یا پاک طریقے سے محفوظ تلف کر دیں۔',
          en: 'Digital screen reading without Wudu is permitted; bury or respectfully dispose of worn printed verses cleanly.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'scholarly-difference',
        title: { ur: 'سجدہ تلاوت واجب یا سنتِ مؤکدہ؟', en: 'Sajda Tilawat: Obligatory vs Confirmed Sunnah' },
        body: {
          ur: 'امام ابو حنیفہؒ کے نزدیک تلاوت کرنے اور سننے والے دونوں پر سجدہ تلاوت واجب ہے، جبکہ جمہور (شافعی، مالکی، حنبلی) کے نزدیک یہ انتہائی اہم سنتِ مؤکدہ ہے—تاہم اس کی عظمت کے پیشِ نظر کبھی ترک نہ کریں۔',
          en: 'Hanafi scholars classify it as Wajib while Shafi’i, Maliki, and Hanbali schools classify it as strongly emphasized Sunnah—either way, believers should observe it gladly.',
        },
      },
    ],
    researchSources: makeResearchSources('quran tilawat sajda tilawat aur masjid adab', 'Quran Etiquette & Sajda Tilawat — Muslim 244, Tirmidhi 2910', 'verified'),
    lastVerified: '2026-12-16',
  },

  // =========================================================================
  // 18. LIBAS, SAFAI & PERSONAL ADAB — 1 Remaining Topic
  // =========================================================================
  {
    id: 'sone-salam-ghar-mehman-adaab',
    categoryId: 'libas-safai-personal',
    subcategoryId: 'daily-sunnah-etiquette',
    title: {
      ur: 'سونے جاگنے، سلام و مصافحہ، گھر میں داخلے اور روزمرہ کے مسنون آداب',
      en: 'Sleeping, Greeting (Salam), Entering Homes & Daily Sunnah Etiquette',
    },
    shortSubtitle: {
      ur: 'دائیں کروٹ پر سونا اور معوذتین پڑھنا، سلام عام کرنے کی فضیلت، تین بار اجازت لینا اور غیر محرم سے مصافحے کا حکم',
      en: 'Sleeping on the right side with 3 Quls, spreading Salam, knocking 3 times & boundaries of shaking hands',
    },
    briefIntro: {
      ur: 'اسلام صرف مسجد تک محدود نہیں بلکہ گھر میں داخل ہونے سے لے کر سلام کرنے، مہمان سے ملنے اور رات کو بستر پر سونے تک ہر عمل کو عبادت اور اخلاقِ حسنہ میں ڈھال دیتا ہے۔ نبی اکرم ﷺ کی یہ روزمرہ سنتیں گھر میں برکت، آپس میں محبت اور قلبی سکون لاتی ہیں۔ اس مضمون میں روزمرہ زندگی کے تمام مسنون آداب جمع کیے گئے ہیں۔',
      en: 'Islam transforms every ordinary moment—stepping through a doorway, greeting a neighbor, shaking hands, and going to sleep—into dignified worship filled with peace and blessing. This guide compiles the authentic Sunnah etiquettes for sleeping, waking, spreading Salam, shaking hands modestly, and seeking permission before entering homes.',
    },
    explanationSections: [
      {
        id: 'entering-homes-and-salam',
        heading: { ur: 'گھر میں داخلے (اجازت)، سلام اور مصافحہ کے آداب', en: 'Seeking Permission, Spreading Salam & Handshake Etiquette' },
        body: {
          ur: 'قرآنِ مجید (۲۴:۲۷) حکم دیتا ہے کہ اپنے گھر کے علاوہ کسی کے گھر میں بغیر اجازت اور گھر والوں کو سلام کیے داخل نہ ہوں۔ صحیح بخاری (۶۲۴۵) میں نبی ﷺ نے فرمایا کہ تین مرتبہ اجازت طلب کرو، اگر اجازت نہ ملے تو خوش دلی سے واپس لوٹ جاؤ۔ نیز اپنے گھر میں بھی داخل ہوں تو اہلِ خانہ کو "اَلسَّلَامُ عَلَيْكُمْ" کہیں (۲۴:۶۱)۔',
          en: 'Qur’an 24:27 forbids entering anyone else’s home without asking permission and greeting with peace; Bukhari 6245 limits knocking/calling to three polite attempts before leaving respectfully if unanswered. Entering your own home, greet your family warmly with Salam (Qur’an 24:61).',
        },
        bullets: [
          {
            ur: 'سلام میں پہل: سواری والا پیدل کو، چلنے والا بیٹھے کو، کم تعداد والے زیادہ کو اور چھوٹا بڑے کو سلام کرے (بخاری ۶۲۳۱)—مگر بڑا چھوٹوں کو سلام کر لے تو یہ عاجزی اور اعلیٰ اخلاق ہے۔',
            en: 'Greeting Order: The rider greets the walker, the walker greets the seated, small groups greet larger ones, and younger greets elder (Bukhari 6231).',
          },
          {
            ur: 'مصافحہ کا شرعی دائرہ: مرد مردوں سے اور خواتین خواتین یا محرموں سے مصافحہ کریں (مسند احمد/نسائی کے مطابق نبی ﷺ نے کبھی کسی غیر محرم عورت کا ہاتھ نہیں چھوا)۔ نیز "ہائے/ہیلو" کے بجائے مکمل "اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ" کہنے کی عادت ڈالیں۔',
            en: 'Handshakes: Warm handshakes between same gender or Mahrams bring forgiveness; avoid handshakes with non-mahram adults out of Prophetic modesty.',
          },
        ],
      },
      {
        id: 'sleeping-waking-sunnah',
        heading: { ur: 'سونے اور جاگنے کی مسنون ترتیب اور اذکار', en: 'Prophetic Etiquette for Sleeping & Waking Up' },
        body: {
          ur: 'رات کو باوضو ہو کر بستر جھاڑیں، دائیں کروٹ پر سوئیں (الٹے پیٹ کے بل لیٹنے سے منع فرمایا گیا)، تسبیحِ فاطمی (۳۳ بار سبحان اللہ، ۳۳ الحمدللہ، ۳۴ اللہ اکبر)، آیۃ الکرسی اور آخری تینوں قل پڑھ کر ہاتھوں پر دم کر کے پورے جسم پر پھیر لیں (بخاری ۵۰۱۷)۔ صبح بیدار ہوتے ہی آنکھیں ملتے ہوئے "اَلْحَمْدُ لِلّٰهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ" پڑھیں۔',
          en: 'Before sleeping, perform light Wudu, dust off the bedding, lie on your right side (avoid sleeping flat on your stomach), recite Ayat al-Kursi, Tasbih Fatimi (33/33/34), and blow Al-Ikhlas/Al-Falaq/An-Nas thrice over your palms wiping across your body (Bukhari 5017). Upon waking, thank Allah: "Alhamdulillahil-ladhi ahyana ba’da ma amatana wa ilayhin-nushur."',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'اپنے گھر کے بچوں کو بھی کمرے میں داخلے سے قبل اجازت سکھائیں', en: 'Teach Children to Knock Before Entering Rooms' },
        detail: {
          ur: 'سورۃ النور (۲۴:۵۸-۵۹) کی تعلیم کے مطابق خاندان میں پرائیویسی اور باہمی احترام کا ماحول بنائیں۔',
          en: 'Follow Qur’an 24:58–59 by nurturing mutual privacy and knocking at closed doors even within one family.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'سوتے وقت اسکرین بند کر کے مسنون اذکار پڑھیں', en: 'Replace Late-Night Phone Scrolling With Sleep Adhkar' },
        detail: {
          ur: 'فون کو بستر سے دور رکھ کر آیۃ الکرسی اور معوذتین پڑھ کر سونا پرسکون نیند اور روحانی حفاظت کی ضمانت ہے۔',
          en: 'Put devices away 15 minutes early and sleep protected by Ayat al-Kursi and the three Quls.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        24,
        27,
        'اے ایمان والو! اپنے گھروں کے سوا دوسرے گھروں میں داخل نہ ہو یہاں تک کہ تم اجازت لے لو اور ان کے رہنے والوں کو سلام کر لو۔',
        'O you who have believed, do not enter houses other than your own houses until you ascertain welcome and greet their inhabitants.',
        {
          ur: 'گھروں کی پرائیویسی، اجازت لینے اور سلام کرنے کا بنیادی قرآنی قانون۔',
          en: 'Establishes privacy, seeking permission, and greeting upon entering any residence.',
        }
      ),
      quranRef(
        4,
        86,
        'اور جب تمہیں سلام (تحیہ) کیا جائے تو تم اس سے بہتر طریقے سے جواب دو یا کم از کم ویسا ہی لوٹا دو۔',
        'And when you are greeted with a greeting, greet [in return] with one better than it or [at least] return it [in a like manner].',
        {
          ur: 'سلام کا مکمل یا اس سے بڑھ کر خوبصورت جواب دینے کی قرآنی ہدایت۔',
          en: 'Mandates returning greetings warmly with equal or greater kindness.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-6231', {
        ur: 'معاشرتی سلام میں پہل کرنے کی خوبصورت نبوی ترتیب کا صحیح بخاری سے بیان۔',
        en: 'Outlines the graceful hierarchy of initiating Salam.',
      }),
      hadithRef('bukhari-6245', {
        ur: 'کسی کے گھر پر تین بار اجازت طلب کرنے اور جواب نہ ملنے پر عزت سے لوٹ جانے کی سنت۔',
        en: 'Teaches knocking three times politely and departing without offence if unanswered.',
      }),
      hadithRef('bukhari-5016', {
        ur: 'سونے سے قبل معوذتین پڑھ کر جسم پر ہاتھ پھیرنے کا صحیح نبوی معمول۔',
        en: 'Preserves the nightly protective routine of reciting the Mu’awwidhat.',
      }),
    ],
    faqs: [
      {
        id: 'ss-q1',
        question: { ur: 'مصافحہ ایک ہاتھ سے کرنا سنت ہے یا دونوں ہاتھوں سے؟', en: 'Is shaking hands with one hand or both hands Sunnah?' },
        answer: {
          ur: 'صحیح احادیث کے الفاظ عموماً ایک داہنے ہاتھ سے مصافحہ پر دلالت کرتے ہیں، جبکہ فقہِ حنفی میں احترام و محبت کے طور پر دونوں ہاتھوں سے پکڑنے کی بھی گنجائش بتائی گئی ہے (بخاری ۶۲۶۵ میں عبد اللہ بن مسعودؓ کی روایت کی روشنی میں)—دونوں جائز ہیں، اسے اختلاف و بحث کا مسئلہ نہ بنائیں۔',
          en: 'Both one-handed and two-handed handshakes are practiced respectfully across Sunni traditions (Bukhari 6265 mentions both hands held warmly during instruction)—never quarrel over such etiquette.',
        },
        reference: 'Sahih al-Bukhari 6265 & Abu Dawud 5212',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'کسی کے دروازے کے عین سامنے کھڑے ہو کر کھڑکی یا اندر جھانکنا، یا بن بلائے اندر گھس آنا۔', en: 'Peeking straight into someone’s doorway or windows while knocking.' },
        correction: {
          ur: 'دروازے کے دائیں یا بائیں جانب رخ کر کے کھڑے ہوں تاکہ اندرونی پردہ محفوظ رہے (ابو داؤد ۵۱۸۶)۔',
          en: 'Stand slightly to the left or right of the doorframe out of respect for household privacy.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'گھر سے نکلتے اور داخل ہوتے وقت دعا پڑھنا شیطان سے حفاظت ہے', en: 'Guardian Duas at the Doorway' },
        body: {
          ur: 'گھر سے نکلتے وقت "بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ..." اور داخل ہوتے وقت بسم اللہ و سلام پڑھنے سے گھر میں برکت رہتی ہے۔',
          en: 'Say Bismillah and Salam upon entering home so peace and blessing abide inside.',
        },
      },
    ],
    researchSources: makeResearchSources('sone salam ghar mein dakhil hone ke adaab', 'Daily Sunnah Etiquette — Bukhari 6231, 6245', 'verified'),
    lastVerified: '2026-12-16',
  },

  // =========================================================================
  // 19. DUA, ZIKR & RUQYAH — 1 Remaining Topic
  // =========================================================================
  {
    id: 'subah-shaam-azkar-bimari-ruqyah',
    categoryId: 'dua-zikr-ruqyah',
    subcategoryId: 'masnoon-ruqyah-healing',
    title: {
      ur: 'صبح و شام کے مسنون اذکار، بیماری کی دعائیں، قرآن سے دم اور دعا کی غلطیاں',
      en: 'Morning & Evening Adhkar, Illness Duas, Quranic Healing & Common Mistakes in Dua',
    },
    shortSubtitle: {
      ur: 'سيد الاستغفار، معوذتین و آیۃ الکرسی کی روزانہ حصار، مریض کے لیے مسنون دم، اور دعا قبول نہ ہونے کی شکوہ و جلد بازی سے بچاؤ',
      en: 'Daily fortress of Sayyidul Istighfar & Quls, authentic healing Ruqyah over sick loved ones & guarding Dua etiquette',
    },
    briefIntro: {
      ur: 'صبح اور شام کے مسنون اذکار مومن کا روحانی قلعہ ہیں جو اسے شیطانی وسوسوں، حسد، نظرِ بد اور ناگہانی آفات سے اللہ کی پناہ میں رکھتے ہیں۔ اسی طرح بیماری میں طبی علاج کے ساتھ ساتھ قرآنِ مجید سے مسنون دم (رقیہ) کرنا نبی اکرم ﷺ کی پیاری سنت ہے۔ اس مضمون میں صبح و شام کے بنیادی اذکار، بیماری کی دعائیں اور دعا مانگنے میں عام غلطیوں کی اصلاح بیان کی گئی ہے۔',
      en: 'Morning and evening Adhkar serve as a believer’s spiritual fortress against anxiety, envy, the evil eye, and sudden harm. Likewise, pairing proper medical treatment with prophetic Quranic healing (Ruqyah) is an established Sunnah. This guide compiles the essential daily Adhkar, healing supplications for the ill, and common mistakes that hinder Dua.',
    },
    explanationSections: [
      {
        id: 'morning-evening-adhkar',
        heading: { ur: 'صبح و شام کے اہم اور مجرب مسنون اذکار', en: 'Essential Morning & Evening Fortress Adhkar' },
        body: {
          ur: 'فجر کے بعد طلوعِ آفتاب تک اور عصر کے بعد غروبِ آفتاب (یا عشا سے قبل) تک صبح و شام کے مسنون اذکار کا بہترین وقت ہے۔ اہم ترین اذکار درج ذیل ہیں:',
          en: 'Best recited after Fajr and after Asr (until evening):',
        },
        bullets: [
          {
            ur: 'آیۃ الکرسی (۱ بار) اور آخری تینوں قل یعنی سورۃ الاخلاص، الفلق اور الناس (۳-۳ بار): ہر شر و آفت سے حفاظت کے لیے کافی ہیں۔',
            en: 'Ayat al-Kursi (once) and Surah Al-Ikhlas, Al-Falaq, An-Nas (three times each): "Sufficient for you against everything" (Abu Dawud 5082).',
          },
          {
            ur: 'سید الاستغفار (صحیح بخاری ۶۳۰۶): صبح پڑھ کر شام سے پہلے وفات ہو یا شام پڑھ کر صبح سے پہلے، سچے یقین سے پڑھنے والا جنتی ہے۔',
            en: 'Sayyidul Istighfar (Bukhari 6306): The master prayer for forgiveness guaranteeing Jannah for one who recites it with firm conviction.',
          },
          {
            ur: 'حَسْبِيَ اللّٰهُ لَا إِلٰهَ إِلَّا هُوَ... (۷ بار) اور بِسْمِ اللّٰهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ... (۳ بار): اچانک بیماری و مصیبت سے بچاؤ کی دعا۔',
            en: '"Bismillahil-ladhi la yadurru ma’as-mihi shay’un fil-ardi wa la fis-sama’i wa huwas-Sami’ul-‘Alim" (3x).',
          },
        ],
      },
      {
        id: 'illness-ruqyah-and-dua-mistakes',
        heading: { ur: 'بیماری میں مسنون رقیہ (دم) اور دعا میں عام غلطیاں', en: 'Authentic Illness Ruqyah & Mistakes That Hinder Dua' },
        body: {
          ur: 'بیماری کی صورت میں اپنا دایاں ہاتھ درد کی جگہ رکھ کر ۳ بار بسم اللہ اور ۷ بار "أَعُوذُ بِاللّٰهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ" پڑھیں (صحیح مسلم ۲۲۰۲)۔ نیز سورۃ الفاتحہ، آیۃ الکرسی اور معوذتین پڑھ کر مریض پر دم کریں۔ دعا مانگتے وقت چند عام غلطیوں سے بچیں: (۱) حرام کمائی کھاتے رہنا کیونکہ حرام غذا دعا کی قبولیت روک دیتی ہے، (۲) دل کی غفلت سے زبان ہلانا، (۳) دعا میں جلد بازی کر کے شکوہ کرنا کہ "میں نے بہت دعا کی مگر قبول نہ ہوئی"۔',
          en: 'When in pain, place your right hand on the spot, say Bismillah thrice, and recite seven times: "A’udhu billahi wa qudratihi min sharri ma ajidu wa uhadhir" (Muslim 2202), alongside Al-Fatihah and the Quls. Guard Dua acceptance by avoiding three pitfalls: unlawful earnings, heedless distraction, and impatient complaining that Allah did not answer quickly.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'فجر اور عصر کے بعد صرف ۵ منٹ اذکار کے لیے مقرر کریں', en: 'Dedicate Five Calm Minutes After Fajr & Asr' },
        detail: {
          ur: 'النور کے "مسنون دعائیں" سیکشن میں تمام صبح و شام کے اذکار عربی و ترجمے کے ساتھ محفوظ ہیں—روزانہ پڑھنے کی عادت ڈالیں۔',
          en: 'Follow the morning/evening Adhkar checklist inside Al Noor’s Duas library every day consistently.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'دوا اور دعا دونوں کو ساتھ لے کر چلیں', en: 'Combine Proper Medical Treatment With Prophetic Ruqyah' },
        detail: {
          ur: 'طبی علاج کرانا توکل کے خلاف نہیں بلکہ سنتِ نبوی ہے، ساتھ قرآن سے شفا مانگیں۔',
          en: 'Consult qualified doctors while seeking healing spiritually through Qur’an and Dua.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        7,
        55,
        'اپنے رب کو عاجزی و گڑگڑاہٹ اور چپکے چپکے (خفیہ آواز سے) پکارو؛ بے شک وہ حد سے بڑھنے والوں کو پسند نہیں کرتا۔',
        'Call upon your Lord in humility and privately; indeed, He does not like transgressors.',
        {
          ur: 'دعا میں عاجزی، اعتدال اور تکلف سے پاک اخلاص کی قرآنی تعلیم۔',
          en: 'Teaches humble, quiet, sincere supplication without artificial show.',
        }
      ),
      quranRef(
        13,
        28,
        'سن لو! اللہ کے ذکر ہی سے دلوں کو اطمینان نصیب ہوتا ہے۔',
        'Unquestionably, by the remembrance of Allah hearts are assured.',
        {
          ur: 'ذکرِ الٰہی کو قلبی سکون و بے چینی کے علاج کا ذریعہ قرار دینے والی آیت۔',
          en: 'Establishes Dhikr as the anchor of inner tranquility.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('bukhari-6306', {
        ur: 'صبح و شام پڑھی جانے والی افضل ترین بخشش کی دعا (سید الاستغفار) کی صحیح حدیث۔',
        en: 'Preserves the text and extraordinary promise of Sayyidul Istighfar.',
      }),
      hadithRef('bukhari-5736', {
        ur: 'سورۃ الفاتحہ کے ذریعے صحیح شرعی دم (رقیہ) کرنے اور اس کے نفع بخش ہونے کی حدیث۔',
        en: 'Validates reciting Surah Al-Fatihah as genuine healing Ruqyah.',
      }),
      hadithRef('bukhari-6340', {
        ur: 'دعا میں جلد بازی اور شکوہ چھوڑ کر مستقل مزاجی سے مانگنے کی نبوی نصیحت۔',
        en: 'Warns against impatiently giving up on Dua.',
      }),
    ],
    faqs: [
      {
        id: 'sb-q1',
        question: { ur: 'اگر کسی دن صبح کے اذکار سورج نکلنے کے بعد یا عصر کے بجائے رات کو یاد آئیں تو کیا پڑھ سکتے ہیں؟', en: 'Can missed morning or evening Adhkar be recited slightly later?' },
        answer: {
          ur: 'جی ہاں! اگر فجر کے بعد بھول جائیں تو دوپہر سے پہلے، اور عصر کے بعد رہ جائیں تو رات کو سونے سے پہلے پڑھ لیں، ان شاء اللہ پوری برکت و حفاظت حاصل ہوگی۔',
          en: 'Yes. If missed after Fajr or Asr, recite them later in the morning or evening—Allah honors consistent sincere remembrance.',
        },
        reference: 'Sahih Muslim 2726 & continuity in daily Dhikr',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'گلے میں گنڈے، غیر شرعی نقش یا نامعلوم الفاظ والے تعویذ لٹکانا۔', en: 'Wearing unverified amulets, strange talismans, or knots around the neck.' },
        correction: {
          ur: 'صرف مسنون اذکار، قرآنی آیات اور صحیح دعاؤں سے خود دم کریں اور اللہ پر توکل رکھیں۔',
          en: 'Rely strictly on clear Quranic verses, authentic Duas, and Allah’s direct protection.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'caution',
        title: { ur: 'نحوست یا بدشگونی کا کوئی وجود نہیں', en: 'Reject Omens & Superstitions' },
        body: {
          ur: 'کالی بلی، صفر کا مہینہ، آنکھ پھڑکنا یا کسی نمبر کو منحوس سمجھنا اسلامی عقیدے کے خلاف ہے؛ توکل علی اللہ ہی اصل طاقت ہے۔',
          en: 'Black cats, specific dates, or superstitions hold zero power; place complete trust in Allah.',
        },
      },
    ],
    researchSources: makeResearchSources('subah shaam ke azkar aur bimari ka ruqyah', 'Morning/Evening Adhkar & Healing Ruqyah — Bukhari 6306, 5736', 'verified'),
    relatedTools: [
      { to: '/library/duas', icon: 'ri-hand-heart-line', label: { ur: 'مسنون دعائیں کھولیں', en: 'Open Masnoon Duas' } },
    ],
    lastVerified: '2026-12-16',
  },

  // =========================================================================
  // 20. EDUCATION, CAREER & SOCIAL MEDIA — 1 Remaining Topic
  // =========================================================================
  {
    id: 'talib-ilm-exam-copyright-workplace',
    categoryId: 'taleem-rozgar-social-media',
    subcategoryId: 'education-career',
    title: {
      ur: 'طلباء کی ذمہ داریاں، امتحان میں نقل، کاپی رائٹ اور دفتری تعامل کے آداب',
      en: 'Student Duties, Exam Honesty, Copyright & Workplace Conduct',
    },
    shortSubtitle: {
      ur: 'علمِ نافع کا حصول، نقل و سرقہ علمی (Plagiarism) کی حرمت، سافٹ ویئر/کتب کاپی رائٹ اور مخلوط تعلیمی و دفتری ماحول کی حدود',
      en: 'Seeking beneficial knowledge, banning exam cheating & plagiarism, respecting intellectual property & workplace modesty',
    },
    briefIntro: {
      ur: 'اسلام نے علم کے حصول کو ہر مسلمان مرد و عورت پر فرض قرار دیا ہے اور عالم و طالبِ علم کا مقام بلند فرمایا ہے۔ لیکن تعلیم اور پیشہ ورانہ کیریئر تبھی باعزت اور حلال روزگار کا ذریعہ بنتے ہیں جب طلباء نقل و جعلی اسائنمنٹس سے بچیں، مصنفین و ڈویلپرز کے کاپی رائٹ کا احترام کریں اور تعلیمی اداروں یا دفاتر میں شرم و حیا اور پیشہ ورانہ وقار برقرار رکھیں۔ اس مضمون میں ان تمام عملی پہلوؤں کی رہنمائی موجود ہے۔',
      en: 'Islam elevates the pursuit of beneficial knowledge to a noble duty. Yet education and career only yield blessed Halal income when built upon integrity—refusing exam cheating and academic plagiarism, respecting intellectual property/copyrights, and maintaining professionalism and modesty in shared campuses or workplaces. This guide outlines practical guidance for students and professionals.',
    },
    explanationSections: [
      {
        id: 'student-integrity-and-ip',
        heading: { ur: 'طلباء کی امانتداری، امتحان میں نقل اور علمی سرقہ (Plagiarism)', en: 'Academic Integrity, Anti-Cheating & Respecting Intellectual Property' },
        body: {
          ur: 'امتحان میں نقل کرنا، جعلی میڈیکل سرٹیفکیٹ بنوانا، یا دوسروں کے تحقیقی مقالات (Assignments/Thesis) کو اپنا نام دے کر جمع کرانا صریح دھوکہ اور جھوٹ ہے جس پر حدیث "مَنْ غَشَّ فَلَيْسَ مِنَّا" لاگو ہوتی ہے۔ نقل سے ملنے والی ڈگری جھوٹی گواہی کے مترادف ہے جس کی بنیاد پر ملنے والی ملازمت اور تنخواہ میں برکت ختم ہو جاتی ہے۔',
          en: 'Cheating on exams, forging attendance/medical excuses, or submitting plagiarized/purchased essays violates "Whoever deceives is not of us" (Muslim 283). An unearned credential misleads future employers and taints career foundations.',
        },
        bullets: [
          {
            ur: 'کاپی رائٹ اور پیڈ کورسز/سافٹ ویئر: جدید معتبر فقہی مجامع (جیسے اسلامی فقہ اکیڈمی جدہ) کے فیصلے کے مطابق کتب، سافٹ ویئر، ایپس اور تخلیقی مواد مالی حقوق (Intellectual Property) میں شامل ہیں—ان کی پائریسی کر کے بیچنا یا مالک کی اجازت کے بغیر چوری شدہ کریک ورژن استعمال کرنا حق تلفی ہے۔',
            en: 'Copyright & Piracy: Contemporary Fiqh councils recognize software, courses, and published books as protected intellectual property—avoid pirated cracks or redistributing paid courses illegally.',
          },
        ],
      },
      {
        id: 'workplace-and-campus-conduct',
        heading: { ur: 'مخلوط یونیورسٹی، دفتر اور پیشہ ورانہ تعامل کی شرعی حدود', en: 'Campus & Workplace Modesty, Respect & Collaboration' },
        body: {
          ur: 'ضروری تعلیم اور حلال روزگار کے لیے یونیورسٹی یا دفتر میں کام کرنا جائز ہے، بشرطیکہ شرعی حدود کی پابندی کی جائے: (۱) مرد و خواتین دونوں حیا و وقار والا لباس اپنائیں، (۲) نگاہوں کی حفاظت کریں (۲۴:۳۰-۳۱)، (۳) گفتگو صرف کام یا تعلیم کی ضرورت تک باوقار اور شائستہ رکھیں (بلا وجہ بے تکلفی، فحش لطائف اور تنہائی/خلوت سے پرہیز کریں)، اور (۴) ہر حال میں اپنی نمازوں کے اوقات کی حفاظت کریں۔',
          en: 'Studying or working in mixed institutions for legitimate knowledge or Halal livelihood is permissible when upholding Islamic boundaries: modest dignified attire, lowering the gaze (Qur’an 24:30–31), strictly professional respectful speech without casual flirtation or private seclusion, and protecting daily prayer times.',
        },
      },
    ],
    practicalSteps: [
      {
        stepNumber: 1,
        title: { ur: 'پڑھائی اور پیشہ ورانہ تیاری میں اللہ کی مدد مانگ کر محنت کریں', en: 'Combine Sincere Study Effort With Dua for Beneficial Knowledge' },
        detail: {
          ur: 'نبی ﷺ کی دعا "اَللّٰهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا" پڑھیں اور ہمیشہ اپنی محنت سے امتحان دیں۔',
          en: 'Seek beneficial knowledge ("Allahumma inni as’aluka ‘ilman nafi’an") and accept honest grades over dishonest shortcuts.',
        },
      },
      {
        stepNumber: 2,
        title: { ur: 'کام کی جگہ میں باوقار حدود اور اوقاتِ نماز طے رکھیں', en: 'Maintain Clear Professional Boundaries & Prayer Times at Work' },
        detail: {
          ur: 'لنچ بریک یا وقفے میں نماز کی ادائیگی اور ساتھیوں سے شائستہ مگر باوقار تعامل برقرار رکھیں۔',
          en: 'Use break periods calmly for Salah and uphold polite, focused professionalism with all colleagues.',
        },
      },
    ],
    quranRefs: [
      quranRef(
        39,
        9,
        'آپ فرما دیجیے: کیا جاننے والے (علم والے) اور نہ جاننے والے برابر ہو سکتے ہیں؟ نصیحت تو صرف عقل والے ہی قبول کرتے ہیں۔',
        'Say, "Are those who know equal to those who do not know?" Only they will remember [who are] people of understanding.',
        {
          ur: 'سچے علم، تحقیق اور محنت کی فضیلت بیان کرنے والی عظیم آیت۔',
          en: 'Elevates genuine knowledge and thoughtful integrity.',
        }
      ),
      quranRef(
        5,
        2,
        'نیکی اور پرہیزگاری میں تعاون کرو اور گناہ و زیادتی پر مدد نہ کرو۔',
        'And cooperate in righteousness and piety, but do not cooperate in sin and aggression.',
        {
          ur: 'امتحان میں دوست کو نقل کرانے یا دفتر میں غلط کام میں ساتھ دینے سے بچنے کا قرآنی اصول۔',
          en: 'Forbids helping friends cheat on tests or assisting unethical office practices.',
        }
      ),
    ],
    hadithRefs: [
      hadithRef('muslim-6853', {
        ur: 'علم کی تلاش میں نکلنے والے کے لیے اللہ کی طرف سے جنت کا راستہ آسان کرنے کی عظیم صحیح حدیث۔',
        en: 'Promises that whoever treads a path seeking knowledge, Allah makes easy for them a path to Paradise.',
      }),
      hadithRef('bukhari-52', {
        ur: 'علم و عمل میں استقامت اور مشتبہ معاملات سے بچ کر اپنا دین و عزت محفوظ رکھنے کی تعلیم۔',
        en: 'Teaches guarding faith and honor by staying far away from dubious shortcuts.',
      }),
    ],
    faqs: [
      {
        id: 'te-q1',
        question: { ur: 'اگر امتحان میں کوئی دوست نقل مانگے اور نہ دینے پر ناراض ہو تو کیا کریں؟', en: 'What if a close friend demands exam answers and gets angry when refused?' },
        answer: {
          ur: 'اللہ کی ناراضگی کے مقابلے میں دوست کی ناراضگی کوئی وزن نہیں رکھتی؛ امتحان سے پہلے اس کی تیاری میں مدد کریں، مگر پرچے میں نقل کرا کر خود کو اور اسے حرام دھوکے میں شریک نہ کریں۔',
          en: 'Help friends study sincerely BEFORE the exam—never share answers during the test, as Allah’s pleasure outweighs temporary human displeasure.',
        },
        reference: 'Sahih Muslim 101 & Qur’an 5:2',
      },
    ],
    commonMistakes: [
      {
        mistake: { ur: 'مفت یا اوپن سورس متبادل موجود ہونے کے باوجود بلا وجہ کریک شدہ پیڈ سافٹ ویئر یا چوری شدہ کورسز تقسیم کرنا۔', en: 'Pirating paid software or sharing paid courses illegally when free/open-source tools exist.' },
        correction: {
          ur: 'جائز لائسنس خریدیں، مفت اوپن سورس استعمال کریں یا طلباء ڈسکاؤنٹ سے فائدہ اٹھائیں۔',
          en: 'Use legitimate free/open-source software, student licenses, or purchase valid access.',
        },
      },
    ],
    importantNotes: [
      {
        type: 'general',
        title: { ur: 'دینی و دنیاوی علم دونوں امت کی ضرورت ہیں', en: 'Excellence in Both Sacred & Worldly Fields' },
        body: {
          ur: 'میڈیکل، انجینئرنگ، سافٹ ویئر، تدریس اور قانون جیسے دنیاوی علوم اگر اللہ کی رضا، دیانتداری اور خلقِ خدا کی خدمت کی نیت سے سیکھے جائیں تو وہ بھی صدقہ اور عبادت بن جاتے ہیں۔',
          en: 'Medicine, engineering, software, teaching, and trades all become worship when pursued sincerely to serve humanity lawfully.',
        },
      },
    ],
    researchSources: makeResearchSources('talib ilm exam cheating copyright workplace', 'Student & Workplace Ethics — Muslim 6853, Qur’an 39:9', 'verified'),
    lastVerified: '2026-12-16',
  },
];
