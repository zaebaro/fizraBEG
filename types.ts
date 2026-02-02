
export interface Point {
  x: number;
  y: number;
}

export interface WorkoutData {
  date: string;
  time: string;
  distance: number; // in km
  duration: string; // HH:MM:SS
  pace: string;     // MM'SS"
  calories: number;
  bgImage: string | null;
  points: Point[];
}

export enum Screen {
  SETUP = 'SETUP',
  PREVIEW = 'PREVIEW'
}
