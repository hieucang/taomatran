
export type Level = 'Nhận biết' | 'Thông hiểu' | 'Vận dụng';

export enum QuestionType {
  MULTIPLE_CHOICE = 'Nhiều lựa chọn',
  TRUE_FALSE = '"Đúng - Sai"',
  SHORT_ANSWER = 'Trả lời ngắn',
  ESSAY = 'Tự luận'
}

export interface LearningOutcome {
  id: string;
  content: string;
  level: Level;
  questions: {
    [key in QuestionType]: string | number;
  };
}

export interface SpecRow {
  id: string;
  topic: string;
  contentUnit: string;
  learningOutcomes: LearningOutcome[];
}

export interface AssessmentTheme {
  headerBg: string;
  borderColor: string;
  textColor: string;
}

export interface AssessmentInfo {
  subject: string;
  grade: string;
  type: string;
  duration: number;
  theme: AssessmentTheme;
}
