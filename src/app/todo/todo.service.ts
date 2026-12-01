import { Injectable, computed, signal } from '@angular/core';
import { Todo } from './todo.model';

export type TodoFilter = 'all' | 'active' | 'done';

// Pas de providedIn root : chaque composant Todo possède sa liste indépendante.
@Injectable()
export class TodoService {
  private readonly state = signal<readonly Todo[]>([]);
  private readonly nextId = signal(1);
  private readonly filterState = signal<TodoFilter>('all');

  readonly todos = this.state.asReadonly();
  readonly filter = this.filterState.asReadonly();

  readonly filteredTodos = computed(() => {
    const f = this.filterState();
    const all = this.state();
    if (f === 'active') return all.filter((t) => !t.done);
    if (f === 'done') return all.filter((t) => t.done);
    return all;
  });

  readonly remaining = computed(
    () => this.state().filter((t) => !t.done).length,
  );

  getTodos(): readonly Todo[] {
    return this.todos();
  }

  addTodo(name: string, content: string): boolean {
    const normalizedName = name.trim();
    const normalizedContent = content.trim();

    if (!normalizedName || !normalizedContent) return false;

    const id = this.nextId();
    this.nextId.update((value) => value + 1);
    this.state.update((todos) => [
      ...todos,
      { id, name: normalizedName, content: normalizedContent, done: false },
    ]);
    return true;
  }

  toggleTodo(id: number): void {
    this.state.update((todos) =>
      todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  deleteTodo(id: number): void {
    const todos = this.state();
    if (!todos.some((todo) => todo.id === id)) return;

    this.state.set(todos.filter((todo) => todo.id !== id));
  }

  setFilter(filter: TodoFilter): void {
    this.filterState.set(filter);
  }

  logTodos(): void {
    console.table(this.getTodos());
  }
}
