import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Reservations } from '../../services/reservations';
import { Evenements } from '../../services/evenements';
import { Session } from '../../services/session';

@Component({
  selector: 'app-mes-reservations',
  imports: [DatePipe, RouterLink],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css'
})

export class MesReservations {
  private readonly reservationsService = inject(Reservations);
  private readonly evenementsService = inject(Evenements);
  private readonly session = inject(Session);

  readonly message = signal('');

  readonly mesReservations = computed(() => {
    const email = this.session.utilisateur()?.email;

    if (!email) {
      return [];
    }

    return this.reservationsService.reservations().filter(r => r.email === email);
  });

  titreEvenement(id: number): string {
    return this.evenementsService.obtenirParId(id)?.titre ?? 'Événement introuvable';
  }

  dateEvenement(id: number): Date | undefined {
    return this.evenementsService.obtenirParId(id)?.date;
  }

  annulerReservation(id: number): void {
    const email = this.session.utilisateur()?.email;

    if (!email) {
      return;
    }

    const reussi = this.reservationsService.annuler(id, email);
    
    this.message.set( reussi ? 'Réservation annulée avec succès.' : "Impossible d'annuler cette réservation." );
  }

  imageEvenement(id: number): string | undefined {
    return this.evenementsService.obtenirParId(id)?.image;
  }
}
