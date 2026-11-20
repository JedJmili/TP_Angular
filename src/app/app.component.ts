import { Component, signal } from '@angular/core';
import { ColorComponent } from './color/color.component';
import { TtcComponent } from './ttc/ttc.component';
import { CvComponent } from './cv/cv.component';
import { MiniWordComponent } from './mini-word/mini-word.component';
import { RainbowComponent } from './rainbow/rainbow.component';
import { TodoComponent } from './todo/todo.component';
import { WeekTodoComponent } from './todo/week-todo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ColorComponent,
    TtcComponent,
    CvComponent,
    MiniWordComponent,
    RainbowComponent,
    TodoComponent,
    WeekTodoComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly tabs = [
    'Couleurs',
    'Calcul TTC',
    'CVTech',
    'Mini Word',
    'Arc-en-ciel',
    'Todo',
    'WeekTodo',
  ];
  readonly active = signal('Couleurs');
}
