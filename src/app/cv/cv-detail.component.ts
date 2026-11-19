import { Component, input, output } from '@angular/core';
import { Cv } from './cv.model';
@Component({selector:'app-cv-detail',standalone:true,template:`
 <article class="panel cv-detail"><img [src]="cv().path" alt="Portrait fictif du candidat" width="80" height="80"><p class="eyebrow">PROFIL CANDIDAT</p><h3>{{cv().firstname}} {{cv().name}}</h3><p>{{cv().job}}</p>
 <dl><div><dt>Âge</dt><dd>{{cv().age}} ans</dd></div><div><dt>CIN fictive</dt><dd>{{cv().cin}}</dd></div><div><dt>Référence</dt><dd>#{{cv().id}}</dd></div></dl>
 <button class="primary" type="button" [disabled]="hired()" (click)="hire.emit(cv())">{{hired() ? 'Déjà embauché' : 'Embaucher'}}</button></article>
`})
export class CvDetailComponent {
 readonly cv=input.required<Cv>();readonly hired=input(false);readonly hire=output<Cv>();
}
