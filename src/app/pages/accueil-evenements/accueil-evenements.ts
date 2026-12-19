import { Component, inject, signal, computed, effect } from '@angular/core';
import { Evenements } from '../../services/evenements';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { FormsModule } from '@angular/forms';
import { Categorie } from '../../modeles/evenement';
import { TypeTri, TriEvenementsPipe } from '../../pipes/tri-evenements-pipe';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements-pipe';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';

@Component({
  imports: [CarteEvenement, FormsModule, FiltreEvenementsPipe, TriEvenementsPipe],
  selector: 'app-accueil-evenements',
  templateUrl: './accueil-evenements.html',
  styleUrl: './accueil-evenements.css',
})
export class AccueilEvenements {
  private readonly cleFavoris = 'eventhub_favoris_par_compte';
  readonly serviceEvenements = inject(Evenements);
  private readonly reservationsService = inject(Reservations);
  private readonly session = inject(Session);
  private readonly favorisParCompte = signal<Record<string, number[]>>(this.chargerFavoris());

  readonly favoris = computed(() => {
    const compte = this.session.utilisateur()?.email ?? 'visiteur';
    return this.favorisParCompte()[compte] ?? [];
  });

  readonly nombreFavoris = computed(() => this.favoris().length);
  readonly messageFavori = signal('');
  private minuteurMessage?: ReturnType<typeof setTimeout>;

  constructor() {
    effect(() => {
      const liste = this.favorisParCompte();

      if (typeof localStorage === 'undefined') {
        return;
      }

      try {
        localStorage.setItem(this.cleFavoris, JSON.stringify(liste));
      } catch (erreur) {
        console.warn('Impossible de sauvegarder les favoris :', erreur);
      }
    });
  }

  private chargerFavoris(): Record<string, number[]> {
    if (typeof localStorage === 'undefined') {
      return {};
    }

    try {
      const donnees = localStorage.getItem(this.cleFavoris);

      if (!donnees) {
        return {};
      }

      const comptes: unknown = JSON.parse(donnees);

      if (!comptes || typeof comptes !== 'object' || Array.isArray(comptes)) {
        return {};
      }

      const resultat: Record<string, number[]> = {};

      for (const [email, favoris] of Object.entries(comptes)) {
        if (Array.isArray(favoris)) {
          resultat[email] = favoris.filter(
            (id): id is number => typeof id === 'number' && Number.isInteger(id),
          );
        }
      }

      return resultat;
    } catch {
      return {};
    }
  }

  basculerFavori(id: number): void {
    const favorisActuels = this.favoris();
    const dejaFavori = favorisActuels.includes(id);
    const compte = this.session.utilisateur()?.email ?? 'visiteur';

    this.favorisParCompte.update((comptes) => ({
      ...comptes,
      [compte]: dejaFavori ? favorisActuels.filter((f) => f !== id) : [...favorisActuels, id],
    }));

    this.messageFavori.set(dejaFavori ? 'Retiré des favoris' : 'Ajouté aux favoris ❤️');

    clearTimeout(this.minuteurMessage);

    this.minuteurMessage = setTimeout(() => {
      this.messageFavori.set('');
    }, 2500);
  }

  recherche = '';
  categorieSelectionnee: Categorie | 'toutes' = 'toutes';
  triSelectionne: TypeTri = 'dateAsc';

  readonly evenementsInscrits = computed(() => {
    const email = this.session.utilisateur()?.email;

    if (!email) {
      return [];
    }

    return this.reservationsService
      .reservations()
      .filter((r) => r.email === email)
      .map((r) => r.evenementId);
  });
}
