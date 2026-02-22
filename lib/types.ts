export interface SajuInput {
  birthDate: string; // YYYY-MM-DD
  birthTime?: string; // HH:mm
  gender?: string; // '남성' or '여성'
}

export interface SajuAnalysis {
  summary: string;
  personality: string[];
  career: string[];
  relationships: string[];
  health: string[];
  lucky_elements: string[];
}

export interface ApiResponse {
  success: boolean;
  data?: SajuAnalysis;
  error?: string;
}
