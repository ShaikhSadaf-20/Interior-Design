
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { FooterComponent } from '../../guest/footer/footer.component';
import { AiAssistantComponent } from '../../guest/ai-assistant/ai-assistant.component';

@Component({
  selector: 'app-guestlayout',
  standalone: true,
  imports: [
    RouterLink,
    RouterOutlet,
    FooterComponent,
    AiAssistantComponent
  ],
  templateUrl: './guestlayout.component.html',
  styleUrl: './guestlayout.component.css'
})
export class GuestlayoutComponent {

}

