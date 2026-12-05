import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {

  constructor(
    private router: Router,
    private http: HttpClient
  ) { }

  // Dashboard Statistics
  totalUsers = 0;
  totalDesigns = 40;
  totalCategories = 8;
  totalEnquiries = 12;

  // Recent users from MongoDB
  recentUsers: any[] = [];

  // Existing recent enquiries
  recentEnquiries = [
    {
      name: 'Anjali Patil',
      subject: 'Interior Design',
      message: 'I need a bedroom design.',
      status: 'New'
    },
    {
      name: 'Rohit Sharma',
      subject: 'Design Consultation',
      message: 'I want a living room design.',
      status: 'Pending'
    },
    {
      name: 'Sneha More',
      subject: 'General Enquiry',
      message: 'Please share more details.',
      status: 'New'
    }
  ];

  private apiUrl = 'https://interior-design-backend-fpjo.onrender.com/api/admin/dashboard-stats';

  private refreshTimer: ReturnType<typeof setInterval> | undefined;

  ngOnInit(): void {
    // Load dashboard data when the page opens
    this.loadDashboard();

    // Refresh dashboard data every 10 seconds
    this.refreshTimer = setInterval(() => {
      this.loadDashboard();
    }, 10000);
  }

  loadDashboard(): void {
    this.http.get<any>(this.apiUrl).subscribe({
      next: (response) => {

        if (response.success) {
          this.totalUsers = response.totalUsers;

          this.recentUsers = response.recentUsers || [];
        }

      },
      error: (error) => {
        console.error('Dashboard loading error:', error);
      }
    });
  }

  // Navigate to Admin Pages
  navigateTo(path: string): void {
    this.router.navigate([path]);
  }

  ngOnDestroy(): void {
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer);
    }
  }
}
