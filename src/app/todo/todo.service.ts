import { Injectable, signal } from '@angular/core';
import { Todo } from './todo.model';
// Pas de providedIn root : chaque composant Todo possède sa liste indépendante.
@Injectable()
export class TodoService {
 private readonly state=signal<readonly Todo[]>([]);private nextId=1;
 readonly todos=this.state.asReadonly();
 getTodos():readonly Todo[] {return this.todos();}
 addTodo(name:string,content:string):boolean {
  name=name.trim();content=content.trim();if(!name || !content)return false;
  this.state.update(todos=>[...todos,{id:this.nextId++,name,content}]);return true;
 }
 deleteTodo(id:number):void {this.state.update(todos=>todos.filter(todo=>todo.id!==id));}
 logTodos():void {console.table(this.getTodos());}
}
