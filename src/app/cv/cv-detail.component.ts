import { Component, input, output } from '@angular/core';
import { Cv } from './cv.model';
@Component({
  selector: 'app-cv-detail',
  standalone: true,
  templateUrl: './cv-detail.component.html',
  styleUrl: './cv-detail.component.css',
})
export class CvDetailComponent {
  readonly cv = input.required<Cv>();
  readonly hired = input(false);
  readonly hire = output<Cv>();
}
