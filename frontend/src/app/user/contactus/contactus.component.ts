
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contactus',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contactus.component.html',
  styleUrls: ['./contactus.component.css']
})
export class ContactusComponent {

  contact = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  successMessage = '';

  submitContactForm(form: NgForm) {

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    console.log('Contact Form Details:', this.contact);

    this.successMessage =
      'Thank you for contacting us! We will get back to you soon.';

    form.resetForm();

    this.contact = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    };
  }
}

