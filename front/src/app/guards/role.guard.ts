import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {

    const token = localStorage.getItem('token');

    if (!token) {
      this.router.navigate(['/login']);
      return false;
    }

    try {
      const payload: any = jwtDecode(token);

      const userRole = payload.role || payload.roles?.[0];

      const allowedRoles = route.data['roles'] as string[];

      if (allowedRoles.includes(userRole)) {
        return true;
      }

      this.router.navigate(['/login']);
      return false;

    } catch (e) {
      this.router.navigate(['/login']);
      return false;
    }
  }
}