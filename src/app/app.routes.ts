import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ScoreComponent } from './shared/score/score.component';
import { LearnComponent } from './learn/learn.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'scores', component: ScoreComponent },
  { path: 'learn', component: LearnComponent }
];
