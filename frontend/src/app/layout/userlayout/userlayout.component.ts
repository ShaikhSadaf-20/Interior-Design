
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet, Router } from '@angular/router';
import { FooterComponent } from '../../guest/footer/footer.component';
import { AiAssistantComponent } from '../../guest/ai-assistant/ai-assistant.component';

@Component({
  selector: 'app-userlayout',
  standalone: true,

  imports: [
    RouterLink,
    RouterOutlet,
    FooterComponent,
    AiAssistantComponent
  ],

  templateUrl: './userlayout.component.html',
  styleUrl: './userlayout.component.css'
})

export class UserlayoutComponent {

  constructor(private router: Router) {}

  logout() {

    // Clear login session
    localStorage.removeItem('user');
    localStorage.removeItem('token');

    // Navigate to Guest Login Page
    this.router.navigate(['/login']);

  }

}

