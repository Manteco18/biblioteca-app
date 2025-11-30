import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prestamos',
  standalone: true,
  imports: [FormsModule, HttpClientModule, CommonModule],
  templateUrl: './prestamos.html',
  styleUrls: ['./prestamos.scss']
})
export class Prestamos implements OnInit {

  usuarios: any[] = [];
  libros: any[] = [];

  model = {
    id_usuario: null,
    id_libro: null,
    fecha_prestamo: '',
    fecha_devolucion: ''
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getUsuarios();
    this.getLibros();
  }

  getUsuarios() {
    this.http.get<any[]>("http://localhost:3000/getUsuarios").subscribe({
      next: (data) => {
        this.usuarios = data;
        console.log("Usuarios cargados:", data);
      },
      error: (err) => console.error("Error al obtener usuarios:", err)
    });
  }

  getLibros() {
    this.http.get<any[]>("http://localhost:3000/getLibros").subscribe({
      next: (data) => {
        this.libros = data;
        console.log("Libros cargados:", data);
      },
      error: (err) => console.error("Error al obtener libros:", err)
    });
  }

  onSubmit(form: any) {
    if (form.invalid) {
      alert("Complete todos los campos.");
      return;
    }

    this.http.post("http://localhost:3000/savePrestamo", this.model).subscribe({
      next: () => {
        alert("Préstamo registrado con éxito.");
        form.resetForm();
      },
      error: () => alert("Hubo un error al registrar el préstamo.")
    });
  }
}
