import { Injectable, computed, signal } from '@angular/core';
import { Conference } from '../models/conference.model';

/**
 * ConferenceService
 * Responsabilité unique : le CATALOGUE des conférences
 * (données, recherche, filtrage par sujet, conférence sélectionnée).
 *
 * providedIn: 'root' => une seule instance (singleton) pour toute l'application :
 * tous les composants qui font inject(ConferenceService) lisent les mêmes signals.
 */
@Injectable({
  providedIn: 'root'
})
export class ConferenceService {
  // ---- État (privé en écriture, exposé en lecture seule) ----
  private readonly _conferences = signal<Conference[]>([
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Découvrez les dernières fonctionnalités d\'Angular 21',
      category: 'Angular',
      date: new Date('2027-11-15'),
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 75
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur les Signals Angular.',
      category: 'Angular',
      date: new Date('2027-11-30'),
      place: 'Ariana',
      maxParticipants: 50,
      nbParticipants: 44
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Les tendances du web en 2027',
      category: 'Web',
      date: new Date('2027-11-20'),
      place: 'Sousse',
      maxParticipants: 120,
      nbParticipants: 120
    },
    {
      id: 4,
      title: 'Cloud Summit',
      description: 'Déployer et superviser ses applications dans le cloud.',
      category: 'Cloud',
      date: new Date('2027-12-05'),
      place: 'Sfax',
      maxParticipants: 80,
      nbParticipants: 30
    }
  ]);

  readonly conferences = this._conferences.asReadonly();

  // Critères de filtrage
  readonly searchTerm = signal('');
  readonly selectedTopic = signal('');

  private readonly selectedId = signal<number | null>(null);

  // ---- État dérivé (recalculé automatiquement) ----

  /** Liste des sujets disponibles, sans doublon */
  readonly topics = computed(() =>
    [...new Set(this._conferences().map(conf => conf.category))].sort()
  );

  /** Catalogue filtré par sujet et par terme de recherche */
  readonly filteredConferences = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const topic = this.selectedTopic();

    return this._conferences().filter(conf => {
      const matchTopic = !topic || conf.category === topic;
      const matchTerm =
        !term ||
        conf.title.toLowerCase().includes(term) ||
        conf.place.toLowerCase().includes(term);
      return matchTopic && matchTerm;
    });
  });

  /** Conférence sélectionnée (toujours à jour avec le catalogue) */
  readonly selectedConference = computed<Conference | null>(() => {
    const id = this.selectedId();
    return id === null ? null : this.getById(id) ?? null;
  });

  // ---- Méthodes ----

  getById(id: number): Conference | undefined {
    return this._conferences().find(conf => conf.id === id);
  }

  getRemainingPlaces(conference: Conference): number {
    return conference.maxParticipants - conference.nbParticipants;
  }

  selectConference(conference: Conference): void {
    this.selectedId.set(conference.id);
  }

  clearSelection(): void {
    this.selectedId.set(null);
  }

  /** Ajoute une conférence au catalogue (l'id est généré ici) */
  addConference(data: Omit<Conference, 'id'>): Conference {
    const nextId = Math.max(0, ...this._conferences().map(conf => conf.id)) + 1;
    const conference: Conference = { id: nextId, ...data };
    this._conferences.update(list => [...list, conference]);
    return conference;
  }

  /** Met à jour le nombre de participants (+1 réservation, -1 annulation) */
  updateParticipants(conferenceId: number, increment: number): void {
    this._conferences.update(list =>
      list.map(conf =>
        conf.id === conferenceId
          ? { ...conf, nbParticipants: conf.nbParticipants + increment }
          : conf
      )
    );
  }
}
