
export interface WordEntry {
  id?: number; // Added for easier state management in admin
  arabic: string;
  ezidi: string;
  example: string;
}

export enum SearchDirection {
  ARABIC_TO_EZIDI = 'Arabic to Ezidi',
  EZIDI_TO_ARABIC = 'Ezidi to Arabic',
}