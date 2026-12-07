import { Component } from '@angular/core';
import { ProfileComponent } from '../../components/profile/profile.component';
import { FriendsListComponent } from '../../components/friends-list/friends-list.component';
import { NotificationsComponent } from '../../components/notifications/notifications.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ProfileComponent, FriendsListComponent, NotificationsComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  title = 'Page d\'accueil';
}
