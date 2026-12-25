import type {
  CardLayoutId,
  CutGuideStyle,
  HeadingStyle,
  MotifId,
  OccasionPresetId,
  PaperSize,
  ThankYouCardFormState,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const TOOL_TITLE = 'Thank You Card Maker';
export const TOOL_SUBTITLE = 'Customize card layouts, messages, motifs & print styles';
export const TOOL_SLUG = 'thank-you-card-maker';

export interface CardThemePalette {
  pageFill: string;
  cardFill: string;
  cardBorderStroke: string | null;
  cardInnerInsetStroke: string | null;
  headingFill: string;
  headingStroke: string;
  bodyFill: string;
  closingFill: string;
  signatureFill: string;
  flourishStroke: string;
  motifPetalFill: string;
  motifPetalStroke: string;
  motifStemStroke: string;
  motifLeafFill: string;
  motifAccentFill: string;
  guideStroke: string;
  foldStroke: string;
  metaFill: string;
  isLineArtMotif: boolean;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white monochrome line art',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#666666]'],
  },
  {
    id: 'cornflower-blue',
    name: 'Cornflower Blue',
    description: 'Clean white stock with periwinkle botanical bloom',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#5B7FD1]', 'bg-[#1D2D50]'],
  },
  {
    id: 'warm-parchment',
    name: 'Warm Parchment',
    description: 'Soft cream paper tint with terracotta rose accent',
    isPro: true,
    swatchClasses: ['bg-[#FAF6F0]', 'bg-[#C27664]', 'bg-[#2C241E]'],
  },
  {
    id: 'navy-gold',
    name: 'Classic Navy & Gold',
    description: 'Heritage navy ink with antique gold hairline frame',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1B365D]', 'bg-[#B08D57]'],
  },
];

export const THEME_PALETTES: Record<ThemeId, CardThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    cardBorderStroke: null,
    cardInnerInsetStroke: null,
    headingFill: '#111111',
    headingStroke: '#111111',
    bodyFill: '#1F1F1F',
    closingFill: '#2A2A2A',
    signatureFill: '#111111',
    flourishStroke: '#111111',
    motifPetalFill: '#FFFFFF',
    motifPetalStroke: '#1A1A1A',
    motifStemStroke: '#1A1A1A',
    motifLeafFill: '#FFFFFF',
    motifAccentFill: '#1A1A1A',
    guideStroke: '#9CA3AF',
    foldStroke: '#94A3B8',
    metaFill: '#6B7280',
    isLineArtMotif: true,
  },
  'cornflower-blue': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    cardBorderStroke: null,
    cardInnerInsetStroke: null,
    headingFill: '#141B29',
    headingStroke: '#141B29',
    bodyFill: '#242B3A',
    closingFill: '#2E3647',
    signatureFill: '#141B29',
    flourishStroke: '#1D2D50',
    motifPetalFill: '#5B7FD1',
    motifPetalStroke: '#1D2D50',
    motifStemStroke: '#1D2D50',
    motifLeafFill: '#1D2D50',
    motifAccentFill: '#8AA7E6',
    guideStroke: '#94A3B8',
    foldStroke: '#94A3B8',
    metaFill: '#64748B',
    isLineArtMotif: false,
  },
  'warm-parchment': {
    pageFill: '#FFFFFF',
    cardFill: '#FAF6F0',
    cardBorderStroke: '#E8DFD1',
    cardInnerInsetStroke: null,
    headingFill: '#2C241E',
    headingStroke: '#2C241E',
    bodyFill: '#3D332B',
    closingFill: '#4D4137',
    signatureFill: '#2C241E',
    flourishStroke: '#8A5C4A',
    motifPetalFill: '#C27664',
    motifPetalStroke: '#4A3128',
    motifStemStroke: '#55604D',
    motifLeafFill: '#55604D',
    motifAccentFill: '#DDA190',
    guideStroke: '#A8A29E',
    foldStroke: '#B8AEA2',
    metaFill: '#78716C',
    isLineArtMotif: false,
  },
  'navy-gold': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    cardBorderStroke: null,
    cardInnerInsetStroke: '#B08D57',
    headingFill: '#1B365D',
    headingStroke: '#1B365D',
    bodyFill: '#243B5C',
    closingFill: '#344B6E',
    signatureFill: '#1B365D',
    flourishStroke: '#B08D57',
    motifPetalFill: '#C9A86A',
    motifPetalStroke: '#1B365D',
    motifStemStroke: '#1B365D',
    motifLeafFill: '#1B365D',
    motifAccentFill: '#E5CFA0',
    guideStroke: '#94A3B8',
    foldStroke: '#94A3B8',
    metaFill: '#64748B',
    isLineArtMotif: false,
  },
};

export interface LayoutOption {
  id: CardLayoutId;
  label: string;
  shortLabel: string;
  cardsPerSheet: number;
  detail: string;
}

export const LAYOUT_OPTIONS: LayoutOption[] = [
  {
    id: 'flat-2up',
    label: '2-Up Flat',
    shortLabel: '2-Up Flat',
    cardsPerSheet: 2,
    detail: '2 large landscape flat cards per sheet',
  },
  {
    id: 'folded-2up',
    label: '2-Up Folded',
    shortLabel: '2-Up Folded',
    cardsPerSheet: 2,
    detail: '2 side-fold note cards with crease guide',
  },
  {
    id: 'flat-4up',
    label: '4-Up Flat',
    shortLabel: '4-Up Flat',
    cardsPerSheet: 4,
    detail: '4 compact flat cards in a 2 × 2 grid',
  },
];

export interface CutGuideOption {
  id: CutGuideStyle;
  label: string;
}

