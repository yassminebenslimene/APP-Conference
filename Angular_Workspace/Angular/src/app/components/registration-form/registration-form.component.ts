import { Component, inject, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference.model';

@Component({
  selector: 'app-registration-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registration-form.component.html',
  styleUrls: ['./registration-form.component.css']
})
export class RegistrationFormComponent {
  @Input() conference: Conference | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<{ name: string; email: string; phone: string }>();

  formData = {
    name: '',
    email: '',
    phone: ''
  };

  submitted = false;

  /**
   * Ferme le formulaire
   */
  closeForm(): void {
    this.submitted = false;
    this.resetForm();
    this.close.emit();
  }

  /**
   * Réinitialise le formulaire
   */
  resetForm(): void {
    this.formData = {
      name: '',
      email: '',
      phone: ''
    };
  }

  /**
   * Valide l'email
   */
  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Valide le formulaire et soumet
   */
  submitForm(): void {
    // Validation
    if (!this.formData.name.trim()) {
      alert('Veuillez entrer votre nom');
      return;
    }

    if (!this.formData.email.trim()) {
      alert('Veuillez entrer votre email');
      return;
    }

    if (!this.isValidEmail(this.formData.email)) {
      alert('Email invalide');
      return;
    }

    if (!this.formData.phone.trim()) {
      alert('Veuillez entrer votre téléphone');
      return;
    }

    // Soumettre
    this.submitted = true;
    this.submit.emit(this.formData);

    // Fermer après 2 secondes
    setTimeout(() => {
      this.closeForm();
    }, 2000);
  }

  /**
   * Vérifie si le formulaire est valide
   */
  get isFormValid(): boolean {
    return (
      this.formData.name.trim() !== '' &&
      this.isValidEmail(this.formData.email) &&
      this.formData.phone.trim() !== ''
    );
  }
}
