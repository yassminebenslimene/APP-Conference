import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConferenceListComponent } from '../../components/conference-list/conference-list.component';

@Component({
  selector: 'app-conferences',
  standalone: true,
  imports: [RouterOutlet, ConferenceListComponent],
  templateUrl: './conferences.component.html',
  styleUrls: ['./conferences.component.css']
})
export class ConferencesComponent {
  title = 'Page des conférences';
}
