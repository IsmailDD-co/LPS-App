import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // fill-in için [(ngModel)] gerekli
import { DataService } from '../shared/services/data.service';
import { Question, QuestionType } from '../shared/models/question.model';

@Component({
  selector: 'app-learn',
  standalone: true,
  imports: [CommonModule, FormsModule], // FormsModule eklendi
  templateUrl: './learn.component.html',
  styleUrl: './learn.component.css',
})
export class LearnComponent implements OnInit {
  private dataService = inject(DataService);

  // ── Görünüm durumu ─────────────────────────
  started = false;
  isFinished = false;

  // ── Soru durumu ────────────────────────────
  currentIndex = 0;
  sessionQuestions: Question[] = [];
  currentQuestion?: Question;

  // answered: kullanıcı bu soru için cevabını kilitledi mi?
  // (SC: seçim yapınca, MC: "Überprüfen" butonuyla, Fill-in: "Überprüfen" butonuyla)
  answered = false;

  // showSolution: Lernmodus – kullanıcı cevaplamadan önce çözümü göstermek istedi mi?
  // PDF'deki felsefe: önce öğren, sonra dene
  showSolution = false;

  // ── Cevaplar ──────────────────────────────
  // SC/MC: { questionId: ['A', 'C'] }
  userAnswers: { [key: number]: string[] } = {};

  // Fill-in: { questionId: 'ls' }
  fillInputs: { [key: number]: string } = {};

  // ── İstatistikler ─────────────────────────
  scCount = 0;
  mcCount = 0;
  fiCount = 0;
  totalCount = 0;
  correctCount = 0;
  wrongCount = 0;
  skippedCount = 0;

  // ── Lifecycle ─────────────────────────────
  ngOnInit(): void {
    this.totalCount = this.dataService.getAllQuestions().length;
    this.scCount = this.dataService.getCountByType('single-choice');
    this.mcCount = this.dataService.getCountByType('multiple-choice');
    this.fiCount = this.dataService.getCountByType('fill-in');
  }

  // ── Oturum başlat ─────────────────────────
  start(type?: QuestionType): void {
    this.sessionQuestions = type
      ? this.dataService.getQuestionsByType(type)
      : this.dataService.getAllQuestions();

    this.currentIndex = 0;
    this.currentQuestion = this.sessionQuestions[0];
    this.started = true;
    this.isFinished = false;
    this.answered = false;
    this.showSolution = false;
    this.userAnswers = {};
    this.fillInputs = {};
  }

