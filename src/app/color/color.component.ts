import { Component, signal } from '@angular/core';

@Component({selector:'app-color',standalone:true,template:`
 <div class="section-heading"><div><p class="eyebrow">EXERCICE 01 · JED</p><h2>Une couleur, un événement.</h2><p>Écrivez une couleur CSS pour modifier le fond du panneau.</p></div><span class="tag">Property & event binding</span></div>
 <div class="two-columns"><div class="panel controls"><label for="color">Couleur du panneau</label>
 <input id="color" #colorInput [value]="color()" (input)="changeColor(colorInput.value)" placeholder="Ex. coral, #2563eb, rgb(40, 120, 80)">
 <p class="hint">Noms CSS, codes hexadécimaux et valeurs RGB acceptés.</p>
 @if (error()) {<p class="error" role="alert">{{error()}}</p>}
 <button class="primary" type="button" (click)="reset(); colorInput.value = color()">Rétablir la couleur</button>
 </div><div class="color-preview" [style.backgroundColor]="color()"><span class="preview-label">APERÇU EN DIRECT</span><strong>{{color()}}</strong></div></div>
`})
export class ColorComponent {
 readonly defaultColor = '#dbeafe';
 readonly color = signal(this.defaultColor);
 readonly error = signal('');
 changeColor(value: string): void {
  if (CSS.supports('background-color',value.trim())) {this.color.set(value.trim());this.error.set('');}
  else {this.error.set('Saisissez une couleur CSS valide.');}
 }
 reset(): void {this.color.set(this.defaultColor);this.error.set('');}
}
