import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-feedback',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './adminfeedback.component.html',
  styleUrls: ['./adminfeedback.component.css']
})
export class AdminFeedbackComponent implements OnInit {

  feedbacks: any[] = [];

  private apiUrl = 'https://interior-design-backend-fpjo.onrender.com/api/feedback';

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.loadFeedback();
  }

  loadFeedback() {
    this.http.get<any>(this.apiUrl).subscribe({
      next: (response) => {
        console.log('Feedback response:', response);

        if (response.success) {
          this.feedbacks = response.feedbacks || [];
        }
      },
      error: (error) => {
        console.error('Error loading feedback:', error);
      }
    });
  }

  getStars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }
}
