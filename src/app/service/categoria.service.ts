import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { categoriaResponse } from '../models/categoria.dto';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {
  url = "https://api.franciscosensaulas.com/api/v1/biblioteca/categorias"

  constructor(private httpclient: HttpClient) {
  }

  getAll(): Observable<categoriaResponse[]> {
    return this.httpclient.get<categoriaResponse[]>(this.url)
  }
}
