import { TestBed } from '@angular/core/testing';
import { ExamComponent } from './exam.component';
import { Question } from '../shared/models/question.model';

describe('ExamComponent', () => {
  let exam: ExamComponent;

  const fillIn: Question = { id: 1, type: 'fill-in', text: '?', correctInput: 'pwd', explanation: '' };
  const multiple: Question = {
    id: 2, type: 'multiple-choice', text: '?', explanation: '',
    options: ['A', 'B', 'C'].map(label => ({ label, text: label })), correctAnswers: ['A', 'C'],
  };

  beforeEach(() => {
    exam = TestBed.createComponent(ExamComponent).componentInstance;
    exam.startexam('full');
  });

  it('wertet eine leere Fill-in-Antwort als falsch', () => {
    exam.examQuestions = [fillIn, multiple];
    exam.submitAndNext();
    expect(exam.wrongCount).toBe(1);
    expect(exam.correctCount).toBe(0);
  });

  it('ignoriert Groß- und Kleinschreibung sowie Leerzeichen bei Fill-in', () => {
    exam.examQuestions = [fillIn, multiple];
    exam.fillInputs[1] = ' PWD ';
    exam.submitAndNext();
    expect(exam.correctCount).toBe(1);
  });

  it('verlangt bei Multiple Choice alle richtigen Antworten', () => {
    exam.examQuestions = [multiple, fillIn];
    exam.onSelect('A');
    exam.submitAndNext();
    expect(exam.wrongCount).toBe(1);
  });

  it('beendet die Prüfung beim Erreichen der Fehlergrenze', () => {
    for (let i = 0; i < exam.maxErrors; i++) exam.submitAndNext();
    expect(exam.isFailed).toBeTrue();
    expect(exam.isFinished).toBeTrue();
  });
});