  // ── Navigasyon ────────────────────────────
  goFirst(): void {
    this.currentIndex = 0;
    this.syncQuestionState(); 
  }
  next(): void {
    if (this.currentIndex < this.sessionQuestions.length - 1) {
      this.currentIndex++;
      this.syncQuestionState();
    }
  }
  prev(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.syncQuestionState();
    }
  }
  goLast(): void {
    this.currentIndex = this.sessionQuestions.length - 1;
    this.syncQuestionState();
  }

  /**
   * Soru değiştiğinde answered ve showSolution durumunu
   * önceki cevaba göre geri yükler.
   */
  private syncQuestionState(): void {
    this.currentQuestion = this.sessionQuestions[this.currentIndex];
    const qId = this.currentQuestion?.id;

    if (qId === undefined) return;

    if (this.currentQuestion.type === 'fill-in') {
      // Fill-in: daha önce cevaplanmış mı?
      const prev = this.fillInputs[qId];
      this.answered = prev !== undefined && prev.trim().length > 0;
    } else {
      // SC/MC: daha önce seçim kilitlenmiş mi?
      this.answered = (this.userAnswers[qId]?.length ?? 0) > 0;
    }

    // Daha önce cevaplanmış veya çözüm gösterilmişse açıklamayı tekrar aç
    this.showSolution = this.answered;
  }

  // ── SC/MC seçim ───────────────────────────
  onSelectOption(label: string): void {
    // answered ise artık seçim değiştirilemez
    if (!this.currentQuestion || this.answered) return;

    const qId = this.currentQuestion.id;
    if (!this.userAnswers[qId]) {
      this.userAnswers[qId] = [];
    }

    if (this.currentQuestion.type === 'single-choice') {
      // SC: hemen kilitle ve açıklamayı göster
      this.userAnswers[qId] = [label];
      this.answered = true;
      this.showSolution = true;
    } else {
      // MC: toggle – kilitleme yok, "Überprüfen" ile kilitlenir
      const idx = this.userAnswers[qId].indexOf(label);
      if (idx > -1) {
        this.userAnswers[qId].splice(idx, 1);
      } else {
        this.userAnswers[qId].push(label);
      }
    }
  }

  // ── MC: Cevabı onayla ─────────────────────
  confirmMultipleChoice(): void {
    if (!this.currentQuestion) return;
    const qId = this.currentQuestion.id;
    if (!this.userAnswers[qId]?.length) return;
    this.answered = true;
    this.showSolution = true;
  }

  // ── Fill-in: Cevabı onayla ────────────────
  confirmFillIn(): void {
    if (!this.currentQuestion) return;
    const qId = this.currentQuestion.id;
    const input = (this.fillInputs[qId] ?? '').trim();
    if (!input) return;
    this.fillInputs[qId] = input; // normalize et
    this.answered = true;
    this.showSolution = true;
  }

  // ── Lernmodus: Çözümü önden göster ─────────
  /**
   * PDF felsefesi: kullanıcı cevaplamadan önce doğru cevabı görebilir,
   * böylece yanlış cevabı "öğrenmek" yerine doğruyu öğrenir.
   */
  revealSolution(): void {
    this.showSolution = true;
  }

  // ── Yardımcı: seçenek sınıfı ──────────────
  /**
   * Angular'da [class] binding tüm class'ları ezip geçer!
   * Bu yüzden her durumu ayrı [class.xxx] ile template'de kullanıyoruz.
   * Bu metod sadece boolean dönüyor.
   */
  isOptionSelected(label: string): boolean {
    const qId = this.currentQuestion?.id;
    return qId !== undefined
      ? (this.userAnswers[qId]?.includes(label) ?? false)
      : false;
  }

  isCorrectAnswer(label: string): boolean {
    return this.currentQuestion?.correctAnswers?.includes(label) ?? false;
  }

  // Fill-in için doğruluk kontrolü (büyük/küçük harf ve boşluk toleransı)
  isFillCorrect(): boolean {
    if (!this.currentQuestion?.correctInput) return false;
    const input = (this.fillInputs[this.currentQuestion.id] ?? '').trim().toLowerCase();
    const correct = this.currentQuestion.correctInput.trim().toLowerCase();
    return input === correct;
  }

  // MC: en az bir seçenek seçildi mi?
  get canConfirmMC(): boolean {
    if (!this.currentQuestion) return false;
    return (this.userAnswers[this.currentQuestion.id]?.length ?? 0) > 0 && !this.answered;
  }

  // Fill-in: bir şey yazıldı mı?
  get canConfirmFill(): boolean {
    if (!this.currentQuestion) return false;
    return (this.fillInputs[this.currentQuestion.id] ?? '').trim().length > 0 && !this.answered;
  }

  // ── Skor hesapla ──────────────────────────
  private calculateScore(): void {
    this.correctCount = 0;
    this.wrongCount = 0;
    this.skippedCount = 0;

    this.sessionQuestions.forEach(q => {
      if (q.type === 'fill-in') {
        const input = (this.fillInputs[q.id] ?? '').trim().toLowerCase();
        if (!input) {
          this.skippedCount++;
        } else if (input === (q.correctInput ?? '').trim().toLowerCase()) {
          this.correctCount++;
        } else {
          this.wrongCount++;
        }
      } else {
        const uAns = this.userAnswers[q.id] ?? [];
        const cAns = q.correctAnswers ?? [];
        if (uAns.length === 0) {
          this.skippedCount++;
        } else if (
          uAns.length === cAns.length &&
          uAns.every(v => cAns.includes(v))
        ) {
          this.correctCount++;
        } else {
          this.wrongCount++;
        }
      }
    });
  }

  finishSession(): void {
    this.calculateScore();
    this.isFinished = true;
  }

  // ── Template helper'lar ───────────────────
  get progressPercent(): number {
    return this.sessionQuestions.length > 0
      ? ((this.currentIndex + 1) / this.sessionQuestions.length) * 100
      : 0;
  }

  get scorePercent(): number {
    return this.sessionQuestions.length > 0
      ? Math.round((this.correctCount / this.sessionQuestions.length) * 100)
      : 0;
  }

  get currentFillInput(): string {
    return this.fillInputs[this.currentQuestion?.id ?? -1] ?? '';
  }

  set currentFillInput(val: string) {
    if (this.currentQuestion) {
      this.fillInputs[this.currentQuestion.id] = val;
    }
  }
}