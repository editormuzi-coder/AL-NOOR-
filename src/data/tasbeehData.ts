export type RewardScope = 'prescribed_count' | 'general_virtue';

export interface TasbeehMilestone {
  count: number;
  titleEn: string;
  titleUr: string;
  contextEn: string;
  contextUr: string;
  virtueEn: string;
  virtueUr: string;
  source: string;
  reference: string;
  grading: string;
  arabic?: string;
}

export interface TasbeehReward {
  id: string;
  source: string;
  reference: string;
  grading: string;
  gradingNoteEn?: string;
  gradingNoteUr?: string;
  scope: RewardScope;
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
  milestones?: TasbeehMilestone[];
}

/**
 * Verified Masnoon Tasbeehat collection.
 * STRICT AUTHENTICITY RULES:
 * 1. Every Hadith reward is kept strictly separate with its own book,
 *    reference number, and grading — narrations are never merged.
 * 2. General virtues (`scope: 'general_virtue'`) are clearly separated from
 *    narrations establishing an exact repetition count (`scope: 'prescribed_count'`).
 * 3. `milestones` ONLY includes repetition counts explicitly established in
 *    authentic prophetic narrations. Arbitrary custom targets never claim
 *    scriptural rewards.
 * 4. Standard international (Fuad Abdul Baqi / Sunnah.com) numbers are cited.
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
    milestones: [
      {
        count: 33,
        titleEn: '33× SubhanAllah',
        titleUr: '۳۳ مرتبہ سبحان اللہ',
        contextEn: 'After obligatory Salah / Before sleeping',
        contextUr: 'فرض نماز کے بعد / سونے سے پہلے',
        virtueEn:
          'This count is part of the prophetic Tasbeeh taught for after each obligatory prayer (33× SubhanAllah, 33× Alhamdulillah, 33× Allahu Akbar, completed with La ilaha illallahu wahdahu...) and before sleep (33×, 33×, 34×).',
        virtueUr:
          'یہ عدد ہر فرض نماز کے بعد (۳۳ بار سبحان اللہ، ۳۳ بار الحمد للہ، ۳۳ بار اللہ اکبر اور ۱۰۰ واں کلمہ توحید) اور سونے سے پہلے (۳۳، ۳۳ اور ۳۴ بار) مسنون اذکار کا حصہ ہے۔',
        source: 'Sahih Muslim · Sahih al-Bukhari',
        reference: 'Muslim 597 · Bukhari 6318',
        grading: 'Sahih',
      },
      {
        count: 100,
        titleEn: '100× SubhanAllah',
        titleUr: '۱۰۰ مرتبہ سبحان اللہ',
        contextEn: 'Daily Tasbeeh narration',
        contextUr: 'روزانہ تسبیح کی روایت',
        virtueEn:
          'Narrated from Sa‘d ibn Abi Waqqas (RA): whoever says “SubhanAllah” one hundred times has one thousand good deeds written for him, or one thousand sins wiped away.',
        virtueUr:
          'حضرت سعد بن ابی وقاصؓ سے روایت ہے: جو شخص سو مرتبہ ’’سبحان اللہ‘‘ کہے، اس کے لیے ایک ہزار نیکیاں لکھی جاتی ہیں یا اس کے ایک ہزار گناہ مٹا دیے جاتے ہیں۔',
        source: 'Sahih Muslim',
        reference: '2698',
        grading: 'Sahih',
      },
    ],
    rewards: [
      {
        id: 'muslim-2698',
        source: 'Sahih Muslim',
        reference: '2698',
        grading: 'Sahih',
        scope: 'prescribed_count',
        recommendedCount: '100×',
        translationEn:
          'Narrated from Sa‘d ibn Abi Waqqas (RA): the Prophet ﷺ asked, “Is one of you unable to earn one thousand good deeds every day?” Someone asked how. He replied: “Say SubhanAllah one hundred times — one thousand good deeds will be written for him, or one thousand sins wiped away.”',
        translationUr:
          'حضرت سعد بن ابی وقاصؓ سے روایت ہے کہ نبی کریم ﷺ نے فرمایا: ’’کیا تم میں سے کوئی اس بات کی طاقت نہیں رکھتا کہ روزانہ ایک ہزار نیکیاں کمائے؟‘‘ پوچھا گیا کیسے؟ فرمایا: ’’سو بار سبحان اللہ کہو، ایک ہزار نیکیاں لکھی جائیں گی یا ایک ہزار گناہ مٹا دیے جائیں گے۔‘‘',
      },
      {
        id: 'muslim-597-a',
        source: 'Sahih Muslim',
        reference: '597',
        grading: 'Sahih',
        scope: 'prescribed_count',
        recommendedCount: '33× after Salah',
        translationEn:
          'Whoever glorifies Allah 33 times, praises Allah 33 times, and magnifies Allah 33 times after every prayer (99 total), completing 100 with “La ilaha illallahu wahdahu la sharika lahu...”, will have his sins forgiven even if they are like the foam of the sea.',
        translationUr:
          'جو شخص ہر فرض نماز کے بعد ۳۳ بار سبحان اللہ، ۳۳ بار الحمد للہ، ۳۳ بار اللہ اکبر (کل ۹۹) اور ۱۰۰ واں کلمہ توحید پڑھے، اس کے گناہ معاف کر دیے جاتے ہیں خواہ وہ سمندر کے جھاگ کے برابر ہوں۔',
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
    milestones: [
      {
        count: 33,
        titleEn: '33× Alhamdulillah',
        titleUr: '۳۳ مرتبہ الحمد للہ',
        contextEn: 'After obligatory Salah / Before sleeping',
        contextUr: 'فرض نماز کے بعد / سونے سے پہلے',
        virtueEn:
          'This count is part of the prophetic post-prayer remembrance (33× SubhanAllah, 33× Alhamdulillah, 33× Allahu Akbar + completion) and the bedtime remembrance taught to Fatimah (RA).',
        virtueUr:
          'یہ عدد فرض نماز کے بعد کے مسنون اذکار (۳۳، ۳۳، ۳۳ اور کلمہ توحید) اور حضرت فاطمہؓ کو سونے سے پہلے سکھائی گئی تسبیح کا حصہ ہے۔',
        source: 'Sahih Muslim · Sahih al-Bukhari',
        reference: 'Muslim 597 · Bukhari 6318',
        grading: 'Sahih',
      },
    ],
    rewards: [
      {
        id: 'muslim-223',
        source: 'Sahih Muslim',
        reference: '223',
        grading: 'Sahih',
        scope: 'general_virtue',
        translationEn:
          '“Alhamdulillah fills the Scale (Mizan), and SubhanAllah and Alhamdulillah fill what is between the heavens and the earth.”',
        translationUr:
          '’’الحمد للہ‘‘ میزانِ عمل کو بھر دیتا ہے، اور ’’سبحان اللہ‘‘ اور ’’الحمد للہ‘‘ آسمانوں اور زمین کے درمیان کی جگہ بھر دیتے ہیں۔',
      },
      {
        id: 'muslim-597-h',
        source: 'Sahih Muslim',
        reference: '597',
        grading: 'Sahih',
        scope: 'prescribed_count',
        recommendedCount: '33× after Salah',
        translationEn:
          'Part of the prophetic post-prayer formula: 33× SubhanAllah, 33× Alhamdulillah, 33× Allahu Akbar, completed with the declaration of Tawheed for the hundredth.',
        translationUr:
          'ہر فرض نماز کے بعد ۳۳ بار سبحان اللہ، ۳۳ بار الحمد للہ، ۳۳ بار اللہ اکبر اور سوواں کلمہ توحید پڑھنے کی مسنون ترتیب میں شامل۔',
      },
      {
        id: 'tirmidhi-3383-h',
        source: 'Jami‘ at-Tirmidhi',
        reference: '3383',
        grading: 'Hasan',
        gradingNoteEn: 'Graded Hasan Gharib by Imam at-Tirmidhi',
        gradingNoteUr: 'امام ترمذی نے اسے حسن غریب قرار دیا',
        scope: 'general_virtue',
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
    milestones: [
      {
        count: 33,
        titleEn: '33× Allahu Akbar',
        titleUr: '۳۳ مرتبہ اللہ اکبر',
        contextEn: 'After obligatory Salah',
        contextUr: 'فرض نماز کے بعد',
        virtueEn:
          'Completes the 99 praises after every obligatory prayer alongside 33× SubhanAllah and 33× Alhamdulillah, followed by the closing declaration of Tawheed.',
        virtueUr:
          'ہر فرض نماز کے بعد ۳۳ بار سبحان اللہ اور ۳۳ بار الحمد للہ کے ساتھ کل ۹۹ تسبیحات مکمل کرنے کا مسنون حصہ ہے۔',
        source: 'Sahih Muslim',
        reference: '597',
        grading: 'Sahih',
      },
      {
        count: 34,
        titleEn: '34× Allahu Akbar',
        titleUr: '۳۴ مرتبہ اللہ اکبر',
        contextEn: 'Before sleeping (Tasbeeh of Fatimah RA)',
        contextUr: 'سونے سے پہلے (تسبیح فاطمہؓ)',
        virtueEn:
          'The Prophet ﷺ taught Fatimah and Ali (RA) before going to bed: 33× SubhanAllah, 33× Alhamdulillah, and 34× Allahu Akbar — calling it better for them than a servant.',
        virtueUr:
          'نبی کریم ﷺ نے حضرت فاطمہؓ اور حضرت علیؓ کو سونے سے پہلے ۳۳ بار سبحان اللہ، ۳۳ بار الحمد للہ اور ۳۴ بار اللہ اکبر پڑھنے کی تلقین فرمائی اور فرمایا یہ تمہارے لیے خادم سے بہتر ہے۔',
        source: 'Sahih al-Bukhari · Sahih Muslim',
        reference: 'Bukhari 6318 · Muslim 2727',
        grading: 'Sahih',
      },
    ],
    rewards: [
      {
        id: 'bukhari-6318',
        source: 'Sahih al-Bukhari',
        reference: '6318',
        grading: 'Sahih',
        scope: 'prescribed_count',
        recommendedCount: '34× before sleep',
        translationEn:
          'Taught to Fatimah and Ali (RA) when going to bed: say Allahu Akbar 34 times, Alhamdulillah 33 times, and SubhanAllah 33 times — that is better for you than a servant.',
        translationUr:
          'سونے کے وقت حضرت فاطمہؓ اور حضرت علیؓ کو سکھایا گیا کہ ۳۴ بار اللہ اکبر، ۳۳ بار الحمد للہ اور ۳۳ بار سبحان اللہ پڑھو، یہ تمہارے لیے خادم سے بہتر ہے۔',
      },
      {
        id: 'muslim-595',
        source: 'Sahih Muslim',
        reference: '595',
        grading: 'Sahih',
        scope: 'prescribed_count',
        recommendedCount: '33× after Salah',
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
        scope: 'general_virtue',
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
        grading: 'Hasan',
        gradingNoteEn: 'Graded Hasan Gharib by Imam at-Tirmidhi',
        gradingNoteUr: 'امام ترمذی نے اسے حسن غریب قرار دیا',
        scope: 'general_virtue',
        translationEn:
          '“The best remembrance (dhikr) is La ilaha illallah, and the best supplication is Alhamdulillah.” (No fixed count is prescribed in this narration.)',
        translationUr:
          '’’سب سے افضل ذکر لا الہ الا اللہ ہے، اور سب سے افضل دعا الحمد للہ ہے۔‘‘ (اس روایت میں کوئی خاص تعداد مقرر نہیں کی گئی۔)',
      },
      {
        id: 'bukhari-99',
        source: 'Sahih al-Bukhari',
        reference: '99 · 6570',
        grading: 'Sahih',
        scope: 'general_virtue',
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
    milestones: [
      {
        count: 3,
        titleEn: '3× Astaghfirullah',
        titleUr: '۳ مرتبہ استغفراللہ',
        contextEn: 'Immediately after concluding Salah',
        contextUr: 'نماز کے سلام پھیرنے کے بعد',
        virtueEn:
          'Following the Sunnah of the Prophet ﷺ, who sought Allah’s forgiveness three times upon finishing his prayer before reciting “Allahumma Antas-Salam...”',
        virtueUr:
          'نبی کریم ﷺ کی سنت کے مطابق، جو نماز سے سلام پھیرتے ہی تین مرتبہ استغفراللہ کہتے تھے۔',
        source: 'Sahih Muslim',
        reference: '591',
        grading: 'Sahih',
      },
      {
        count: 100,
        titleEn: '100× Daily Istighfar',
        titleUr: 'روزانہ ۱۰۰ مرتبہ استغفار',
        contextEn: 'Prophetic daily practice',
        contextUr: 'مسنون روزانہ معمول',
        virtueEn:
          'The Prophet ﷺ reported that he sought Allah’s forgiveness one hundred times a day (and in Sahih al-Bukhari 6307, more than seventy times).',
        virtueUr:
          'رسول اللہ ﷺ نے فرمایا کہ میں دن میں سو مرتبہ اللہ سے استغفار کرتا ہوں (اور صحیح بخاری ۶۳۰۷ میں ستر سے زائد مرتبہ آیا ہے)۔',
        source: 'Sahih Muslim',
        reference: '2702',
        grading: 'Sahih',
      },
    ],
    rewards: [
      {
        id: 'muslim-2702',
        source: 'Sahih Muslim',
        reference: '2702',
        grading: 'Sahih',
        scope: 'prescribed_count',
        recommendedCount: '100× daily (Sunnah)',
        translationEn:
          'The Messenger of Allah ﷺ said: “O people, repent to Allah, for I seek His forgiveness one hundred times a day.”',
        translationUr:
          'رسول اللہ ﷺ نے فرمایا: ’’اے لوگو! اللہ کے حضور توبہ کرو، بے شک میں دن میں سو مرتبہ اس سے استغفار کرتا ہوں۔‘‘',
      },
      {
        id: 'bukhari-6307',
        source: 'Sahih al-Bukhari',
        reference: '6307',
        grading: 'Sahih',
        scope: 'general_virtue',
        translationEn:
          '“By Allah, I seek forgiveness from Allah and turn to Him in repentance more than seventy times a day.”',
        translationUr:
          '’’اللہ کی قسم! میں دن میں ستر سے زیادہ مرتبہ اللہ سے معافی مانگتا ہوں اور اس کی طرف توبہ کرتا ہوں۔‘‘',
      },
      {
        id: 'muslim-591',
        source: 'Sahih Muslim',
        reference: '591',
        grading: 'Sahih',
        scope: 'prescribed_count',
        recommendedCount: '3× after Salah',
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
    target: 10,
    category: 'salawat',
    rewards: [
      {
        id: 'muslim-408',
        source: 'Sahih Muslim',
        reference: '408',
        grading: 'Sahih',
        scope: 'general_virtue',
        arabic: 'مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرًا',
        translationEn:
          '“Whoever sends blessings upon me once, Allah sends blessings upon him tenfold.” (Applies to every single recitation.)',
        translationUr:
          '’’جو شخص مجھ پر ایک بار درود بھیجتا ہے، اللہ تعالیٰ اس پر دس رحمتیں نازل فرماتا ہے۔‘‘ (ہر ایک مرتبہ پڑھنے پر یہی فضیلت ہے۔)',
      },
      {
        id: 'nasai-1297',
        source: 'Sunan an-Nasa’i',
        reference: '1297',
        grading: 'Sahih',
        scope: 'general_virtue',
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
    milestones: [
      {
        count: 100,
        titleEn: '100× SubhanAllahi wa bihamdihi',
        titleUr: '۱۰۰ مرتبہ سبحان اللہ وبحمدہ',
        contextEn: 'Daily prescribed remembrance',
        contextUr: 'روزانہ مسنون ذکر',
        virtueEn:
          'Narrated from Abu Hurairah (RA): whoever says “SubhanAllahi wa bihamdihi” one hundred times in a day will have his sins forgiven even if they were like the foam of the sea.',
        virtueUr:
          'حضرت ابوہریرہؓ سے روایت ہے: جو شخص دن میں سو بار ’’سبحان اللہ وبحمدہ‘‘ کہے، اس کے گناہ معاف کر دیے جاتے ہیں خواہ سمندر کے جھاگ کے برابر ہی کیوں نہ ہوں۔',
        source: 'Sahih al-Bukhari · Sahih Muslim',
        reference: 'Bukhari 6405 · Muslim 2691b',
        grading: 'Sahih',
      },
    ],
    rewards: [
      {
        id: 'bukhari-6405',
        source: 'Sahih al-Bukhari · Sahih Muslim',
        reference: 'Bukhari 6405 · Muslim 2691b',
        grading: 'Sahih',
        scope: 'prescribed_count',
        recommendedCount: '100× daily',
        arabic:
          'مَنْ قَالَ سُبْحَانَ اللَّهِ وَبِحَمْدِهِ فِي يَوْمٍ مِائَةَ مَرَّةٍ حُطَّتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ',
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
        reference: 'Bukhari 6406 · Muslim 2694',
        grading: 'Sahih',
        scope: 'general_virtue',
        arabic:
          'كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ ثَقِيلَتَانِ فِي الْمِيزَانِ حَبِيبَتَانِ إِلَى الرَّحْمَٰنِ',
        translationEn:
          '“Two words are light on the tongue, heavy on the Scale (Mizan), and beloved to the Most Merciful: SubhanAllahi wa bihamdihi, SubhanAllahil-Azim.” (No specific repetition count is fixed in this Hadith.)',
        translationUr:
          '’’دو کلمے زبان پر ہلکے، میزان میں بھاری اور رحمٰن کو بہت محبوب ہیں: سبحان اللہ وبحمدہ، سبحان اللہ العظیم۔‘‘ (اس حدیث میں کوئی مخصوص تعداد مقرر نہیں ہے۔)',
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
    milestones: [
      {
        count: 100,
        titleEn: '100× Kalima Tawheed',
        titleUr: '۱۰۰ مرتبہ کلمہ توحید',
        contextEn: 'Daily prescribed remembrance',
        contextUr: 'روزانہ مسنون ذکر',
        virtueEn:
          'Narrated from Abu Hurairah (RA): saying this 100 times in a day carries the reward of freeing ten slaves, records 100 good deeds, erases 100 sins, and serves as a protection from Shaytan until evening.',
        virtueUr:
          'حضرت ابوہریرہؓ سے روایت ہے: دن میں سو مرتبہ پڑھنے کا ثواب دس غلام آزاد کرنے کے برابر ہے، سو نیکیاں لکھی جاتی ہیں، سو گناہ مٹتے ہیں اور شام تک شیطان سے حفاظت رہتی ہے۔',
        source: 'Sahih al-Bukhari · Sahih Muslim',
        reference: 'Bukhari 3293 · Muslim 2691a',
        grading: 'Sahih',
      },
    ],
    rewards: [
      {
        id: 'bukhari-3293',
        source: 'Sahih al-Bukhari · Sahih Muslim',
        reference: 'Bukhari 3293 · Muslim 2691a',
        grading: 'Sahih',
        scope: 'prescribed_count',
        recommendedCount: '100× daily',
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
        source: 'Sahih al-Bukhari · Sahih Muslim',
        reference: 'Bukhari 4205 · Muslim 2704',
        grading: 'Sahih',
        scope: 'general_virtue',
        translationEn:
          'The Prophet ﷺ told Abu Musa al-Ash‘ari (RA): “Shall I not direct you to one of the treasures of Paradise? It is: La hawla wa la quwwata illa billah.” (No fixed count is prescribed in this narration.)',
        translationUr:
          'نبی کریم ﷺ نے فرمایا: ’’کیا میں تمہیں جنت کے خزانوں میں سے ایک خزانہ نہ بتاؤں؟ وہ ’لا حول ولا قوۃ الا باللہ‘ ہے۔‘‘ (اس روایت میں کوئی خاص تعداد مقرر نہیں ہے۔)',
      },
    ],
  },
  {
    id: 'four_phrases',
    ar: 'سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ',
    translit: 'SubhanAllah, Alhamdulillah, La ilaha illallah, Allahu Akbar',
    meaningEn:
      'Glory be to Allah, all praise is His, none is worthy of worship but Him, and He is the Greatest',
    ur: 'اللہ پاک ہے، سب تعریف اللہ کی ہے، اللہ کے سوا کوئی معبود نہیں، اللہ سب سے بڑا ہے',
    target: 33,
    category: 'daily',
    rewards: [
      {
        id: 'muslim-2137-f',
        source: 'Sahih Muslim',
        reference: '2137',
        grading: 'Sahih',
        scope: 'general_virtue',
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
        scope: 'general_virtue',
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
    milestones: [
      {
        count: 1,
        titleEn: 'Sayyid al-Istighfar (Morning / Evening)',
        titleUr: 'سید الاستغفار (صبح / شام)',
        contextEn: 'Recited with firm conviction',
        contextUr: 'یقینِ کامل کے ساتھ پڑھنے کی فضیلت',
        virtueEn:
          'Whoever recites Sayyid al-Istighfar during the day with firm conviction and passes away before evening will be among the people of Paradise; likewise at night before morning.',
        virtueUr:
          'جو شخص سید الاستغفار دن میں یقین کے ساتھ پڑھ کر شام سے پہلے فوت ہو جائے یا رات میں پڑھ کر صبح سے پہلے فوت ہو جائے وہ جنتی ہے۔',
        source: 'Sahih al-Bukhari',
        reference: '6306',
        grading: 'Sahih',
      },
    ],
    rewards: [
      {
        id: 'bukhari-6306',
        source: 'Sahih al-Bukhari',
        reference: '6306',
        grading: 'Sahih',
        scope: 'prescribed_count',
        recommendedCount: '1× morning & 1× evening',
        translationEn:
          'Whoever recites Sayyid al-Istighfar during the day with firm conviction and passes away before evening will be among the people of Paradise; likewise at night before morning.',
        translationUr:
          'جو شخص سید الاستغفار دن میں یقین کے ساتھ پڑھ کر شام سے پہلے فوت ہو جائے یا رات میں پڑھ کر صبح سے پہلے فوت ہو جائے وہ جنتی ہے۔',
      },
    ],
  },
];
