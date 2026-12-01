import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Cv } from './cv.model';
import { CvService } from './cv.service';
import { EmbaucheService } from './embauche.service';
import { CvListComponent } from './cv-list.component';
import { CvDetailComponent } from './cv-detail.component';
import { EmbaucheListComponent } from './embauche-list.component';
import { CvSearchPipe } from './cv-search.pipe';

@Component({
  selector: 'app-cv',
  imports: [
    FormsModule,
    CvListComponent,
    CvDetailComponent,
    EmbaucheListComponent,
    CvSearchPipe,
  ],
  templateUrl: './cv.component.html',
  styleUrl: './cv.component.css',
})
export class CvComponent {
  private readonly cvService = inject(CvService);
  readonly embaucheService = inject(EmbaucheService);
  // null tant que la réponse de l'API n'est pas arrivée
  readonly cvs = toSignal(this.cvService.getCvs(), { initialValue: null });
  readonly selected = signal<Cv | null>(null);
  readonly toast = signal('');
  readonly searchQuery = signal('');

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
