import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { CategoriaCadastroRequest } from '../../../models/categoria.dto';
import { Button } from "primeng/button";
import { CategoriaService } from '../../../service/categoria.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create',
  imports: [FormsModule, InputTextModule, Button],
  templateUrl: './create.html',
  styleUrl: './create.scss'
})
export class CategoriaCreate {
  form: CategoriaCadastroRequest;

  constructor(private categoriaservice: CategoriaService, 
    private router: Router,
  ) {
    this.form = {
      nome: ""
    };
  }

  salvar() {
    this.categoriaservice.create(this.form).subscribe({
      next: resposta => this.router.navigate(["/categorias"]),
      error: erro => {
        alert("não foi possivel cadastrar a categoria");
        console.error(erro);
      }
    })
  }



}
