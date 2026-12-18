import { useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import type { TajweedLearningLanguage, TajweedLesson, TajweedModule } from '@/src/data/tajweedAcademyTypes';
import { pickT } from '@/src/data/tajweedTranslations';

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

interface TajweedAssistantPanelProps {
  activeModule: TajweedModule;
  activeLesson: TajweedLesson;
  uiLang?: TajweedLearningLanguage;
}

export function TajweedAssistantPanel({
  activeModule,
  activeLesson,
  uiLang,
}: TajweedAssistantPanelProps) {
  const { lang: appLang } = useApp();
  const activeLang: TajweedLearningLanguage =
    uiLang ?? (appLang === 'ur' ? 'ur' : 'en');
  const isRtl = activeLang === 'ur' || activeLang === 'ar';

  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [history, setHistory] = useState<ChatTurn[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const starterChips =
    activeLang === 'ur'
      ? [
          `${activeLesson.titleUr} کو آسان مثال سے سمجھائیں`,
          'اس قاعدے میں سب سے عام غلطی کیا ہوتی ہے؟',
          'منہ اور زبان کی درست پوزیشن کیسے رکھیں؟',
        ]
      : activeLang === 'ar'
        ? [
            `اشرح درس "${activeLesson.titleAr || activeLesson.title}" بمثال سهل`,
            'ما الخطأ الشائع في هذا الحكم وكيف أتجنبه؟',
            'ما الموضع الصحيح للسان والشفتين هنا؟',
          ]
        : [
            `Explain "${activeLesson.title}" with an easy example`,
            'What is the most common mistake in this rule?',
            'How should I position my tongue and lips here?',
          ];

  const buildLocalLessonAnswer = (trimmed: string): string => {
    const q = trimmed.toLowerCase();
    const title =
      activeLang === 'ur'
        ? activeLesson.titleUr
        : activeLang === 'ar'
          ? activeLesson.titleAr || activeLesson.title
          : activeLesson.title;
    const explanation =
      activeLang === 'ur'
        ? activeLesson.explanationUr
        : activeLang === 'ar'
          ? activeLesson.explanationAr || activeLesson.explanation
          : activeLesson.explanation;
    const mouthGuide =
      activeLang === 'ur'
        ? activeLesson.mouthTongueGuidanceUr
        : activeLang === 'ar'
          ? activeLesson.mouthTongueGuidanceAr || activeLesson.mouthTongueGuidance
          : activeLesson.mouthTongueGuidance;
    const mistakes =
      activeLang === 'ur'
        ? activeLesson.commonMistakesUr
        : activeLang === 'ar'
          ? activeLesson.commonMistakesAr || activeLesson.commonMistakes
          : activeLesson.commonMistakes;

    if (/mistake|error|wrong|غلطی|خطأ/.test(q) && mistakes.length > 0) {
      const header = pickT(
        activeLang,
        `Common mistakes in "${title}":`,
        `"${title}" میں عام غلطیاں:`,
        `الأخطاء الشائعة في "${title}":`
      );
      return `${header}\n• ${mistakes.join('\n• ')}`;
    }

    if (/tongue|lip|mouth|makhraj|position|زبان|ہونٹ|منہ|مخرج|لسان|شفتين/.test(q) && mouthGuide) {
      const header = pickT(
        activeLang,
        `Articulation & tongue/lip placement for "${title}":`,
        `"${title}" کے لیے زبان اور ہونٹوں کی پوزیشن:`,
        `موضع اللسان والشفتين في "${title}":`
      );
      return `${header}\n${mouthGuide}`;
    }

    const moduleLabel =
      activeLang === 'ur'
        ? activeModule.titleUr
        : activeLang === 'ar'
          ? activeModule.titleAr || activeModule.title
          : activeModule.title;

    const firstEx = activeLesson.examples[0];
    const exLine = firstEx
      ? `\n\n${pickT(activeLang, 'Example', 'مثال', 'مثال')}: ${firstEx.arabic} — ${
          activeLang === 'ur'
            ? firstEx.ruleTagUr
            : activeLang === 'ar'
              ? firstEx.ruleTagAr || firstEx.ruleTag
              : firstEx.ruleTag
        } (${firstEx.surahRef})`
      : '';
    return `${moduleLabel} — ${title}\n${explanation}${exLine}${mouthGuide ? `\n\n${mouthGuide}` : ''}`;
  };

  const sendQuestion = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;
    setError('');
    setQuestion('');
    const nextHistory: ChatTurn[] = [...history, { role: 'user', text: trimmed }];
    setHistory(nextHistory);
    setLoading(true);
    try {
      const reply = buildLocalLessonAnswer(trimmed);
      setHistory([...nextHistory, { role: 'assistant', text: reply }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="noor-card overflow-hidden p-3.5 sm:p-4" dir={isRtl ? 'rtl' : 'ltr'}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full cursor-pointer items-center justify-between gap-2 text-start"
      >
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <i className="ri-sparkling-2-line text-base" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-foreground">
              {pickT(
                activeLang,
                'AI Tajweed Learning Assistant',
                'اس سبق کا اے آئی تجوید استاد (سوال پوچھیں)',
                'المساعد التعليمي للدرس (اسأل أي سؤال)'
              )}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {pickT(
                activeLang,
                'Ask doubts about this lesson, letter placement, or Hafs rules',
                'مخارج، قواعد اور مثالوں کے بارے میں اس سبق سے متعلق کوئی بھی سوال پوچھیں',
                'اسأل عن المخرج أو الحكم التجويدي والأمثلة في هذا الدرس'
              )}
            </p>
          </div>
        </div>
        <i
          className={`${
            open ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'
          } shrink-0 text-lg text-muted-foreground`}
        />
      </button>

      {open && (
        <div className="mt-3 space-y-3 border-t border-border/70 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {starterChips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => void sendQuestion(chip)}
                disabled={loading}
                className="max-w-full cursor-pointer whitespace-normal rounded-btn border border-border bg-surface px-2.5 py-1.5 text-start text-[11px] text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                {chip}
              </button>
            ))}
          </div>

          {history.length > 0 && (
            <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
              {history.map((turn, idx) => (
                <div
                  key={idx}
                  className={`min-w-0 break-words rounded-xl px-3 py-2 text-xs leading-relaxed whitespace-pre-wrap ${
                    turn.role === 'user'
                      ? 'ml-3 border border-primary/40 bg-primary/10 text-foreground sm:ml-6'
                      : 'mr-3 border border-border bg-surface text-foreground sm:mr-4'
                  }`}
                >
                  <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {turn.role === 'user'
                      ? pickT(activeLang, 'You', 'آپ', 'أنت')
                      : pickT(activeLang, 'Tajweed Tutor', 'تجوید استاد', 'معلم التجويد')}
                  </span>
                  {turn.text}
                </div>
              ))}
            </div>
          )}

          {error && (
            <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-2.5 py-1.5 text-[11px] text-rose-600 dark:text-rose-400">
              {error}
            </p>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuestion(question);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={pickT(
                activeLang,
                'Ask a Tajweed question about this lesson…',
                'اس سبق کے بارے میں سوال لکھیں…',
                'اكتب سؤالك عن هذا الدرس…'
              )}
              className="noor-input min-w-0 flex-1 py-2 text-xs"
            />
            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="noor-btn-primary min-h-[38px] shrink-0 !px-3.5 !py-2 !text-xs disabled:opacity-60"
            >
              {loading ? <i className="ri-loader-4-line animate-spin" /> : <i className="ri-send-plane-2-line" />}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

