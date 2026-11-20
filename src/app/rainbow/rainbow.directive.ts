import { Directive, HostBinding, HostListener } from '@angular/core';
// Le sélecteur empêche l'instanciation sur div, button, checkbox, etc.
@Directive({
  selector: 'input[type=text][appRainbow],textarea[appRainbow]',
  standalone: true,
})
export class RainbowDirective {
  @HostBinding('style.color') color = '#244a43';
  @HostBinding('style.borderColor') borderColor = this.color;
  @HostListener('keyup') onKeyup(): void {
    const next = this.randomColor();
    this.color = next;
    this.borderColor = next;
  }
  randomColor(): string {
    let next: string;
    do {
      next = `hsl(${Math.floor(Math.random() * 360)} 75% 32%)`;
    } while (next === this.color);
    return next;
  }
}
