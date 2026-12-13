import { Component, input, output } from '@angular/core';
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
    evenement = input.required<Evenement>();
    ajoutFavori = output<number>();
    estFavori = input<boolean>(false);
    readonly aujourdHui = new Date();
}
