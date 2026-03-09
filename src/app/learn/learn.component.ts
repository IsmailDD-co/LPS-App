import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../shared/services/data.service';
import { Question, QuestionType } from '../shared/models/question.model';

@Component({
  selector: 'app-learn',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './learn.component.html',
  styleUrl: './learn.component.css'
})
export class LearnComponent implements OnInit {
  private dataService = inject(DataService);

  started = false;
  showAnswers = false;
  currentIndex = 0;
  sessionQuestions: Question[] = [];
  currentQuestion?: Question;

  // İstatistikler
  scCount = 0; mcCount = 0; totalCount = 0;

  ngOnInit() {
    this.totalCount = this.dataService.getAllQuestions().length;
    this.scCount = this.dataService.getCountByType('single-choice');
    this.mcCount = this.dataService.getCountByType('multiple-choice');
  }

  start(type?: QuestionType) {
    this.sessionQuestions = type 
      ? this.dataService.getQuestionsByType(type) 
      : this.dataService.getAllQuestions();
    
    this.currentIndex = 0;
    this.currentQuestion = this.sessionQuestions[0];
    this.started = true;
  }

  next() {
    if (this.currentIndex < this.sessionQuestions.length - 1) {
      this.currentIndex++;
      this.updateQuestion();
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.updateQuestion();
    }
  }

  private updateQuestion() {
    this.currentQuestion = this.sessionQuestions[this.currentIndex];
    this.showAnswers = false; // Yeni soruya geçince cevapları gizle
  }

  isCorrect(label: string): boolean {
  // Eğer soru ve doğru cevaplar listesi varsa, bu etiketin (A, B, C) listede olup olmadığına bak
  if (this.currentQuestion && this.currentQuestion.correctAnswers) {
    return this.currentQuestion.correctAnswers.includes(label);
  }
  return false;
}
// Kullanıcının hangi şıkkı seçtiğini burada tutuyoruz
userAnswers: { [key: number]: string[] } = {};

onSelectOption(label: string) {
  const qId = this.currentQuestion!.id;
  
  // Eğer bu soru için dizi yoksa oluştur
  if (!this.userAnswers[qId]) { this.userAnswers[qId] = []; }

  // Seçilen şık zaten listede mi?
  const index = this.userAnswers[qId].indexOf(label);

  if (this.currentQuestion?.type === 'single-choice') {
    this.userAnswers[qId] = [label]; // Sadece bir tane seçilebilir
  } else {
    // Multiple choice ise: Varsa çıkar, yoksa ekle
    if (index > -1) { this.userAnswers[qId].splice(index, 1); }
    else { this.userAnswers[qId].push(label); }
  }
}

isOptionSelected(label: string): boolean {
  const qId = this.currentQuestion?.id;
  return this.userAnswers[qId!]?.includes(label) || false;
}
}