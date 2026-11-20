import { Component, input, output } from '@angular/core';
import { Cv } from './cv.model';
@Component({
  selector: 'app-embauche-list',
  standalone: true,
  templateUrl: './embauche-list.component.html',
  styleUrl: './embauche-list.component.css',
})
export class EmbaucheListComponent {
  readonly cvs = input.required<readonly Cv[]>();
  readonly remove = output<number>();
}
