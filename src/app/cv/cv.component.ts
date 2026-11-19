import { Component, inject, signal } from '@angular/core';
import { Cv } from './cv.model';
import { CvService } from './cv.service';
import { EmbaucheService } from './embauche.service';
import { CvListComponent } from './cv-list.component';
import { CvDetailComponent } from './cv-detail.component';
import { EmbaucheListComponent } from './embauche-list.component';
@Component({selector:'app-cv',standalone:true,imports:[CvListComponent,CvDetailComponent,EmbaucheListComponent],template:`
 <div class="section-heading"><div><p class="eyebrow">EXERCICES 03, 05 & 09 · YASSINE, SAIF & AZIZ</p><h2>La bonne personne, au bon poste.</h2><p>Sélectionnez un CV pour consulter son profil et l'embaucher.</p></div><span class="tag">Input / output & services</span></div>
 <div class="cv-columns"><app-cv-list [cvs]="cvService.cvs()" [selectedId]="selected()?.id" (selectCv)="selected.set($event)" />
 @if(selected(); as cv) {<app-cv-detail [cv]="cv" [hired]="embaucheService.isHired(cv.id)" (hire)="hire($event)" />}
 @else {<div class="empty-state"><span class="empty-icon">↖</span><h3>Découvrez un profil</h3><p>Cliquez sur un candidat dans la liste.</p></div>}</div>
 @if(embaucheService.embauches().length) {<app-embauche-list [cvs]="embaucheService.embauches()" (remove)="remove($event)" />}
 @if(toast()) {<div class="toast" role="alert"><span>{{toast()}}</span><button type="button" aria-label="Fermer l'alerte" (click)="toast.set('')">×</button></div>}
`})
export class CvComponent {
 readonly cvService=inject(CvService);readonly embaucheService=inject(EmbaucheService);
 readonly selected=signal<Cv|null>(null);readonly toast=signal('');
 hire(cv:Cv):void {if(this.embaucheService.embaucher(cv) && this.embaucheService.embauches().length>3) this.toast.set('Budget dépassé : plus de 3 CV ont été embauchés.');}
 remove(id:number):void {this.embaucheService.retirer(id);if(this.embaucheService.embauches().length<=3)this.toast.set('');}
}
