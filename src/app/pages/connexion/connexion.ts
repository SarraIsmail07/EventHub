import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  selector: 'app-connexion',
  imports: [ReactiveFormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css'
})

export class Connexion {
  private readonly fb = inject(FormBuilder);
  private readonly session = inject(Session);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly modePopup = input(false);
  readonly erreurConnexion = signal('');

  readonly formulaire = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', Validators.required]
  });

  connecter(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const { email, motDePasse } = this.formulaire.getRawValue();

    if (!this.session.connecter(email, motDePasse)) {
      this.erreurConnexion.set('Email ou mot de passe incorrect.');
      return;
    }

    this.erreurConnexion.set('');

    const retour = this.modePopup() ? this.session.terminerPopup() : this.route.snapshot.queryParamMap.get('retour');

    if (retour?.startsWith('/') && !retour.startsWith('//')) {
      this.router.navigateByUrl(retour);
    } else if (!this.modePopup()) {
      this.router.navigateByUrl('/evenements');
    }
  }
}
