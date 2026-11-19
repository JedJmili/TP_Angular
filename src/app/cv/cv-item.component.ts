import { Component, input, output } from '@angular/core';
import { Cv } from './cv.model';
@Component({selector:'app-cv-item',standalone:true,template:`
 <button type="button" class="cv-item" [class.alternate]="alternate()" [class.selected]="selected()" [attr.aria-pressed]="selected()" (click)="selectCv.emit(cv())">
 <img [src]="cv().path" alt="" width="42" height="42"><span><strong>{{cv().firstname}} {{cv().name}}</strong><small>{{cv().job}}</small></span><span aria-hidden="true">↗</span></button>
`})
export class CvItemComponent {
 readonly cv=input.required<Cv>();readonly selected=input(false);readonly alternate=input(false);
 readonly selectCv=output<Cv>();
}
