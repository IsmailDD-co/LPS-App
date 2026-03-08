import { Injectable } from '@angular/core';
import { Question } from '../models/question.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private questions: Question[] = [
    {
      id: 1,
      text: 'Welcher Befehl macht /bin/foo für alle ausführbar, aber nur für den Besitzer schreibbar?',
      options: ['A. chmod u=rwx,go=rx /bin/foo', 'B. chmod o+rwx,a+rx /bin/foo', 'C. chmod 577 /bin/foo', 'D. chmod 775 /bin/foo'],
      answer: 'A',
      explanation: 'Die richtige Antwort ist A. u=rwx gibt dem Besitzer alle Rechte, go=rx gibt Gruppe und anderen Lese- und Ausführrechte.',
      type: 'single'
    },
    {
      id: 2,
      text: 'Was trifft auf die UEFI-Firmware zu? (Wähle zwei.)',
      options: ['A. Sie kann Partitionstabellen lesen und interpretieren', 'B. Sie kann bestimmte Dateisysteme verwenden und lesen', 'C. Sie speichert die gesamte Konfiguration auf der /boot/ Partition', 'D. Sie wird in einem speziellen Bereich innerhalb der GPT-Metadaten gespeichert'],
      answer: ['A', 'B'], // Çoklu seçim örneği
      explanation: 'UEFI kann Partitionstabellen (GPT) lesen und versteht Dateisysteme wie FAT32.',
      type: 'multiple'
    }

  ];
  getQuestions(): Question[] {
    return this.questions;
  }


  
}
