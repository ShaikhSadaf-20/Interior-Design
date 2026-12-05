import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent {

  email: string = '';
  password: string = '';

  constructor(
    private router: Router,
    private http: HttpClient
  ) { }

  onSubmit(form: NgForm): void {

    if (form.invalid) {
      return;
    }

    this.http.post<any>(
      'https://interior-design-backend-fpjo.onrender.com/api/users/login',
      {
        email: this.email.trim().toLowerCase(),
        password: this.password
      }
    ).subscribe({

      next: (response) => {

        if (response.success && response.user.role === 'admin') {

          localStorage.setItem('token', response.token);
          localStorage.setItem('user', JSON.stringify(response.user));

          alert('Admin login successful!');
          this.router.navigate(['/admin/dashboard']);

        } else {
          alert('Only admins can enter!');
        }

      },

      error: () => {
        alert('Invalid admin email or password!');
      }

    });
  }
}
