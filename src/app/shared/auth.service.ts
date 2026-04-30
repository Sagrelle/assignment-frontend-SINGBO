import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'https://assignment-backend-singbo.onrender.com/api/users';

  constructor(private http: HttpClient) {}

  logIn(username: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, {
      username,
      password
    });
  }

  register(username: string, password: string) {
  return this.http.post(`${this.apiUrl}/register`, {
    username,
    password
  });
}

  isLogged(): boolean {
    return localStorage.getItem('user') !== null;
  }

 // ✅ AJOUTE ÇA EN BAS
get loggedIn(): boolean {
  return localStorage.getItem('user') !== null;
}

  logout() {
    localStorage.removeItem('user');
  }
 
}