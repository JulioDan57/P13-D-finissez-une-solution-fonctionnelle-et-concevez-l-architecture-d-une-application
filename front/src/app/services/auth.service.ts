import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  saveToken(token: string): void {
    localStorage.setItem('token', token);
  }

  logout(): void {
    localStorage.removeItem('token');
  }

  getPayload(): any | null {

    const token = this.getToken();

    if (!token) {
      return null;
    }

    return jwtDecode(token);
  }

  getEmail(): string | null {

    const payload = this.getPayload();

    return payload?.sub || null;
  }

  getRole(): string | null {

    const payload = this.getPayload();

    return (
      payload?.role ||
      payload?.roles?.[0] ||
      payload?.authorities?.[0] ||
      null
    );
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}