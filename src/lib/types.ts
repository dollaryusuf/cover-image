// src/lib/types.ts
export interface CoverImage {
    id: string;
    url: string;
    title: string;
    category: string;
    color: string;
    isDark: boolean;
  }
  
  export interface UIState {
    sampleText: string;
    blurLevel: number;
    dimLevel: number;
  }