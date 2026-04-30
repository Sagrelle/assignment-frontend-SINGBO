import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true, // 🔥 IMPORTANT
  imports: [
    FormsModule,
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class Profile {

  prof = {
    nom: 'Dupont Jean',
    email: 'dupont.jean@gmail.com',
    telephone: '0700000001',
    photo: 'http://localhost:8010/images/prof1.jpg',
    matiere: 'Java',
    role : 'Responsable Académique '
  };

  editMode = false;

  toggleEdit() {
    this.editMode = !this.editMode;
  }

  save() {
    console.log("Profil modifié :", this.prof);
    this.editMode = false;
  }
}