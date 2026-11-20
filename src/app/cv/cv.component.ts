import { Component, inject, signal } from '@angular/core';
import { Cv } from './cv.model';
import { CvService } from './cv.service';
import { EmbaucheService } from './embauche.service';
import { CvListComponent } from './cv-list.component';
import { CvDetailComponent } from './cv-detail.component';
import { EmbaucheListComponent } from './embauche-list.component';
@Component({
  selector: 'app-cv',
  standalone: true,
  imports: [CvListComponent, CvDetailComponent, EmbaucheListComponent],
  templateUrl: './cv.component.html',
  styleUrl: './cv.component.css',
})
export class CvComponent {
  readonly cvService = inject(CvService);
  readonly embaucheService = inject(EmbaucheService);
  readonly selected = signal<Cv | null>(null);
  readonly toast = signal('');
  hire(cv: Cv): void {
    if (
      this.embaucheService.embaucher(cv) &&
      this.embaucheService.embauches().length > 3
    )
      this.toast.set('Budget dépassé : plus de 3 CV ont été embauchés.');
  }
  remove(id: number): void {
    this.embaucheService.retirer(id);
    if (this.embaucheService.embauches().length <= 3) this.toast.set('');
  }
}
