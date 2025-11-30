import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-libros-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './libros-list.html',
  styleUrl: './libros-list.scss',
})
export class LibrosList implements OnInit {

  libros = signal<Libros[]>([]);
  cargando = signal<boolean>(true);

  private apiURL = "http://localhost:3000/getLibros";

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadLibros();
  }

  private loadLibros() {
    this.cargando.set(true);

    this.http.get<Libros[]>(this.apiURL).subscribe({
      next: (data) => {
        this.libros.set(data || []);
        this.cargando.set(false);
      },
      error: (error) => {
        console.error("Error al cargar los libros:", error);
        this.libros.set([]);
        this.cargando.set(false);
      }
    });
  }
}
