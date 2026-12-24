export interface TasbeehReward {
  id: string;
  source: string;
  reference: string;
  grading: string;
  arabic?: string;
  translationEn: string;
  translationUr: string;
  recommendedCount?: string;
}

export interface TasbeehItem {
  id: string;
  ar: string;
  translit: string;
  meaningEn: string;
  ur: string;
  target: number;
  category: 'after-salah' | 'daily' | 'istighfar' | 'salawat';
  rewards: TasbeehReward[];
}

/**
 * Verified Masnoon Tasbeehat collection.
 * CRITICAL: Every Hadith reward is kept strictly separate with its own book,
 * reference number, and grading — narrations are never merged together.
 */
export const TASBEEH_ITEMS: TasbeehItem[] = [
  {
    id: 'subhanallah',
    ar: 'سُبْحَانَ اللَّهِ',
    translit: 'SubhanAllah',
    meaningEn: 'Glory be to Allah',
    ur: 'اللہ ہر عیب سے پاک ہے',
    target: 33,
    category: 'after-salah',
    rewards: [
      {
        id: 'muslim-2698',
        source: 'Sahih Muslim',
        reference: '2698',
        grading: 'Sahih',
        recommendedCount: '100x',
        translationEn:
          'Whoever says “SubhanAllah” one hundred times has 1,000 good deeds written for him, or 1,000 sins wiped away.',
        translationUr:
          'جو شخص سو مرتبہ ’’سبحان اللہ‘‘ کہے، اس کے لیے ایک ہزار نیکیاں لکھ دی جاتی ہیں یا اس کے ایک ہزار گناہ مٹا دیے جاتے ہیں۔',
      },
      {
        id: 'muslim-597-a',
        source: 'Sahih Muslim',
        reference: '597',
        grading: 'Sahih',
        recommendedCount: '33x after Salah',
        translationEn:
          'Part of the Prophetic tasbeeh after every obligatory prayer: 33x SubhanAllah, 33x Alhamdulillah, 33x Allahu Akbar, completed with “La ilaha illallahu wahdahu...” — sins are forgiven even if like the foam of the sea.',
        translationUr:
          'ہر فرض نماز کے بعد ۳۳ بار سبحان اللہ، ۳۳ بار الحمد للہ، ۳۳ بار اللہ اکبر اور ۱۰۰ واں کلمہ توحید پڑھنے سے گناہ معاف کر دیے جاتے ہیں خواہ سمندر کے جھاگ کے برابر ہوں۔',
      },
    ],
  },
  {
    id: 'alhamdulillah',
    ar: 'الْحَمْدُ لِلَّهِ',
    translit: 'Alhamdulillah',
    meaningEn: 'All praise is due to Allah',
    ur: 'تمام تعریفیں اللہ کے لیے ہیں',
    target: 33,
    category: 'after-salah',
    rewards: [
      {
        id: 'muslim-223',
        source: 'Sahih Muslim',
        reference: '223',
        grading: 'Sahih',
        translationEn:
          '“Alhamdulillah fills the Scale (Mizan), and SubhanAllah and Alhamdulillah fill what is between the heavens and the earth.”',
        translationUr:
          '’’الحمد للہ‘‘ میزانِ عمل کو بھر دیتا ہے، اور ’’سبحان اللہ‘‘ اور ’’الحمد للہ‘‘ آسمانوں اور زمین کے درمیان کی جگہ بھر دیتے ہیں۔',
      },
      {
        id: 'tirmidhi-3383-h',
        source: 'Jami‘ at-Tirmidhi',
        reference: '3383',
        grading: 'Hasan Gharib',
        translationEn:
          '“The best remembrance is La ilaha illallah, and the best supplication (du‘a) is Alhamdulillah.”',
        translationUr:
          '’’سب سے افضل ذکر لا الہ الا اللہ ہے، اور سب سے افضل دعا الحمد للہ ہے۔‘‘',
      },
    ],
  },
  {
    id: 'allahuakbar',
    ar: 'اللَّهُ أَكْبَرُ',
    translit: 'Allahu Akbar',
    meaningEn: 'Allah is the Greatest',
    ur: 'اللہ سب سے بڑا ہے',
    target: 34,
    category: 'after-salah',
    rewards: [
      {
        id: 'muslim-595',
        source: 'Sahih Muslim',
        reference: '595',
        grading: 'Sahih',
        recommendedCount: '33x / 34x after Salah',
        translationEn:
          'Taught to the poor Companions who wished to match the charity of the wealthy: say SubhanAllah, Alhamdulillah, and Allahu Akbar 33 times after each prayer.',
        translationUr:
          'فقیر صحابہؓ کو صدقہ و خیرات کا اجر پانے کے لیے تعلیم دی گئی کہ ہر نماز کے بعد سبحان اللہ، الحمد للہ اور اللہ اکبر ۳۳، ۳۳ مرتبہ پڑھیں۔',
      },
      {
        id: 'muslim-2137-a',
        source: 'Sahih Muslim',
        reference: '2137',
        grading: 'Sahih',
        translationEn:
          'One of the four phrases most beloved to Allah: SubhanAllah, Alhamdulillah, La ilaha illallah, and Allahu Akbar.',
        translationUr:
          'اللہ تعالیٰ کے نزدیک چار سب سے محبوب کلمات میں شامل: سبحان اللہ، الحمد للہ، لا الہ الا اللہ، اور اللہ اکبر۔',
      },
    ],
  },
  {
    id: 'tahlil',
    ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
    translit: 'La ilaha illallah',
    meaningEn: 'There is no deity worthy of worship except Allah',
    ur: 'اللہ کے سوا کوئی معبود نہیں',
    target: 100,
    category: 'daily',
    rewards: [
      {
        id: 'tirmidhi-3383-t',
        source: 'Jami‘ at-Tirmidhi',
        reference: '3383',
        grading: 'Hasan Gharib',
        translationEn:
          '“The best remembrance (dhikr) is La ilaha illallah, and the best supplication is Alhamdulillah.”',
        translationUr:
          '’’سب سے افضل ذکر لا الہ الا اللہ ہے، اور سب سے افضل دعا الحمد للہ ہے۔‘‘',
      },
      {
        id: 'bukhari-6404',
        source: 'Sahih al-Bukhari',
        reference: '99 / 6570',
        grading: 'Sahih',
        translationEn:
          'The happiest person with the Prophet’s ﷺ intercession on the Day of Resurrection is the one who says “La ilaha illallah” sincerely from the heart.',
        translationUr:
          'قیامت کے دن شفاعتِ نبوی ﷺ سے سب سے زیادہ فیض پانے والا وہ شخص ہوگا جو سچے دل سے ’’لا الہ الا اللہ‘‘ کہے۔',
      },
    ],
  },
  {
    id: 'istighfar',
    ar: 'أَسْتَغْفِرُ اللَّهَ',
    translit: 'Astaghfirullah',
    meaningEn: 'I seek forgiveness from Allah',
    ur: 'میں اللہ سے معافی مانگتا ہوں',
    target: 100,
    category: 'istighfar',
    rewards: [
      {
        id: 'muslim-2702',
        source: 'Sahih Muslim',
        reference: '2702',
        grading: 'Sahih',
        recommendedCount: '100x daily',
        translationEn:
          'The Messenger of Allah ﷺ said: “O people, repent to Allah, for I seek His forgiveness one hundred times a day.”',
        translationUr:
          'رسول اللہ ﷺ نے فرمایا: ’’اے لوگو! اللہ کے حضور توبہ کرو، بے شک میں دن میں سو مرتبہ اس سے استغفار کرتا ہوں۔‘‘',
      },
      {
        id: 'muslim-591',
        source: 'Sahih Muslim',
        reference: '591',
        grading: 'Sahih',
        recommendedCount: '3x after Salah',
        translationEn:
          'When the Prophet ﷺ finished his prayer, he would seek forgiveness (Astaghfirullah) three times before reciting the closing remembrance.',
        translationUr:
          'نبی کریم ﷺ جب نماز سے سلام پھیرتے تو تین مرتبہ استغفراللہ فرماتے۔',
      },
    ],
  },
  {
    id: 'salawat',
    ar: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ',
    translit: 'Durood / Salawat',
    meaningEn: 'O Allah, send blessings upon Muhammad ﷺ',
    ur: 'اے اللہ! حضرت محمد ﷺ پر درود و رحمت نازل فرما',
    target: 100,
    category: 'salawat',
    rewards: [
      {
        id: 'muslim-408',
        source: 'Sahih Muslim',
        reference: '408',
        grading: 'Sahih',
        arabic: 'مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرًا',
        translationEn:
          '“Whoever sends blessings upon me once, Allah sends blessings upon him tenfold.”',
        translationUr:
          '’’جو شخص مجھ پر ایک بار درود بھیجتا ہے، اللہ تعالیٰ اس پر دس رحمتیں نازل فرماتا ہے۔‘‘',
      },
      {
        id: 'nasai-1297',
        source: 'Sunan an-Nasa’i',
        reference: '1297',
        grading: 'Sahih',
        arabic:
          'مَنْ صَلَّى عَلَيَّ صَلَاةً وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرَ صَلَوَاتٍ وَحُطَّتْ عَنْهُ عَشْرُ خَطِيئَاتٍ وَرُفِعَتْ لَهُ عَشْرُ دَرَجَاتٍ',
        translationEn:
          '“Whoever sends blessings upon me once, Allah sends ten blessings upon him, erases ten sins from him, and raises him ten degrees.”',
        translationUr:
          '’’جو مجھ پر ایک مرتبہ درود بھیجے، اللہ اس پر دس رحمتیں بھیجتا ہے، اس کے دس گناہ مٹا دیتا ہے اور اس کے دس درجات بلند فرما دیتا ہے۔‘‘',
      },
    ],
  },
  {
    id: 'subhanallah_wabihamdihi',
    ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    translit: 'SubhanAllahi wa bihamdihi',
    meaningEn: 'Glory be to Allah and praise Him',
    ur: 'اللہ پاک ہے اور اسی کے لیے حمد ہے',
    target: 100,
    category: 'daily',
    rewards: [
      {
        id: 'bukhari-6405',
        source: 'Sahih al-Bukhari · Sahih Muslim',
        reference: '6405 · 2691',
        grading: 'Sahih',
        recommendedCount: '100x daily',
        translationEn:
          '“Whoever says ‘SubhanAllahi wa bihamdihi’ one hundred times a day will have his sins forgiven even if they were like the foam of the sea.”',
        translationUr:
          '’’جو شخص دن میں سو بار سبحان اللہ وبحمدہ کہے، اس کے گناہ معاف کر دیے جاتے ہیں خواہ وہ سمندر کے جھاگ کے برابر ہی کیوں نہ ہوں۔‘‘',
      },
    ],
  },
  {
    id: 'subhanallah_azim',
    ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ',
    translit: 'SubhanAllahi wa bihamdihi, SubhanAllahil-Azim',
    meaningEn: 'Glory and praise be to Allah; Glory be to Allah the Supreme',
    ur: 'اللہ پاک ہے اپنی حمد کے ساتھ، اللہ عظیم پاک ہے',
    target: 33,
    category: 'daily',
    rewards: [
      {
        id: 'bukhari-6406',
        source: 'Sahih al-Bukhari · Sahih Muslim',
        reference: '6406 · 2694',
        grading: 'Sahih',
        translationEn:
          '“Two words are light on the tongue, heavy on the Scale (Mizan), and beloved to the Most Merciful: SubhanAllahi wa bihamdihi, SubhanAllahil-Azim.”',
        translationUr:
          '’’دو کلمے زبان پر ہلکے، میزان میں بھاری اور رحمٰن کو بہت محبوب ہیں: سبحان اللہ وبحمدہ، سبحان اللہ العظیم۔‘‘',
      },
    ],
  },
  {
    id: 'tahlil_100',
    ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    translit: 'La ilaha illallahu wahdahu la sharika lah...',
    meaningEn:
      'None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise, and He is over all things competent',
    ur: 'اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کے لیے بادشاہت اور حمد ہے، اور وہ ہر چیز پر قادر ہے',
    target: 100,
    category: 'daily',
    rewards: [
      {
        id: 'bukhari-3293',
        source: 'Sahih al-Bukhari',
        reference: '3293',
        grading: 'Sahih',
        recommendedCount: '100x daily',
        translationEn:
          'Saying this 100 times in a day equals freeing 10 slaves, records 100 good deeds, erases 100 sins, protects from Shaytan until evening, and none brings better except one who does more.',
        translationUr:
          'دن میں سو مرتبہ پڑھنے کا ثواب دس غلام آزاد کرنے کے برابر ہے، سو نیکیاں لکھی جاتی ہیں، سو گناہ مٹتے ہیں، شام تک شیطان سے حفاظت رہتی ہے۔',
      },
    ],
  },
  {
    id: 'hawqala',
    ar: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    translit: 'La hawla wa la quwwata illa billah',
    meaningEn: 'There is no power nor strength except through Allah',
    ur: 'اللہ کی مدد کے بغیر نہ کوئی طاقت ہے نہ قوت',
    target: 33,
    category: 'daily',
    rewards: [
      {
        id: 'bukhari-4205',
        source: 'Sahih al-Bukhari',
        reference: '4205',
        grading: 'Sahih',
        translationEn:
          'The Prophet ﷺ told Abu Musa al-Ash‘ari (RA): “Shall I not direct you to one of the treasures of Paradise? It is: La hawla wa la quwwata illa billah.”',
        translationUr:
          'نبی کریم ﷺ نے فرمایا: ’’کیا میں تمہیں جنت کے خزانوں میں سے ایک خزانہ نہ بتاؤں؟ وہ ’لا حول ولا قوۃ الا باللہ‘ ہے۔‘‘',
      },
    ],
  },
  {
    id: 'four_phrases',
    ar: 'سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ',
    translit: 'SubhanAllah, Alhamdulillah, La ilaha illallah, Allahu Akbar',
    meaningEn: 'Glory be to Allah, all praise is His, none is worthy of worship but Him, and He is the Greatest',
    ur: 'اللہ پاک ہے، سب تعریف اللہ کی ہے، اللہ کے سوا کوئی معبود نہیں، اللہ سب سے بڑا ہے',
    target: 33,
    category: 'daily',
    rewards: [
      {
        id: 'muslim-2137-f',
        source: 'Sahih Muslim',
        reference: '2137',
        grading: 'Sahih',
        translationEn:
          '“The most beloved phrases to Allah are four: SubhanAllah, Alhamdulillah, La ilaha illallah, and Allahu Akbar. It does not harm you which one you begin with.”',
        translationUr:
          '’’اللہ تعالیٰ کو چار کلمات سب سے زیادہ محبوب ہیں: سبحان اللہ، الحمد للہ، لا الہ الا اللہ اور اللہ اکبر۔ جس سے بھی شروع کرو کوئی حرج نہیں۔‘‘',
      },
      {
        id: 'muslim-2695',
        source: 'Sahih Muslim',
        reference: '2695',
        grading: 'Sahih',
        translationEn:
          'The Messenger of Allah ﷺ said: “Saying these words is more beloved to me than everything upon which the sun rises.”',
        translationUr:
          'رسول اللہ ﷺ نے فرمایا: ’’ان کلمات کا کہنا مجھے ہر اس چیز سے زیادہ محبوب ہے جس پر سورج طلوع ہوتا ہے۔‘‘',
      },
    ],
  },
  {
    id: 'sayyid_istighfar',
    ar: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    translit: 'Sayyid al-Istighfar (Complete)',
    meaningEn:
      'O Allah, You are my Lord; there is no deity worthy of worship except You. You created me and I am Your servant, upholding Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favor upon me and acknowledge my sin, so forgive me — for none forgives sins except You.',
    ur: 'اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں، تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں، اور جہاں تک ممکن ہو تیرے عہد و وعدے پر قائم ہوں۔ میں اپنے کیے کی برائی سے تیری پناہ مانگتا ہوں، میں اپنے اوپر تیری نعمتوں کا اقرار کرتا ہوں اور اپنے گناہوں کا اعتراف کرتا ہوں، پس مجھے بخش دے، بے شک تیرے سوا کوئی گناہ معاف نہیں کر سکتا۔',
    target: 1,
    category: 'istighfar',
    rewards: [
      {
        id: 'bukhari-6306',
        source: 'Sahih al-Bukhari',
        reference: '6306',
        grading: 'Sahih',
        recommendedCount: '1x morning & 1x evening',
        translationEn:
          'Whoever recites Sayyid al-Istighfar during the day with firm conviction and passes away before evening will be among the people of Paradise; likewise at night before morning.',
        translationUr:
          'جو شخص سید الاستغفار دن میں یقین کے ساتھ پڑھ کر شام سے پہلے فوت ہو جائے یا رات میں پڑھ کر صبح سے پہلے فوت ہو جائے وہ جنتی ہے۔',
      },
    ],
  },
];
