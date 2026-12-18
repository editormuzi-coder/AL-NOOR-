import { useState } from 'react';
import { useApp } from '@/src/context/AppContext';
import type { TajweedDiagramType } from '@/src/data/tajweedAcademyTypes';
import {
  ARABIC_ALPHABET,
  CONFUSING_LETTER_PAIRS,
  HARAKAT_CONCEPTS,
  MADD_RULES_TABLE,
  MAKHARIJ_17_POINTS,
  SIFAAT_LIST,
  WAQF_SYMBOLS_TABLE,
} from '@/src/data/tajweedLetters';
import { formatQuranArabicDisplay } from '@/src/lib/quranData';
import { TajweedAudioControls } from './TajweedAudioControls';

interface TajweedDiagramsProps {
  type: TajweedDiagramType;
  focusRegion?: 'Al-Jawf' | 'Al-Halq' | 'Al-Lisan' | 'Ash-Shafatan' | 'Al-Khayshum';
}

const REGION_META: Array<{
  id: 'Al-Jawf' | 'Al-Halq' | 'Al-Lisan' | 'Ash-Shafatan' | 'Al-Khayshum';
  en: string;
  ur: string;
}> = [
  { id: 'Al-Jawf', en: 'Al-Jawf (Oral/Throat Space)', ur: 'جوفِ دہن' },
  { id: 'Al-Halq', en: 'Al-Halq (Throat · 3 pts)', ur: 'حلق (۳ نقاط)' },
  { id: 'Al-Lisan', en: 'Al-Lisan (Tongue · 10 pts)', ur: 'لسان/زبان (۱۰ نقاط)' },
  { id: 'Ash-Shafatan', en: 'Ash-Shafatan (Lips · 2 pts)', ur: 'شفتان/ہونٹ (۲ نقاط)' },
  { id: 'Al-Khayshum', en: 'Al-Khayshum (Nasal · 1 pt)', ur: 'خیشوم/ناک (۱ نقطہ)' },
];

