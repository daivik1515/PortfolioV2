import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class FooterComponent {
  formData = {
    name: '',
    email: '',
    message: ''
  };

  isSubmitted = signal(false);
  errorMessage = signal('');
  isSending = signal(false);

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.isSending.set(true);
      this.errorMessage.set('');

      fetch('https://formsubmit.co/ajax/daivik.15.saharan@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: this.formData.name,
          email: this.formData.email,
          message: this.formData.message
        })
      })
      .then(response => {
        if (!response.ok) {
          throw new Error('Network error');
        }
        return response.json();
      })
      .then(data => {
        console.log('Form Submitted successfully!', data);
        this.isSubmitted.set(true);
        this.isSending.set(false);
        form.resetForm();
        
        // Auto close success alert after 5 seconds
        setTimeout(() => {
          this.isSubmitted.set(false);
        }, 5000);
      })
      .catch(error => {
        console.error('Error submitting form:', error);
        this.errorMessage.set('Transmission failed. Please verify your connection.');
        this.isSending.set(false);
      });
    } else {
      this.errorMessage.set('Please fill out all fields correctly.');
    }
  }

  scrollTo(sectionId: string) {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
