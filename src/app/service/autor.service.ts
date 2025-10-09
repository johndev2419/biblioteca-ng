import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AutorCadastroRequest, AutorResponse } from '../models/autores.dto';

@Injectable({
  providedIn: 'root'
})
export class autorService {
  url =  "https://api.franciscosensaulas.com/api/v1/biblioteca/autores"

  constructor(private httpclient: HttpClient){}

  getAll(): Observable<AutorResponse[]> {
    return this.httpclient.get<AutorResponse[]>( this.url);
  }

  create(form: AutorCadastroRequest): Observable<void>{
    return this.httpclient.post<void>(this.url,form);
  }

  delete(id: number): Observable<void>{
    const urlApagar = `${this.url}/${id}`;
    return this.httpclient.delete<void>(urlApagar);
  }



}

