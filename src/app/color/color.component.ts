import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-color',
  standalone: true,
  templateUrl: './color.component.html',
  styleUrl: './color.component.css',
})
export class ColorComponent {
  readonly defaultColor = '#dbeafe';
  readonly color = signal(this.defaultColor);
  readonly error = signal('');
  changeColor(value: string): void {
    if (CSS.supports('background-color', value.trim())) {
      this.color.set(value.trim());
      this.error.set('');
    } else {
      this.error.set('Saisissez une couleur CSS valide.');
    }
  }
  reset(): void {
    this.color.set(this.defaultColor);
    this.error.set('');
  }
}
