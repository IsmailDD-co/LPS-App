import { Injectable } from '@angular/core';
import { Question, QuestionType } from '../models/question.model';
import { QUESTIONS } from '../data/questions.data';

@Injectable({ providedIn: 'root' })
export class DataService {
  private questions: Question[] = QUESTIONS;

  getAllQuestions(): Question[] {
    return this.questions;
  }

  getQuestionsByType(type: QuestionType): Question[] {
    return this.questions.filter(q => q.type === type);
  }

  getCountByType(type: QuestionType): number {
    return this.questions.filter(q => q.type === type).length;
  }
}