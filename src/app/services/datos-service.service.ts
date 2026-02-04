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

  apiUrl = environment.apiUrl

  uploadCsv(data: FormData) {
    return this.http.post(`${this.apiUrl}/archivo`, data);
  }

  processByDate(date: string) {
    return this.http.post<number>(`${this.apiUrl}/validate?date=${date}`, {});
  }
}
