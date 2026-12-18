import React from 'react';

const ARABIC_SCRIPT_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const URDU_SPECIFIC_RE = /[\u0679\u067E\u0686\u0688\u0691\u0698\u06A9\u06AF\u06BA\u06BE\u06C1-\u06C3\u06CC\u06D2\u06D3]/;

// Matches contiguous Arabic/RTL script phrases (including internal spaces & marks, excluding Urdu-specific letters checked separately)
const ARABIC_RUN_SPLIT_RE = /([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:\s+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*)/g;

export function hasArabicScript(text?: string | null): boolean {
  return Boolean(text && ARABIC_SCRIPT_RE.test(text));
}

export function hasUrduSpecificLetters(text?: string | null): boolean {
  return Boolean(text && URDU_SPECIFIC_RE.test(text));
}

export function isPureArabicText(text?: string | null): boolean {
  return Boolean(text && ARABIC_SCRIPT_RE.test(text) && !URDU_SPECIFIC_RE.test(text));
}

/**
 * Renders mixed English + Arabic strings so that contiguous Arabic runs
 * automatically use `.font-arabic` (Noor-e-Huda Regular) while preserving
 * English/Urdu typography elsewhere.
 */
export function MixedArabicText({
  text,
  arabicClassName = 'font-arabic leading-[1.85]',
}: {
  text: string;
  arabicClassName?: string;
}) {
  if (!ARABIC_SCRIPT_RE.test(text)) {
    return <>{text}</>;
  }

  const parts = text.split(ARABIC_RUN_SPLIT_RE);
  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (ARABIC_SCRIPT_RE.test(part) && !URDU_SPECIFIC_RE.test(part)) {
          return (
            <span key={idx} className={arabicClassName} dir="rtl">
              {part}
            </span>
          );
        }
        if (URDU_SPECIFIC_RE.test(part)) {
          return (
            <span key={idx} className="font-urdu" dir="rtl">
              {part}
            </span>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

function isSafeLinkUrl(rawUrl: string): boolean {
  try {
    const u = new URL(rawUrl);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

function renderInlineSegments(text: string): React.ReactNode {
  // Tokenize markdown links [label](https://...), bare https:// URLs, and **bold** spans cleanly
  const tokenRe =
    /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s<>()]+[^\s<>().,;:'"!?]|\*\*[^*]+\*\*)/g;
  const parts = text.split(tokenRe);

  return parts.map((part, idx) => {
    if (!part) return null;

    const mdLinkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (mdLinkMatch) {
      const label = mdLinkMatch[1];
      const href = mdLinkMatch[2];
      if (isSafeLinkUrl(href)) {
        return (
          <a
            key={idx}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary"
          >
            <MixedArabicText text={label} />
          </a>
        );
      }
    }

    if (/^https?:\/\//.test(part) && isSafeLinkUrl(part)) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all font-medium text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary"
        >
          {part}
        </a>
      );
    }

    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-foreground">
          <MixedArabicText text={part.slice(2, -2)} />
        </strong>
      );
    }

    return <MixedArabicText key={idx} text={part} />;
  });
}

/**
 * Renders multi-line Islamic text (e.g. Scholar chat messages) where
 * pure Arabic lines use `.font-arabic`, Urdu lines use `.font-urdu`,
 * and English/mixed lines safely render bold headings, bullet lists,
 * verified clickable references, and embedded `.font-arabic` phrases.
 */
export function RichIslamicMessageText({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) {
          return <div key={idx} className="h-1.5" />;
        }

        const headingMatch = line.match(/^#{1,4}\s+(.+)$/);
        if (headingMatch) {
          const headingText = headingMatch[1];
          const isUr = hasUrduSpecificLetters(headingText);
          return (
            <h4
              key={idx}
              dir={isUr ? 'rtl' : undefined}
              className={`pt-1 font-display text-[13px] font-bold text-foreground ${
                isUr ? 'font-urdu text-right leading-[2]' : ''
              }`}
            >
              {renderInlineSegments(headingText)}
            </h4>
          );
        }

        const bulletMatch = line.match(/^(?:[-*•]|(\d+)\.)\s+(.+)$/);
        if (bulletMatch) {
          const marker = bulletMatch[1] ? `${bulletMatch[1]}.` : '•';
          const content = bulletMatch[2];
          const isUr = hasUrduSpecificLetters(content);
          return (
            <div
              key={idx}
              dir={isUr ? 'rtl' : undefined}
              className={`flex items-start gap-2 leading-relaxed ${
                isUr ? 'font-urdu text-right leading-[2.1]' : ''
              }`}
            >
              <span className="mt-0.5 shrink-0 font-semibold text-primary">{marker}</span>
              <span className="min-w-0 flex-1">{renderInlineSegments(content)}</span>
            </div>
          );
        }

        if (isPureArabicText(line) && !/[A-Za-z]/.test(line) && !/https?:\/\//.test(line)) {
          return (
            <p key={idx} className="font-arabic text-right text-base leading-[2.2]" dir="rtl">
              {line}
            </p>
          );
        }

        if (hasUrduSpecificLetters(line)) {
          return (
            <p key={idx} className="font-urdu text-right leading-[2.2]" dir="rtl">
              {renderInlineSegments(line)}
            </p>
          );
        }

        return (
          <p key={idx} className="leading-relaxed">
            {renderInlineSegments(line)}
          </p>
        );
      })}
    </div>
  );
}
