import { Component } from '@angular/core';
import { AutorResponse } from '../../../models/autores.dto';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { autorService } from '../../../service/autor.service';

@Component({
  selector: 'app-list',
  imports: [ButtonModule, TableModule, CommonModule, RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class AutorList {
  autores: AutorResponse[] = [];

  constructor(private autorservice: autorService) { }

  ngOnInit() {
    this.carregarAutores()
  }
  private carregarAutores() {
    this.autorservice.getAll().subscribe({
      next: autores => this.autores = autores,
      error: erro => {
        alert("Não foi póssivel recarregar os autores");
        console.error("Ocorreu erro ao carregar categoria: " + erro)

      }
    });
  }

  apagar(id: number) {
  this.autorservice.delete(id).subscribe({
    next: sucesso => this.carregarAutores(),
    error: erro => { 
      alert("Não possivel apagar autor");
      console.error("Ocorreu um erro ao apagar autor: " + erro)
    }
  })
  }


}
