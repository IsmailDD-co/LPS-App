import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../shared/services/data.service';
import { Question } from '../shared/models/question.model';


@Component({
  selector: 'app-exam',
  imports: [CommonModule ],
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

  correctCount = 0;
  wrongCount = 0;
  maxErrors = 8;
  isFailed = false;

  startexam(mode: 'partial' | 'full') {
    let all = [...this.dataService.getAllQuestions()];
    all = all.sort(() => Math.random() -0.5);
    if (mode === 'partial') {

    this.examQuestions = all.slice(0, 60);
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
    const userAns = this.userAnswers[currentQ.id] || [];
    const correctAns = currentQ.correctAnswers || [];

    const isCorrect = userAns.length === correctAns.length && userAns.every(ans => correctAns.includes(ans));
    if (isCorrect) {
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

  finishExam() {
    this.isFinished = true;
    this.started = false;
  }
  get scorePercent(): number {
  if (this.examQuestions.length === 0) return 0;
  return Math.round((this.correctCount / this.examQuestions.length) * 100);
 }
}
