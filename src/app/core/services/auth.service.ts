import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private http = inject(HttpClient);
  private api = environment.apiUrl;

  // OPTIONAL (modern Angular)
  isAuthenticated = signal<boolean>(!!localStorage.getItem('token'));

  login(payload: { email: string; password: string }) {
    return this.http.post<any>(`${this.api}/login`, payload)
      .pipe(
        tap(res => {
          localStorage.setItem('token', res.data.token);
          localStorage.setItem('user', JSON.stringify(res.data.user));
          this.isAuthenticated.set(true);
        })
      );
  }

  logout() {
    // OPTIONAL: call backend logout
    // this.http.post(`${this.api}/logout`, {}).subscribe();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.isAuthenticated.set(false);
  }

  isLoggedIn() {
    return this.isAuthenticated();
  }
}
