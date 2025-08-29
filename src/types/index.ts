export interface NewsArticle {
  id: string;
  title: string;
  content: string;
  summary: string;
  url: string;
  publishedAt: string;
  source: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  keywords: string[];
}

export interface WordExplanation {
  word: string;
  meaning: string;
  pronunciation: string;
  examples: string[];
  difficulty: string;
}

export interface Quiz {
  id: string;
  articleId: string;
  questions: QuizQuestion[];
  totalScore: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  points: number;
}

export interface UserProgress {
  userId: string;
  articlesRead: string[];
  totalScore: number;
  currentStreak: number;
  lastActivityDate: string;
}