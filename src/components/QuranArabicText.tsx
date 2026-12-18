import { memo, useMemo } from 'react';
import { splitQuranArabicSegments } from '@/src/lib/quranTextFormat';

export const QuranArabicText = memo(function QuranArabicText({
  text,
}: {
  text: string;
}) {
  const segments = useMemo(() => splitQuranArabicSegments(text), [text]);

  if (segments.length === 0) return null;
  if (segments.length === 1 && !segments[0].isWaqf) {
    return <>{segments[0].text}</>;
  }

  return (
    <>
      {segments.map((seg, idx) =>
        seg.isWaqf ? (
          <span key={idx} className="quran-waqf-mark">
            {seg.text}
          </span>
        ) : (
          <span key={idx}>{seg.text}</span>
        )
      )}
    </>
  );
});
