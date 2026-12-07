import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BookingService } from '../../services/booking.service';

/**
 * Barre de navigation (Navbar).
 * Elle ne contient aucune logique métier : elle se contente de lire
 * le signal bookingCount du BookingService injecté.
 */
@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.css']
})
export class NavigationComponent {
  private readonly bookingService = inject(BookingService);

  // Même signal que celui utilisé par le catalogue => toujours synchronisé
  bookingCount = this.bookingService.bookingCount;

  menuItems = [
    { label: 'Accueil', route: '/home' },
    { label: 'Profil', route: '/profil' },
    { label: 'Conférences', route: '/conferences' },
    { label: 'Amis', route: '/amis' },
    { label: 'Notifications', route: '/notifications' },
    { label: 'Détails', route: '/communication-demo' }
  ];
}
