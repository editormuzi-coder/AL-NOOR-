export type TajweedLearningLanguage = 'ur' | 'en' | 'ar';

export type TajweedLevelId =
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'practical'
  | 'final';

export type TajweedStageId = 'stage-a' | 'stage-b' | 'stage-c' | 'stage-d';

export type TajweedDiagramType =
  | 'none'
  | 'makharij'
  | 'alphabet'
  | 'harakat'
  | 'pairs'
  | 'sifaat'
  | 'madd'
  | 'waqf'
  | 'practical';

export type TajweedQuestionType =
  | 'mcq'
  | 'rule_id'
  | 'letter_select'
  | 'makhraj_id'
  | 'sifah_match'
  | 'madd_id'
  | 'ghunnah_id'
  | 'word_spot'
  | 'audio_listen'
  | 'pronunciation_select';

export interface TajweedPronunciationComparison {
  arabicExample: string;
  correctEn: string;
  correctUr: string;
  correctAr: string;
  incorrectEn: string;
  incorrectUr: string;
  incorrectAr: string;
}

export interface TajweedLessonExample {
  arabic: string;
  translit: string;
  meaning: string;
  meaningUr: string;
  meaningAr?: string;
  ruleTag: string;
  ruleTagUr: string;
  ruleTagAr?: string;
  surahRef: string;
  surahId?: number;
  ayahNum?: number;
  wordPosition?: number;
  highlightColor?: 'ghunnah' | 'qalqalah' | 'madd' | 'tafkheem' | 'ikhfa' | 'izhar' | 'idgham' | 'waqf';
}

export interface TajweedPracticeExercise {
  title: string;
  titleUr: string;
  titleAr?: string;
  instruction: string;
  instructionUr: string;
  instructionAr?: string;
  items: Array<{
    id: string;
    arabic: string;
    prompt: string;
    promptUr: string;
    promptAr?: string;
    options: string[];
    optionsUr?: string[];
    optionsAr?: string[];
    correctIndex: number;
    explanation: string;
    explanationUr: string;
    explanationAr?: string;
  }>;
}

export type TajweedPracticeKind =
  | 'letter'
  | 'harakah'
  | 'tanween'
  | 'sukoon'
  | 'shaddah'
  | 'word'
  | 'reading';

export type TajweedAssessmentLevel = 'beginner' | 'intermediate' | 'advanced';

export interface TajweedPracticeTargetItem {
  arabic: string;
  translit: string;
  labelEn: string;
  labelUr: string;
  labelAr: string;
  hintEn?: string;
  hintUr?: string;
  hintAr?: string;
}

export interface TajweedQuizQuestion {
  id: string;
  type: TajweedQuestionType;
  prompt: string;
  promptUr: string;
  promptAr?: string;
  arabicSnippet?: string;
  audioWord?: string;
  listeningAudioText?: string;
  surahId?: number;
  ayahNum?: number;
  options: string[];
  optionsUr?: string[];
  optionsAr?: string[];
  correctIndex: number;
  explanation: string;
  explanationUr: string;
  explanationAr?: string;
  lessonRefId?: string;
}

export interface TajweedLesson {
  id: string;
  moduleId: string;
  lessonNumber: number;
  stageId?: TajweedStageId;
  letterId?: string;
  practiceKind?: TajweedPracticeKind;
  practiceTargets?: TajweedPracticeTargetItem[];
  title: string;
  titleUr: string;
  titleAr?: string;
  durationMin: number;
  objectives: string[];
  objectivesUr: string[];
  objectivesAr?: string[];
  explanation: string;
  explanationUr: string;
  explanationAr?: string;
  mouthTongueGuidance: string;
  mouthTongueGuidanceUr: string;
  mouthTongueGuidanceAr?: string;
  comparison?: TajweedPronunciationComparison;
  examples: TajweedLessonExample[];
  qariDemo?: {
    surahId: number;
    ayahNum: number;
    label: string;
    labelUr: string;
    labelAr?: string;
  };
  diagramType: TajweedDiagramType;
  diagramFocusRegion?: 'Al-Jawf' | 'Al-Halq' | 'Al-Lisan' | 'Ash-Shafatan' | 'Al-Khayshum';
  commonMistakes: string[];
  commonMistakesUr: string[];
  commonMistakesAr?: string[];
  exercise: TajweedPracticeExercise;
  quiz: TajweedQuizQuestion[];
  practicalPracticeTarget?: {
    surahId: number;
    ayahNum: number;
    surahName: string;
  };
}

export interface TajweedModule {
  id: string;
  moduleNumber: number;
  levelId: TajweedLevelId;
  stageId?: TajweedStageId;
  isLetterStudioModule?: boolean;
  title: string;
  titleUr: string;
  titleAr?: string;
  summary: string;
  summaryUr: string;
  summaryAr?: string;
  riwayah: string;
  lessons: TajweedLesson[];
  moduleTest: TajweedQuizQuestion[];
}

export interface TajweedCourseLevel {
  id: TajweedLevelId;
  order: number;
  title: string;
  titleUr: string;
  titleAr?: string;
  subtitle: string;
  subtitleUr: string;
  subtitleAr?: string;
}

