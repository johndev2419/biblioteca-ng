import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { AutorEditarRequest } from '../../../models/autores.dto';
import { ActivatedRoute, Router } from '@angular/router';
import { autorService } from '../../../service/autor.service';


interface Nacionalidade {
  nome: string;
}

@Component({
  selector: 'app-edit',
  imports: [FormsModule,
    ButtonModule,
    InputTextModule,
    DatePickerModule,
    SelectModule
  ],
  templateUrl: './edit.html',
  styleUrl: './edit.scss'
})
export class autorEdit {

  form: AutorEditarRequest

  id: number;

  nacionalidades: Nacionalidade[] = [
    { nome: "Argentino" },
    { nome: "Boliviano" },
    { nome: "Brasileiro" },
    { nome: "Chileno" },
    { nome: "Colombiano" },
    { nome: "Equatoriano" },
    { nome: "Guyanês" },
    { nome: "Paraguaio" },
    { nome: "Peruano" },
    { nome: "Surinamês" },
    { nome: "Uruguaio" },
    { nome: "Venezuelano" }
  ];
  carregarAutor: any;

  constructor(
    private activatedRoute: ActivatedRoute,
    private autorService: autorService,
    private router: Router

  ) {
    this.id = parseInt(this.activatedRoute.snapshot.paramMap.get("id")!.toString());

    this.form = {
      nome: "",
      nacionalidade: "",
      datanascimento: ""
    }
    this.carregarAutores()
  }


  private carregarAutores() {
    this.autorService.getById(this.id).subscribe({
      next: autor => {
        this.form.nome = autor.nome
        this.form.nacionalidade = autor.nacionalidade
        this.form.datanascimento = new Date(autor.datanascimento).toLocaleDateString(`pt-BR`)
      },

      error: erro => {
        console.error(erro);
        alert("Não foi possivel editar")
      }
    })
  }


  editar() {
   
  this.autorService.update(this.id, this.form).subscribe({
      next: resposta => this.router.navigate(["/autores"]),
      error: erro => {
        console.error(erro);
        alert("Não foi possível atualizar a autor")
      }
    })
  
}

}




  

