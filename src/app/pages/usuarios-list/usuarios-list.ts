import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';


@Component({
  selector: 'app-usuarios-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './usuarios-list.html',
  styleUrl: './usuarios-list.scss',
})
export class UsuariosList implements OnInit {

  usuarios = signal<Usuario[]>([]);
  cargando = signal<boolean>(true);

  private apiURL = "http://localhost:3000/getUsuarios";

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadUsuarios();
  }

  private loadUsuarios() {
    this.cargando.set(true);

    this.http.get<Usuario[]>(this.apiURL).subscribe({
      next: (data) => {
        this.usuarios.set(data || []);
        this.cargando.set(false);
      },
      error: (error) => {
        console.error("Error al cargar los usuarios:", error);
        this.usuarios.set([]);
        this.cargando.set(false);
      }
    });
  }
}
