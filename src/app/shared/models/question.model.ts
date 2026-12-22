// Desteklenen soru tipleri
export type QuestionType = 'single-choice' | 'multiple-choice' | 'fill-in';

// Seçenek (sadece SC ve MC için kullanılır)
export interface QuestionOption {
  label: string; // "A", "B", "C" ...
  text: string;  // seçenek metni
}

export interface Question {
  id: number;
  type: QuestionType;
  text: string;                    // soru metni
  options?: QuestionOption[];      // SC ve MC için seçenekler
  correctAnswers?: string[];       // SC/MC: ["A"] veya ["A","C"]
  correctInput?: string;           // Fill-in: beklenen cevap metni
  explanation: string;             // açıklama (Lernmodus için)
}