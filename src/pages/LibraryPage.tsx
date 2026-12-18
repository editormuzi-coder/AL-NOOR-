import { Link } from 'react-router-dom';
import { PageHeader } from '@/src/components/Layout';
import { useApp } from '@/src/context/AppContext';
import { prefetchRoute } from '@/src/lib/routePrefetch';

const LIBRARY_CATEGORIES = [
  {
    to: '/library/quran',
    icon: 'ri-book-open-line',
    title: 'Al-Quran Al-Kareem',
    titleUr: 'القرآن الكريم',
    desc: '114 Surahs · Makki & Madani',
    descUr: 'تمام ۱۱۴ سورتیں، آیت بہ آیت اردو ترجمہ کے ساتھ',
    image: '/assets/images/cat-quran-3d-11.jpg',
    span: 'lg:col-span-2',
  },
  {
    to: '/library/hadith',
    icon: 'ri-quill-pen-line',
    title: 'Hadith Collections',
    titleUr: 'احادیث مبارکہ',
    desc: '9 complete collections',
    descUr: 'صحیح بخاری، مسلم، سنن اربعہ، مشکوٰۃ، مسند احمد و اربعین نووی',
    image: '/assets/images/cat-hadith-3d-12.jpg',
    span: '',
  },
  {
    to: '/library/duas',
    icon: 'ri-hand-heart-line',
    title: 'Masnoon Duas & Azkar',
    titleUr: 'مسنون دعائیں اور اذکار',
    desc: 'Daily supplications',
    descUr: 'صبح و شام اور روزمرہ زندگی کی دعائیں',
    image: '/assets/images/cat-dua-3d-13.jpg',
    span: '',
  },
  {
    to: '/library/fiqh',
    icon: 'ri-scales-3-line',
    title: 'Fiqhi Masail',
    titleUr: 'فقہی مسائل اور احکام',
    desc: 'Worship & daily rulings',
    descUr: 'وضو، نماز، روزے، جنازہ اور زکوۃ کے مسائل',
    image: '/assets/images/cat-fiqh-3d-14.jpg',
    span: '',
  },
  {
    to: '/library/seerah',
    icon: 'ri-community-line',
    title: 'Islamic History & Seerah',
    titleUr: 'سیرت النبی ﷺ لائبریری',
    desc: 'Pre-Prophethood · Makki Period · Madani Period',
    descUr: 'بعثت سے پہلے، مکی دور اور مدنی دور — اردو، انگریزی اور رومن اردو میں',
    image: '/assets/images/cat-seerah-3d-15.jpg',
    span: 'lg:col-span-2',
  },
  {
    to: '/library/asma-ul-husna',
    icon: 'ri-sparkling-2-line',
    title: 'Asma ul Husna (99 Names)',
    titleUr: 'اسمائے حسنیٰ (۹۹ مبارک نام)',
    desc: '99 Names of Allah · Urdu, English & Audio',
    descUr: 'اللہ تعالیٰ کے ۹۹ مبارک نام، اردو و انگریزی معانی اور تلاوت',
    image: '/assets/images/cat-asma-3d-16.jpg',
    span: '',
  },
  {
    to: '/library/collection',
    icon: 'ri-folder-heart-line',
    title: 'Collection',
    titleUr: 'مجموعہ',
    desc: 'Saved verses, hadith, notes & folders',
    descUr: 'محفوظ آیات، احادیث، دعائیں، نوٹس اور ذاتی فولڈرز',
    image: '/assets/images/noor-hero-islamic-3d-01.jpg',
    span: '',
  },
];

export function LibraryPage() {
  const { t, lang } = useApp();
  const isUr = lang === 'ur';

  return (
    <div>
      <PageHeader
        eyebrow={t('navBooks')}
        title={t('libraryTitle')}
        subtitle={t('librarySub')}
        icon="ri-book-open-line"
        actions={
          <Link
            to="/settings"
            onPointerEnter={() => prefetchRoute('/settings')}
            onTouchStart={() => prefetchRoute('/settings')}
            className="noor-pill hover:border-primary/50 hover:text-primary"
          >
            <i className="ri-download-cloud-2-line text-primary" />
            {isUr ? 'آف لائن مینیجر' : 'Offline Packs'}
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {LIBRARY_CATEGORIES.map((cat) => (
          <Link
            key={cat.to}
            to={cat.to}
            onPointerEnter={() => prefetchRoute(cat.to)}
            onTouchStart={() => prefetchRoute(cat.to)}
            onFocus={() => prefetchRoute(cat.to)}
            className={`group relative flex min-h-[175px] flex-col justify-end overflow-hidden rounded-panel border border-border shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-lift sm:min-h-[210px] ${cat.span}`}
          >
            <img
              src={cat.image}
              alt={cat.title}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
            <div className="relative p-4 sm:p-5">
              <span className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-black/60 text-primary">
                <i className={`${cat.icon} text-lg`} />
              </span>
              <h2 className="noor-title text-lg font-bold text-white">
                {isUr ? cat.titleUr : cat.title}
              </h2>
              <p className="mt-1 text-xs text-white/80">
                {isUr ? cat.descUr : cat.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
