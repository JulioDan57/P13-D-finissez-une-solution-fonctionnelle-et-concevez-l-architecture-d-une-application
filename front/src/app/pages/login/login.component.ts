import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(
    private http: HttpClient,
    private router: Router,
    private authService: AuthService
  ) {}

  login() {

    this.http.post<any>(
      'http://localhost:8080/api/auth/login',
      {
        email: this.email,
        password: this.password
      }
    ).subscribe({

      next: (res) => {

        const token = res.token;
        this.authService.saveToken(token);

        const role = this.authService.getRole();

        if (role === 'ROLE_SUPPORT') {
          this.router.navigate(['/chat-support']);

        } else if (role === 'ROLE_USER') {
          this.router.navigate(['/chat-user']);

        } else {
          alert('Accès refusé : rôle utilisateur non autorisé');
          this.authService.logout(); 
        }
      },

      error: (err) => {

        console.error(err);

        alert('Email ou mot de passe incorrect');
      }
    });
  }
}