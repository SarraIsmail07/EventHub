import { Injectable, signal, effect } from '@angular/core';
import { Evenement } from '../modeles/evenement';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private readonly cleStockage = 'eventhub_evenements';
  private readonly evenementsSignal = signal<Evenement[]>(this.chargerEvenements());
  readonly evenements = this.evenementsSignal.asReadonly();

  constructor() {
    effect(() => {
      const liste = this.evenements();

      if (typeof localStorage === 'undefined') {
        return;
      }

      try {
        localStorage.setItem( 
          this.cleStockage, 
          JSON.stringify(liste) 
        );
      } catch (erreur) {
        console.warn('Impossible de sauvegarder les événements :', erreur);
      }
    });
  }

  
  private chargerEvenements(): Evenement[] {
    if (typeof localStorage === 'undefined') {
      return [...EVENEMENTS_INITIAUX];
    }

    try {
      const donnees = localStorage.getItem(this.cleStockage);

      if (!donnees) {
        return [...EVENEMENTS_INITIAUX];
      }

      const liste = JSON.parse(donnees);

      if (!Array.isArray(liste)) {
        return [...EVENEMENTS_INITIAUX];
      }

      return liste.map((e: Evenement) => ({ ...e, date: new Date(e.date)}));
    } catch {
      return [...EVENEMENTS_INITIAUX];
    }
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
