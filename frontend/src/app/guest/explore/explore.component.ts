
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-explore',
  imports: [FormsModule, CommonModule],
  templateUrl: './explore.component.html',
  styleUrl: './explore.component.css'
})
export class ExploreComponent {

  searchText: string = '';

  rooms = [
    { name: 'Modern Interior', image: '/modrn i.jpg.png', description: 'Simple spaces, modern living.' },
    { name: 'Traditional Interior', image: '/trad i.jpg.png', description: 'Tradition meets timeless beauty.' },
    { name: 'Luxury Interior', image: '/luxuryl.jpg.png', description: 'Live beautifully, live luxuriously.' },
    { name: 'Minimalist Interior', image: '/mini i.jpg.png', description: 'Less is more.' },
    { name: 'Bohemian Interior', image: '/bohem.jpg.png', description: 'Express yourself through design.' },
    { name: 'Scandinavian Interior', image: '/scand i.jpg.png', description: 'Comfort in every corner.' },
    { name: 'Industrial Interior', image: '/il.jpg.png', description: 'Bold designs, urban lifestyle.' },
    { name: 'Contemporary Interior', image: '/ci.jpg.png', description: 'Designed for today\'s lifestyle.' },
    { name: 'Study Room', image: '/s1.jpg', description: 'Where ideas come to life.' },
    { name: 'Bedroom', image: '/bedroom1.jpg', description: 'Relax, refresh and recharge.' },
    { name: 'Living Room', image: '/l1.jpg', description: 'Where memories are made.' },
    { name: 'Kitchen', image: '/k1.jpg', description: 'The heart of every home.' },
    
{ name: 'Dining Room', image: '/dinning1.jpg', description: 'More than a meal, it is a moment of togetherness.' },

{ name: 'Washroom', image: '/washroom1.jpg', description: 'Your private space for calm, comfort and care.' },

{ name: 'Gym Room', image: '/g1.jpg', description: 'Where you build strength and healthy habits.' },

{ name: 'Prayer Room', image: '/p1.jpg', description: 'A peaceful space for faith and positive energy.' }

  ];

  get filteredRooms() {
    return this.rooms.filter(room =>
      room.name.toLowerCase().includes(this.searchText.trim().toLowerCase())
    );
  }

}

