import { Routes } from '@angular/router';
import { categoriaList } from './pages/categorias/list/list';
import { CategoriaCreate } from './pages/categorias/create/create';
import { CategoriaEdit } from './pages/categorias/edit/edit';
import { AutorList } from './pages/autores/list/list';
import { autorCreate } from './pages/autores/create/create';
import { autorEdit } from './pages/autores/edit/edit';

export const routes: Routes = [
    {path: "categorias", component: categoriaList},
    {path: "categorias/cadastrar", component: CategoriaCreate},
    {path:"categorias/editar/:id", component: CategoriaEdit},
    {path: "autores", component: AutorList},
    {path: "autores/cadastrar", component: autorCreate},
    {path:"autores/editar/:id", component: autorEdit},


];
