import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cv } from './cv.model';
import { CvImagePipe } from '../shared/cv-image.pipe';

@Component({
  selector: 'app-cv-detail',
  imports: [RouterLink, CvImagePipe],
  templateUrl: './cv-detail.component.html',
  styleUrl: './cv-detail.component.css',
})
export class CvDetailComponent {
  readonly cv = input.required<Cv>();
  readonly hired = input(false);
  readonly hire = output<Cv>();
}
