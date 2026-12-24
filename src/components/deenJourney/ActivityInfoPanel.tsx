import type { ActivityGuide } from '@/src/lib/deenJourneyGuides';

interface ActivityInfoPanelProps {
  guide: ActivityGuide;
  isUr: boolean;
}

/**
 * Clean, beginner-friendly 6-point expandable guidance block.
 * Designed with whitespace and subtle hairline separators (no card-inside-card clutter).
 */
export function ActivityInfoPanel({ guide, isUr }: ActivityInfoPanelProps) {
  const rows: Array<{ label: string; value: string; isRtl?: boolean }> = [
    {
      label: isUr ? 'یہ کیا ہے؟' : 'What is this?',
      value: isUr ? guide.whatIsThis.ur : guide.whatIsThis.en,
      isRtl: isUr,
    },
    {
      label: isUr ? 'یہ کیوں اہم ہے؟' : 'Why is it important?',
      value: isUr ? guide.whyImportant.ur : guide.whyImportant.en,
      isRtl: isUr,
    },
    {
      label: isUr ? 'ادا کرنے کا طریقہ' : 'How should I perform it?',
      value: isUr ? guide.howToPerform.ur : guide.howToPerform.en,
      isRtl: isUr,
    },
    {
      label: isUr ? 'شرعی درجہ' : 'Classification',
      value: isUr ? guide.classificationLabel.ur : guide.classificationLabel.en,
      isRtl: isUr,
    },
    {
      label: isUr ? 'مستند حوالہ' : 'Authentic reference',
      value: `${guide.reference} · ${guide.grading}`,
      isRtl: false,
    },
  ];

  if (guide.benefits) {
    rows.push({
      label: isUr ? 'ثابت شدہ فضیلت' : 'Benefits',
      value: isUr ? guide.benefits.ur : guide.benefits.en,
      isRtl: isUr,
    });
  }

  return (
    <dl className="mt-3 divide-y divide-border/55 border-t border-border/65 pt-1 text-xs">
      {rows.map((row) => (
        <div key={row.label} className="grid gap-1 py-2 sm:grid-cols-[156px_1fr] sm:gap-3">
          <dt className="font-semibold text-muted-foreground">{row.label}</dt>
          <dd
            className={
              row.isRtl
                ? 'font-urdu text-[13px] leading-[1.9] text-foreground/95'
                : 'leading-relaxed text-foreground/90'
            }
            dir={row.isRtl ? 'rtl' : 'ltr'}
          >
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
