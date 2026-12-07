import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { User } from '../../models/user.model';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  private readonly bookingService = inject(BookingService);

  user: User = {
    id: 1,
    name: 'Ahmed',
    email: 'ahmed@email.com',
    avatar: '👤'
  };

  // Programme personnalisé : même état que la navbar et le catalogue
  bookedConferences = this.bookingService.bookedConferences;

  cancel(conferenceId: number): void {
    this.bookingService.cancel(conferenceId);
  }
}
