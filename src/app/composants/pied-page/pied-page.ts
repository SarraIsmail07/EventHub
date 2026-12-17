import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  imports: [RouterLink],
  selector: 'app-pied-page',
  styleUrl: './pied-page.css',
  templateUrl: './pied-page.html',
})
export class PiedPage {
  readonly session = inject(Session);
}
