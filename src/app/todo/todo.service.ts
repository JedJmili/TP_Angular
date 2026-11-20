import { Injectable, signal } from '@angular/core';
import { Todo } from './todo.model';

// Pas de providedIn root : chaque composant Todo possède sa liste indépendante.
@Injectable()
export class TodoService {
  private readonly state = signal<readonly Todo[]>([]);
  private nextId = 1;

  readonly todos = this.state.asReadonly();

  getTodos(): readonly Todo[] {
    return this.todos();
  }

  addTodo(name: string, content: string): boolean {
    const normalizedName = name.trim();
    const normalizedContent = content.trim();

    if (!normalizedName || !normalizedContent) return false;

    this.state.update((todos) => [
      ...todos,
      { id: this.nextId++, name: normalizedName, content: normalizedContent },
    ]);
    return true;
  }

  deleteTodo(id: number): void {
    const todos = this.state();
    if (!todos.some((todo) => todo.id === id)) return;

    this.state.set(todos.filter((todo) => todo.id !== id));
  }

  logTodos(): void {
    console.table(this.getTodos());
  }
}
