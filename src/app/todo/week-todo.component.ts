import { Component } from '@angular/core';
import { TodoComponent } from './todo.component';

@Component({
 selector:'app-week-todo',
 standalone:true,
 imports:[TodoComponent],
 template:`
  <div class="section-heading">
   <div>
    <p class="eyebrow">EXERCICE 08 · GHAITH</p>
    <h2>Une semaine bien organisée.</h2>
    <p>Chaque journée possède sa liste et sa propre instance de TodoService.</p>
   </div>
   <span class="tag">Injection hiérarchique</span>
  </div>

  <section class="week-grid" aria-label="Tâches de la semaine">
   @for(day of days;track day) {
    <app-todo [title]="day" [compact]="true" />
   }
  </section>
 `
})
export class WeekTodoComponent {
 readonly days=['Lundi','Mardi','Mercredi','Jeudi','Vendredi'] as const;
}
