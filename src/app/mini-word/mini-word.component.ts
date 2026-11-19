import { Component, signal } from '@angular/core';
import { NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({selector:'app-mini-word',standalone:true,imports:[NgStyle,FormsModule],template:`
 <div class="section-heading"><div><p class="eyebrow">EXERCICE 04 · SAIF</p><h2>Votre mini traitement de texte.</h2><p>Modifiez le style du paragraphe avec la directive ngStyle.</p></div><span class="tag">ngStyle</span></div>
 <div class="panel form-grid"><label>Couleur du texte<input type="color" [ngModel]="color()" (ngModelChange)="color.set($event)"></label><label>Taille (px)<input type="number" min="8" max="96" [ngModel]="size()" (ngModelChange)="setSize($event)"></label><label>Police<select [ngModel]="font()" (ngModelChange)="font.set($event)">@for(f of fonts; track f) {<option [value]="f">{{f}}</option>}</select></label></div>
 <div class="paper"><p [ngStyle]="{'color':color(),'font-size.px':size(),'font-family':font()}">Angular transforme les idées en interfaces. Chaque composant apporte sa pièce à l'ensemble.</p></div>
`})
export class MiniWordComponent {
 readonly color=signal('#244a43');readonly size=signal(24);readonly font=signal('Arial');
 readonly fonts=['Arial','Georgia','Verdana','Courier New','Times New Roman'];
 setSize(value:number|null):void {if(value!==null && Number.isFinite(value)) this.size.set(Math.min(96,Math.max(8,value)));}
}
