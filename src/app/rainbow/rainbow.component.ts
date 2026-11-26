import { Component } from '@angular/core';
import { RainbowDirective } from './rainbow.directive';
@Component({
  selector: 'app-rainbow',
  imports: [RainbowDirective],
  templateUrl: './rainbow.component.html',
  styleUrl: './rainbow.component.css',
})
export class RainbowComponent {}
