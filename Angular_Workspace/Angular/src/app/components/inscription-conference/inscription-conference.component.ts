import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference.service';
import { BookingService } from '../../services/booking.service';

/**
 * Composant chargé par les routes :
 *   /inscription/:id/:title              (route paramétrée)
 *   /conferences/inscription/:id/:title  (child route)
 *
 * Les paramètres de l'url sont reçus dans des input() signals
 * grâce à withComponentInputBinding() : pas besoin d'ActivatedRoute.
 */
@Component({
  selector: 'app-inscription-conference',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './inscription-conference.component.html',
  styleUrls: ['./inscription-conference.component.css']
})
export class InscriptionConferenceComponent {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);
  private readonly router = inject(Router);

  // Le nom de l'input doit être le même que le paramètre de la route
  id = input.required({ transform: numberAttribute });
  title = input.required<string>();

  // Champs du formulaire d'inscription
  nom = '';
  email = '';

  // Recalculé automatiquement quand l'id de l'url change
  conference = computed(() => this.conferenceService.getById(this.id()));
  remainingPlaces = computed(() => {
    const conf = this.conference();
    return conf ? this.conferenceService.getRemainingPlaces(conf) : 0;
  });
  alreadyBooked = computed(() => this.bookingService.bookedIds().includes(this.id()));

  /** Traitement métier puis redirection automatique vers la confirmation */
  confirm(): void {
    if (this.bookingService.book(this.id())) {
      this.router.navigate(['/confirmation', this.id()]);
    }
  }
}
