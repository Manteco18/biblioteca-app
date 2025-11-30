import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Libros } from './pages/libros/libros';
import { LibrosList } from './pages/libros-list/libros-list';
import { Usuarios } from './pages/usuarios/usuarios';
import { Prestamos } from './pages/prestamos/prestamos';
import { PrestamosList } from './pages/prestamos-list/prestamos-list'; //no funciona
import { UsuariosList } from './pages/usuarios-list/usuarios-list';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'libros', component: Libros },
  { path: 'libros-list', component: LibrosList },
  { path: 'usuarios', component: Usuarios },
  { path: 'usuarios-list', component: UsuariosList },
  { path: 'prestamos', component: Prestamos },
  { path: 'prestamos-list', component: PrestamosList },
  { path: '**', redirectTo: '' }
];
