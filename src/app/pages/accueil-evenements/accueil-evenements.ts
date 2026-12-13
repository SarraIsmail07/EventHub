import { Component, inject, signal, computed } from '@angular/core';
import { Evenements } from '../../services/evenements';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { FormsModule } from '@angular/forms';
import { Categorie } from '../../modeles/evenement';
import { TypeTri, TriEvenementsPipe } from '../../pipes/tri-evenements-pipe';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements-pipe';

@Component({
  imports: [CarteEvenement, FormsModule, FiltreEvenementsPipe, TriEvenementsPipe],
  selector: 'app-accueil-evenements',
  templateUrl: './accueil-evenements.html',
  styleUrl: './accueil-evenements.css'
})
export class AccueilEvenements {
  readonly serviceEvenements = inject(Evenements);
  readonly favoris = signal<number[]>([]);
  readonly nombreFavoris = computed(() => this.favoris().length  );
  readonly messageFavori = signal('');
  private minuteurMessage?: ReturnType<typeof setTimeout>;

  basculerFavori(id: number): void {
    const dejaFavori = this.favoris().includes(id);
    this.favoris.update(liste => dejaFavori ? liste.filter(f => f !== id) : [...liste, id]);

    this.messageFavori.set(dejaFavori ? 'Retiré des favoris' : 'Ajouté aux favoris ❤️');

    clearTimeout(this.minuteurMessage);
    this.minuteurMessage = setTimeout(() => { this.messageFavori.set(''); }, 2500);
  }

  recherche = '';
  categorieSelectionnee: Categorie | 'toutes' = 'toutes';
  triSelectionne: TypeTri = 'dateAsc';

}
