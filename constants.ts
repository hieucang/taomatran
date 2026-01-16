
import { QuestionType } from './types';

export const SUBJECTS = [
  'Toán học', 
  'Ngữ văn', 
  'Tiếng Anh', 
  'Vật lí', 
  'Hóa học', 
  'Sinh học', 
  'Lịch sử', 
  'Địa lí', 
  'Lịch sử và Địa lí',
  'Giáo dục Kinh tế và Pháp luật', 
  'Tin học', 
  'Công nghệ',
  'Khoa học tự nhiên',
  'Giáo dục thể chất',
  'Nghệ thuật (Âm nhạc)',
  'Nghệ thuật (Mỹ thuật)',
  'Giáo dục quốc phòng và an ninh', 
  'Giáo dục địa phương', 
  'Hoạt động trải nghiệm, hướng nghiệp'
];

export const GRADES = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];

export const ASSESSMENT_TYPES = ['Kiểm tra Giữa kỳ', 'Kiểm tra Cuối kỳ', 'Kiểm tra Thường xuyên'];

export const INITIAL_OUTCOME_QUESTIONS = {
  [QuestionType.MULTIPLE_CHOICE]: 0,
  [QuestionType.TRUE_FALSE]: "",
  [QuestionType.SHORT_ANSWER]: 0,
  [QuestionType.ESSAY]: 0,
};

export const COLORS = {
  armyGreen: '#4B5320',
  mauve: '#D4A1FF',
  bronze: '#CD7F32',
  green: '#228B22',
  darkBg: '#2b2d31', // Màu xám đá
  cardBg: '#262626'
};
