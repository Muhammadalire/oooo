export interface RomanticContent {
  beautySection: {
    title: string;
    prose: string;
    comparison: string;
  };
  kindnessSection: {
    title: string;
    prose: string;
    comparison: string;
  };
  loveLetter: {
    greeting: string;
    body: string;
    closing: string;
  };
}

export enum AppState {
  LOADING,
  READY,
  ERROR,
}