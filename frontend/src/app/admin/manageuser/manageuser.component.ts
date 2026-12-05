import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-manageuser',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manageuser.component.html',
  styleUrls: ['./manageuser.component.css']
})
export class ManageuserComponent implements OnInit {

  users: any[] = [];

  private apiUrl = 'https://interior-design-backend-fpjo.onrender.com/api/admin/users';

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  // Get all registered users
  loadUsers(): void {

    this.http.get<any>(this.apiUrl).subscribe({

      next: (response) => {

        if (response.success) {
          this.users = response.users;
        }

      },

      error: (error) => {
        console.error('Error loading users:', error);
        alert('Unable to load users.');
      }

    });

  }

  // Delete user
  deleteUser(id: string): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this user?'
    );

    if (!confirmDelete) {
      return;
    }

    this.http.delete<any>(`${this.apiUrl}/${id}`).subscribe({

      next: (response) => {

        if (response.success) {
          alert('User deleted successfully!');
          this.loadUsers();
        }

      },

      error: (error) => {
        console.error('Delete user error:', error);
        alert('Unable to delete user.');
      }

    });

  }

}
