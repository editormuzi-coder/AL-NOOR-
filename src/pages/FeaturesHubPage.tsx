import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/src/components/Layout';
import { TajweedComingSoonModal } from '@/src/components/TajweedComingSoonModal';
import { useApp } from '@/src/context/AppContext';
import { prefetchRoute } from '@/src/lib/routePrefetch';

export function FeaturesHubPage() {
  const { t, lang } = useApp();
  const [tajweedModalOpen, setTajweedModalOpen] = useState(false);

  const cards = [
    {
      to: '/features/tajweed',
      icon: 'ri-mic-ai-line',
      badge: lang === 'ur' ? 'جلد آرہا ہے' : 'Coming Soon',
      comingSoon: true,
      title: lang === 'ur' ? 'اے آئی تجوید لرننگ' : 'AI Tajweed Learning',
      desc:
        lang === 'ur'
          ? 'جلد آرہا ہے: قرآنِ مجید کی تلاوت، مخارج اور تجوید کی رہنمائی۔'
          : 'Coming Soon: Interactive Quran recitation review and Tajweed guidance.',
    },
    {
      to: '/features/learn',
      icon: 'ri-graduation-cap-line',
      badge: lang === 'ur' ? '۳ڈی' : '3D',
      title: lang === 'ur' ? '۳ڈی نماز، طہارت، حج و عمرہ' : '3D Salah, Taharat, Hajj & Umrah',
      desc:
        lang === 'ur'
          ? 'نماز، وتر، جنازہ، عیدین، طہارت (وضو، غسل، تیمم، مسح) اور حج و عمرہ کے مکمل مرحلہ وار ۳ڈی اسباق۔'
          : 'Complete step-by-step 3D animated guides for Salah, Taharat (Wuzu, Ghusl, Tayammum, Masah), Hajj & Umrah.',
    },
    {
      to: '/features/quiz',
      icon: 'ri-questionnaire-line',
      badge: lang === 'ur' ? 'کوئز' : 'Quiz',
      title: lang === 'ur' ? 'اسلامی کوئز' : 'Islamic Quiz',
      desc:
        lang === 'ur'
          ? 'قرآن، حدیث، سیرت اور فقہ پر مبنی سوالات کے ذریعے اپنا علم آزمائیں۔'
          : 'Test your Islamic knowledge across Quran, Hadith, Seerah & Fiqh.',
    },
    {
      to: '/features/deen-journey',
      icon: 'ri-compass-3-line',
      badge: lang === 'ur' ? 'روزمرہ' : 'Daily',
      title: lang === 'ur' ? 'میرا دینی سفر' : 'My Deen Journey',
      desc:
        lang === 'ur'
          ? 'فرض نمازیں، سنن، اذکار، قرآن، ۳۶۰° صدقہ، نیک اعمال اور ہفتہ وار کارکردگی۔'
          : 'Farz Salah, Sunnah, Daily Azkar, Quran, 360° Sadaqah, Good Deeds & Weekly Insights.',
    },
    {
      to: '/features/card-studio',
      icon: 'ri-gallery-line',
      badge: lang === 'ur' ? 'اسٹوڈیو' : 'Studio',
      title: lang === 'ur' ? 'اسلامک کارڈ اسٹوڈیو' : 'Islamic Card Studio',
      desc:
        lang === 'ur'
          ? 'قرآن کی آیات، احادیث اور مسنون دعاؤں سے خوبصورت آف لائن کارڈز ڈیزائن اور محفوظ کریں۔'
          : 'Design and export timeless offline cards from Quran Ayahs, Hadiths & Duas.',
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow={t('navFeatures')}
        title={t('featuresTitle')}
        subtitle={t('featuresSub')}
        icon="ri-sparkling-2-line"
      />

      <div className="grid gap-3 sm:grid-cols-2">
        {cards.map((card) => {
          const inner = (
            <>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-surface text-primary shadow-sm transition-colors duration-200 group-hover:border-primary/40 group-hover:bg-primary group-hover:text-primary-foreground">
                <i className={`${card.icon} text-xl`} />
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={
                      lang === 'ur'
                        ? 'font-urdu block text-sm font-bold text-foreground'
                        : 'block font-display text-sm font-bold text-foreground'
                    }
                    dir={lang === 'ur' ? 'rtl' : undefined}
                  >
                    {card.title}
                  </span>
                  <span
                    className={
                      card.comingSoon
                        ? 'shrink-0 rounded-full border border-accent/40 bg-accent/15 px-2 py-0.5 text-[10px] font-bold text-accent'
                        : 'shrink-0 rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary'
                    }
                  >
                    {card.badge}
                  </span>
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                  {card.desc}
                </span>
                <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
                  {card.comingSoon ? (lang === 'ur' ? 'تفصیل دیکھیں' : 'Preview') : t('open')}{' '}
                  <i className="ri-arrow-right-line transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                </span>
              </span>
            </>
          );

          if (card.comingSoon) {
            return (
              <button
                key={card.to}
                type="button"
                onClick={() => setTajweedModalOpen(true)}
                className="group relative flex w-full cursor-pointer items-start gap-3.5 overflow-hidden rounded-panel border border-border/90 bg-card/95 p-5 text-left shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:bg-surface hover:shadow-lift active:scale-[0.99] rtl:text-right"
              >
                {inner}
              </button>
            );
          }

          return (
            <Link
              key={card.to}
              to={card.to}
              onPointerEnter={() => prefetchRoute(card.to)}
              onTouchStart={() => prefetchRoute(card.to)}
              onFocus={() => prefetchRoute(card.to)}
              className="group relative flex items-start gap-3.5 overflow-hidden rounded-panel border border-border/90 bg-card/95 p-5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:bg-surface hover:shadow-lift active:scale-[0.99]"
            >
              {inner}
            </Link>
          );
        })}
      </div>

      <TajweedComingSoonModal
        open={tajweedModalOpen}
        onClose={() => setTajweedModalOpen(false)}
      />
    </div>
  );
}
