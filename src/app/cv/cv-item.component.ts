import { Component, input, output } from '@angular/core';
import { Cv } from './cv.model';
@Component({
  selector: 'app-cv-item',
  standalone: true,
  templateUrl: './cv-item.component.html',
  styleUrl: './cv-item.component.css',
})
export class CvItemComponent {
  readonly cv = input.required<Cv>();
  readonly selected = input(false);
  readonly alternate = input(false);
  readonly selectCv = output<Cv>();
}
