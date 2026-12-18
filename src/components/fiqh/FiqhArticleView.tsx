import { useState } from 'react';
import { Link } from 'react-router-dom';
import { QuranArabicText } from '@/src/components/QuranArabicText';
import { useApp } from '@/src/context/AppContext';
import { useCollection } from '@/src/context/CollectionContext';
import { getFiqhVerificationBadgeMeta } from '@/src/data/fiqh/helpers';
import { getHadithGradeBadgeClasses, getHadithTextColorClasses } from '@/src/lib/hadithData';
import type {
  BilingualText,
  FiqhArticle,
  FiqhLang,
  FiqhMasterCategory,
  FiqhSubcategory,
} from '@/src/types/fiqh';

interface FiqhArticleViewProps {
  article: FiqhArticle;
  category: FiqhMasterCategory;
  subcategory?: FiqhSubcategory;
  fiqhLang: FiqhLang;
}

export function FiqhArticleView({
  article,
  category,
  subcategory,
  fiqhLang,
}: FiqhArticleViewProps) {
  const { settings } = useApp();
  const { openSaveModal, isItemSaved } = useCollection();
  const isUr = fiqhLang === 'ur';
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>(() => {
    const first = article.faqs[0]?.id;
    return first ? { [first]: true } : {};
  });

  const pick = (text: BilingualText) => (isUr ? text.ur : text.en);
  const canonicalKey = `fiqh:${article.id}`;
  const bookmarked = isItemSaved(canonicalKey);

  const handleBookmark = () => {
    openSaveModal({
      canonicalKey,
      kind: 'fiqh',
      title: article.title.en,
      titleUr: article.title.ur,
      subtitle: `Category ${category.code} · ${category.title.en}`,
      subtitleUr: category.title.ur,
      urduText: article.briefIntro.ur,
      englishText: article.briefIntro.en,
      reference: `${category.code} · ${category.title.en}`,
      href: `/library/fiqh/${category.id}/${article.id}`,
    });
  };

  const toggleFaq = (faqId: string) => {
    setOpenFaqIds((prev) => ({ ...prev, [faqId]: !prev[faqId] }));
  };

  const expandAllFaqs = () => {
    const allOpen: Record<string, boolean> = {};
    for (const f of article.faqs) allOpen[f.id] = true;
    setOpenFaqIds(allOpen);
  };

  const collapseAllFaqs = () => {
    setOpenFaqIds({});
  };

  // Fixed English section navigation tabs in both language modes
  const navSections = [
    { id: 'sec-intro', label: 'Intro' },
    { id: 'sec-explanation', label: 'Details' },
    ...(article.practicalSteps?.length ? [{ id: 'sec-steps', label: 'Steps' }] : []),
    { id: 'sec-quran', label: 'Qur’an' },
    { id: 'sec-hadith', label: 'Hadith' },
    { id: 'sec-faqs', label: 'Common Questions' },
    { id: 'sec-mistakes', label: 'Mistakes' },
    { id: 'sec-notes', label: 'Notes' },
    { id: 'sec-sources', label: 'Primary Sources' },
  ];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const statusBadge = getFiqhVerificationBadgeMeta(article.researchSources.overallStatus);

  return (
    <div className="space-y-4 pb-6" dir="ltr">
      {/* Breadcrumb trail — Always English & LTR */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-muted-foreground"
        dir="ltr"
      >
        <Link to="/library/fiqh" className="hover:text-primary">
          Fiqhi Masail
        </Link>
        <i className="ri-arrow-right-s-line" />
        <Link to={`/library/fiqh/${category.id}`} className="hover:text-primary">
          <span>{category.title.en}</span>
        </Link>
        {subcategory && (
          <>
            <i className="ri-arrow-right-s-line" />
            <span className="text-foreground/80">{subcategory.title.en}</span>
          </>
        )}
      </nav>

      {/* Article Header Card */}
      <header className="noor-card relative overflow-hidden p-4 sm:p-5">
        {/* Category info & fixed English badges/controls */}
        <div className="flex flex-wrap items-start justify-between gap-2.5" dir="ltr">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary">
              <i className={category.icon} />
              Category {category.code} · {category.title.en}
            </span>
            {statusBadge.status === 'verified' && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                <i className="ri-verified-badge-line" />
                Complete Guide
              </span>
            )}
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusBadge.cls}`}
            >
              <i className={statusBadge.icon} />
              <span>{statusBadge.label}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={handleBookmark}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              bookmarked
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-surface text-foreground hover:border-primary/50 hover:text-primary'
            }`}
          >
            <i className={bookmarked ? 'ri-bookmark-fill' : 'ri-bookmark-line'} />
            <span>{bookmarked ? 'Saved' : 'Bookmark'}</span>
          </button>
        </div>

        {/* Translatable Guide Title */}
        <h1
          dir={isUr ? 'rtl' : 'ltr'}
          className={`mt-3 font-bold text-foreground ${
            isUr
              ? 'font-urdu text-right text-xl leading-[2] sm:text-2xl'
              : 'text-left text-lg leading-snug sm:text-xl'
          }`}
        >
          {pick(article.title)}
        </h1>

        {/* Translatable Guide Subtitle */}
        <p
          dir={isUr ? 'rtl' : 'ltr'}
          className={`mt-1.5 text-muted-foreground ${
            isUr
              ? 'font-urdu urdu-line text-right text-sm'
              : 'text-left text-xs leading-relaxed sm:text-sm'
          }`}
        >
          {pick(article.shortSubtitle)}
        </p>

        {/* Secondary language title hint */}
        <p
          className={`mt-2 text-[11px] text-muted-foreground/80 ${
            isUr ? 'text-left font-sans' : 'font-urdu text-right'
          }`}
          dir={isUr ? 'ltr' : 'rtl'}
        >
          {isUr ? article.title.en : article.title.ur}
        </p>

        {/* Related Tools — Always English & LTR */}
        {article.relatedTools && article.relatedTools.length > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-2 border-t border-border/60 pt-3" dir="ltr">
            {article.relatedTools.map((tool) => (
              <Link
                key={tool.to}
                to={tool.to}
                className="noor-btn-ghost !rounded-full !border-primary/35 !bg-primary/5 !px-3 !py-1.5 !text-xs text-primary hover:!bg-primary/10"
              >
                <i className={tool.icon} />
                <span>{tool.label.en}</span>
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Section Quick-Jump Strip — Always English & LTR */}
      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1" dir="ltr">
        {navSections.map((sec) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollToSection(sec.id)}
            className="shrink-0 cursor-pointer rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            {sec.label}
          </button>
        ))}
      </div>

      {/* 1. BRIEF INTRODUCTION */}
      <section id="sec-intro" className="noor-card border-primary/25 bg-primary/5 p-4 sm:p-5">
        <h2
          dir={isUr ? 'rtl' : 'ltr'}
          className={`mb-2 flex items-center gap-2 text-primary ${
            isUr
              ? 'font-urdu text-right text-sm font-bold leading-snug'
              : 'text-left text-xs font-bold uppercase tracking-[0.12em]'
          }`}
        >
          <i className="ri-book-open-line" />
          <span>{isUr ? 'مختصر تعارف' : 'BRIEF INTRODUCTION'}</span>
        </h2>
        <p
          dir={isUr ? 'rtl' : 'ltr'}
          className={`text-foreground/90 ${
            isUr
              ? 'font-urdu urdu-line text-right leading-[2.15]'
              : 'text-left text-sm leading-relaxed'
          }`}
          style={isUr ? { fontSize: `${settings.urduSize}px` } : undefined}
        >
          {pick(article.briefIntro)}
        </p>
      </section>

      {/* 2. Detailed Explanations */}
      <section id="sec-explanation" className="space-y-3">
        {article.explanationSections.map((sec, idx) => (
          <div key={sec.id} className="noor-card p-4 sm:p-5">
            {/* Translatable Section Heading */}
            <div className="mb-2.5 flex items-center gap-2.5" dir={isUr ? 'rtl' : 'ltr'}>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-[11px] font-bold text-primary">
                {idx + 1}
              </span>
              <h2
                className={`font-bold text-foreground ${
                  isUr
                    ? 'font-urdu flex-1 text-right text-base leading-[1.85] sm:text-lg'
                    : 'text-left text-sm uppercase tracking-wide sm:text-base'
                }`}
              >
                {pick(sec.heading)}
              </h2>
            </div>

            <p
              dir={isUr ? 'rtl' : 'ltr'}
              className={`text-muted-foreground ${
                isUr
                  ? 'font-urdu urdu-line text-right leading-[2.15]'
                  : 'text-left text-xs leading-relaxed sm:text-sm'
              }`}
              style={isUr ? { fontSize: `${settings.urduSize}px` } : undefined}
            >
              {pick(sec.body)}
            </p>

            {sec.bullets && sec.bullets.length > 0 && (
              <ul
                dir={isUr ? 'rtl' : 'ltr'}
                className="mt-3 space-y-2 border-t border-border/50 pt-3"
              >
                {sec.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <i className="ri-checkbox-circle-line mt-1 shrink-0 text-sm text-primary" />
                    <span
                      className={`min-w-0 flex-1 text-foreground/90 ${
                        isUr
                          ? 'font-urdu urdu-line text-right text-sm leading-[2]'
                          : 'text-left text-xs leading-relaxed sm:text-sm'
                      }`}
                    >
                      {pick(b)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>

      {/* 3. PRACTICAL STEP-BY-STEP GUIDE */}
      {article.practicalSteps && article.practicalSteps.length > 0 && (
        <section id="sec-steps" className="space-y-2.5">
          <h2
            dir={isUr ? 'rtl' : 'ltr'}
            className={`flex items-center gap-2 text-muted-foreground ${
              isUr
                ? 'font-urdu text-right text-sm font-bold'
                : 'text-left text-xs font-bold uppercase tracking-[0.14em]'
            }`}
          >
            <i className="ri-list-check-3 text-primary" />
            <span>{isUr ? 'عملی مرحلہ وار طریقہ' : 'PRACTICAL STEP-BY-STEP GUIDE'}</span>
          </h2>

          <div className="space-y-2.5">
            {article.practicalSteps.map((step) => (
              <div key={step.stepNumber} className="noor-card p-4">
                <div className="flex items-start gap-3" dir={isUr ? 'rtl' : 'ltr'}>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {step.stepNumber}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3
                      className={`font-bold text-foreground ${
                        isUr
                          ? 'font-urdu text-right text-base leading-[1.85]'
                          : 'text-left text-sm'
                      }`}
                    >
                      {pick(step.title)}
                    </h3>
                    <p
                      className={`mt-1 text-muted-foreground ${
                        isUr
                          ? 'font-urdu urdu-line text-right text-sm'
                          : 'text-left text-xs leading-relaxed sm:text-sm'
                      }`}
                    >
                      {pick(step.detail)}
                    </p>
                    {step.arabicDuaOrPhrase && (
                      <div className="ayah-frame mt-2.5 !p-3" dir="rtl">
                        <p
                          className="font-arabic text-right leading-[2.2] text-foreground"
                          style={{ fontSize: `${Math.max(18, settings.arabicSize - 2)}px` }}
                          dir="rtl"
                        >
                          {step.arabicDuaOrPhrase}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. QUR'AN REFERENCES */}
      <section id="sec-quran" className="space-y-2.5">
        <h2
          dir="ltr"
          className="flex items-center gap-2 text-left text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground"
        >
          <i className="ri-book-read-line text-primary" />
          QUR&apos;AN REFERENCES
        </h2>

        {article.quranRefs.map((q, idx) => (
          <article key={`${q.surahNumber}-${q.ayahNumber}-${idx}`} className="noor-card p-4 sm:p-5">
            {/* Fixed English Surah name + numbers + verification badge */}
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2" dir="ltr">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                <i className="ri-bookmark-2-line" />
                Surah {q.surahName} ({q.surahNumber}:{q.ayahNumber})
              </span>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                Qur&apos;an Verified
              </span>
            </div>

            {/* Always preserve Arabic text in Arabic script */}
            <div className="ayah-frame !p-3.5 sm:!p-4" dir="rtl">
              <p
                className="font-arabic text-right leading-[2.4] text-foreground"
                style={{ fontSize: `${settings.arabicSize}px` }}
                dir="rtl"
              >
                <QuranArabicText text={q.arabic} />
              </p>
            </div>

            {/* Translation */}
            <p
              dir={isUr ? 'rtl' : 'ltr'}
              className={`mt-3 text-foreground/95 ${
                isUr
                  ? 'font-urdu urdu-line text-right leading-[2.1]'
                  : 'text-left text-xs leading-relaxed sm:text-sm'
              }`}
              style={isUr ? { fontSize: `${settings.urduSize}px` } : undefined}
            >
              {isUr ? q.translationUr : q.translationEn}
            </p>

            {/* Explanatory Relevance */}
            <div className="mt-2.5 rounded-xl bg-muted/60 px-3 py-2">
              <p
                dir={isUr ? 'rtl' : 'ltr'}
                className={`text-muted-foreground ${
                  isUr
                    ? 'font-urdu text-right text-xs leading-[1.9]'
                    : 'text-left text-[11px] leading-relaxed'
                }`}
              >
                <strong className="text-foreground">
                  {isUr ? 'استدلال و وضاحت: ' : 'Relevance: '}
                </strong>
                {pick(q.relevance)}
              </p>
            </div>
          </article>
        ))}
      </section>

      {/* 5. AUTHENTIC HADITH REFERENCES */}
      <section id="sec-hadith" className="space-y-2.5">
        <h2
          dir="ltr"
          className="flex items-center gap-2 text-left text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground"
        >
          <i className="ri-quill-pen-line text-primary" />
          AUTHENTIC HADITH REFERENCES
        </h2>

        {article.hadithRefs.map((h, idx) => {
          const hadithTextColor = getHadithTextColorClasses(h.grading);
          return (
          <article key={`${h.collection}-${h.hadithNumber}-${idx}`} className="noor-card p-4 sm:p-5">
            {/* Fixed English Collection Name, Number, Chapter & Grading Badge */}
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2" dir="ltr">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                  {h.collection} · #{h.hadithNumber}
                </span>
                {h.bookOrChapter && (
                  <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                    {h.bookOrChapter}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${getHadithGradeBadgeClasses(
                    h.grading
                  )}`}
                >
                  {h.grading}
                </span>
                {h.gradingSource && (
                  <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                    {h.gradingSource}
                  </span>
                )}
              </div>
            </div>

            {/* Always preserve Arabic Hadith Matn in Arabic script */}
            <div className="ayah-frame !p-3.5 sm:!p-4" dir="rtl">
              <p
                className={`font-arabic text-right leading-[2.3] ${hadithTextColor}`}
                style={{ fontSize: `${Math.max(17, settings.arabicSize - 2)}px` }}
                dir="rtl"
              >
                {h.arabic}
              </p>
            </div>

            {/* Hadith Translation */}
            <p
              dir={isUr ? 'rtl' : 'ltr'}
              className={`mt-3 ${hadithTextColor} ${
                isUr
                  ? 'font-urdu urdu-line text-right leading-[2.1]'
                  : 'text-left text-xs leading-relaxed sm:text-sm'
              }`}
              style={isUr ? { fontSize: `${settings.urduSize}px` } : undefined}
            >
              {isUr ? h.translationUr : h.translationEn}
            </p>

            {/* Explanatory Relevance */}
            <div className="mt-2.5 rounded-xl bg-muted/60 px-3 py-2">
              <p
                dir={isUr ? 'rtl' : 'ltr'}
                className={`text-muted-foreground ${
                  isUr
                    ? 'font-urdu text-right text-xs leading-[1.9]'
                    : 'text-left text-[11px] leading-relaxed'
                }`}
              >
                <strong className="text-foreground">
                  {isUr ? 'فقہی رہنمائی: ' : 'Application: '}
                </strong>
                {pick(h.relevance)}
              </p>
            </div>
          </article>
          );
        })}
      </section>

      {/* 6. COMMON QUESTIONS & ANSWERS */}
      <section id="sec-faqs" className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2" dir="ltr">
          <h2
            dir={isUr ? 'rtl' : 'ltr'}
            className={`flex items-center gap-2 text-muted-foreground ${
              isUr
                ? 'font-urdu text-right text-sm font-bold'
                : 'text-left text-xs font-bold uppercase tracking-[0.14em]'
            }`}
          >
            <i className="ri-question-answer-line text-primary" />
            <span>
              {isUr
                ? `عام سوالات اور جوابات (${article.faqs.length})`
                : `COMMON QUESTIONS & ANSWERS (${article.faqs.length})`}
            </span>
          </h2>

          <div className="flex items-center gap-1.5 text-[11px]">
            <button
              type="button"
              onClick={expandAllFaqs}
              className="cursor-pointer rounded-lg border border-border px-2 py-0.5 font-semibold text-muted-foreground hover:text-primary"
            >
              Expand all
            </button>
            <button
              type="button"
              onClick={collapseAllFaqs}
              className="cursor-pointer rounded-lg border border-border px-2 py-0.5 font-semibold text-muted-foreground hover:text-primary"
            >
              Collapse
            </button>
          </div>
        </div>

        <div className="space-y-2">
          {article.faqs.map((faq, idx) => {
            const open = !!openFaqIds[faq.id];
            return (
              <div key={faq.id} className="noor-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  dir={isUr ? 'rtl' : 'ltr'}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 p-3.5"
                >
                  <div className="flex flex-1 items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-primary/12 text-[10px] font-bold text-primary">
                      {idx + 1}
                    </span>
                    <span
                      className={`flex-1 font-semibold text-foreground ${
                        isUr
                          ? 'font-urdu text-right text-sm leading-[1.8]'
                          : 'text-left text-xs sm:text-sm'
                      }`}
                    >
                      {pick(faq.question)}
                    </span>
                  </div>
                  <i
                    className={`${
                      open ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'
                    } shrink-0 text-lg text-muted-foreground`}
                  />
                </button>
                {open && (
                  <div className="border-t border-border/60 px-3.5 pb-3.5 pt-2.5">
                    <p
                      dir={isUr ? 'rtl' : 'ltr'}
                      className={`text-muted-foreground ${
                        isUr
                          ? 'font-urdu urdu-line text-right text-sm leading-[2.05]'
                          : 'text-left text-xs leading-relaxed sm:text-sm'
                      }`}
                    >
                      {pick(faq.answer)}
                    </p>
                    <div className="mt-2 flex" dir="ltr">
                      <p className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                        <i className="ri-links-line text-primary" />
                        {faq.reference}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. COMMON MISTAKES & CORRECTIONS */}
      {article.commonMistakes.length > 0 && (
        <section id="sec-mistakes" className="space-y-2.5">
          <h2
            dir={isUr ? 'rtl' : 'ltr'}
            className={`flex items-center gap-2 text-muted-foreground ${
              isUr
                ? 'font-urdu text-right text-sm font-bold'
                : 'text-left text-xs font-bold uppercase tracking-[0.14em]'
            }`}
          >
            <i className="ri-error-warning-line text-amber-600 dark:text-amber-400" />
            <span>
              {isUr
                ? 'عام غلطیاں اور غلط فہمیاں'
                : 'COMMON MISTAKES & MISUNDERSTANDINGS'}
            </span>
          </h2>

          <div className="space-y-2.5">
            {article.commonMistakes.map((item, idx) => (
              <div
                key={idx}
                className="noor-card border-amber-500/30 bg-amber-500/5 p-3.5 sm:p-4"
              >
                <p
                  dir={isUr ? 'rtl' : 'ltr'}
                  className={`font-semibold text-amber-800 dark:text-amber-300 ${
                    isUr
                      ? 'font-urdu text-right text-sm leading-[1.9]'
                      : 'text-left text-xs sm:text-sm'
                  }`}
                >
                  <i className="ri-close-circle-line me-1.5" />
                  {pick(item.mistake)}
                </p>
                <p
                  dir={isUr ? 'rtl' : 'ltr'}
                  className={`mt-1.5 text-foreground/90 ${
                    isUr
                      ? 'font-urdu urdu-line text-right text-sm leading-[2]'
                      : 'text-left text-xs leading-relaxed sm:text-sm'
                  }`}
                >
                  <i className="ri-check-line me-1.5 text-emerald-600 dark:text-emerald-400" />
                  {pick(item.correction)}
                </p>
                {item.reference && (
                  <p dir="ltr" className="mt-1.5 text-left text-[10px] font-medium text-muted-foreground">
                    {item.reference}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. IMPORTANT NOTES */}
      {article.importantNotes.length > 0 && (
        <section id="sec-notes" className="space-y-2.5">
          <h2
            dir={isUr ? 'rtl' : 'ltr'}
            className={`flex items-center gap-2 text-muted-foreground ${
              isUr
                ? 'font-urdu text-right text-sm font-bold'
                : 'text-left text-xs font-bold uppercase tracking-[0.14em]'
            }`}
          >
            <i className="ri-information-line text-primary" />
            <span>
              {isUr ? 'اہم نکات اور مزید رہنمائی' : 'IMPORTANT NOTES & ADDITIONAL GUIDANCE'}
            </span>
          </h2>

          {article.importantNotes.map((note, idx) => {
            const isCaution = note.type === 'consultation' || note.type === 'caution';
            return (
              <div
                key={idx}
                className={`noor-card p-4 ${
                  isCaution ? 'border-accent/40 bg-accent/10' : 'border-border'
                }`}
              >
                <h3
                  dir={isUr ? 'rtl' : 'ltr'}
                  className={`flex items-center gap-1.5 font-bold ${
                    isCaution ? 'text-accent' : 'text-primary'
                  } ${
                    isUr
                      ? 'font-urdu text-right text-sm'
                      : 'text-left text-xs uppercase tracking-wide'
                  }`}
                >
                  <i className={isCaution ? 'ri-shield-user-line' : 'ri-scales-3-line'} />
                  <span>{pick(note.title)}</span>
                </h3>
                <p
                  dir={isUr ? 'rtl' : 'ltr'}
                  className={`mt-1.5 text-foreground/90 ${
                    isUr
                      ? 'font-urdu urdu-line text-right text-sm leading-[2]'
                      : 'text-left text-xs leading-relaxed sm:text-sm'
                  }`}
                >
                  {pick(note.body)}
                </p>
              </div>
            );
          })}
        </section>
      )}

      {/* 9. PRIMARY SOURCES & VERIFICATION */}
      <section id="sec-sources" className="noor-card border-border/80 bg-surface p-4 sm:p-5">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2" dir="ltr">
          <h2 className="flex items-center gap-2 text-left text-xs font-bold uppercase tracking-[0.12em] text-foreground">
            <i className="ri-shield-check-line text-primary" />
            PRIMARY SOURCES &amp; VERIFICATION
          </h2>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusBadge.cls}`}
          >
            <i className={statusBadge.icon} />
            <span>{statusBadge.shortLabel}</span>
          </span>
        </div>

        <p
          dir={isUr ? 'rtl' : 'ltr'}
          className={`text-muted-foreground ${
            isUr
              ? 'font-urdu urdu-line text-right text-xs leading-[1.95]'
              : 'text-left text-xs leading-relaxed'
          }`}
        >
          {pick(article.researchSources.summary)}
        </p>

        <p
          dir={isUr ? 'rtl' : 'ltr'}
          className={`mt-3 border-t border-border/50 pt-2.5 text-muted-foreground ${
            isUr
              ? 'font-urdu text-right text-[11px] leading-[1.9]'
              : 'text-left text-[11px] leading-relaxed'
          }`}
        >
          {pick(article.researchSources.methodologyNote)}
        </p>
        <p dir="ltr" className="mt-1 text-left text-[10px] text-muted-foreground/70">
          Last verified: {article.lastVerified}
        </p>
      </section>
    </div>
  );
}
