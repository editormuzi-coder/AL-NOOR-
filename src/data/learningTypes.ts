import type { AuthenticReference, HadithGradeTag, SupplicationCard } from './salahLearningData';

export type { HadithGradeTag };
export type LearningLang = 'en' | 'ur' | 'roman';

export interface LearningReference extends AuthenticReference {
  noteRoman?: string;
  sourceUrl?: string;
}

export interface LearningSupplicationCard extends SupplicationCard {
  translationRoman?: string;
  reference: LearningReference;
}
