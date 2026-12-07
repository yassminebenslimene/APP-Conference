import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference.service';
import { BookingService } from '../../services/booking.service';

/**
 * Page de confirmation : /confirmation/:id
 * L'utilisateur y est redirigé automatiquement après une inscription réussie.
 */
@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="confirmation">
      @if (conference(); as conf) {
        @if (isBooked()) {
          <h2>✅ Inscription confirmée</h2>
          <p>Vous êtes inscrit(e) à <strong>{{ conf.title }}</strong> ({{ conf.place }}).</p>
          <p>Vous avez maintenant <strong>{{ bookingCount() }}</strong> réservation(s).</p>
        } @else {
          <h2>Aucune inscription</h2>
          <p>Vous n'êtes pas inscrit(e) à <strong>{{ conf.title }}</strong>.</p>
        }
      } @else {
        <h2>Conférence introuvable</h2>
        <p>Aucune conférence ne correspond à l'identifiant {{ id() }}.</p>
      }

      <div class="links">
        <a routerLink="/conferences">Retour aux conférences</a>
        <a routerLink="/profil">Voir mes réservations</a>
      </div>
    </div>
  `,
  styles: `
    .confirmation {
      background-color: white;
      border-left: 5px solid #4CAF50;
      padding: 30px;
      margin: 20px;
      border-radius: 4px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
    h2 { color: #1e3a5f; margin-bottom: 12px; }
    p { margin: 6px 0; color: #555; }
    .links { display: flex; gap: 20px; margin-top: 18px; }
    .links a { color: #1565c0; text-decoration: underline; }
  `
})
export class ConfirmationComponent {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);

  id = input.required({ transform: numberAttribute });

  conference = computed(() => this.conferenceService.getById(this.id()));
  isBooked = computed(() => this.bookingService.bookedIds().includes(this.id()));
  bookingCount = this.bookingService.bookingCount;
}
