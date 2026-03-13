import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../shared/services/data.service';
import { Question } from '../shared/models/question.model';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css']
})
export class CatalogComponent implements OnInit {
  private dataService = inject(DataService)

  catalogQuestions: Question[] = [];
  filteredQuestions: Question[] = [];
  searchTerm: string = '';
  selectedQuestionId: number | null = null;

  ngOnInit() {
    this.catalogQuestions = this.dataService.getAllQuestions();
    this.filteredQuestions = [...this.catalogQuestions];
  }

  onSearch() {
    const term = this.searchTerm.toLowerCase();
    if (!term) {
      this.filteredQuestions = [...this.catalogQuestions];
      return;
    }
    this.filteredQuestions = this.catalogQuestions.filter(q =>
      q.text.toLowerCase().includes(term)
    );
  }
  toggleExpand(id: number) {
    this.selectedQuestionId = this.selectedQuestionId === id ? null : id;
  }
}