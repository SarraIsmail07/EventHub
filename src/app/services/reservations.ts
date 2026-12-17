import { Injectable, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly evenementsService = inject(Evenements);
  private readonly reservationsSignal = signal<Reservation[]>([]);
  readonly reservations = this.reservationsSignal.asReadonly();

  ajouter(
    evenementId: number,
    email: string,
    nbPlaces: number,
    telephone: string
  ): boolean {

    const dejaInscrit = this.reservations().some(
      r => r.evenementId === evenementId && r.email === email
    );

    if (dejaInscrit) {
      return false;
    }

    const reussi = this.evenementsService.reserverPlaces(
      evenementId,
      nbPlaces
    );

    if (!reussi) {
      return false;
    }

    const nouvelleReservation: Reservation = {
      id: Math.max(0, ...this.reservations().map(r => r.id)) + 1,
      evenementId,
      email,
      nbPlaces,
      telephone,
      dateReservation: new Date()
    };

    this.reservationsSignal.update(liste => [
      ...liste,
      nouvelleReservation
    ]);

    return true;
  }
}
