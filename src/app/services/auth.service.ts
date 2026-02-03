import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {tap} from 'rxjs/operators';

import {environment} from 'src/environments/environment';
import {RolDto} from "../dto/RolDto";


@Injectable({
  providedIn: 'root'
})
export class AuthService {

   private apiUrl = environment.apiUrl + '/v1/auth';

  constructor(private http: HttpClient) {
  }

  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/signin`, {username, password})
      .pipe(
        tap(response => {
          if (response.access_token) {
            localStorage.setItem('token', response.access_token);
            localStorage.setItem('token_expiration', response.expires_in);
            const roles: RolDto[] = response.rol;
            if (roles.length === 1) {
              if (roles[0].nombre === "ROLE_ADMIN") {
                localStorage.setItem('rol', roles[0].nombre);
              } else {
                localStorage.setItem('rol', 'invitado');
              }
            } else {
              const admin = roles.find(rol => rol.nombre === "ROLE_ADMIN");
              if (admin?.nombre === "ROLE_ADMIN") {
                localStorage.setItem('rol', roles[0].nombre);
              } else {
                localStorage.setItem('rol', 'invitado');
              }

            }
          }
        })
      );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('token_expiration');
    localStorage.removeItem('rol');
  }

  getToken() {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    const token = localStorage.getItem('token');
    const expiration = localStorage.getItem('token_expiration');

    if (token && expiration) {
      return new Date() < new Date(expiration);
    }
    return false;
  }
}
