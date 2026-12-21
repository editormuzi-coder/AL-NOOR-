import { useEffect, useRef, useState } from 'react';
import type {
  HadithGradeTag,
  LearningLang,
  LearningSupplicationCard,
} from '@/src/data/learningTypes';
import { getHadithGradeBadgeClasses, getHadithTextColorClasses } from '@/src/lib/hadithData';

interface SupplicationCarouselProps {
  cards: LearningSupplicationCard[];
  lang: LearningLang;
  stepId: string;
}

export function getGradeBadgeStyle(grade: HadithGradeTag | string): string {
  if (grade === 'Quran') {
    return 'border-primary/40 bg-primary/12 text-primary';
  }
  if (grade === 'Scholarly Note') {
    return 'border-sky-500/35 bg-sky-500/12 text-sky-700 dark:text-sky-300';
  }
  return getHadithGradeBadgeClasses(grade);
}

export function SupplicationCarousel({ cards, lang, stepId }: SupplicationCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Reset cleanly to first card whenever step changes
  useEffect(() => {
    setActiveIndex(0);
    if (scrollerRef.current) {
      scrollerRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [stepId]);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el || el.clientWidth <= 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== activeIndex && idx >= 0 && idx < cards.length) {
      setActiveIndex(idx);
    }
  };

  const scrollToCard = (idx: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(cards.length - 1, idx));
    setActiveIndex(clamped);
    el.scrollTo({ left: clamped * el.clientWidth, behavior: 'smooth' });
  };

  if (!cards.length) return null;

  const hasMultiple = cards.length > 1;

  return (
    <div className="mt-4">
      {/* Item 7: Section header ALWAYS stays in English per bilingual preservation rules */}
      <div className="mb-2 flex items-center justify-between gap-2" dir="ltr">
        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary">
          <i className="ri-book-open-line" />
          <span>
            {hasMultiple
              ? `Verified Arabic Text (${activeIndex + 1} of ${cards.length} · Swipe)`
              : 'Verified Arabic Text'}
          </span>
        </p>

        {hasMultiple && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous supplication"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-xs text-foreground transition-colors hover:border-primary/50 disabled:opacity-35"
            >
              <i className="ri-arrow-left-s-line" />
            </button>
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex + 1)}
              disabled={activeIndex === cards.length - 1}
              aria-label="Next supplication"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-xs text-foreground transition-colors hover:border-primary/50 disabled:opacity-35"
            >
              <i className="ri-arrow-right-s-line" />
            </button>
          </div>
        )}
      </div>

      {/* Horizontal snap-scrolling carousel */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        dir="ltr"
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth rounded-card [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((card) => {
          const translationText =
            lang === 'ur'
              ? card.translationUr
              : lang === 'roman'
                ? card.translationRoman ?? card.translationEn
                : card.translationEn;

          const noteText =
            lang === 'ur'
              ? card.reference.noteUr ?? card.reference.noteEn
              : lang === 'roman'
                ? card.reference.noteRoman ?? card.reference.noteEn
                : card.reference.noteEn;

          const isHadithGrade =
            card.reference.grade !== 'Quran' && card.reference.grade !== 'Scholarly Note';
          const textColorClass = isHadithGrade
            ? getHadithTextColorClasses(card.reference.grade)
            : 'text-foreground';
          const translationColorClass = isHadithGrade
            ? getHadithTextColorClasses(card.reference.grade)
            : 'text-foreground/90';

          return (
            <div key={card.id} className="w-full shrink-0 snap-start">
              <div className="ayah-frame flex h-full min-w-0 flex-col justify-between overflow-hidden !p-4 sm:!p-5">
                <div className="min-w-0">
                  {/* Item 8: Supplication sub-heading ALWAYS stays in English */}
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2" dir="ltr">
                    <span className="min-w-0 break-words text-[11px] font-bold text-primary">
                      {card.labelEn}
                    </span>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${getGradeBadgeStyle(card.reference.grade)}`}
                    >
                      {card.reference.grade}
                    </span>
                  </div>

                  {/* Item 9: Arabic script ALWAYS rendered in clean Arabic typography */}
                  <p
                    className={`font-arabic break-words text-center text-xl leading-[2.2] sm:text-2xl ${textColorClass}`}
                    dir="rtl"
                    lang="ar"
                  >
                    {card.arabic}
                  </p>

                  {card.transliteration && (
                    <p
                      className="mt-2.5 break-words text-center text-[12px] font-medium italic leading-relaxed text-primary/90"
                      dir="ltr"
                    >
                      {card.transliteration}
                    </p>
                  )}

                  <div className="ornament-divider my-3" />

                  {/* Item 10: Translated meaning in selected guide language (EN / Roman / UR) */}
                  {lang === 'ur' ? (
                    <p className={`font-urdu text-center text-sm leading-loose ${translationColorClass}`} dir="rtl">
                      {translationText}
                    </p>
                  ) : (
                    <p className={`text-center text-xs leading-relaxed sm:text-[13px] ${translationColorClass}`} dir="ltr">
                      {translationText}
                    </p>
                  )}
                </div>

                {/* Source book & numerals ALWAYS kept in English */}
                <div
                  className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-border/50 pt-2.5 text-[11px] text-muted-foreground"
                  dir="ltr"
                >
                  <i className="ri-bookmark-3-line text-primary" />
                  {card.reference.sourceUrl ? (
                    <a
                      href={card.reference.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-foreground/85 underline decoration-primary/35 underline-offset-2 hover:text-primary"
                    >
                      {card.reference.book} {card.reference.reference}
                    </a>
                  ) : (
                    <span className="font-semibold text-foreground/85">
                      {card.reference.book} {card.reference.reference}
                    </span>
                  )}
                  {noteText && (
                    <span
                      className={`text-[10px] text-muted-foreground ${lang === 'ur' ? 'font-urdu' : ''}`}
                      dir={lang === 'ur' ? 'rtl' : 'ltr'}
                    >
                      · {noteText}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Subtle dot indicator */}
      {hasMultiple && (
        <div className="mt-2.5 flex items-center justify-center gap-1.5" dir="ltr">
          {cards.map((card, idx) => (
            <button
              key={card.id}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`Supplication card ${idx + 1}`}
              className={`h-2 cursor-pointer rounded-full transition-all ${
                idx === activeIndex ? 'w-5 bg-primary' : 'w-2 bg-border hover:bg-primary/40'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
