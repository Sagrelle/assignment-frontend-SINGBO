import { Component, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';

import { Router, RouterLink } from '@angular/router';

import { Assignment } from './assignment.model';
import { AssignmentsService } from '../shared/assignments.service';

@Component({
  selector: 'app-assignments',
  imports: [
    MatDividerModule,
    MatListModule,
    MatButtonModule,
    CommonModule,
    RouterLink,
    MatTableModule,
    MatPaginatorModule
  ],
  templateUrl: './assignments.html',
  styleUrl: './assignments.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Assignments implements OnInit {

  titre = 'Liste des Assignments';
  ajoutActive = signal(true);

  // PAGINATION
  page: number = 1;
  limit: number = 10;
  totalDocs: number = 0;
  totalPages: number = 0;
  pagingCounter: number = 1;
  hasPrevPage: boolean = false;
  hasNextPage: boolean = false;
  prevPage: number = 1;
  nextPage: number = 1;

  // 🔥 TABLE COLONNES (MIS À JOUR)
  displayedColumns: string[] = [
    'assignment-nom',
    'assignment-dateDeRendu',
    'assignment-matiere',
    'assignment-prof',
    'assignment-rendu',
    'assignment-actions'
  ];

  // DATA
  assignments = signal<Assignment[]>([]);

  // 🔥 LISTE DES PROFS (STATIQUE)
getProfByName(nom: string) {
  const map: any = {
    "Sapphire Dunbavin": { nom: "Dupont Jean", photo: "prof1.jpg" },
    "Shea Jerrems": { nom: "Kouassi Marie", photo: "prof2.jpg" },
    "Dory Loade": { nom: "Traoré Issa", photo: "prof3.jpg" },
    "Briggs Becconsall": { nom: "Konan Paul", photo: "prof4.jpg" },
    "Rafaela Houseman": { nom: "Yao Aminata", photo: "prof5.jpg" },
    "Shannah Board": { nom: "Bamba Moussa", photo: "prof6.jpg" },
    "Jorge Huitt": { nom: "N'Guessan Claire", photo: "prof7.jpg" },
    "Vernon Searle": { nom: "Ouattara Ibrahim", photo: "prof8.jpg" },
    "Geno Hallad": { nom: "Coulibaly Fatou", photo: "prof9.jpg" },
    "Brittaney Gresty": { nom: "Koffi Eric", photo: "prof10.jpg" }
  };

  return map[nom] || { nom: "Prof inconnu", photo: "prof1.jpg" };
}

  constructor(
    private assignmentsService: AssignmentsService,
    private router: Router
  ) {}

  // INIT
  ngOnInit(): void {
    console.log('ngOnInit appelé !!!');
    this.getAssignments();
  }

  // GET DATA
  getAssignments() {
    this.assignmentsService.getAssignmentsPagine(this.page, this.limit)
      .subscribe((data) => {
        this.totalDocs = data.totalDocs;
        this.totalPages = data.totalPages;
        this.pagingCounter = data.pagingCounter;
        this.hasPrevPage = data.hasPrevPage;
        this.hasNextPage = data.hasNextPage;
        this.prevPage = data.prevPage;
        this.nextPage = data.nextPage;

        this.assignments.set(data.docs);
      });
  }

  // NAVIGATION TABLE
  onRowClick(row: any) {
    console.log("Row clicked : ", row);
    this.router.navigate(['/assignments', row._id]);
  }

  // 🔥 EDIT
  onEdit(assignment: any) {
    console.log("Edit :", assignment);
    this.router.navigate(['/assignments', assignment._id, 'edit']);
  }

  // 🔥 DELETE
  onDelete(assignment: any) {
    console.log("Delete :", assignment);

    if (confirm("Supprimer cet assignment ?")) {
      this.assignmentsService.deleteAssignment(assignment._id)
        .subscribe(() => {
          this.getAssignments(); // refresh
        });
    }
  }

  // PAGINATION
  premierePage() {
    this.page = 1;
    this.getAssignments();
  }

  dernierePage() {
    this.page = this.totalPages;
    this.getAssignments();
  }

  pageSuivante() {
    if (this.hasNextPage) {
      this.page = this.nextPage;
      this.getAssignments();
    }
  }

  pagePrecedente() {
    if (this.hasPrevPage) {
      this.page = this.prevPage;
      this.getAssignments();
    }
  }

  changeNbAssignmentsParPage(nb: string) {
    this.limit = parseInt(nb);
    this.getAssignments();
  }

  pageChange(event: any) {
    console.log("Page changed : ", event);
    this.limit = event.pageSize;
    this.page = event.pageIndex + 1;
    this.getAssignments();
  }
}