import { Component, inject, OnInit } from '@angular/core';
import { DataService } from '../shared/services/data.service';
import { CommonModule } from '@angular/common';
import { Question } from '../shared/models/question.model';

@Component({
  selector: 'app-learn',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './learn.component.html',
  styleUrl: './learn.component.css'
})
export class LearnComponent implements OnInit {
  private dataService = inject(DataService);
  questions: Question[] = [];
  visibleAnswers = new Set<number>();

  // ngOnInit: Bileşen ilk açıldığında otomatik çalışan Angular fonksiyonudur.
  ngOnInit() {
    console.log('Learn Component wurde geladen!'); // Tarayıcı konsoluna yazar (F12)
    this.questions = this.dataService.getQuestions();
    console.log('Geladene Fragen:', this.questions);
  }

  toggleAnswer(questionId: number) {
    if (this.visibleAnswers.has(questionId)) {
      this.visibleAnswers.delete(questionId);
    } else {
      this.visibleAnswers.add(questionId);
    }
  }
}