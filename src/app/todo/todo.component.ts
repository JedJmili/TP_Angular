import { Component, inject, input, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { TodoService } from './todo.service';

@Component({
 selector:'app-todo',
 standalone:true,
 imports:[FormsModule],
 providers:[TodoService],
 template:`
  @if(!compact()) {
   <div class="section-heading">
    <div>
     <p class="eyebrow">EXERCICE 07 · GHAITH</p>
     <h2>Une idée, une tâche.</h2>
     <p>Ajoutez vos tâches, consultez la liste et supprimez les éléments terminés.</p>
    </div>
    <span class="tag">Modèle & service</span>
   </div>
  }

  <article class="panel todo-panel">
   <h3>
    {{title()}}
    <span class="count" aria-live="polite">{{service.todos().length}}</span>
   </h3>

   <form (ngSubmit)="add(todoForm)" #todoForm="ngForm" novalidate>
    <label>
     Nom
     <input
      name="name"
      required
      maxlength="80"
      autocomplete="off"
      [(ngModel)]="name"
      (input)="error.set('')"
      placeholder="Ex. Réviser Angular"
     >
    </label>
    <label>
     Contenu
     <textarea
      name="content"
      required
      maxlength="500"
      [(ngModel)]="content"
      (input)="error.set('')"
      placeholder="Que faut-il faire ?"
      rows="2"
     ></textarea>
    </label>

    @if(error()) {<p class="error" role="alert">{{error()}}</p>}

    <div class="actions">
     <button class="primary" type="submit" [disabled]="!canAdd()">Ajouter</button>
     @if(!compact()) {
      <button class="text-button" type="button" (click)="service.logTodos()">Afficher dans la console</button>
     }
    </div>
   </form>

   <ul class="todo-list" [attr.aria-label]="'Tâches — '+title()">
    @for(todo of service.todos();track todo.id) {
     <li>
      <div><strong>{{todo.name}}</strong><p>{{todo.content}}</p></div>
      <button
       class="delete-button"
       type="button"
       [attr.aria-label]="'Supprimer '+todo.name"
       (click)="service.deleteTodo(todo.id)"
      >×</button>
     </li>
    }
    @empty {<li class="empty-todo">Aucune tâche pour le moment.</li>}
   </ul>
  </article>
 `
})
export class TodoComponent {
 readonly service=inject(TodoService);
 readonly compact=input(false);
 readonly title=input('Mes tâches');
 readonly error=signal('');

 name='';
 content='';

 canAdd():boolean {
  return Boolean(this.name?.trim() && this.content?.trim());
 }

 add(form:NgForm):void {
  if(this.service.addTodo(this.name,this.content)) {
   form.resetForm({name:'',content:''});
   this.error.set('');
   return;
  }

  this.error.set('Le nom et le contenu sont obligatoires.');
 }
}
