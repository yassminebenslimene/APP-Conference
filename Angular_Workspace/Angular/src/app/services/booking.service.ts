import { Injectable, computed, inject, signal } from '@angular/core';
import { ConferenceService } from './conference.service';

/**
 * BookingService
 * Responsabilité unique : l'ÉTAT DES RÉSERVATIONS de l'utilisateur.
 *
 * Pourquoi providedIn: 'root' et pas providers: [BookingService] dans un composant ?
 *  - 'root'            => UNE seule instance partagée : la navbar, le catalogue,
 *                         le profil... lisent le même signal, donc restent synchronisés.
 *  - providers: [...]  => chaque composant recevrait SA PROPRE instance :
 *                         la navbar afficherait 0 alors que le catalogue a des réservations
 *                         (exactement le bug du "new ConferenceListComponent()").
 */
@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private readonly conferenceService = inject(ConferenceService);

  // Identifiants des conférences réservées
  private readonly _bookedIds = signal<number[]>([]);
  readonly bookedIds = this._bookedIds.asReadonly();

  /** Nombre de réservations (affiché dans la navbar) */
  readonly bookingCount = computed(() => this._bookedIds().length);

  /** Programme personnalisé : les conférences réservées */
  readonly bookedConferences = computed(() =>
    this.conferenceService
      .conferences()
      .filter(conf => this._bookedIds().includes(conf.id))
  );

  isBooked(conferenceId: number): boolean {
    return this._bookedIds().includes(conferenceId);
  }

  /**
   * Réserve une place.
   * @returns true si la réservation a réussi, false sinon
   * (conférence inconnue, complète ou déjà réservée)
   */
  book(conferenceId: number): boolean {
    const conference = this.conferenceService.getById(conferenceId);

    if (
      !conference ||
      this.isBooked(conferenceId) ||
      this.conferenceService.getRemainingPlaces(conference) <= 0
    ) {
      return false;
    }

    this._bookedIds.update(ids => [...ids, conferenceId]);
    this.conferenceService.updateParticipants(conferenceId, 1);
    return true;
  }

  /** Annule une réservation et libère la place */
  cancel(conferenceId: number): void {
    if (!this.isBooked(conferenceId)) {
      return;
    }
    this._bookedIds.update(ids => ids.filter(id => id !== conferenceId));
    this.conferenceService.updateParticipants(conferenceId, -1);
  }
}
