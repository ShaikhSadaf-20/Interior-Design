import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class FeedbackComponent {
  apiUrl = 'https://interior-design-backend-fpjo.onrender.com/api/feedback';

  feedback = {
    name: '',
    email: '',
    room: '',
    rating: 0,
    message: '',
    submittedBy: ''
  };

  constructor(private http: HttpClient) { }

  setRating(stars: number) {
    this.feedback.rating = stars;
  }

  submitFeedback() {
    if (this.feedback.rating === 0) {
      alert('Please select your rating!');
      return;
    }

    // For User page - take name from form, or from login
    this.feedback.submittedBy = this.feedback.name || localStorage.getItem('userName') || localStorage.getItem('name') || localStorage.getItem('email') || 'User';

    this.http.post<any>(this.apiUrl, this.feedback).subscribe({
      next: () => {
        alert('Feedback submitted successfully!');
        this.feedback = {
          name: '',
          email: '',
          room: '',
          rating: 0,
          message: '',
          submittedBy: ''
        };
      },
      error: (err) => {
        console.error('FEEDBACK ERROR:', err);
        alert('Could not save feedback. Please try again.');
      }
    });
  }
}
