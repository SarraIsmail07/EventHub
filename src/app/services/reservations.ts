import { Injectable, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly reservationsSignal = signal<Reservation[]>([]);
  readonly reservations = this.reservationsSignal.asReadonly();
}
