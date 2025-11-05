// Question types for the laptop finder questionnaire
export type QuestionType = 'select' | 'multiselect' | 'range' | 'input';

export interface QuestionOption {
  value: string;
  label: string;
  description?: string;
}

export interface Question {
  id: string;
  question: string;
  type: QuestionType;
  options?: QuestionOption[];
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  helpText?: string;
  required?: boolean;
}

// User's answers to questions
export interface UserAnswers {
  [questionId: string]: string | string[] | number;
}

// Laptop data structure
export interface Laptop {
  id: string;
  brand: string;
  model: string;
  price: number;
  currency: string;

  // Hardware specs
  processor: string;
  processorGeneration?: string;
  ram: number; // in GB
  storage: number; // in GB
  storageType: 'SSD' | 'HDD' | 'Hybrid';
  gpu?: string;

  // Display
  screenSize: number; // in inches
  resolution: string;
  refreshRate?: number;
  touchscreen?: boolean;

  // Physical characteristics
  weight: number; // in kg
  dimensions?: string;
  batteryLife: number; // in hours

  // Features
  os: 'Windows' | 'macOS' | 'Linux' | 'Chrome OS';
  ports: string[];
  wifi: string;
  bluetooth?: string;
  webcam?: boolean;
  fingerprint?: boolean;
  backlit_keyboard?: boolean;

  // Upgradeability
  upgradableRam?: boolean;
  upgradableStorage?: boolean;

  // Additional info
  primaryUseCase: string[];
  imageUrl?: string;
  purchaseUrl?: string;
  year: number;
}

// Claude's recommendation response
export interface LaptopRecommendation {
  laptop: Laptop;
  matchScore: number; // 0-100
  reasoning: string;
  pros: string[];
  cons: string[];
}

export interface AnalysisResponse {
  recommendations: LaptopRecommendation[];
  summary: string;
  alternativeConsiderations?: string;
}

// Error types
export interface ApiError {
  error: string;
  details?: string;
}
