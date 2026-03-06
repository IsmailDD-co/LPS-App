import { Component } from '@angular/core';

@Component({
  selector: 'app-learn',
  imports: [],
  templateUrl: './learn.component.html',
  styleUrl: './learn.component.css'
})
export class LearnComponent {
  topics = [
    { id: 1, title: 'Temel Kavramlar', status: 'Tamamlandı' },
    { id: 2, title: 'Angular Control Flow', status: 'Devam Ediyor' },
    { id: 3, title: 'Signals ve State', status: 'Beklemede' }
  ];

}
