
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-myprofile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './adminprofile.component.html',
  styleUrls: ['./adminprofile.component.css']
})
export class AdminprofileComponent {

  isEditing = false;
  showSuccess = false;
  successMessage = '';

  // User Details
  profile = {
    fullName: '',
    email: '',
    phone: '',
    gender: 'Other',
    dob: '',
    city: '',
    address: ''
  };

  // Backup Profile Details
  originalProfile = { ...this.profile };

  // Profile Icon
  getProfileIcon(): string {

    if (this.profile.gender === 'Male') {
      return '👨🏻';
    }

    if (this.profile.gender === 'Female') {
      return '👩🏻';
    }

    return '👤';
  }

  // Edit Profile
  editProfile(): void {

    this.originalProfile = { ...this.profile };
    this.isEditing = true;
    this.showSuccess = false;

  }

  // Save Profile
  saveProfile(form: NgForm): void {

    if (form.invalid) {
      return;
    }

    this.originalProfile = { ...this.profile };
    this.isEditing = false;
    this.showSuccess = true;

    this.successMessage = 'Your profile has been updated successfully!';

  }

  // Cancel Editing
  cancelEdit(): void {

    this.profile = { ...this.originalProfile };
    this.isEditing = false;
    this.showSuccess = false;

  }

}

