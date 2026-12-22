import { Component, inject } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { DataService } from '../shared/services/data.service';
import { Question } from '../shared/models/question.model';


@Component({
  selector: 'app-exam',
  imports: [FormsModule],
  templateUrl: './exam.component.html',
  styleUrl: './exam.component.css'
})
export class ExamComponent {
  private dataService = inject(DataService);

  started = false;
  isFinished = false;
  examQuestions: Question[] = [];
  currentIndex = 0;
  userAnswers: { [key: number]: string[] } = {};
  fillInputs: { [key: number]: string } = {};

  correctCount = 0;
  wrongCount = 0;
  maxErrors = 0;

  readonly totalCount = this.dataService.getAllQuestions().length;
  readonly partialCount = Math.ceil(this.totalCount / 2);
  isFailed = false;

  startexam(mode: 'partial' | 'full') {
    let all = [...this.dataService.getAllQuestions()];
    all = all.sort(() => Math.random() -0.5);
    if (mode === 'partial') {

    this.examQuestions = all.slice(0, this.partialCount);
    } else {
      this.examQuestions = all;
    }

    this.started = true;
    this.isFinished = false;
    this.correctCount = 0;
    this.wrongCount = 0;
    this.isFailed = false;
    this.currentIndex = 0;
    this.userAnswers = {};
    this.fillInputs = {};
    this.maxErrors = Math.max(1, Math.floor(this.examQuestions.length * 0.3));
  }

  onSelect(label: string) {
    const qId = this.examQuestions[this.currentIndex].id;
    const qType = this.examQuestions[this.currentIndex].type;

    if (qType === 'single-choice') {
      this.userAnswers[qId] = [label];
    } else {
      if (!this.userAnswers[qId]) this.userAnswers[qId] = [];
      const idx = this.userAnswers[qId].indexOf(label);
      idx > -1 ? this.userAnswers[qId].splice(idx, 1) : this.userAnswers[qId].push(label);

    }
  }

  submitAndNext() {
    const currentQ = this.examQuestions[this.currentIndex];
    if (this.isCorrect(currentQ)) {
      this.correctCount++;
    } else {
      this.wrongCount++;
    }

    if (this.wrongCount >= this.maxErrors) {
      this.isFailed = true;
      this.isFinished = true;
      return;
    }

    if (this.currentIndex < this.examQuestions.length - 1) {
      this.currentIndex++;
    } else {
      this.isFinished = true;
    }
  }

  // Nicht beantwortete Fragen zählen als falsch.
  private isCorrect(question: Question): boolean {
    if (question.type === 'fill-in') {
      const input = (this.fillInputs[question.id] ?? '').trim().toLowerCase();
      return input !== '' && input === (question.correctInput ?? '').trim().toLowerCase();
    }
    const given = this.userAnswers[question.id] ?? [];
    const correct = question.correctAnswers ?? [];
    return given.length > 0 && given.length === correct.length && given.every(a => correct.includes(a));
  }

  finishExam() {
    this.isFinished = true;
    this.started = false;
  }
  get scorePercent(): number {
  if (this.examQuestions.length === 0) return 0;
  return Math.round((this.correctCount / this.examQuestions.length) * 100);
 }
}
