export type PhotoCategory = 'architectural' | 'documentary' | 'portrait' | 'landscape';

export interface PhotoItem {
  id: string;
  title: string;
  category: PhotoCategory;
  url: string;
  description: string;
  location: string;
  cameraInfo?: string;
}

export type PipelineMode = 'balanced' | 'architectural' | 'documentary' | 'shadow_recovery';

export interface TechnicalParams {
  exposure: number;       // -100 to 100
  highlights: number;     // -100 to 100 (typically negative to recover highlights)
  shadows: number;        // -100 to 100 (typically positive to lift shadows)
  temperature: number;    // -100 to 100 (negative cool, positive warm)
  tint: number;           // -100 to 100
  saturation: number;     // -100 to 100
  clarity: number;        // -100 to 100
  sharpening: number;     // 0 to 100
  noiseReduction: number; // 0 to 100
  preserveFaces: boolean; // Protect face regions
  strictFidelity: boolean;// Priority to truthfulness over beautification
  mode: PipelineMode;
}

export interface TechnicalPreset {
  id: string;
  name: string;
  description: string;
  category?: string;
  isBuiltIn?: boolean;
  params: TechnicalParams;
}

export interface RuleComplianceItem {
  ruleId: number;
  ruleTitle: string;
  status: 'passed' | 'active' | 'notice';
  note: string;
}

export interface AnalysisReport {
  exposureEV: string;
  whiteBalanceKelvin: string;
  dynamicRangeScore: number; // 0-100
  noiseLevelScore: number;   // 0-100
  faceCount: number;
  architecturalElementsFound: string[];
  diagnosisSummary: string;
  ruleChecks: RuleComplianceItem[];
  suggestedAdjustments: Partial<TechnicalParams>;
}

export interface EnhanceResponse {
  success: boolean;
  enhancedImageUrl: string;
  analysisReport?: AnalysisReport;
  processingTimeMs: number;
  promptExecuted: string;
  appliedParams: TechnicalParams;
  error?: string;
}
