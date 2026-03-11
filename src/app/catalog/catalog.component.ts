// ═══════════════════════════════════════════════════
//  catalog.component.ts
//
//  AUFGABE Seite 1 verlangt:
//  "Liste der Fragen anzeigen (vergleichbar mit der
//   Produktliste im Buch)"
//
//  WAS DIESE KOMPONENTE MACHT:
//  - Alle 120 Fragen als Liste anzeigen
//  - Nach Typ filtern (SC / MC / Fill-in / Alle)
//  - Freitext-Suche im Fragentext
//  - Klick auf eine Frage → Detailansicht (Routing)
//
//  WARUM eigene Component?
//  Die Aufgabe sagt: Fragenliste UND Einzelfrage-Ansicht.
//  Zwei verschiedene Ansichten = zwei Components.
//  Das ist das Angular-Prinzip: "one component, one job".
//
//  DATENFLUSS:
//  DataService.getAllQuestions()
//       ↓
//  allQuestions[]  (alle Fragen, unveränderlich)
//       ↓
//  applyFilter()
//       ↓
//  filteredQuestions[]  (was gerade angezeigt wird)
// ═══════════════════════════════════════════════════

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Question, QuestionType } from '../shared/models/question.model';
import { DataService } from '../shared/services/data.service';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css',
})
export class CatalogComponent implements OnInit {

  // ── Servis ────────────────────────────────────────
  private dataService = inject(DataService);

  // ── Soru Dizileri ─────────────────────────────────
  allQuestions: Question[] = [];
  // Tüm sorular — ngOnInit'te bir kez yüklenir, sonra DEĞİŞMEZ.
  // applyFilter() bu diziyi filtreleyerek filteredQuestions'ı oluşturur.

  filteredQuestions: Question[] = [];
  // Şu an ekranda görünen sorular.
  // Her filtre/arama değişiminde güncellenir.

  // ── Filtre Durumu ─────────────────────────────────
  selectedType: 'all' | QuestionType = 'all';
  // 'all' = tüm tipler göster
  // 'single-choice' | 'multiple-choice' | 'fill-in' = sadece o tip

  searchText: string = '';
  // Kullanıcının arama kutusuna yazdığı metin.
  // [(ngModel)] ile iki yönlü bağlı → kullanıcı yazınca otomatik güncellenir.

  // ── Lifecycle ─────────────────────────────────────
  ngOnInit(): void {
    // Component oluşturulunca BİR KEZ çalışır.
    // Tüm soruları servisten al ve listeye koy.
    this.allQuestions      = this.dataService.getAllQuestions();
    this.filteredQuestions = [...this.allQuestions];
    //                        ↑
    //  [...array] = kopyasını al.
    //  allQuestions'ı direkt atarsak ikisi aynı referansı
    //  gösterir — biri değişince diğeri de değişir. Kopyayla güvenli.
  }

  // ── Filtre: Tipe Göre ─────────────────────────────
  filterByType(type: 'all' | QuestionType): void {
    this.selectedType = type;
    //  Hangi butonun "aktif" göründüğünü belirler:
    //  HTML'de [class.active]="selectedType === 'all'"

    this.applyFilter();
    // Yeni tip seçilince filtreyi yeniden uygula
  }

  // ── Filtre Uygula ─────────────────────────────────
  /**
   * Hem tip hem de arama metnini birlikte uygular.
   * Her ikisi de doluysa İKİSİ BİRDEN uygulanır.
   *
   * ÖRNEK:
   *   selectedType = 'fill-in', searchText = 'chmod'
   *   → sadece fill-in sorularından, içinde 'chmod' geçenleri göster
   */
  applyFilter(): void {
    // 1. Adım: Tip filtresi
    let result = this.selectedType === 'all'
      ? [...this.allQuestions]                             // Hepsini al (kopya)
      : this.dataService.getQuestionsByType(this.selectedType);    // Sadece o tip

    // 2. Adım: Arama filtresi (tip filtresinin üstüne)
    const search = this.searchText.trim().toLowerCase();
    if (search) {
      result = result.filter(q =>
        q.text.toLowerCase().includes(search)
        //  ↑                ↑
        //  toLowerCase: büyük/küçük harf duyarsız karşılaştırma
        //  includes: arama metni soru metninin içinde mi?
      );
    }

    this.filteredQuestions = result;
  }

  // ── Yardımcı: Sayı ────────────────────────────────
  getCount(type: QuestionType): number {
    return this.dataService.getCountByType(type);
    // Filtre butonlarındaki "78", "31", "11" sayıları buradan gelir
  }

  // ── Yardımcı: Tip Etiketi ─────────────────────────
  /**
   * 'single-choice' → 'Single Choice'
   * Template'de kullanmak için okunabilir hale getirir.
   *
   * Record<string, string> = string anahtarlı, string değerli nesne
   */
  getTypeLabel(type: QuestionType): string {
    const labels: Record<string, string> = {
      'single-choice':   'Single Choice',
      'multiple-choice': 'Multiple Choice',
      'fill-in':         'Fill-in',
    };
    return labels[type] || type;
  }

  // ── Yardımcı: Kısa Metin ─────────────────────────
  /**
   * Soru metni çok uzunsa kırp.
   * Soru listesinde her kartın aynı yükseklikte görünmesi için.
   *
   * Angular'da bunun için | slice pipe'ı da kullanılabilir:
   *   {{ question.text | slice:0:120 }}
   * Ama burada TypeScript'te yapmak daha kolay kontrol sağlar.
   */
  truncate(text: string, max = 120): string {
    return text.length > max ? text.slice(0, max) + '…' : text;
  }
}