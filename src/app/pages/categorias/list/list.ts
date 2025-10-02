import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { categoriaResponse } from '../../../models/categoria.dto';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { CategoriaService } from '../../../service/categoria.service';

@Component({
  selector: 'categoria-list',
  imports: [ButtonModule, TableModule, CommonModule],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class categoriaList {
  categorias: categoriaResponse[] = [];

  constructor(private categoriaService: CategoriaService) {

  }

  ngOnInit() {

    this.categoriaService.getAll().subscribe({
      next: categorias => this.categorias = categorias,
      error: erro => alert("não foi possivel carregar as categorias")

    })
  }
}
