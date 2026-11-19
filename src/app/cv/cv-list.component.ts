import { Component, input, output } from '@angular/core';
import { Cv } from './cv.model';
import { CvItemComponent } from './cv-item.component';
@Component({selector:'app-cv-list',standalone:true,imports:[CvItemComponent],template:`
 <div class="cv-list" aria-label="Liste des candidats">@for(cv of cvs(); track cv.id; let odd=$odd) {
 <app-cv-item [cv]="cv" [alternate]="odd" [selected]="selectedId()===cv.id" (selectCv)="selectCv.emit($event)" />
 } @empty {<p>Aucun candidat.</p>}</div>
`})
export class CvListComponent {
 readonly cvs=input.required<readonly Cv[]>();readonly selectedId=input<number>();readonly selectCv=output<Cv>();
}
