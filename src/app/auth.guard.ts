// auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    const rol = localStorage.getItem('rol');

    // Verificar si el rol es 'ROLE_INVITADO'
    if (rol === 'ROLE_ADMIN') {
      return true;
    }

    // Si no es 'admin', redirigir al login
    this.router.navigate(['/dashboard']);
    return false;
  }
}
