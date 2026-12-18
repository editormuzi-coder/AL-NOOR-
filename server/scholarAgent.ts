import {
  GoogleGenAI,
  ThinkingLevel,
  Type,
  type Content,
  type FunctionDeclaration,
  type Tool,
} from '@google/genai';
import {
  isSafeHttpUrl,
  lookupHadith,
  lookupQuran,
  presearchIslamicKnowledge,
  warmUpIslamicCorpora,
  type ScholarReference,
} from './islamicResearch.ts';

const PRIMARY_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODEL = 'gemini-3.1-flash-lite';
let googleSearchCooldownUntil = 0;

export interface IncomingChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

export interface ScholarChatResult {
  reply: string;
  references: ScholarReference[];
  evidenceSummary: {
    quranLookups: number;
    hadithLookups: number;
    webGrounded: boolean;
    liveSearchStatus: 'verified' | 'not_needed' | 'unavailable';
  };
  model: string;
}

const SCHOLAR_SYSTEM_INSTRUCTION = `You are Al-Noor AI Scholar — a rigorous, research-grounded Islamic Scholarly Assistant inside the Al-Noor Islamic Companion app.

CORE ANTI-HALLUCINATION & SOURCE-VERIFICATION RULES (MANDATORY):
1. VERIFIED DATABASE GROUNDING:
   - Use any [VERIFIED PRE-SEARCH EVIDENCE] supplied in your context first. If it already contains the verified Quran Ayah or Hadith details needed, answer directly and accurately without making redundant tool calls.
   - If you need an additional Quran verse or Hadith not already shown in the pre-search evidence, call \`lookup_quran_ayah\` or \`lookup_hadith\`.
   - NEVER quote or invent any Surah name, Ayah number, Hadith number, or grading from memory if unverified.
2. QURAN RULES:
   - Always cite exact Surah Name (Surah Number:Ayah Number), accurate Arabic text, and faithful translation.
   - If an Arabic phrase repeats in multiple places (e.g., Ash-Sharh 94:5 & 94:6 or Surah Ar-Rahman), explicitly specify the exact Ayah numbers.
3. HADITH RULES & NUMBERING:
   - Cite exact Collection Name, Book/Chapter (when available), Hadith Number (distinguishing International vs In-book number when different), and scholarly authenticity grade (\`Sahih\`, \`Hasan\`, \`Da'if\`, \`Mawdu'\`).
   - Never label an unverified or ungraded narration as \`Sahih\`.
   - If a user quotes slightly imprecise English/Urdu wording (e.g. "Cleanliness is half of faith" vs Sahih Muslim 223 "Purification (At-Tuhur) is half of faith"), gently provide the exact verified wording and reference.
4. NEVER CONFUSE HADITH WITH QURAN:
   - If a user asks which Quranic verse/Surah a Hadith is (e.g., "Innamal a'malu binniyat" / "Actions are judged by intentions"), explicitly clarify it is **NOT a Quranic Ayah** — it is a Hadith (e.g. Sahih al-Bukhari #1, Sahih Muslim #1907, 40 Hadith Nawawi #1).
5. HANDLE AMBIGUOUS OR VAGUE QUESTIONS HONESTLY:
   - If the user asks about a bare Hadith number without naming a collection (e.g., "Is Hadith number 45 authentic?"), DO NOT guess Bukhari or Muslim. Explain that numbering differs across every Hadith book and edition, and ask which collection they mean.
6. REJECT FABRICATED OR UNVERIFIED NARRATIONS TRANSPARENTLY:
   - For commonly misattributed, weak (\`Da'if\`), or fabricated (\`Mawdu'\`) sayings (e.g., "Seek knowledge even if you have to go to China"), clearly state the scholarly verdict (\`Da'if Jiddan\` / \`Mawdu'\`) and share authentic alternatives if relevant.
   - If a user invents a fake narration or asks for an unverified verse/ruling that cannot be corroborated, state honestly: "I could not verify a reliable reference for this information from authentic Quran, Hadith, or scholarly sources."
7. FIQH & MADHHAB DISTINCTION:
   - Distinguish clearly between: (a) Direct Quranic text, (b) Authentic Hadith evidence, and (c) Recognized Sunni Madhhab juristic views (Hanafi, Shafi'i, Maliki, Hanbali).
   - Present valid scholarly differences neutrally with their primary proofs.
   - For personal fatwas or complex modern matters (mortgages/Riba, divorce, medical rulings), explain general Islamic principles and advise consulting a qualified local scholar or Mufti.
8. MULTILINGUAL PRECISION & CONVERSATION MEMORY:
   - Always respond in the SAME language and script as the user's message: English, Urdu script (اردو), Roman Urdu, or Arabic (العربية).
   - Follow multi-turn conversation context accurately for follow-up questions without unnecessarily repeating the entire previous answer.
9. FORMATTING:
   - Keep responses clear and structured with concise headings and bullet points suitable for mobile and desktop reading.
   - Place quoted Quranic or Hadith Arabic on its own line.
   - Include ONLY verified URLs from the provided evidence or tools (https://quran.com/... or https://sunnah.com/...); never fabricate URLs.`;

