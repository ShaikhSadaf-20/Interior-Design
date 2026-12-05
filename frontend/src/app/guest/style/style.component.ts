
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-style',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './style.component.html',
  styleUrl: './style.component.css'
})

export class StyleComponent {

  selectedStyle = '';

  styles = [

    {
      name: 'Modern Interior Style',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800',
      description: 'Modern interiors create a clean, stylish and comfortable living environment.',
      features: [
        'Simple furniture',
        'Neutral colours',
        'Beautiful lighting'
      ]
    },

    {
      name: 'Minimalist Interior Style',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      description: 'A simple and peaceful design with less decoration and more open space.',
      features: [
        'Less furniture',
        'Clean spaces',
        'Light colour combinations'
      ]
    },

    {
      name: 'Traditional Interior Style',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800',
      description: 'Traditional interiors bring warmth, culture and timeless beauty into your home.',
      features: [
        'Wooden furniture',
        'Traditional patterns',
        'Rich colours'
      ]
    },

    {
      name: 'Scandinavian Interior Style',
      image: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800',
      description: 'A beautiful combination of simplicity, natural light and comfort.',
      features: [
        'White and beige colours',
        'Natural materials',
        'Simple decoration'
      ]
    },

    {
      name: 'Luxury Interior Style',
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800',
      description: 'Luxury interiors give your home an elegant, rich and premium appearance.',
      features: [
        'Premium furniture',
        'Elegant lighting',
        'Marble and gold details'
      ]
    },

    {
      name: 'Bohemian Interior Style',
      image: 'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=800',
      description: 'A creative and colourful style inspired by nature, art and different cultures.',
      features: [
        'Indoor plants',
        'Colourful cushions',
        'Creative decorations'
      ]
    }

  ];

  showDetails(name: string) {
    this.selectedStyle = name;
  }

  closeDetails() {
    this.selectedStyle = '';
  }

}

