import { Component, computed, inject, input } from '@angular/core';
import { Evenements } from '../../services/evenements';
import { Session } from '../../services/session';
import { Reservations } from '../../services/reservations';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';

@Component({
  selector: 'app-detail-evenement',
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlacesPipe],
  templateUrl: './detail-evenement.html',
  styleUrl: './detail-evenement.css'
})

export class DetailEvenement {
  readonly id = input.required<string>();
  readonly serviceEvenements = inject(Evenements);
  readonly session = inject(Session);
  readonly serviceReservations = inject(Reservations);

  readonly evenement = computed(() =>
    this.serviceEvenements.obtenirParId(Number(this.id()))
  );

  readonly placesRestantes = computed(() => {
    const e = this.evenement();
    return e ? e.capacite - e.placesReservees : 0;
  });

  readonly pourcentageRemplissage = computed(() => {
    const e = this.evenement();

    return e && e.capacite > 0 ? (e.placesReservees / e.capacite) * 100 : 0;
  });

  readonly estTermine = computed(() => {
    const e = this.evenement();
    return e ? e.date.getTime() < Date.now() : false;
  });

  reserver(id: number): void {
    this.session.ouvrirPopup(`/evenements/${id}/reserver`);
  }

  readonly dejaInscrit = computed(() => {
    const email = this.session.utilisateur()?.email;
    const e = this.evenement();

    if (!email || !e) {
      return false;
    }

    return this.serviceReservations.reservations().some(
      r => r.evenementId === e.id && r.email === email
    );
  });
}
