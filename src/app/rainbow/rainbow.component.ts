import { Component } from '@angular/core';
import { RainbowDirective } from './rainbow.directive';
@Component({selector:'app-rainbow',standalone:true,imports:[RainbowDirective],template:`
 <div class="section-heading"><div><p class="eyebrow">EXERCICE 06 · OUSSEMA</p><h2>Écrivez en arc-en-ciel.</h2><p>Chaque touche relâchée génère une nouvelle couleur de texte et de bordure.</p></div><span class="tag">HostBinding & HostListener</span></div>
 <div class="panel"><label for="rainbow">À vous d'écrire</label><input id="rainbow" class="rainbow-input" type="text" appRainbow placeholder="Écrivez quelque chose…"><p class="hint">Une directive d'attribut réutilisable, limitée aux champs de texte.</p></div>
`})
export class RainbowComponent {}
