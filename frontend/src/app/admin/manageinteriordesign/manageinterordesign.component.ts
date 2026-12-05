
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface InteriorDesign {
  id: number;
  name: string;
  category: string;
  image: string;
  description: string;
}

@Component({
  selector: 'app-manageinteriordesign',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manageinterordesign.component.html',
  styleUrls: ['./manageinterordesign.component.css']
})

export class ManageinterordesignComponent {

  showForm = false;
  isEditing = false;
  searchText = '';

  editingId: number | null = null;

  newDesign: InteriorDesign = this.emptyDesign();

  // Sample Interior Designs
  designs: InteriorDesign[] = [
    {
      id: 1,
      name: 'Modern Living Room',
      category: 'Living Room',
      image: '/l1.jpg',
      description: 'Beautiful modern living room design.'
    },
    {
      id: 2,
      name: 'Luxury Bedroom',
      category: 'Bedroom',
      image: '/bedroom1.jpg',
      description: 'Elegant and comfortable bedroom.'
    },
    {
      id: 3,
      name: 'Modern Dining Room',
      category: 'Dining Room',
      image: '/dinning1.jpg',
      description: 'Stylish dining room interior.'
    },
    {
      id: 4,
      name: 'Beautiful Washroom',
      category: 'Washroom',
      image: '/washroom1.jpg',
      description: 'Clean and elegant washroom design.'
    },
    {
      id: 5,
      name: 'Modern Kitchen',
      category: 'Kitchen',
      image: '/k1.jpg',
      description: 'Beautiful modular kitchen design.'
    },
    {
      id: 6,
      name: 'Peaceful Prayer Room',
      category: 'Prayer Room',
      image: '/p1.jpg',
      description: 'Peaceful and beautiful prayer space.'
    },
    {
      id: 7,
      name: 'Study Room',
      category: 'Study Room',
      image: '/s1.jpg',
      description: 'Creative and comfortable study room.'
    },
    {
      id: 8,
      name: 'Modern Gym Room',
      category: 'Gym Room',
      image: '/g1.jpg',
      description: 'Stylish home gym interior.'
    }
  ];

  // Empty Design
  emptyDesign(): InteriorDesign {
    return {
      id: 0,
      name: '',
      category: '',
      image: '',
      description: ''
    };
  }

  // Search Designs
  get filteredDesigns(): InteriorDesign[] {
    const search = this.searchText.toLowerCase().trim();

    return this.designs.filter(design =>
      design.name.toLowerCase().includes(search) ||
      design.category.toLowerCase().includes(search) ||
      design.description.toLowerCase().includes(search)
    );
  }

  // Open Add Form
  openAddForm() {
    this.newDesign = this.emptyDesign();
    this.isEditing = false;
    this.editingId = null;
    this.showForm = true;
  }

  // Save or Update Design
  saveDesign() {

    if (
      !this.newDesign.name.trim() ||
      !this.newDesign.category.trim()
    ) {
      alert('Please enter design name and category.');
      return;
    }

    if (this.isEditing && this.editingId !== null) {

      const index = this.designs.findIndex(
        design => design.id === this.editingId
      );

      if (index !== -1) {
        this.designs[index] = {
          ...this.newDesign,
          id: this.editingId
        };
      }

      alert('Interior Design Updated Successfully!');

    } else {

      const newId = this.designs.length > 0
        ? Math.max(...this.designs.map(d => d.id)) + 1
        : 1;

      this.designs.push({
        ...this.newDesign,
        id: newId
      });

      alert('Interior Design Added Successfully!');
    }

    this.closeForm();
  }

  // Edit Design
  editDesign(design: InteriorDesign) {

    this.newDesign = { ...design };

    this.editingId = design.id;
    this.isEditing = true;
    this.showForm = true;
  }

  // Delete Design
  deleteDesign(id: number) {

    const confirmDelete = confirm(
      'Are you sure you want to delete this design?'
    );

    if (confirmDelete) {

      this.designs = this.designs.filter(
        design => design.id !== id
      );

      alert('Interior Design Deleted Successfully!');
    }
  }

  // Close Form
  closeForm() {

    this.showForm = false;
    this.isEditing = false;
    this.editingId = null;
    this.newDesign = this.emptyDesign();
  }

}

