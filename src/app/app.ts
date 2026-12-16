import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EnTete } from './composants/en-tete/en-tete';
import { PiedPage } from './composants/pied-page/pied-page';
import { Connexion } from './pages/connexion/connexion';
import { Session } from './services/session';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EnTete, PiedPage, Connexion],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly session = inject(Session);
}
