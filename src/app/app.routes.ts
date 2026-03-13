import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LearnComponent } from './learn/learn.component';
import { CatalogComponent } from './catalog/catalog.component';
import { ExamComponent } from './exam/exam.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'learn', component: LearnComponent },
  { path: 'catalog', component: CatalogComponent },
  { path: 'exam', component: ExamComponent }
];
