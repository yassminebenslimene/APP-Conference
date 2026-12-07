import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CommunicationDemoComponent } from './pages/communication-demo/communication-demo.component';
import { ConferencesComponent } from './pages/conferences/conferences.component';
import { ConfirmationComponent } from './pages/confirmation/confirmation.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { ProfileComponent } from './components/profile/profile.component';
import { FriendsListComponent } from './components/friends-list/friends-list.component';
import { NotificationsComponent } from './components/notifications/notifications.component';
import { InscriptionConferenceComponent } from './components/inscription-conference/inscription-conference.component';

export const routes: Routes = [
  // Redirection vers la page par défaut dès le démarrage
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Routes statiques : un path <-> un composant
  { path: 'home', component: HomeComponent },
  { path: 'profil', component: ProfileComponent },
  { path: 'amis', component: FriendsListComponent },
  { path: 'notifications', component: NotificationsComponent },
  { path: 'communication-demo', component: CommunicationDemoComponent },

  // Lazy loading : le code du formulaire d'ajout n'est téléchargé
  // que lorsque l'utilisateur visite cette route (loadComponent).
  {
    path: 'conferences/add',
    loadComponent: () =>
      import('./pages/add-conference/add-conference.component').then(
        m => m.AddConferenceComponent
      )
  },

  // Route avec child route : InscriptionConference est chargé DANS la page
  // des conférences (dans son propre <router-outlet>) sans prendre sa place.
  {
    path: 'conferences',
    component: ConferencesComponent,
    children: [
      { path: 'inscription/:id/:title', component: InscriptionConferenceComponent }
    ]
  },

  // Routes paramétrées : les paramètres sont reçus via input()
  // grâce à withComponentInputBinding() (voir app.config.ts)
  { path: 'inscription/:id/:title', component: InscriptionConferenceComponent },
  { path: 'confirmation/:id', component: ConfirmationComponent },

  // Path inconnu : doit toujours rester en dernier
  { path: '**', component: NotFoundComponent }
];
