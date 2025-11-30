import { Component, OnInit, signal } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prestamos-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './prestamos-list.html',
  styleUrls: ['./prestamos-list.scss'],
})
export class PrestamosList implements OnInit {

  prestamos = signal<any[]>([]);
  cargando = signal<boolean>(true);

  private apiURL = "http://localhost:3000/getPrestamos";

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadPrestamos();
  }

  private loadPrestamos() {
    this.cargando.set(true);

    this.http.get<any[]>(this.apiURL).subscribe({
      next: (data) => {
        this.prestamos.set(data || []);
        this.cargando.set(false);
      },
      error: (error) => {
        console.error("Error al cargar prestámos:", error);
        this.prestamos.set([]);
        this.cargando.set(false);
      }
    });
  }

}
