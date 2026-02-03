import {Injectable} from '@angular/core';
import {Observable} from "rxjs";
import {InversionistaDto} from "../dto/InversionistaDto";
import {HttpClient, HttpHeaders, HttpParams} from "@angular/common/http";
import {environment} from "../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class DatosServiceService {

  constructor(private http: HttpClient) {
  }

  //apiUrl = "https://localhost:8085/api";
  apiUrl = "https://sixstarlegal.com.ec:8085/api";
  //apiUrl = environment.apiUrl
  apiUrl2 = this.apiUrl + "/download";

  getInversionista(page: number, pageSize: number, filtro = ''): Observable<InversionistaDto[]> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', pageSize.toString())
      .set('filtro', filtro)
    return this.http.get<InversionistaDto[]>(`${this.apiUrl}/inversionistas`, {params});
  }

  downloadExcel(fileName: string, fInicia: string, fFin: string): Observable<Blob> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    const body = {
      fileName,
      inicio: fInicia,
      fin: fFin
    };

    return this.http.post<Blob>(`${this.apiUrl2}`, body, {
      headers: headers,
      responseType: 'blob' as 'json'
    });
  }

}
