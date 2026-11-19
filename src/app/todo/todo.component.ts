import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo.service';
@Component({selector:'app-todo',standalone:true,imports:[FormsModule],providers:[TodoService],template:`
 @if(!compact()) {<div class="section-heading"><div><p class="eyebrow">EXERCICE 07 · GHAITH</p><h2>Une idée, une tâche.</h2><p>Ajoutez vos tâches, consultez la liste et supprimez les éléments terminés.</p></div><span class="tag">Model & service</span></div>}
 <article class="panel todo-panel"><h3>{{title()}} <span class="count">{{service.todos().length}}</span></h3>
 <form (ngSubmit)="add()" #form="ngForm">
 <label>Nom<input name="name" required maxlength="80" [(ngModel)]="name" placeholder="Ex. Réviser Angular"></label>
 <label>Contenu<textarea name="content" required maxlength="500" [(ngModel)]="content" placeholder="Que faut-il faire ?" rows="2"></textarea></label>
 @if(error()) {<p class="error" role="alert">{{error()}}</p>}
 <div class="actions"><button class="primary" type="submit">Ajouter</button><button class="text-button" type="button" (click)="service.logTodos()">Logger</button></div></form>
 <ul class="todo-list">@for(todo of service.todos();track todo.id) {<li><div><strong>{{todo.name}}</strong><p>{{todo.content}}</p></div><button class="delete-button" type="button" [attr.aria-label]="'Supprimer '+todo.name" (click)="service.deleteTodo(todo.id)">×</button></li>}
 @empty {<li class="empty-todo">Aucune tâche pour le moment.</li>}</ul></article>
`})
export class TodoComponent {
 readonly service=inject(TodoService);readonly compact=input(false);readonly title=input('Mes tâches');
 name='';content='';readonly error=signal('');
 add():void {
  if(this.service.addTodo(this.name,this.content)) {this.name='';this.content='';this.error.set('');}
  else this.error.set('Le nom et le contenu sont obligatoires.');
 }
}
