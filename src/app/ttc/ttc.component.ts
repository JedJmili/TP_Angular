import { Component, computed, signal } from '@angular/core';
import { DecimalPipe, PercentPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { calculateTtc } from './ttc-calculation';

@Component({selector:'app-ttc',standalone:true,imports:[FormsModule,DecimalPipe,PercentPipe],template:`
 <div class="section-heading"><div><p class="eyebrow">EXERCICE 02 · BAHA</p><h2>Du prix HT au total TTC.</h2><p>La remise s'applique automatiquement selon la quantité.</p></div><span class="tag">Signals & computed</span></div>
 <div class="panel"><div class="form-grid">
 <label>Prix unitaire HT<input type="number" min="0" step="0.01" [ngModel]="price()" (ngModelChange)="price.set($event)"></label>
 <label>Quantité<input type="number" min="1" step="1" [ngModel]="quantity()" (ngModelChange)="quantity.set($event)"></label>
 <label>TVA (%)<input type="number" min="0" step="0.1" [ngModel]="vat()" (ngModelChange)="vat.set($event)"></label></div>
 <p class="hint">10 à 15 pièces : remise de 20 % · Plus de 15 pièces : remise de 30 %.</p></div>
 @if (result(); as r) {<div class="stats"><div><span>Prix unitaire TTC</span><strong>{{r.unitTtc | number:'1.2-2'}}</strong></div><div><span>Remise ({{r.discountRate | percent}})</span><strong>{{r.discount | number:'1.2-2'}}</strong></div><div class="highlight"><span>Total TTC après remise</span><strong>{{r.total | number:'1.2-2'}}</strong></div></div>}
 @else {<p class="error" role="alert">Prix et TVA positifs ou nuls, quantité entière supérieure ou égale à 1 requis.</p>}
`})
export class TtcComponent {
 readonly price = signal<number | null>(0);
 readonly quantity = signal<number | null>(1);
 readonly vat = signal<number | null>(18);
 readonly result = computed(() => {
  const p=this.price(),q=this.quantity(),v=this.vat();
  return p!==null && q!==null && v!==null && Number.isFinite(p) && Number.isFinite(q) && Number.isFinite(v) && p>=0 && q>=1 && Number.isInteger(q) && v>=0 ? calculateTtc(p,q,v) : null;
 });
}
