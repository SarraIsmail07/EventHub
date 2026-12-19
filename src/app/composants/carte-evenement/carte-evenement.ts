import { Component, input, output, computed } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';

@Component({
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlacesPipe],
  selector: 'app-carte-evenement',
  styleUrl: './carte-evenement.css',
  templateUrl: './carte-evenement.html',
})

export class CarteEvenement {
  readonly evenement = input.required<Evenement>();
  readonly estFavori = input<boolean>(false);
  readonly estInscrit = input<boolean>(false);
  readonly ajoutFavori = output<number>();
  readonly maintenant = Date.now();
  readonly placesRestantes = computed(
    () => this.evenement().capacite - this.evenement().placesReservees
  );
}
