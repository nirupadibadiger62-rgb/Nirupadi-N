
export enum Subject {
  MATHS = 'Mathematics',
  SCIENCE = 'Science',
  PHYSICS = 'Physics',
  SOCIAL_SCIENCE = 'Social Science',
  ENGLISH = 'English',
  KANNADA = 'Kannada',
  HINDI = 'Hindi',
  AI_LEARNING = 'AI Learning',
  PHYSICAL_EDUCATION = 'Physical Education',
  DRAWING = 'Drawing',
  TOPPER_GUIDE = 'Become a Topper'
}

export type MessageRole = 'user' | 'ai' | 'system';

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: number;
  isLoading?: boolean;
  relatedImage?: string; // Base64 string of a generated image
  isThinking?: boolean;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Quiz {
  title: string;
  questions: QuizQuestion[];
  points: number; // Points awarded for this quiz
}

export type AppLanguage = 'en' | 'kn' | 'hi' | 'ta' | 'te' | 'ml' | 'mr' | 'bn' | 'gu' | 'pa' | 'or';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  isPro: boolean;
  board: string; // State Board
  points: number; // User's total learning points
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  points: number;
  avatar: string;
  board: string;
  rank: number;
}
