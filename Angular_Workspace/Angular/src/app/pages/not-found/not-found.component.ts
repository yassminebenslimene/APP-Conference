import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Affiché par la route '**' quand le path tapé n'existe pas */
@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found">
      <h2>404 - Page introuvable</h2>
      <p>La page demandée n'existe pas.</p>
      <a routerLink="/home">Retour à l'accueil</a>
    </div>
  `,
  styles: `
    .not-found {
      background-color: white;
      border-left: 5px solid #f44336;
      padding: 40px 30px;
      margin: 20px;
      border-radius: 4px;
      text-align: center;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
    h2 { color: #c62828; margin-bottom: 10px; }
    p { color: #555; margin-bottom: 15px; }
    a { color: #1565c0; text-decoration: underline; }
  `
})
export class NotFoundComponent {}
