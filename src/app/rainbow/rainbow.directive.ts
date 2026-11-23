import { Directive, HostBinding, HostListener, signal } from '@angular/core';
// Le sélecteur empêche l'instanciation sur div, button, checkbox, etc.
@Directive({
  selector: 'input[type=text][appRainbow],textarea[appRainbow]',
  standalone: true,
})
export class RainbowDirective {
  readonly color = signal('#244a43');

  @HostBinding('style.color') get textColor(): string {
    return this.color();
  }

  @HostBinding('style.borderColor') get borderColor(): string {
    return this.color();
  }

  @HostListener('keyup') onKeyup(): void {
    const next = this.randomColor();
    this.color.set(next);
  }

  randomColor(): string {
    let next: string;
    do {
      next = `hsl(${Math.floor(Math.random() * 360)} 75% 32%)`;
    } while (next === this.color());
    return next;
  }
}
