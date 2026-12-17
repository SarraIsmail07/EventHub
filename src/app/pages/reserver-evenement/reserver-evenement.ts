import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reserver-evenement',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reserver-evenement.html',
  styleUrl: './reserver-evenement.css'
})
export class ReserverEvenement {
  private readonly fb = inject(FormBuilder);
  
  private readonly route = inject(ActivatedRoute);
  private readonly evenementsService = inject(Evenements);
  private readonly reservationsService = inject(Reservations);
  private readonly session = inject(Session);
  readonly maintenant = Date.now();
  readonly id = Number(this.route.snapshot.paramMap.get('id'));

  readonly evenement = computed(() =>
    this.evenementsService.obtenirParId(this.id)
  );

  readonly placesRestantes = computed(() => {
    const e = this.evenement();
    return e ? e.capacite - e.placesReservees : 0;
  });

  readonly succes = signal(false);
  readonly erreurReservation = signal('');

  readonly formulaire = this.fb.nonNullable.group({
    nom: [
      this.session.utilisateur()?.nom ?? '',
      [Validators.required, nomComplet()]
    ],

    telephone: [
      '',
      [Validators.required, Validators.pattern(/^[0-9]{8}$/)]
    ],

    nbPlaces: [
      1,
      [ Validators.required,
        Validators.min(1),
        Validators.max(4),
        placesDisponibles(this.placesRestantes())
      ]
    ],

    reglement: [
      false,
      Validators.requiredTrue
    ]
  });

  confirmerReservation(): void {
    this.formulaire.controls.nbPlaces.updateValueAndValidity({
      emitEvent: false
    });

    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const e = this.evenement();
    const email = this.session.utilisateur()?.email;

    if (!e || !email || e.date.getTime() < Date.now()) {
      this.erreurReservation.set('Cet événement est indisponible.');
      return;
    }

    const valeurs = this.formulaire.getRawValue();

    const reussi = this.reservationsService.ajouter(
      e.id,
      email,
      valeurs.nbPlaces,
      valeurs.telephone
    );

    if (!reussi) {
      this.erreurReservation.set('Réservation impossible. Vérifiez les places disponibles ou votre inscription.');
      return;
    }

    this.erreurReservation.set('');
    this.succes.set(true);
  }
}
