
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Design {
  number: string;
  name: string;
  description: string;
  image: string;
  images: string[];
}

@Component({
  selector: 'app-browsedesign',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './browsedesign.component.html',
  styleUrl: './browsedesign.component.css'
})

export class BrowsedesignComponent {

  selectedDesign: Design | null = null;

  designs: Design[] = [

    {
      number: '',
      name: 'Living Room',
      description: 'Beautiful and comfortable living room designs.',
      image: 'l1.jpg',
      images: [
        'living1.jpg',
        'living2.jpg',
        'living3.jpg',
        'living5.jpg'
      ]
    },

    {
      number: '',
      name: 'Bedroom',
      description: 'Relaxing and stylish bedroom designs.',
      image: 'bedroom1.jpg',
      images: [
        'bed1.jpg',
        'bed2.jpg',
        'bed5.jpg',
        'bed4.jpg'
      ]
    },

    {
      number: '',
      name: 'Kitchen',
      description: 'Modern and functional kitchen designs.',
      image: 'k2.jpg',
      images: [
        'k1.jpg',
        'k3.jpg',
        'k4.jpg',
        'k6.jpg'
      ]
    },

    {
      number: '',
      name: 'Dining Room',
      description: 'Elegant dining spaces for family moments.',
      image: 'dinning1.jpg',
      images: [
        'dinning5.jpg',
        'dinning2.jpg',
        'dinning3.jpg',
        'dinning4.jpg'
      ]
    },

    {
      number: '',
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
      number: '',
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
      number: '',
      name: 'Gym Room',
      description: 'Comfortable and stylish fitness spaces.',
      image: 'g2.jpg',
      images: [
        'g1.jpg',
        'g3.jpg',
        'g4.jpg',
        'gym1.jpg'
      ]
    },

    {
      number: '',
      name: 'Study Room',
      description: 'Professional and productive office designs.',
      image: 's1.jpg',
      images: [
        's2.jpg',
        'study2.jpg',
        'study5.jpg',
        'study4.jpg'
      ]
    },

    {
      number: '',
      name: 'POP Design',
      description: 'Beautiful POP ceiling and decorative designs.',
      image: 'pop6.jpg',
      images: [
        'pop1.jpg',
        'pop2.jpg',
        'pop3.jpg',
        'pop4.jpg'
      ]
    },

    {
      number: '',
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
      number: '',
      name: 'False Ceiling Design',
      description: 'Attractive false ceiling designs with modern lighting.',
      image: 'fal6.jpg',
      images: [
        'fal1.jpg',
        'fal2.jpg',
        'fal3.jpg',
        'fal4.jpg'
      ]
    },

    {
      number: '',
      name: 'Wallpaper Design',
      description: 'Beautiful wallpapers to enhance your walls.',
      image: 'wall6.jpg',
      images: [
        'wall1.jpg',
        'wall2.jpg',
        'wall3.jpg',
        'wall4.jpg'
      ]
    }

  ];

  openDesign(design: Design) {
    this.selectedDesign = design;
    window.scrollTo(0, 0);
  }

  goBack() {
    this.selectedDesign = null;
    window.scrollTo(0, 0);
  }

}

