import { Injectable, inject, signal, effect } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly cleStockage = 'eventhub_reservations';
  private readonly evenementsService = inject(Evenements);
  private readonly reservationsSignal = signal<Reservation[]>(this.chargerReservations());
  readonly reservations = this.reservationsSignal.asReadonly();

  constructor() {
    effect(() => {
      const liste = this.reservations();

      if (typeof localStorage === 'undefined') {
        return;
      }

      try {
        localStorage.setItem(this.cleStockage, JSON.stringify(liste));
      } catch (erreur) {
        console.warn('Impossible de sauvegarder les réservations :', erreur);
      }
    });
  }

  private chargerReservations(): Reservation[] {
    if (typeof localStorage === 'undefined') {
      return [];
    }

    try {
      const donnees = localStorage.getItem(this.cleStockage);

      if (!donnees) {
        return [];
      }

      const liste = JSON.parse(donnees);

      if (!Array.isArray(liste)) {
        return [];
      }

      return liste.map((r: Reservation) => ({
        ...r,
        dateReservation: new Date(r.dateReservation),
      }));
    } catch {
      return [];
    }
  }

  ajouter(evenementId: number, email: string, nbPlaces: number, telephone: string): boolean {
    const dejaInscrit = this.reservations().some(
      (r) => r.evenementId === evenementId && r.email === email,
    );

    if (dejaInscrit) {
      return false;
    }

    const evenement = this.evenementsService.obtenirParId(evenementId);

    if (!evenement || evenement.date.getTime() < Date.now()) {
      return false;
    }

    const reussi = this.evenementsService.reserverPlaces(evenementId, nbPlaces);

    if (!reussi) {
      return false;
    }

    const nouvelleReservation: Reservation = {
      id: Math.max(0, ...this.reservations().map((r) => r.id)) + 1,
      evenementId,
      email,
      nbPlaces,
      telephone,
      dateReservation: new Date(),
    };

    this.reservationsSignal.update((liste) => [...liste, nouvelleReservation]);

    return true;
  }

  annuler(id: number, email: string): boolean {
    const reservation = this.reservations().find((r) => r.id === id && r.email === email);

    if (!reservation) {
      return false;
    }

    const reussi = this.evenementsService.libererPlaces(
      reservation.evenementId,
      reservation.nbPlaces,
    );

    if (!reussi) {
      return false;
    }

    this.reservationsSignal.update((liste) => liste.filter((r) => r.id !== id));

    return true;
  }
}
