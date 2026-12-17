import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

export type TypeTri = 'dateAsc' | 'dateDesc' | 'places';

@Pipe({
  name: 'triEvenements',
  pure: true
})

export class TriEvenementsPipe implements PipeTransform {
  transform(
    evenements: Evenement[],
    tri: TypeTri
  ): Evenement[] {
    const resultat = [...evenements];
    switch (tri) {
      case 'dateAsc':
        return resultat.sort((a, b) => a.date.getTime() - b.date.getTime());
      case 'dateDesc':
        return resultat.sort((a, b) => b.date.getTime() - a.date.getTime());
      case 'places':
        return resultat.sort((a, b) => (b.capacite - b.placesReservees) -(a.capacite - a.placesReservees));
      default:
        return resultat;
    }
  }
}