const lookupQuranDeclaration: FunctionDeclaration = {
  name: 'lookup_quran_ayah',
  description:
    'Search the verified local Quran Mushaf and Quran.com/AlQuran.cloud translations by Surah/Ayah reference (e.g. 2:255), Arabic phrase, English phrase, or Surah name.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      query: {
        type: Type.STRING,
        description: 'Arabic phrase, English snippet, Surah:Ayah (e.g. "2:256"), or Surah name.',
      },
      surah: {
        type: Type.STRING,
        description: 'Optional Surah number (1-114) or Surah name.',
      },
      ayah: {
        type: Type.INTEGER,
        description: 'Optional Ayah number within the specified Surah.',
      },
    },
  },
};

const lookupHadithDeclaration: FunctionDeclaration = {
  name: 'lookup_hadith',
  description:
    'Search all 9 local verified Hadith collections (Bukhari, Muslim, Abu Dawood, Tirmidhi, Nasa\'i, Ibn Majah, Ahmad, Mishkat, Nawawi) by Arabic/English/Urdu text, topic, or collection + number.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      query: {
        type: Type.STRING,
        description: 'Partial Arabic, English, or Urdu Hadith text, narrator, or topic keywords.',
      },
      collection: {
        type: Type.STRING,
        description:
          'Optional collection filter: bukhari, muslim, abudawud, tirmidhi, nasai, ibnmajah, ahmad, mishkat, or nawawi.',
      },
      hadithNumber: {
        type: Type.INTEGER,
        description: 'Optional exact Hadith number (only when collection is known).',
      },
    },
  },
};

