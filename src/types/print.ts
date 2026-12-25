export type PaperSize = 'letter' | 'a4';

export interface PaperConfig {
  id: PaperSize;
  shortLabel: string;
  label: string;
  widthPt: number;
  heightPt: number;
  marginPt: number;
}

export type ThemeId =
  | 'ink-saver'
  | 'cornflower-blue'
  | 'warm-parchment'
  | 'navy-gold';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  isPro: boolean;
  swatchClasses: [string, string, string];
}

export type CardLayoutId = 'flat-2up' | 'folded-2up' | 'flat-4up';

export type CutGuideStyle = 'crop-marks' | 'dashed' | 'none';

export type HeadingStyle = 'calligraphy' | 'editorial-serif' | 'modern-sans';

export type MotifId =
  | 'cornflower'
  | 'olive-branch'
  | 'rosebud'
  | 'heart'
  | 'none';

export type OccasionPresetId =
  | 'sympathy'
  | 'wedding'
  | 'baby-shower'
  | 'everyday';

export interface ThankYouCardFormState extends Record<string, unknown> {
  layoutId: CardLayoutId;
  cutGuides: CutGuideStyle;
  heading: string;
  headingStyle: HeadingStyle;
  message: string;
  closing: string;
  signature: string;
  motifId: MotifId;
  paperSize: PaperSize;
  themeId: ThemeId;
}

export type HostTier = 'free' | 'pro';

export interface HostContext {
  tier: HostTier;
  remainingQuota: number;
}

export interface ExportMeta {
  pageSize: PaperSize;
  widthPt: number;
  heightPt: number;
  filename: string;
  isProTheme: boolean;
  requestId?: string;
}

export interface ExportPayload extends ExportMeta {
  requestId: string;
  svgs: string[];
}

export type ExportMode = 'ios' | 'android' | 'iframe' | 'standalone';

export interface ExportResult {
  mode: ExportMode;
  requestId: string;
  pageCount: number;
  totalBytes: number;
  payload: ExportPayload;
}

export type ExportCompleteStatus = 'success' | 'error' | 'cancelled';

export interface ExportCompleteEvent {
  requestId?: string;
  status: ExportCompleteStatus;
  message?: string;
}

export interface ToastNotice {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'error';
}
