import { Injectable, signal } from '@angular/core';
import { Cv } from './cv.model';
@Injectable({ providedIn: 'root' })
export class EmbaucheService {
  private readonly state = signal<readonly Cv[]>([]);
  readonly embauches = this.state.asReadonly();
  isHired(id: number): boolean {
    return this.state().some((cv) => cv.id === id);
  }
  embaucher(cv: Cv): boolean {
    if (this.isHired(cv.id)) return false;
    this.state.update((cvs) => [...cvs, cv]);
    return true;
  }
  retirer(id: number): void {
    this.state.update((cvs) => cvs.filter((cv) => cv.id !== id));
  }
}
