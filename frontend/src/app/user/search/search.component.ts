
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Design {
  name: string;
  description: string;
  image: string;
  images: string[];
}

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})

export class SearchComponent {

  searchText: string = '';
  selectedCategory: string = 'All';

  selectedDesign: Design | null = null;

  designs: Design[] = [

    {
      name: 'Living Room',
      description: 'Beautiful and comfortable living room designs.',
      image: 'living6.jpg',
      images: [
        'living5.jpg',
        'living2.jpg',
        'living7.jpg',
        'living4.jpg'
      ]
    },

    {
      name: 'Bedroom',
      description: 'Relaxing and stylish bedroom designs.',
      image: 'bed6.jpg',
      images: [
        'bed1.jpg',
        'bed2.jpg',
        'bed5.jpg',
        'bed4.jpg'
      ]
    },

    {
      name: 'Kitchen',
      description: 'Modern and functional kitchen designs.',
      image: 'k6.jpg',
      images: [
        'k7.jpg',
        'k3.jpg',
        'k4.jpg',
        'k5.jpg'
      ]
    },

    {
      name: 'Dining Room',
      description: 'Elegant dining spaces for family moments.',
      image: 'dinn8.jpg',
      images: [
       'dinning5.jpg',
        'dinning2.jpg',
        'dinning3.jpg',
        'dinning4.jpg'
      ]
    },

    {
      name: 'Bathroom',
      description: 'Modern and beautiful bathroom interiors.',
      image: 'bath6.jpg',
      images: [
        'bath5.jpg',
        'bath2.jpg',
        'bath3.jpg',
        'bathroom1.jpg'
      ]
    },

    {
      name: 'Prayer Room',
      description: 'Peaceful and traditional pooja room designs.',
      image: 'prayer1.jpg',
      images: [
         'prayer5.jpg',
        'prayer2.jpg',
        'prayer3.jpg',
        'prayer4.jpg'
      ]
    },

    {
      name: 'Gym Room',
      description: 'Comfortable and stylish fitness spaces.',
      image: 'gym5.jpg',
      images: [
       'g1.jpg',
        'g3.jpg',
        'g4.jpg',
        'gym1.jpg'
      ]
    },

    {
      name: 'Study Room',
      description: 'Professional and productive office designs.',
      image: 'study6.jpg',
      images: [
        's2.jpg',
        'study2.jpg',
        'study5.jpg',
        'study4.jpg'
      ]
    },

    {
      name: 'POP Design',
      description: 'Beautiful POP ceiling and decorative designs.',
      image: 'pop7.jpg',
      images: [
       'pop1.jpg',
        'pop2.jpg',
        'pop3.jpg',
        'pop4.jpg'
      ]
    },

    {
      name: 'PVC Design',
      description: 'Stylish PVC ceiling and wall panel designs.',
      image: 'pvc6.jpg',
      images: [
        'pvc1.jpg',
        'pvc2.jpg',
        'pvc3.jpg',
        'pvc4.jpg'
      ]
    },

    {
      name: 'False Ceiling Design',
      description: 'Attractive false ceiling designs with modern lighting.',
      image: 'fal7.jpg',
      images: [
         'fal1.jpg',
        'fal2.jpg',
        'fal3.jpg',
        'fal4.jpg'
      ]
    },

    {
      name: 'Wallpaper Design',
      description: 'Beautiful wallpapers to enhance your walls.',
      image: 'wall7.jpg',
      images: [
        'wall1.jpg',
        'wall2.jpg',
        'wall3.jpg',
        'wall4.jpg'
      ]
    }

  ];

  get filteredDesigns(): Design[] {

    const search = this.searchText.trim().toLowerCase();

    return this.designs.filter(design => {

      const matchesSearch =
        design.name.toLowerCase().includes(search) ||
        design.description.toLowerCase().includes(search);

      const matchesCategory =
        this.selectedCategory === 'All' ||
        design.name === this.selectedCategory;

      return matchesSearch && matchesCategory;

    });

  }

  openGallery(design: Design) {
    this.selectedDesign = design;
    window.scrollTo(0, 0);
  }

  closeGallery() {
    this.selectedDesign = null;
    window.scrollTo(0, 0);
  }

  clearSearch() {
    this.searchText = '';
    this.selectedCategory = 'All';
    this.selectedDesign = null;
  }

}

