export interface Question {
  id: string;
  course: string;
  topic: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export type UserAnswer = number | 'skipped' | null;

export interface ExamState {
  currentQuestionIndex: number;
  answers: UserAnswer[];
  revealed: boolean[];
  isExamComplete: boolean;
  startTime: number | null;
  endTime: number | null;
}
