import { Routes } from '@angular/router';
import { categoriaList } from './pages/categorias/list/list';
import { CategoriaCreate } from './pages/categorias/create/create';
import { CategoriaEdit } from './pages/categorias/edit/edit';

export const routes: Routes = [
    {path: "categorias", component: categoriaList},
    {path: "categorias/cadastrar", component: CategoriaCreate},
    {path:"categorias/editar/:id", component: CategoriaEdit},
];
