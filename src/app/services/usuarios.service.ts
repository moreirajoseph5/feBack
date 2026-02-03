import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {Observable} from "rxjs";
import {UsuariosDto} from "../dto/UsuariosDto";
import {PagedResponse} from "../dto/PagedResponse";
import {RolDto} from "../dto/RolDto";

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  //apiUrl = environment.apiUrl
  apiUrl = "https://sixstarlegal.com.ec:8085/api";

  //apiUrl = "https://localhost:8085/api";

  constructor(private http: HttpClient) {
  }

  obtenerUsuarios(page: number, size: number): Observable<PagedResponse<UsuariosDto>> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<PagedResponse<UsuariosDto>>(`${this.apiUrl}/usuarios`, {params});
  }

  crearUsuario(usuario: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/usuario`, usuario, {responseType: 'text' as 'json'});
  }

  updatePass(pass: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/new_password`, pass, {responseType: 'text' as 'json'});
  }

  getRoles(): Observable<Array<RolDto>> {
    return this.http.get<Array<RolDto>>(`${this.apiUrl}/rol`);
  }
}