export const CUT_GUIDE_OPTIONS: CutGuideOption[] = [
  { id: 'crop-marks', label: 'Crop Marks' },
  { id: 'dashed', label: 'Dashed Lines' },
  { id: 'none', label: 'None' },
];

export interface HeadingStyleOption {
  id: HeadingStyle;
  label: string;
}

export const HEADING_STYLE_OPTIONS: HeadingStyleOption[] = [
  { id: 'calligraphy', label: 'Calligraphy' },
  { id: 'editorial-serif', label: 'Editorial Serif' },
  { id: 'modern-sans', label: 'Modern Sans' },
];

export interface MotifOption {
  id: MotifId;
  label: string;
}

export const MOTIF_OPTIONS: MotifOption[] = [
  { id: 'cornflower', label: 'Cornflower' },
  { id: 'olive-branch', label: 'Olive Branch' },
  { id: 'rosebud', label: 'Wild Rosebud' },
  { id: 'heart', label: 'Floral Heart' },
  { id: 'none', label: 'None' },
];

export interface OccasionPreset {
  id: OccasionPresetId;
  label: string;
  heading: string;
  message: string;
  closing: string;
  signature: string;
  motifId: MotifId;
}

export const OCCASION_PRESETS: OccasionPreset[] = [
  {
    id: 'sympathy',
    label: 'Sympathy',
    heading: 'thank you',
    message:
      'Our family wishes to express our gratitude for your gesture of sympathy and support. In our time of need, you provided a comfort that touched us deeply. Your presence in our lives not only during such difficult times but always, is a treasured gift. Thank you from the bottom of our hearts.',
    closing: 'With Love,',
    signature: 'The Miller Family',
    motifId: 'cornflower',
  },
  {
    id: 'wedding',
    label: 'Wedding',
    heading: 'thank you',
    message:
      'Thank you so much for celebrating our wedding day with us and for your thoughtful gift. Having our favorite people gathered together made the beginning of our marriage truly unforgettable. We are deeply grateful for your love, generosity, and warm wishes.',
    closing: 'With All Our Love,',
    signature: 'Clara & Daniel',
    motifId: 'olive-branch',
  },
  {
    id: 'baby-shower',
    label: 'Baby Shower',
    heading: 'thank you',
    message:
      'We are so grateful you could share in the joy of welcoming our little one. Your kindness, sweet wishes, and generous gift mean the world to our growing family. We cannot wait for you to meet our newest arrival soon.',
    closing: 'Warmest Thanks,',
    signature: 'Hannah & Lucas',
    motifId: 'rosebud',
  },
  {
    id: 'everyday',
    label: 'Everyday',
    heading: 'thank you',
    message:
      'Just a quiet note to let you know how much your kindness and generosity meant to me. Thoughtful gestures like yours brighten every day and are never taken for granted. Thank you again for being so wonderful.',
    closing: 'Warmly,',
    signature: 'Eleanor Reid',
    motifId: 'heart',
  },
];

export const DEFAULT_FORM_STATE: ThankYouCardFormState = {
  layoutId: 'flat-2up',
  cutGuides: 'crop-marks',
  heading: OCCASION_PRESETS[0].heading,
  headingStyle: 'calligraphy',
  message: OCCASION_PRESETS[0].message,
  closing: OCCASION_PRESETS[0].closing,
  signature: OCCASION_PRESETS[0].signature,
  motifId: OCCASION_PRESETS[0].motifId,
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((o) => o.id));
const VALID_LAYOUT_IDS = new Set<CardLayoutId>(LAYOUT_OPTIONS.map((o) => o.id));
const VALID_CUT_GUIDES = new Set<CutGuideStyle>(CUT_GUIDE_OPTIONS.map((o) => o.id));
const VALID_HEADING_STYLES = new Set<HeadingStyle>(
  HEADING_STYLE_OPTIONS.map((o) => o.id)
);
const VALID_MOTIF_IDS = new Set<MotifId>(MOTIF_OPTIONS.map((o) => o.id));

export function sanitizeCardFormState(
  raw: Record<string, unknown>,
  defaults: ThankYouCardFormState
): ThankYouCardFormState {
  const layoutId: CardLayoutId =
    typeof raw.layoutId === 'string' && VALID_LAYOUT_IDS.has(raw.layoutId as CardLayoutId)
      ? (raw.layoutId as CardLayoutId)
      : defaults.layoutId;

  const cutGuides: CutGuideStyle =
    typeof raw.cutGuides === 'string' && VALID_CUT_GUIDES.has(raw.cutGuides as CutGuideStyle)
      ? (raw.cutGuides as CutGuideStyle)
      : defaults.cutGuides;

  const heading =
    typeof raw.heading === 'string' ? raw.heading.slice(0, 36) : defaults.heading;

  const headingStyle: HeadingStyle =
    typeof raw.headingStyle === 'string' &&
    VALID_HEADING_STYLES.has(raw.headingStyle as HeadingStyle)
      ? (raw.headingStyle as HeadingStyle)
      : defaults.headingStyle;

  const message =
    typeof raw.message === 'string' ? raw.message.slice(0, 360) : defaults.message;

  const closing =
    typeof raw.closing === 'string' ? raw.closing.slice(0, 40) : defaults.closing;

  const signature =
    typeof raw.signature === 'string' ? raw.signature.slice(0, 50) : defaults.signature;

  const motifId: MotifId =
    typeof raw.motifId === 'string' && VALID_MOTIF_IDS.has(raw.motifId as MotifId)
      ? (raw.motifId as MotifId)
      : defaults.motifId;

  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    layoutId,
    cutGuides,
    heading,
    headingStyle,
    message,
    closing,
    signature,
    motifId,
    paperSize,
    themeId,
  };
}
