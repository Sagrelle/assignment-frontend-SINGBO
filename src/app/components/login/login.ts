import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // IMPORTANT


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule , RouterModule], //  CRITIQUE
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  username = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.auth.logIn(this.username, this.password).subscribe({ 
      next: (res: any) => {
        localStorage.setItem('user', JSON.stringify(res.user)); 
        this.router.navigate(['/home']);
      },
      error: () => {
        this.error = "Identifiants incorrects";
      }
    });
  }
}