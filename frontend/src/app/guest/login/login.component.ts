import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})

export class LoginComponent {

  email: string = '';
  password: string = '';
  name: string = '';

  showPassword: boolean = false;
  isRegister: boolean = false;

  private apiUrl = 'https://interior-design-backend-fpjo.onrender.com/api/users';

  constructor(
    private router: Router,
    private http: HttpClient
  ) { }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  // SHOW CREATE ACCOUNT FORM
  showRegister() {
    this.isRegister = true;
    this.name = '';
    this.email = '';
    this.password = '';
    this.showPassword = false;
  }

  // RETURN TO LOGIN FORM
  showLogin() {
    this.isRegister = false;
    this.name = '';
    this.email = '';
    this.password = '';
    this.showPassword = false;
  }

  // USER LOGIN
  login() {

    const loginData = {
      email: this.email.trim().toLowerCase(),
      password: this.password
    };

    this.http.post<any>(
      `${this.apiUrl}/login`,
      loginData
    ).subscribe({

      next: (response) => {

        if (response.success) {

          localStorage.setItem('token', response.token);

          localStorage.setItem(
            'user',
            JSON.stringify(response.user)
          );

          alert('Login Successful!');

          this.router.navigate(['/user']);
        }

      },

      error: (error) => {

        console.log('LOGIN ERROR:', error);

        alert(
          error.error?.message ||
          'Login failed. Please check your email and password.'
        );

      }

    });

  }

  // USER REGISTRATION
  register() {

    const registerData = {
      name: this.name.trim(),
      email: this.email.trim().toLowerCase(),
      password: this.password
    };

    this.http.post<any>(
      `${this.apiUrl}/register`,
      registerData
    ).subscribe({

      next: (response) => {

        if (response.success) {

          alert('Account created successfully! Please login.');

          // Return to login with the new user's email
          this.isRegister = false;
          this.password = '';
          this.name = '';
          this.showPassword = false;

        }

      },

      error: (error) => {

        console.log('REGISTRATION ERROR:', error);

        alert(
          error.error?.message ||
          'Account creation failed. Please try again.'
        );

      }

    });

  }

}
