import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Session } from '../../services/session';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-en-tete',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './en-tete.html',
  styleUrl: './en-tete.css'
})
export class EnTete {
  readonly session = inject(Session);
  private readonly reservationsService = inject(Reservations);

  readonly nombreReservations = computed(() => {
    const email = this.session.utilisateur()?.email;

    return email
      ? this.reservationsService.reservations()
          .filter(r => r.email === email).length
      : 0;
  });
}
