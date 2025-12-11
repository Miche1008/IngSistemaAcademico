import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean | UrlTree {
  const expectedRoles = route.data['expectedRole'];
  const userRole = this.authService.getUserRole();

  if (!userRole) return this.router.parseUrl('/unauthorized');

  const roles = Array.isArray(expectedRoles) ? expectedRoles : [expectedRoles];
  if (roles.includes(userRole)) {
    return true;
  }
  return this.router.parseUrl('/unauthorized');
}
}
