import { Pipe, PipeTransform } from '@angular/core';
import { Evenement, Categorie } from '../modeles/evenement';

@Pipe({
  name: 'filtreEvenements',
  pure: true
})
export class FiltreEvenementsPipe implements PipeTransform {
  transform(
    evenements: Evenement[],
    recherche: string,
    categorie: Categorie | 'toutes'
  ): Evenement[] {
    const texte = recherche.toLowerCase().trim();
    return evenements.filter(evenement => {
      const correspondTexte =
        evenement.titre.toLowerCase().includes(texte) ||
        evenement.club.toLowerCase().includes(texte);

      const correspondCategorie =
        categorie === 'toutes' ||
        evenement.categorie === categorie;

      return correspondTexte && correspondCategorie;
    });
  }
}
