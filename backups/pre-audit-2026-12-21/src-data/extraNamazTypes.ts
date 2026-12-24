import type {
  AuthenticReference,
  PostSalahAzkarSection,
  SalahAnimationId,
  SalahChecklistItem,
  SupplicationCard,
} from './salahLearningData';

export type TaharatAnimationId =
  // Wuzu animations
  | 'wuzu_niyyah_bismillah'
  | 'wuzu_wash_hands'
  | 'wuzu_rinse_mouth'
  | 'wuzu_rinse_nose'
  | 'wuzu_wash_face'
  | 'wuzu_wash_arms'
  | 'wuzu_masah_head_ears'
  | 'wuzu_wash_feet'
  | 'wuzu_post_dua'
  | 'wuzu_fard_summary'
  // Ghusl animations (modestly clothed, respectful water-pouring gestures)
  | 'ghusl_niyyah_bismillah'
  | 'ghusl_wash_hands'
  | 'ghusl_wuzu_prep'
  | 'ghusl_head_roots'
  | 'ghusl_body_right_left'
  | 'ghusl_wash_feet'
  | 'ghusl_fard_vs_sunnah'
  | 'ghusl_women_mistakes'
  // Tayammum animations
  | 'tayammum_conditions_niyyah'
  | 'tayammum_strike_earth'
  | 'tayammum_blow_dust'
  | 'tayammum_wipe_face'
  | 'tayammum_wipe_hands'
  | 'tayammum_finish_stand'
  | 'tayammum_mistakes'
  // Masah animations (head/ears + socks/khuffs wiping)
  | 'masah_prerequisite'
  | 'masah_socks_types'
  | 'masah_wet_fingers'
  | 'masah_right_sock'
  | 'masah_left_sock'
  | 'masah_duration_rules'
  | 'masah_head_turban_bandage'
  | 'masah_invalidators';

export type UmrahAnimationId =
  | 'umrah_prep_ghusl'
  | 'umrah_wear_ihram'
  | 'umrah_miqat_boundary'
  | 'umrah_niyyah_talbiyah'
  | 'umrah_ihram_prohibitions'
  | 'umrah_enter_haram'
  | 'umrah_first_sight_kaaba'
  | 'umrah_idtiba'
  | 'umrah_hajar_aswad_start'
  | 'umrah_tawaf_raml'
  | 'umrah_tawaf_remaining'
  | 'umrah_rukn_yamani_dua'
  | 'umrah_finish_tawaf_cover'
  | 'umrah_maqam_ibrahim_prayer'
  | 'umrah_drink_zamzam'
  | 'umrah_safa_start'
  | 'umrah_sai_green_lights'
  | 'umrah_sai_7_laps'
  | 'umrah_halq_qasr'
  | 'umrah_complete_exit';

export type HajjAnimationId =
  | 'hajj_types_overview'
  | 'hajj_tamattu_umrah'
  | 'hajj_8_mina_ihram'
  | 'hajj_9_to_arafat'
  | 'hajj_9_namirah_prayers'
  | 'hajj_9_wuquf_arafat'
  | 'hajj_9_depart_arafat'
  | 'hajj_muzdalifah_night'
  | 'hajj_10_rami_aqabah'
  | 'hajj_10_qurbani_hadi'
  | 'hajj_10_halq_qasr'
  | 'hajj_10_tawaf_ifadah'
  | 'hajj_sai_rule'
  | 'hajj_11_12_mina_rami'
  | 'hajj_12_13_nafar'
  | 'hajj_tawaf_wida';

export type ExtendedSalahAnimationId =
  | SalahAnimationId
  | TaharatAnimationId
  | UmrahAnimationId
  | HajjAnimationId
  // Witr animations
  | 'witr_one_rakat_stand'
  | 'witr_two_plus_one_salam'
  | 'witr_three_no_mid_sit'
  | 'witr_qunoot_hands_raised'
  | 'witr_qunoot_before_ruku'
  | 'witr_qunoot_after_ruku'
  | 'witr_post_dhikr'
  // Janaza animations (STRICTLY standing — zero Ruku or Sajdah)
  | 'janaza_prep_rows'
  | 'janaza_imam_align'
  | 'janaza_niyyah_stand'
  | 'janaza_takbeer_1_qiyam'
  | 'janaza_takbeer_2_durood'
  | 'janaza_takbeer_3_dua'
  | 'janaza_child_dua_stand'
  | 'janaza_takbeer_4_pause'
  | 'janaza_standing_salam_right'
  | 'janaza_standing_salam_both'
  | 'janaza_etiquette_stand'
  // Eid animations
  | 'eid_prep_takbeer'
  | 'eid_takbeerat_arrival'
  | 'eid_rakat1_7_takbeers'
  | 'eid_qiyam_recite'
  | 'eid_ruku_sajdah'
  | 'eid_rakat2_5_takbeers'
  | 'eid_tashahhud_salam'
  | 'eid_khutbah_listen';

export interface MethodVariantItem {
  badge: string;
  titleEn: string;
  titleUr: string;
  detailEn: string;
  detailUr: string;
  referenceEn: string;
  grade: AuthenticReference['grade'];
}

export interface ExtendedSalahStep {
  id: string;
  stepNumber: number;
  sectionKey: string;
  sectionEn: string;
  sectionUr: string;
  titleEn: string;
  titleUr: string;
  summaryEn: string;
  summaryUr: string;
  whatToDoEn: string[];
  whatToDoUr: string[];
  postureChecklist: SalahChecklistItem[];
  animationId: ExtendedSalahAnimationId;
  animationLabelEn: string;
  animationLabelUr: string;
  supplicationCards?: SupplicationCard[];
  azkarSections?: PostSalahAzkarSection[];
  methodVariants?: {
    headingEn: string;
    headingUr: string;
    items: MethodVariantItem[];
  };
  eidOccasionNotes?: {
    fitrTitleEn: string;
    fitrTitleUr: string;
    fitrPointsEn: string[];
    fitrPointsUr: string[];
    adhaTitleEn: string;
    adhaTitleUr: string;
    adhaPointsEn: string[];
    adhaPointsUr: string[];
  };
  references: AuthenticReference[];
  scholarlyNoteEn?: string;
  scholarlyNoteUr?: string;
  cautionEn?: string;
  cautionUr?: string;
  isPostSalah?: boolean;
}
