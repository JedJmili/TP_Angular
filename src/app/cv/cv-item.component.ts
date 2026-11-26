import { Component, input, output } from '@angular/core';
import { Cv } from './cv.model';
import { CvImagePipe } from '../shared/cv-image.pipe';
@Component({
  selector: 'app-cv-item',
  imports: [CvImagePipe],
  templateUrl: './cv-item.component.html',
  styleUrl: './cv-item.component.css',
})
export class CvItemComponent {
  readonly cv = input.required<Cv>();
  readonly selected = input(false);
  readonly alternate = input(false);
  readonly selectCv = output<Cv>();
}
