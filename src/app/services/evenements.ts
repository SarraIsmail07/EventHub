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

  reserverPlaces(id: number, nbPlaces: number): boolean {
    const evenement = this.obtenirParId(id);

    if (!evenement || !Number.isInteger(nbPlaces) || nbPlaces <= 0) {
      return false;
    }

    const placesRestantes = evenement.capacite - evenement.placesReservees;

    if (nbPlaces > placesRestantes) {
      return false;
    }

    this.evenementsSignal.update(liste =>
      liste.map(e =>
        e.id === id ? { ...e, placesReservees: e.placesReservees + nbPlaces } : e
      )
    );

    return true;
  }

  libererPlaces(id: number, nbPlaces: number): boolean {
    const evenement = this.obtenirParId(id);

    if (
      !evenement ||
      !Number.isInteger(nbPlaces) ||
      nbPlaces <= 0 ||
      nbPlaces > evenement.placesReservees
    ) {
      return false;
    }

    this.evenementsSignal.update(liste =>
      liste.map(e =>
        e.id === id ? { ...e, placesReservees: e.placesReservees - nbPlaces } : e
      )
    );

    return true;
  }

  ajouter(nouvelEvenement: Omit<Evenement, 'id'>): number {
    const nouvelId = Math.max( 0, ...this.evenements().map(e => e.id) ) + 1;

    this.evenementsSignal.update(liste => [
      ...liste,
      { ...nouvelEvenement, id: nouvelId }
    ]);

    return nouvelId;
  }
}
