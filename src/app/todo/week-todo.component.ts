import { Component } from '@angular/core';
import { TodoComponent } from './todo.component';

@Component({
  selector: 'app-week-todo',
  standalone: true,
  imports: [TodoComponent],
  templateUrl: './week-todo.component.html',
  styleUrl: './week-todo.component.css',
})
export class WeekTodoComponent {
  readonly days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'] as const;
}
