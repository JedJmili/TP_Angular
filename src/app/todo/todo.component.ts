import { Component, computed, inject, input, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { TodoFilter, TodoService } from './todo.service';

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  providers: [TodoService],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css',
})
export class TodoComponent {
  readonly service = inject(TodoService);
  readonly compact = input(false);
  readonly title = input('Mes tâches');
  readonly error = signal('');
  readonly name = signal('');
  readonly content = signal('');
  readonly canAdd = computed(() =>
    Boolean(this.name().trim() && this.content().trim()),
  );

  add(form: NgForm): void {
    if (this.service.addTodo(this.name(), this.content())) {
      this.name.set('');
      this.content.set('');
      form.resetForm({ name: '', content: '' });
      this.error.set('');
      return;
    }

    this.error.set('Le nom et le contenu sont obligatoires.');
  }

  setFilter(filter: TodoFilter): void {
    this.service.setFilter(filter);
  }
}
