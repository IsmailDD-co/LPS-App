import { Injectable } from '@angular/core';
import { Question, QuestionType } from '../models/question.model';
import { QUESTIONS_PART1 } from '../data/questions.data';

@Injectable({ providedIn: 'root' })
export class DataService {
  private questions: Question[] = QUESTIONS_PART1; // Başlangıçta sadece Part 1 soruları yüklü
   

  getAllQuestions(): Question[] { return this.questions; }
  
  getQuestionsByType(type: QuestionType): Question[] {
    return this.questions.filter(q => q.type === type);
  }

  getCountByType(type: QuestionType) {
    return this.questions.filter(q => q.type === type).length;
  }
}