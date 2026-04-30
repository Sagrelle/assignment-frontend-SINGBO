import { Component, output } from '@angular/core';

import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatStepperModule } from '@angular/material/stepper';

import { provideNativeDateAdapter } from '@angular/material/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Assignment } from '../assignment.model';
import { AssignmentsService } from '../../shared/assignments.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-add-assignment',
  imports: [
    MatDatepickerModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatStepperModule,
    FormsModule,
    DatePipe
  ],
  templateUrl: './add-assignment.html',
  styleUrl: './add-assignment.css',
  providers: [provideNativeDateAdapter()],
})
export class AddAssignment {

  // 🔥 variables pour le stepper (ngModel)
  nom: string = '';
  date: Date = new Date();
  matiere: string = '';
  prof: string = '';

  assignmentAjoute = output<Assignment>();

  constructor(
    private assignementService: AssignmentsService,
    private router: Router
  ) {}

  onSubmit() {
    console.log("Nom :", this.nom);
    console.log("Date :", this.date);
    console.log("Matière :", this.matiere);
    console.log("Prof :", this.prof);

    const newAssignment: Assignment = {
      _id: '',
      nom: this.nom,
      dateDeRendu: this.date,
      rendu: false,
      matiere: this.matiere,
      note: undefined,
      remarques: ''
    };

    this.assignementService.addAssignment(newAssignment)
      .subscribe(result => {
        console.log(result);
        this.router.navigate(['/']);
      });
  }
}