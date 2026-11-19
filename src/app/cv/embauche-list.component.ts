import { Component, input, output } from '@angular/core';
import { Cv } from './cv.model';
@Component({selector:'app-embauche-list',standalone:true,template:`
 <div class="panel hired-panel"><h3>Équipe recrutée <span class="count">{{cvs().length}}</span></h3><ul class="hired-list">@for(cv of cvs(); track cv.id) {
 <li><span><strong>{{cv.firstname}} {{cv.name}}</strong><small>{{cv.job}}</small></span><button class="text-button" type="button" (click)="remove.emit(cv.id)" [attr.aria-label]="'Retirer '+cv.firstname">Retirer</button></li>
 }</ul></div>
`})
export class EmbaucheListComponent {
 readonly cvs=input.required<readonly Cv[]>();readonly remove=output<number>();
}
