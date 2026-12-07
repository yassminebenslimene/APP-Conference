import { Component } from '@angular/core';
import { ConferenceListComponent } from '../../components/conference-list/conference-list.component';
import { ConferenceDetailsComponent } from '../../components/conference-details/conference-details.component';

@Component({
  selector: 'app-communication-demo',
  standalone: true,
  imports: [ConferenceListComponent, ConferenceDetailsComponent],
  templateUrl: './communication-demo.component.html',
  styleUrls: ['./communication-demo.component.css']
})
export class CommunicationDemoComponent {
  title = 'Communication entre composants';
}
