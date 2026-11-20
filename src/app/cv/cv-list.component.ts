import { Component, input, output } from '@angular/core';
import { Cv } from './cv.model';
import { CvItemComponent } from './cv-item.component';
@Component({
  selector: 'app-cv-list',
  standalone: true,
  imports: [CvItemComponent],
  templateUrl: './cv-list.component.html',
  styleUrl: './cv-list.component.css',
})
export class CvListComponent {
  readonly cvs = input.required<readonly Cv[]>();
  readonly selectedId = input<number>();
  readonly selectCv = output<Cv>();
}
