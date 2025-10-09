import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { AutorCadastroRequest } from '../../../models/autores.dto';
import { autorService } from '../../../service/autor.service';
import {  Router } from '@angular/router';
import { Select } from "primeng/select";

interface Nacionalidade {
  nome: string;
}


@Component({
  selector: 'app-create',
  imports: [FormsModule, ButtonModule, InputTextModule, DatePicker, Select],
  templateUrl: './create.html',
  styleUrl: './create.scss'
})
export class autorCreate {

  form: AutorCadastroRequest;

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

  constructor(
     private autorService: autorService,
     private router: Router
  ){
    this.form = {
      nome: "",
      nacionalidade: "",
      datanascimento: ""
    };
  }

  salvar(){
  this.autorService.create(this.form).subscribe({
    next: autores => this.router.navigate(["/autores"]),
    error: erro =>{
      alert("Não foi possivel cadastrar a autor");
      console.error(erro);
    }
  })
  }




}
