
export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface EducationalReport {
  transcript: string;
  topic: string;
  segments: {
    title: string;
    summary: string;
  }[];
  keyLearningPoints: string[];
  relevanceEvaluation: string;
  quiz: QuizQuestion[];
}

export enum ProcessingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