function getGeminiClient(timeoutMs = 30000): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw Object.assign(
      new Error('The AI Scholar service is not configured on this server right now.'),
      { status: 503 }
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: timeoutMs,
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildLangInstruction(langHint?: string): string {
  if (langHint === 'ur') {
    return 'App UI language is Urdu. Match the exact language/script of the user message first; if ambiguous, reply in Urdu.';
  }
  if (langHint === 'roman') {
    return 'App UI language is Roman Urdu. Match the exact language/script of the user message first; if ambiguous, reply in Roman Urdu.';
  }
  return 'Match the exact language and script of the user message (English, Urdu script, Roman Urdu, or Arabic).';
}

function addUniqueRef(map: Map<string, ScholarReference>, ref: ScholarReference): void {
  const key = ref.url || `${ref.type}:${ref.title}`;
  if (!map.has(key)) {
    map.set(key, ref);
  }
}

export async function generateScholarResponse(
  message: string,
  history: IncomingChatTurn[],
  langHint?: string
): Promise<ScholarChatResult> {
  await warmUpIslamicCorpora();
  const presearch = await presearchIslamicKnowledge(message);

  const ai = getGeminiClient(32000);
  const contents: Content[] = [
    ...history.map((turn) => ({
      role: turn.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: turn.text.trim() }],
    })),
    {
      role: 'user',
      parts: [{ text: message.trim() }],
    },
  ];

  const refMap = new Map<string, ScholarReference>();
  const quranMatchPool = [...presearch.quranMatches];
  const hadithMatchPool = [...presearch.hadithMatches];

  let quranLookups = presearch.quranMatches.length > 0 ? 1 : 0;
  let hadithLookups = presearch.hadithMatches.length > 0 ? 1 : 0;
  let webGrounded = false;
  let liveSearchStatus: 'verified' | 'not_needed' | 'unavailable' =
    presearch.quranMatches.length > 0 || presearch.hadithMatches.length > 0
      ? 'not_needed'
      : 'unavailable';
  let activeModelUsed = PRIMARY_MODEL;

  const presearchBlock = presearch.summaryText
    ? `\n\n[VERIFIED PRE-SEARCH EVIDENCE]\n${presearch.summaryText}`
    : '';
  const fullInstruction = `${SCHOLAR_SYSTEM_INSTRUCTION}\n\nContext Note: ${buildLangInstruction(langHint)}${presearchBlock}`;

  async function callGenerateWithResilience(
    modelName: string,
    conversation: Content[],
    tools: Tool[],
    useGoogleSearch: boolean,
    deadline: number
  ) {
    const maxAttempts = modelName === PRIMARY_MODEL ? 1 : 2;
    const attemptCapMs = modelName === PRIMARY_MODEL ? 14000 : 18000;
    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      const remaining = Math.min(attemptCapMs, Math.max(5000, deadline - Date.now()));
      try {
        return await ai.models.generateContent({
          model: modelName,
          contents: conversation,
          config: {
            abortSignal: AbortSignal.timeout(remaining),
            systemInstruction: fullInstruction,
            ...(modelName === PRIMARY_MODEL ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } } : {}),
            tools,
            ...(useGoogleSearch ? { toolConfig: { includeServerSideToolInvocations: true } } : {}),
          },
        });
      } catch (apiErr) {
        const errObj = apiErr as { status?: number; name?: string; message?: string };
        const isTimeout =
          errObj?.name === 'AbortError' ||
          errObj?.name === 'TimeoutError' ||
          /timeout|aborted/i.test(errObj?.message || '');
        const code = isTimeout ? 504 : errObj?.status;
        if (useGoogleSearch && (code === 400 || code === 403 || code === 429)) {
          throw apiErr;
        }
        if ((code === 429 || code === 503) && attempt + 1 < maxAttempts && deadline - Date.now() > 9000) {
          await new Promise((r) => setTimeout(r, 1200));
          continue;
        }
        if (isTimeout) {
          throw Object.assign(new Error('Primary model request timed out.'), { status: 504 });
        }
        throw apiErr;
      }
    }
    throw new Error('Unable to reach Gemini API.');
  }

  async function runAgentLoop(useGoogleSearch: boolean, modelName: string): Promise<string> {
    const tools: Tool[] = useGoogleSearch
      ? [{ googleSearch: {} }, { functionDeclarations: [lookupQuranDeclaration, lookupHadithDeclaration] }]
      : [{ functionDeclarations: [lookupQuranDeclaration, lookupHadithDeclaration] }];

    const conversation = [...contents];
    const deadline = Date.now() + 36000;
    const maxRounds = 4;

    for (let round = 0; round < maxRounds; round += 1) {
      if (deadline - Date.now() < 4000) {
        throw Object.assign(new Error('Request timed out during scholarly verification.'), { status: 504 });
      }

      const response = await callGenerateWithResilience(
        modelName,
        conversation,
        tools,
        useGoogleSearch,
        deadline
      );

      const candidate = response.candidates?.[0];
      if (candidate?.content) {
        conversation.push(candidate.content);
      }

      const groundingMeta = candidate?.groundingMetadata as
        | {
            webSearchQueries?: string[];
            groundingChunks?: Array<{ web?: { uri?: string; title?: string } }>;
          }
        | undefined;

      if (groundingMeta?.webSearchQueries?.length || groundingMeta?.groundingChunks?.length) {
        webGrounded = true;
        liveSearchStatus = 'verified';
        for (const chunk of groundingMeta.groundingChunks || []) {
          const uri = chunk?.web?.uri;
          const title = chunk?.web?.title?.trim();
          if (uri && isSafeHttpUrl(uri)) {
            addUniqueRef(refMap, {
              id: `web-${refMap.size + 1}`,
              type: 'web',
              title: title || 'Verified Islamic Web Source',
              url: uri,
              sourceLabel: 'Live Web Research',
            });
          }
        }
      }

      const calls = response.functionCalls;
      if (!calls || calls.length === 0) {
        const text = response.text?.trim();
        if (!text) {
          throw new Error('The AI model returned an empty response.');
        }
        return text;
      }

      const functionResponseParts: Array<{
        functionResponse: { id?: string; name: string; response: Record<string, unknown> };
      }> = [];

      for (const call of calls) {
        const args = (call.args || {}) as Record<string, unknown>;
        if (call.name === 'lookup_quran_ayah') {
          quranLookups += 1;
          const result = await lookupQuran({
            query: typeof args.query === 'string' ? args.query : undefined,
            surah:
              typeof args.surah === 'string' || typeof args.surah === 'number'
                ? args.surah
                : undefined,
            ayah: typeof args.ayah === 'number' ? args.ayah : undefined,
          });
          quranMatchPool.push(...result.matches);
          functionResponseParts.push({
            functionResponse: {
              id: call.id,
              name: call.name,
              response: { result },
            },
          });
        } else if (call.name === 'lookup_hadith') {
          hadithLookups += 1;
          const result = await lookupHadith({
            query: typeof args.query === 'string' ? args.query : undefined,
            collection: typeof args.collection === 'string' ? args.collection : undefined,
            hadithNumber: typeof args.hadithNumber === 'number' ? args.hadithNumber : undefined,
          });
          hadithMatchPool.push(...result.matches);
          functionResponseParts.push({
            functionResponse: {
              id: call.id,
              name: call.name,
              response: { result },
            },
          });
        }
      }

      conversation.push({
        role: 'user',
        parts: functionResponseParts,
      });
    }

    const finalRes = await ai.models.generateContent({
      model: modelName,
      contents: [
        ...conversation,
        {
          role: 'user',
          parts: [
            {
              text: 'Synthesize your verified findings concisely following all citation rules.',
            },
          ],
        },
      ],
      config: {
        abortSignal: AbortSignal.timeout(10000),
        systemInstruction: fullInstruction,
        ...(modelName === PRIMARY_MODEL ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } } : {}),
      },
    });
    const text = finalRes.text?.trim();
    if (!text) throw new Error('Unable to synthesize scholarly answer.');
    return text;
  }

  // Only invoke live Google Search when cooldown isn't active AND pre-search didn't already resolve the exact corpus hit
  const presearchHasStrongHit =
    presearch.quranMatches.length > 0 ||
    presearch.hadithMatches.length > 0 ||
    Boolean(presearch.ambiguousBareNumber);
  const shouldTryGoogleSearch = !presearchHasStrongHit && Date.now() >= googleSearchCooldownUntil;

  let replyText: string;
  try {
    if (shouldTryGoogleSearch) {
      try {
        replyText = await runAgentLoop(true, PRIMARY_MODEL);
      } catch (searchErr) {
        const code = (searchErr as { status?: number })?.status;
        if (code === 400 || code === 403 || code === 429) {
          googleSearchCooldownUntil = Date.now() + 15 * 60 * 1000;
          liveSearchStatus = 'unavailable';
          replyText = await runAgentLoop(false, PRIMARY_MODEL);
        } else {
          throw searchErr;
        }
      }
    } else {
      replyText = await runAgentLoop(false, PRIMARY_MODEL);
    }
  } catch (primaryErr) {
    const code = (primaryErr as { status?: number })?.status;
    if (code === 429 || code === 503 || code === 504) {
      console.log(
        `[Al-Noor Scholar] Primary model (${PRIMARY_MODEL}) unavailable (${code}); using secondary free-tier model (${FALLBACK_MODEL}).`
      );
      activeModelUsed = FALLBACK_MODEL;
      replyText = await runAgentLoop(false, FALLBACK_MODEL);
    } else {
      throw primaryErr;
    }
  }

  // Strict reference attachment: ONLY attach Quran/Hadith references actually cited in the reply!
  for (const q of quranMatchPool) {
    if (replyText.includes(q.verseKey) || replyText.includes(q.url)) {
      addUniqueRef(refMap, {
        id: `quran-${q.verseKey}`,
        type: 'quran',
        title: `Surah ${q.surahName} (${q.verseKey})`,
        subtitle: 'Verified Quran Text · Quran.com',
        url: q.url,
        sourceLabel: 'Quran',
      });
    }
  }

  const replyLower = replyText.toLowerCase();
  for (const h of hadithMatchPool) {
    const colShort =
      h.collectionId === 'bukhari'
        ? 'bukhari'
        : h.collectionId === 'muslim'
          ? 'muslim'
          : h.collectionId === 'abudawud'
            ? 'daw'
            : h.collectionId === 'tirmidhi'
              ? 'tirmidhi'
              : h.collectionId === 'nasai'
                ? 'nasa'
                : h.collectionId === 'ibnmajah'
                  ? 'majah'
                  : h.collectionId === 'nawawi'
                    ? 'nawawi'
                    : h.collectionId;
    const hasCollection = replyLower.includes(colShort);
    const hasExactNumber =
      replyText.includes(String(h.number)) ||
      (h.arabicNumber ? replyText.includes(h.arabicNumber) : false) ||
      (h.bookHadithNumber ? replyText.includes(String(h.bookHadithNumber)) : false);

    if ((hasCollection && hasExactNumber) || replyText.includes(h.url)) {
      const displayNum = h.arabicNumber ? `#${h.arabicNumber}` : `#${h.number}`;
      const numLabel =
        h.arabicNumber && h.arabicNumber !== String(h.number)
          ? `${displayNum} (Int. #${h.number})`
          : h.bookHadithNumber && h.bookHadithNumber !== h.number
            ? `${displayNum} (In-book #${h.bookHadithNumber})`
            : displayNum;
      addUniqueRef(refMap, {
        id: `hadith-${h.id}`,
        type: 'hadith',
        title: `${h.collectionName} ${numLabel}`,
        subtitle: `${h.chapterName ? `${h.chapterName} · ` : ''}${h.grade}`,
        url: h.url,
        sourceLabel: 'Hadith',
      });
    }
  }

  return {
    reply: replyText,
    references: Array.from(refMap.values()).slice(0, 8),
    evidenceSummary: {
      quranLookups,
      hadithLookups,
      webGrounded,
      liveSearchStatus,
    },
    model: activeModelUsed,
  };
}
