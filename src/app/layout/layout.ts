import { Component } from '@angular/core';
import { Router, RouterOutlet, RouterLink } from '@angular/router';
import { AuthService } from '../shared/auth.service';
import { AssignmentsService } from '../shared/assignments.service';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink ,MatToolbarModule,
    MatIconModule,
    MatSlideToggleModule,
    MatSidenavModule,
    MatButtonModule],
  templateUrl: './layout.html',
   styleUrl: './layout.css' // ✅ IMPORTANT
})


export class LayoutComponent {
  
titre = "Application de gestion des assignments !!!"; // 🔥 AJOUT

  constructor(
    public authService: AuthService,
    private router: Router,
    private assignmentsService: AssignmentsService
  ) {}

  toggleLogin() {
    if (this.authService.isLogged()) {
      this.authService.logout();
      this.router.navigate(['/login']);
    }
  }

  genererDonneesDeTest() {
    this.assignmentsService.peuplerBDAsynchrone()
      .subscribe(() => window.location.reload());
  }

  share() {
  if (navigator.share) {
    navigator.share({
      title: 'Application Assignments',
      text: 'Regarde cette application !',
      url: window.location.href
    });
  } else {
    navigator.clipboard.writeText(window.location.href);
    alert("Lien copié !");
  }
}
}

