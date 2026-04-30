
import { Injectable } from '@angular/core';
import { forkJoin, Observable, of } from 'rxjs';
import { Assignment } from '../assignments/assignment.model';
import { LoggingService } from './logging.service';
import { HttpClient } from '@angular/common/http';
import bdInitialAssignments from './data';
import { APP_ENV } from './app-env';

@Injectable({
  providedIn: 'root',
})
export class AssignmentsService {
  constructor(
    private loggingService: LoggingService,
    private http: HttpClient,
  ) {}

  assignments: Assignment[] = [];

  URI_BACKEND = APP_ENV.assignmentsApiUrl;

  getAssignments(): Observable<Assignment[]> {
    return this.http.get<Assignment[]>(this.URI_BACKEND);
  }

  getAssignmentsPagine(page: number, limit: number): Observable<any> {
    return this.http.get<Assignment[]>(
      `${this.URI_BACKEND}?page=${page}&limit=${limit}`
    );
  }

  getAssignment(id: number): Observable<Assignment | undefined> {
    return this.http.get<Assignment>(this.URI_BACKEND + '/' + id);
  }

  addAssignment(assignment: Assignment): Observable<any> {
    this.assignments.push(assignment);
    this.loggingService.log(assignment.nom, 'ajouté');
    return this.http.post<any>(this.URI_BACKEND, assignment);
  }

  updateAssignment(assignment: Assignment): Observable<any> {
    this.loggingService.log(assignment.nom, 'mis à jour');
    return this.http.put<any>(this.URI_BACKEND, assignment);
  }

  deleteAssignment(assignment: Assignment): Observable<any> {
    this.loggingService.log(assignment.nom, 'supprimé');
    return this.http.delete<any>(
      this.URI_BACKEND + '/' + assignment._id
    );
  }

  // =============================
  // CORRECTION ICI ✅
  // =============================
  peuplerBD() {
    bdInitialAssignments.forEach((a) => {
      const assignment: Assignment = {
        _id: '',
        nom: a.nom,
        dateDeRendu: new Date(a.dateDeRendu),
        rendu: a.rendu
      };

      this.addAssignment(assignment).subscribe((reponse) => {
        console.log(reponse.message);
      });
    });
  }

  // =============================
  // CORRECTION ICI AUSSI ✅
  // =============================
  peuplerBDAsynchrone(): Observable<any> {
    let appelsVersAddAssignment: Observable<any>[] = [];

    bdInitialAssignments.forEach((a) => {
      const nouvelAssignment: Assignment = {
        _id: '',
        nom: a.nom,
        dateDeRendu: new Date(a.dateDeRendu),
        rendu: a.rendu
      };

      appelsVersAddAssignment.push(this.addAssignment(nouvelAssignment));
    });

    return forkJoin(appelsVersAddAssignment);
  }
}
