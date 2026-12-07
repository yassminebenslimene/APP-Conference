import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference.service';
import { BookingService } from '../../services/booking.service';
import { Conference } from '../../models/conference.model';

@Component({
  selector: 'app-conference-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './conference-details.component.html',
  styleUrls: ['./conference-details.component.css']
})
export class ConferenceDetailsComponent {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);

  // Signal pour la conférence sélectionnée
  selectedConference = this.conferenceService.selectedConference;

  getRemainingPlaces(conference: Conference): number {
    return this.conferenceService.getRemainingPlaces(conference);
  }

  isBooked(conference: Conference): boolean {
    return this.bookingService.isBooked(conference.id);
  }

  /**
   * Formate la date au format YYYY-MM-DD
   */
  formatDateISO(date: Date): string {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
