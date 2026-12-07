import { Component, inject } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference.model';
import { ConferenceService } from '../../services/conference.service';
import { BookingService } from '../../services/booking.service';

/**
 * Composant d'AFFICHAGE du catalogue.
 * Toute la logique (données, filtrage, réservations) est dans les services.
 */
@Component({
  selector: 'app-conference-list',
  standalone: true,
  imports: [UpperCasePipe, FormsModule, RouterLink],
  templateUrl: './conference-list.component.html',
  styleUrls: ['./conference-list.component.css']
})
export class ConferenceListComponent {
  // Injection des dépendances avec inject()
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);

  // Signals exposés au template
  conferences = this.conferenceService.conferences;
  filteredConferences = this.conferenceService.filteredConferences;
  selectedConference = this.conferenceService.selectedConference;
  topics = this.conferenceService.topics;
  searchTerm = this.conferenceService.searchTerm;
  selectedTopic = this.conferenceService.selectedTopic;
  bookingCount = this.bookingService.bookingCount;

  getRemainingPlaces(conference: Conference): number {
    return this.conferenceService.getRemainingPlaces(conference);
  }

  isBooked(conference: Conference): boolean {
    return this.bookingService.isBooked(conference.id);
  }

  /** Couleur du bouton d'inscription selon les places restantes */
  getButtonColor(conference: Conference): string {
    const remaining = this.getRemainingPlaces(conference);
    if (remaining === 0) {
      return '#f44336';
    }
    return remaining < 10 ? '#FF9800' : '#4CAF50';
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  }

  selectConference(conference: Conference): void {
    this.conferenceService.selectConference(conference);
  }

  cancel(conference: Conference): void {
    this.bookingService.cancel(conference.id);
  }
}
