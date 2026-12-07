import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference.service';

/** Validateur de champ : la date doit être aujourd'hui ou dans le futur */
export const futureDateValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  if (!control.value) {
    return null; // "required" s'occupe du champ vide
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(control.value) < today ? { pastDate: true } : null;
};

/**
 * Validateur de groupe (champs liés entre eux) :
 * le nombre de participants déjà inscrits ne peut pas dépasser le maximum.
 */
export const participantsValidator: ValidatorFn = (
  group: AbstractControl
): ValidationErrors | null => {
  const max = group.get('maxParticipants')?.value;
  const nb = group.get('nbParticipants')?.value;
  if (max === null || nb === null) {
    return null;
  }
  return nb > max ? { tooManyParticipants: true } : null;
};

/**
 * Page d'ajout d'une conférence (chargée en lazy loading, voir app.routes.ts).
 *
 * - FormGroup   : regroupe tous les champs du formulaire en un seul objet.
 * - FormControl : représente UN champ (sa valeur, son état, ses erreurs).
 * - Validators  : règles de contrôle de saisie appliquées à chaque contrôle.
 */
@Component({
  selector: 'app-add-conference',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './add-conference.component.html',
  styleUrls: ['./add-conference.component.css']
})
export class AddConferenceComponent {
  private readonly conferenceService = inject(ConferenceService);
  private readonly router = inject(Router);

  categories = ['Angular', 'Web', 'Cloud', 'IA', 'Sécurité', 'Mobile'];

  conferenceForm = new FormGroup(
    {
      title: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(60),
          Validators.pattern(/^[A-ZÀ-Ý].*/) // commence par une majuscule
        ]
      }),
      description: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(10), Validators.maxLength(200)]
      }),
      category: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required]
      }),
      place: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.minLength(2),
          Validators.pattern(/^[A-Za-zÀ-ÿ' -]+$/) // lettres uniquement
        ]
      }),
      date: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, futureDateValidator]
      }),
      maxParticipants: new FormControl<number | null>(null, [
        Validators.required,
        Validators.min(1),
        Validators.max(1000),
        Validators.pattern(/^\d+$/) // nombre entier
      ]),
      nbParticipants: new FormControl<number | null>(0, [
        Validators.required,
        Validators.min(0),
        Validators.pattern(/^\d+$/)
      ])
    },
    { validators: participantsValidator }
  );

  // Raccourcis utilisés dans le template
  get title() { return this.conferenceForm.controls.title; }
  get description() { return this.conferenceForm.controls.description; }
  get category() { return this.conferenceForm.controls.category; }
  get place() { return this.conferenceForm.controls.place; }
  get date() { return this.conferenceForm.controls.date; }
  get maxParticipants() { return this.conferenceForm.controls.maxParticipants; }
  get nbParticipants() { return this.conferenceForm.controls.nbParticipants; }

  /** Afficher l'erreur d'un champ seulement après que l'utilisateur y a touché */
  showError(control: AbstractControl): boolean {
    return control.invalid && (control.dirty || control.touched);
  }

  onSubmit(): void {
    if (this.conferenceForm.invalid) {
      // Fait apparaître tous les messages d'erreur
      this.conferenceForm.markAllAsTouched();
      return;
    }

    // Récupération des données du formulaire dans le TypeScript
    const value = this.conferenceForm.getRawValue();
    console.log('Données du formulaire :', value);

    this.conferenceService.addConference({
      title: value.title.trim(),
      description: value.description.trim(),
      category: value.category,
      place: value.place.trim(),
      date: new Date(value.date),
      maxParticipants: Number(value.maxParticipants),
      nbParticipants: Number(value.nbParticipants)
    });

    // Retour à la liste : la nouvelle conférence y apparaît
    this.router.navigate(['/conferences']);
  }

  reset(): void {
    this.conferenceForm.reset({ nbParticipants: 0 });
  }
}