export function TajweedDiagrams({ type, focusRegion }: TajweedDiagramsProps) {
  const { lang } = useApp();
  const [selectedPointId, setSelectedPointId] = useState<number>(() => {
    if (focusRegion) {
      return MAKHARIJ_17_POINTS.find((p) => p.region === focusRegion)?.id ?? 1;
    }
    return 1;
  });
  const [activeRegion, setActiveRegion] = useState<string>(focusRegion ?? 'ALL');
  const [selectedLetterId, setSelectedLetterId] = useState<string>(ARABIC_ALPHABET[0].id);
  const [selectedHarakatId, setSelectedHarakatId] = useState<string>(HARAKAT_CONCEPTS[0].id);
  const [sifahFilter, setSifahFilter] = useState<'all' | 'opposing' | 'non-opposing'>('all');

  if (type === 'none' || type === 'practical') {
    return null;
  }

  // -------------------------------------------------------------------------
  // 1. Interactive 17-Point Vocal Tract SVG Diagram
  // -------------------------------------------------------------------------
  if (type === 'makharij') {
    const visiblePoints =
      activeRegion === 'ALL'
        ? MAKHARIJ_17_POINTS
        : MAKHARIJ_17_POINTS.filter((p) => p.region === activeRegion);
    const activePoint =
      MAKHARIJ_17_POINTS.find((p) => p.id === selectedPointId) ?? visiblePoints[0] ?? MAKHARIJ_17_POINTS[0];

    return (
      <div className="noor-card p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              {lang === 'ur' ? 'انٹرایکٹو مخارج خاکہ (۱۷ نقاط)' : 'Interactive Makharij Vocal Tract (17 Points)'}
            </p>
            <p className="text-xs text-muted-foreground">
              {lang === 'ur'
                ? 'کسی بھی نقطے پر ٹیپ کریں اور درست مقام و تلفظ دیکھیں'
                : 'Tap any numbered point to inspect articulation placement and hear the letters'}
            </p>
          </div>
          <div className="flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setActiveRegion('ALL')}
              className={`cursor-pointer rounded-btn border px-2 py-1 text-[10px] font-semibold ${
                activeRegion === 'ALL'
                  ? 'border-primary bg-primary/15 text-primary'
                  : 'border-border bg-surface text-muted-foreground'
              }`}
            >
              {lang === 'ur' ? 'سب (۱۷)' : 'All (17)'}
            </button>
            {REGION_META.map((reg) => (
              <button
                key={reg.id}
                type="button"
                onClick={() => {
                  setActiveRegion(reg.id);
                  const first = MAKHARIJ_17_POINTS.find((p) => p.region === reg.id);
                  if (first) setSelectedPointId(first.id);
                }}
                className={`cursor-pointer rounded-btn border px-2 py-1 text-[10px] font-semibold ${
                  activeRegion === reg.id
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-border bg-surface text-muted-foreground'
                }`}
              >
                {lang === 'ur' ? reg.ur : reg.id}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 grid gap-4 md:grid-cols-[1.05fr_0.95fr]">
          {/* Anatomical Cross-Section SVG */}
          <div className="noor-inset flex min-w-0 flex-col items-center justify-center p-2.5 sm:p-3">
            <svg
              viewBox="0 0 320 260"
              className="h-auto w-full max-w-[290px] sm:max-w-[330px]"
              role="img"
              aria-label="Makharij al-Huruf sagittal vocal tract diagram"
            >
              {/* Head / Throat / Nasal Profile */}
              <path
                d="M 240 245 L 240 165 Q 252 135 256 95 Q 258 45 205 26 Q 130 14 82 55 Q 68 70 62 94 L 42 112 Q 36 122 52 128 L 62 130 L 58 145 Q 50 153 60 159 L 60 175 Q 68 190 95 194 L 116 202 L 118 245"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                className="text-border"
              />
              {/* Nasal Passage (Al-Khayshum) */}
              <path
                d="M 65 110 Q 112 86 172 95 Q 196 100 202 122"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeDasharray="4 3"
                className="text-primary/60"
              />
              {/* Hard & Soft Palate + Uvula */}
              <path
                d="M 66 135 Q 116 116 172 122 Q 192 128 188 148"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="text-foreground/70"
              />
              {/* Tongue Body */}
              <path
                d="M 76 156 Q 115 142 162 150 Q 186 156 196 190 L 194 242"
                fill="currentColor"
                fillOpacity="0.08"
                stroke="currentColor"
                strokeWidth="2.2"
                className="text-primary"
              />
              {/* Throat Posterior Wall */}
              <path
                d="M 218 140 L 218 242"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-border"
              />
              {/* Teeth Markers */}
              <rect x="64" y="135" width="7" height="10" rx="2" className="fill-foreground/60" />
              <rect x="64" y="156" width="7" height="9" rx="2" className="fill-foreground/60" />

              {/* Region Labels */}
              <text x="115" y="78" className="fill-muted-foreground text-[8px] font-semibold">
                Al-Khayshum (Nasal)
              </text>
              <text x="116" y="138" className="fill-muted-foreground text-[8px] font-semibold">
                Al-Jawf & Palate
              </text>
              <text x="202" y="218" className="fill-muted-foreground text-[8px] font-semibold">
                Al-Halq
              </text>

              {/* Clickable 17 Makhraj Nodes */}
              {MAKHARIJ_17_POINTS.map((pt) => {
                const isSelected = pt.id === activePoint.id;
                const isDimmed = activeRegion !== 'ALL' && pt.region !== activeRegion;
                return (
                  <g
                    key={pt.id}
                    onClick={() => setSelectedPointId(pt.id)}
                    className="cursor-pointer"
                    opacity={isDimmed ? 0.28 : 1}
                  >
                    <circle
                      cx={pt.svgX}
                      cy={pt.svgY}
                      r={isSelected ? 10.5 : 8}
                      className={
                        isSelected
                          ? 'fill-primary stroke-card'
                          : 'fill-card stroke-primary hover:fill-primary/20'
                      }
                      strokeWidth="1.8"
                    />
                    <text
                      x={pt.svgX}
                      y={pt.svgY + 3}
                      textAnchor="middle"
                      className={`text-[8px] font-bold select-none ${
                        isSelected ? 'fill-primary-foreground' : 'fill-foreground'
                      }`}
                    >
                      {pt.id}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-2 flex flex-wrap justify-center gap-1">
              {visiblePoints.map((pt) => (
                <button
                  key={pt.id}
                  type="button"
                  onClick={() => setSelectedPointId(pt.id)}
                  className={`cursor-pointer rounded-md border px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                    pt.id === activePoint.id
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-foreground hover:border-primary/50'
                  }`}
                >
                  #{pt.id} {pt.letters.slice(0, 3).join(' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Active Point Inspector */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-border bg-surface/60 p-3.5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  #{activePoint.id} · {lang === 'ur' ? activePoint.regionUr : activePoint.region}
                </span>
                <span className="font-arabic text-xl font-bold text-foreground" dir="rtl">
                  {activePoint.letters.join('  ')}
                </span>
              </div>
              <h4 className="mt-1 text-sm font-bold text-foreground">
                {lang === 'ur' ? activePoint.titleUr : activePoint.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-foreground">
                {lang === 'ur' ? activePoint.explanationUr : activePoint.explanation}
              </p>
              <div className="mt-2.5 rounded-lg border border-border/80 bg-card/70 p-2.5 text-[11px] leading-relaxed">
                <p className="font-semibold text-primary">
                  {lang === 'ur' ? 'زبان و منہ کی کیفیت:' : 'Articulation placement:'}
                </p>
                <p className="mt-0.5 text-muted-foreground">
                  {lang === 'ur' ? activePoint.positioningUr : activePoint.positioning}
                </p>
              </div>
              <div className="mt-2 rounded-lg border border-rose-500/30 bg-rose-500/5 p-2.5 text-[11px] leading-relaxed">
                <p className="font-semibold text-rose-600 dark:text-rose-400">
                  {lang === 'ur' ? 'عام غلطی:' : 'Common mistake:'}
                </p>
                <p className="mt-0.5 text-muted-foreground">
                  {lang === 'ur' ? activePoint.commonErrorUr : activePoint.commonError}
                </p>
              </div>
            </div>

            <div className="mt-3 space-y-2 border-t border-border/70 pt-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{activePoint.exampleRef}</span>
                <span className="font-arabic text-lg text-foreground" dir="rtl">
                  {formatQuranArabicDisplay(activePoint.exampleWord)}
                </span>
              </div>
              <TajweedAudioControls
                mode="tts"
                ttsText={`${activePoint.letters.join('، ')} — ${activePoint.exampleWord}`}
                ttsHint={`Articulate ${activePoint.title} clearly`}
                label={lang === 'ur' ? 'مخرج اور مثال سنیں' : 'Hear Makhraj & Example'}
                compact
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 2. Interactive 28 Arabic Letters Pronunciation Studio
  // -------------------------------------------------------------------------
  if (type === 'alphabet') {
    const letter =
      ARABIC_ALPHABET.find((item) => item.id === selectedLetterId) ?? ARABIC_ALPHABET[0];

    return (
      <div className="noor-card p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              {lang === 'ur' ? 'مکمل ۲۸ حروفِ تہجی کا تلفظ' : 'Complete 28-Letter Pronunciation Studio'}
            </p>
            <p className="text-xs text-muted-foreground">
              {lang === 'ur'
                ? 'ہر حرف کی چار اشکال، مخرج، صفات اور آواز سننے کے لیے حرف منتخب کریں'
                : 'Tap any letter to inspect its 4 connected forms, Makhraj, Sifaat, and audio'}
            </p>
          </div>
          <span className="text-[11px] font-semibold text-muted-foreground tabular-nums">
            {ARABIC_ALPHABET.length} {lang === 'ur' ? 'حروف' : 'letters'}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-7 gap-1 sm:grid-cols-14 sm:gap-1.5" dir="rtl">
          {ARABIC_ALPHABET.map((item) => {
            const active = item.id === letter.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedLetterId(item.id)}
                className={`font-arabic cursor-pointer rounded-lg border py-1.5 text-center text-lg leading-none transition-colors sm:text-xl ${
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-surface text-foreground hover:border-primary/50'
                }`}
                title={`${item.name} (${item.translit})`}
              >
                {item.letter}
              </button>
            );
          })}
        </div>

        <div className="mt-3 grid gap-3 md:grid-cols-[0.9fr_1.1fr]">
          <div className="noor-inset flex min-w-0 flex-col justify-between p-3 sm:p-3.5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-primary">
                  {letter.name} ({letter.translit}) · {letter.nameUr}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {letter.makhrajRegion} ·{' '}
                  {letter.heavy
                    ? lang === 'ur'
                      ? 'پُر (تفخیم)'
                      : 'Heavy (Tafkheem)'
                    : lang === 'ur'
                      ? 'باریک (ترقیق)'
                      : 'Light (Tarqeeq)'}
                </p>
              </div>
              <span className="font-arabic shrink-0 text-3xl leading-none text-foreground sm:text-4xl" dir="rtl">
                {letter.letter}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1.5 text-center min-[340px]:grid-cols-4" dir="rtl">
              {(
                [
                  ['Isolated', letter.forms.isolated],
                  ['Initial', letter.forms.initial],
                  ['Medial', letter.forms.medial],
                  ['Final', letter.forms.final],
                ] as const
              ).map(([lbl, form]) => (
                <div key={lbl} className="min-w-0 rounded-lg border border-border bg-card px-1.5 py-1.5">
                  <span className="font-arabic block text-lg text-foreground">{form}</span>
                  <span className="block truncate text-[9px] text-muted-foreground" dir="ltr">
                    {lbl}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3">
              <TajweedAudioControls
                mode="tts"
                ttsText={`${letter.letter}َ — ${letter.letter}ِ — ${letter.letter}ُ — أَ${letter.letter}ْ — ${letter.exampleWord}`}
                ttsHint={`Pronounce Arabic letter ${letter.name} with Fathah, Kasrah, Dammah, Sukoon, and word ${letter.exampleWord}`}
                label={`${letter.name} · ${letter.exampleRef}`}
                compact
              />
            </div>
          </div>

          <div className="min-w-0 space-y-2 rounded-xl border border-border bg-surface/60 p-3.5 text-xs leading-relaxed">
            <p className="text-foreground">
              <span className="font-bold text-primary">
                {lang === 'ur' ? 'مخرج: ' : 'Makhraj: '}
              </span>
              {lang === 'ur' ? letter.makhrajDetailUr : letter.makhrajDetail}
            </p>
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">
                {lang === 'ur' ? 'ادائیگی کا طریقہ: ' : 'Mouth & tongue guide: '}
              </span>
              {lang === 'ur' ? letter.mouthTongueGuideUr : letter.mouthTongueGuide}
            </p>
            <p className="text-muted-foreground">
              <span className="font-semibold text-rose-600 dark:text-rose-400">
                {lang === 'ur' ? 'عام غلطی: ' : 'Common mistake: '}
              </span>
              {lang === 'ur' ? letter.commonMistakeUr : letter.commonMistake}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-2 text-[11px]">
              <span className="text-muted-foreground">
                Sifaat: {letter.sifaat.join(' · ')}
              </span>
              <span className="font-arabic text-base text-foreground" dir="rtl">
                {formatQuranArabicDisplay(letter.exampleWord)}{' '}
                <span className="font-sans text-[10px] text-muted-foreground">
                  ({letter.exampleRef})
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 3. Interactive Harakat, Tanween, Sukoon, Shaddah & Madd Letters
  // -------------------------------------------------------------------------
  if (type === 'harakat') {
    const item = HARAKAT_CONCEPTS.find((c) => c.id === selectedHarakatId) ?? HARAKAT_CONCEPTS[0];
    return (
      <div className="noor-card p-3.5 sm:p-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
          {lang === 'ur' ? 'حرکات، تنوین، سکون، تشدید اور مد' : 'Harakat, Tanween, Sukoon, Shaddah & Madd Explorer'}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {HARAKAT_CONCEPTS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedHarakatId(c.id)}
              className={`cursor-pointer rounded-btn border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                c.id === item.id
                  ? 'border-primary bg-primary/15 text-primary'
                  : 'border-border bg-surface text-foreground hover:border-primary/40'
              }`}
            >
              <span className="font-arabic mr-1.5 text-base">{c.sample}</span>
              <span>{lang === 'ur' ? c.nameUr : c.name}</span>
            </button>
          ))}
        </div>

        <div className="noor-inset mt-3 space-y-2.5 p-3.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="font-bold text-foreground">
                {lang === 'ur' ? item.nameUr : item.name}
              </h4>
              <p className="text-[11px] font-semibold text-primary">
                {lang === 'ur' ? item.soundNoteUr : item.soundNote}
              </p>
            </div>
            <span className="font-arabic text-3xl text-foreground" dir="rtl">
              {item.sample}
            </span>
          </div>
          <p className="leading-relaxed text-foreground">
            {lang === 'ur' ? item.explanationUr : item.explanation}
          </p>
          <p className="text-[11px] text-rose-600 dark:text-rose-400">
            <span className="font-semibold">{lang === 'ur' ? 'تصحیح: ' : 'Avoid: '}</span>
            {lang === 'ur' ? item.commonMistakeUr : item.commonMistake}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-2">
            <span className="font-arabic text-base text-foreground" dir="rtl">
              {formatQuranArabicDisplay(item.exampleWord)} ·{' '}
              <span className="font-sans text-[10px] text-muted-foreground">{item.exampleRef}</span>
            </span>
            <TajweedAudioControls
              mode="tts"
              ttsText={`${item.sample} — ${item.exampleWord}`}
              ttsHint={`Demonstrate ${item.name} clearly`}
              label={lang === 'ur' ? 'حرکت سنیں' : 'Hear Vowel Sound'}
              compact
            />
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 4. Confusing Letter Pairs Comparator (7 Critical Pairs)
  // -------------------------------------------------------------------------
  if (type === 'pairs') {
    return (
      <div className="noor-card p-3.5 sm:p-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
          {lang === 'ur'
            ? 'ملتے جلتے حروف کا تقابلی جائزہ (۷ اہم جوڑے)'
            : '7 Critical Confusing Letter Pairs — Contrast Lab'}
        </p>
        <div className="mt-3 grid gap-2.5 md:grid-cols-2">
          {CONFUSING_LETTER_PAIRS.map((pair) => (
            <div key={pair.id} className="noor-inset flex min-w-0 flex-col justify-between p-3 text-xs">
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="min-w-0 flex-1 font-bold text-foreground">
                    {lang === 'ur' ? pair.pairTitleUr : pair.pairTitle}
                  </span>
                  <span className="font-arabic shrink-0 text-xl font-bold text-primary" dir="rtl">
                    {pair.lightLetter} / {pair.heavyOrSiblingLetter}
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                  {lang === 'ur' ? pair.differenceUr : pair.difference}
                </p>
                <div className="mt-2 grid grid-cols-2 gap-1.5 text-[11px]">
                  <div className="min-w-0 rounded-lg border border-border bg-card p-2">
                    <span className="font-arabic block text-base text-foreground" dir="rtl">
                      {formatQuranArabicDisplay(pair.exampleA.word)}
                    </span>
                    <span className="block break-words text-[10px] text-muted-foreground">
                      {pair.exampleA.note} ({pair.exampleA.ref})
                    </span>
                  </div>
                  <div className="min-w-0 rounded-lg border border-border bg-card p-2">
                    <span className="font-arabic block text-base text-foreground" dir="rtl">
                      {formatQuranArabicDisplay(pair.exampleB.word)}
                    </span>
                    <span className="block break-words text-[10px] text-muted-foreground">
                      {pair.exampleB.note} ({pair.exampleB.ref})
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-2">
                <TajweedAudioControls
                  mode="tts"
                  ttsText={`${pair.exampleA.word} — ${pair.exampleB.word}`}
                  ttsHint={`Contrast ${pair.lightLetter} versus ${pair.heavyOrSiblingLetter} clearly`}
                  label={`${pair.lightLetter} vs ${pair.heavyOrSiblingLetter}`}
                  compact
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 5. Sifaat al-Huruf Interactive Matrix
  // -------------------------------------------------------------------------
  if (type === 'sifaat') {
    const items =
      sifahFilter === 'all' ? SIFAAT_LIST : SIFAAT_LIST.filter((s) => s.type === sifahFilter);
    return (
      <div className="noor-card p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
            {lang === 'ur' ? 'صفاتِ لازمہ کا نقشہ' : 'Sifaat al-Huruf (Characteristics Matrix)'}
          </p>
          <div className="flex flex-wrap gap-1">
            {(['all', 'opposing', 'non-opposing'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setSifahFilter(f)}
                className={`cursor-pointer rounded-btn border px-2 py-1 text-[10px] font-semibold ${
                  sifahFilter === f
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-border bg-surface text-muted-foreground'
                }`}
              >
                {f === 'all'
                  ? lang === 'ur'
                    ? 'سب (۱۸)'
                    : 'All'
                  : f === 'opposing'
                    ? lang === 'ur'
                      ? 'متضاد صفات'
                      : 'Opposing Pairs'
                    : lang === 'ur'
                      ? 'غیر متضاد'
                      : 'Non-Opposing'}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {items.map((s) => (
            <div key={s.id} className="noor-inset p-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-foreground">
                  {lang === 'ur' ? s.nameUr : s.name} ({s.nameAr})
                </span>
                <span className="text-[10px] font-semibold text-primary">
                  {s.type === 'opposing'
                    ? `vs ${s.oppositeOf}`
                    : lang === 'ur'
                      ? 'منفرد صفت'
                      : 'Unique'}
                </span>
              </div>
              <p className="font-arabic mt-1 text-base text-foreground" dir="rtl">
                {s.letters}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                {lang === 'ur' ? s.meaningUr : s.meaning}
              </p>
              <p className="mt-1 text-[11px] text-foreground">
                <span className="font-semibold text-primary">
                  {lang === 'ur' ? 'آواز پر اثر: ' : 'Vocal effect: '}
                </span>
                {lang === 'ur' ? s.effectOnSoundUr : s.effectOnSound}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 6. Madd Duration Visual Reference Matrix
  // -------------------------------------------------------------------------
  if (type === 'madd') {
    return (
      <div className="noor-card p-3.5 sm:p-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
          {lang === 'ur'
            ? 'مد کی تمام اقسام اور حرکات کا جدول'
            : 'Madd Prolongation Duration Matrix (Hafs ‘an ‘Asim)'}
        </p>
        <div className="mt-3 space-y-2">
          {MADD_RULES_TABLE.map((m) => (
            <div key={m.id} className="noor-inset p-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-foreground">
                    {lang === 'ur' ? m.nameUr : m.name}
                  </span>{' '}
                  <span className="font-arabic text-sm text-primary">{m.nameAr}</span>
                </div>
                <span className="font-bold text-primary tabular-nums">
                  {lang === 'ur' ? m.countsUr : m.counts}
                </span>
              </div>
              <div className="mt-1.5 flex items-center gap-1" aria-hidden="true">
                {[1, 2, 3, 4, 5, 6].map((beat) => (
                  <span
                    key={beat}
                    className={`h-1.5 flex-1 rounded-full ${
                      beat <= m.beats ? 'bg-primary' : 'bg-border/60'
                    }`}
                  />
                ))}
              </div>
              <p className="mt-1.5 text-[11px] text-foreground">
                {lang === 'ur' ? m.conditionUr : m.condition}
              </p>
              <p className="mt-0.5 text-[10px] text-muted-foreground">
                {lang === 'ur' ? m.riwayahNoteUr : m.riwayahNote}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="font-arabic text-base text-foreground" dir="rtl">
                  {formatQuranArabicDisplay(m.exampleWord)} ·{' '}
                  <span className="font-sans text-[10px] text-muted-foreground">{m.exampleRef}</span>
                </span>
                <TajweedAudioControls
                  mode="tts"
                  ttsText={m.exampleWord}
                  ttsHint={`Hold Madd accurately for ${m.counts}`}
                  compact
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 7. Authentic Mushaf Waqf Symbols Explorer
  // -------------------------------------------------------------------------
  if (type === 'waqf') {
    return (
      <div className="noor-card p-3.5 sm:p-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
          {lang === 'ur' ? 'قرآنِ پاک کے رموزِ اوقاف' : 'Authentic Mushaf Stop Symbols (Waqf Signs)'}
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {WAQF_SYMBOLS_TABLE.map((w) => (
            <div key={w.id} className="noor-inset min-w-0 p-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="font-arabic flex h-8 min-w-[34px] shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 px-1.5 text-base font-bold text-primary">
                    {w.symbol}
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold text-foreground">{lang === 'ur' ? w.nameUr : w.name}</p>
                    <p className="text-[10px] font-semibold text-primary">
                      {lang === 'ur' ? w.rulingUr : w.ruling}
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                {lang === 'ur' ? w.explanationUr : w.explanation}
              </p>
              <p className="font-arabic mt-1.5 text-sm text-foreground" dir="rtl">
                {formatQuranArabicDisplay(w.exampleSnippet)}{' '}
                <span className="font-sans text-[10px] text-muted-foreground">({w.exampleRef})</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}
