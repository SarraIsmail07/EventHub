import { Injectable, computed, signal, inject } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class Session {
  private readonly utilisateurSignal = signal<Utilisateur | null>(null);
  readonly utilisateur = this.utilisateurSignal.asReadonly();
  private readonly router = inject(Router);

  readonly estConnecte = computed(() =>
    this.utilisateur() !== null
  );

  readonly estOrganisateur = computed(() =>
    this.utilisateur()?.role === 'organisateur'
  );

  private readonly popupSignal = signal(false);
  readonly popupOuverte = this.popupSignal.asReadonly();

  private retourConnexion: string | null = null;

  connecter(email: string, motDePasse: string): boolean {
    if (email === 'etudiant@iset.tn' && motDePasse === 'etudiant123') {
      this.utilisateurSignal.set({
        email,
        nom: 'Étudiant',
        role: 'etudiant'
      });
      return true;
    }

    if (email === 'club@iset.tn' && motDePasse === 'club123') {
      this.utilisateurSignal.set({
        email,
        nom: 'Organisateur',
        role: 'organisateur'
      });
      return true;
    }

    return false;
  }

deconnecter(): void {
  this.utilisateurSignal.set(null);
  this.router.navigate(['/evenements']);
}

  ouvrirPopup(retour: string | null = null): void {
    this.retourConnexion = retour;
    this.popupSignal.set(true);
  }

  fermerPopup(): void {
    this.popupSignal.set(false);
    this.retourConnexion = null;
  }

  terminerPopup(): string | null {
    const retour = this.retourConnexion;
    this.fermerPopup();
    return retour;
  }
}
