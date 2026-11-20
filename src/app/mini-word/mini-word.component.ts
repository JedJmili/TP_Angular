import { Component, signal } from '@angular/core';
import { NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-mini-word',
  standalone: true,
  imports: [NgStyle, FormsModule],
  templateUrl: './mini-word.component.html',
  styleUrl: './mini-word.component.css',
})
export class MiniWordComponent {
  readonly color = signal('#244a43');
  readonly size = signal(24);
  readonly font = signal('Arial');
  readonly fonts = [
    'Arial',
    'Georgia',
    'Verdana',
    'Courier New',
    'Times New Roman',
  ];
  setSize(value: number | null): void {
    if (value === null || !Number.isFinite(value)) {
      this.size.set(24);
      return;
    }
    this.size.set(Math.min(96, Math.max(8, value)));
  }
}
