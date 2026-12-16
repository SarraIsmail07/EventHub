import { Injectable, signal } from '@angular/core';
import { Evenement } from '../modeles/evenement';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private readonly evenementsSignal = signal<Evenement[]>([...EVENEMENTS_INITIAUX]);
  readonly evenements = this.evenementsSignal.asReadonly();

  obtenirTous(): Evenement[] {
    return this.evenements();
  }

  obtenirParId(id: number): Evenement | undefined {
    return this.evenements().find(e => e.id === id);
  }
}
