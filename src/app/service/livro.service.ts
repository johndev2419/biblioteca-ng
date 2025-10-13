import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AutorResponse, AutorCadastroRequest, AutorEditarRequest } from '../models/autores.dto';
import { LivroCadastroRequest } from '../models/livro.dto';

@Injectable({
  providedIn: 'root'
})
export class LivroService {
  
  url =  "https://api.franciscosensaulas.com/api/v1/biblioteca/Livros"

  constructor(private httpclient: HttpClient){}

 

  create(form: LivroCadastroRequest): Observable<void>{
    return this.httpclient.post<void>(this.url,form);
  }

//   delete(id: number): Observable<void>{
//     const urlApagar = `${this.url}/${id}`;
//     return this.httpclient.delete<void>(urlApagar);
//   }

//   getById(id: number): Observable<AutorResponse> {
//     const urlConsultarPorId = `${this.url}/${id}`;
//     return this.httpclient.get<AutorResponse>(urlConsultarPorId);
//   }

//   update(id: number, form: AutorEditarRequest): Observable<void> {
//     const urlAtualizar = `${this.url}/${id}`;

//     return this.httpclient.put<void>(urlAtualizar,form);
//   }



}


