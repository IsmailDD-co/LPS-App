export type QuestionType = 'single-choice' | 'multiple-choice' | 'fill-in';

export interface Option {
  label: string; 
  text: string;  
}

export interface Question {
  id: number;
  type: QuestionType;
  text: string;
  options?: Option[]; // Seçenekli sorularda var
  correctAnswers?: string[]; // Birden fazla doğru cevaba sahip sorular için
  alternativeAnswers?: string[];
  explanation: string;
}