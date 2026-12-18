import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Categorie, Evenement } from '../../modeles/evenement';
import { dateFuture } from '../../validateurs/date-future';

@Component({
  imports: [ReactiveFormsModule],  
  selector: 'app-nouvel-evenement',  
  templateUrl: './nouvel-evenement.html',
  styleUrl: './nouvel-evenement.css'
})

export class NouvelEvenement {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly evenementsService = inject(Evenements);
  readonly image = signal<string | undefined>(undefined);
  readonly erreurImage = signal('');
  readonly chargementImage = signal(false);

  readonly formulaire = this.fb.nonNullable.group({
    titre: ['', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(60)
    ]],

    description: ['', [
      Validators.required,
      Validators.minLength(20)
    ]],

    categorie: ['atelier' as Categorie, Validators.required],

    club: ['', Validators.required],

    date: ['', [
      Validators.required,
      dateFuture()
    ]],

    lieu: ['', Validators.required],

    capacite: [5, [
      Validators.required,
      Validators.min(5),
      Validators.pattern(/^[0-9]+$/)
    ]],

    gratuit: [true]
  });

  publier(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const valeurs = this.formulaire.getRawValue();
    const date = new Date(valeurs.date);

    if (
      Number.isNaN(date.getTime()) ||
      date.getTime() <= Date.now() ||
      !Number.isInteger(valeurs.capacite) ||
      valeurs.capacite < 5
    ) {
      this.formulaire.controls.date.updateValueAndValidity();
      return;
    }

    const nouvelEvenement: Omit<Evenement, 'id'> = {
      titre: valeurs.titre.trim(),
      description: valeurs.description.trim(),
      categorie: valeurs.categorie,
      club: valeurs.club.trim(),
      date,
      lieu: valeurs.lieu.trim(),
      capacite: valeurs.capacite,
      placesReservees: 0,
      gratuit: valeurs.gratuit,
      image : this.image()
    };

    const id = this.evenementsService.ajouter(nouvelEvenement);

    this.router.navigate(['/evenements', id]);
  }

  choisirImage(event: Event): void {
    const input = event.target as HTMLInputElement;
    const fichier = input.files?.[0];

    if (!fichier) {
     return;
    }

    this.erreurImage.set('');

    if (!fichier.type.startsWith('image/')) {
      this.erreurImage.set('Veuillez choisir une image valide.');
      input.value = '';
      return;
    }

    this.chargementImage.set(true);

    const lecteur = new FileReader();

    lecteur.onload = () => {
      this.image.set(lecteur.result as string);
      this.chargementImage.set(false);
    };

    lecteur.onerror = () => {
      this.erreurImage.set("Impossible de lire l'image.");
      this.chargementImage.set(false);
    };

    lecteur.readAsDataURL(fichier);
  }
}
