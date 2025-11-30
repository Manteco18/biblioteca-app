import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [FormsModule,  HttpClientModule],
  templateUrl: './libros.html',
  styleUrls: ['./libros.scss']
})
export class Libros {

  model = {
    titulo: '',
    autor: '',
    anio_publicacion: 0,
    categoria: '',
    cantidad_disponible: 0
  }

  private apiURL = "http://localhost:3000/saveLibro";

  constructor(private http: HttpClient) {

  }

  onSubmit(form: any) {
    if (form.invalid) {
      alert("Por favor, complete todos los campos obligatorios.");
      return;
    }

    this.http.post(this.apiURL, this.model).subscribe({
      next: (response) => {
        console.log("Respuesta del servidor:", response);
        alert("Libro guardado exitosamente.");
        form.resetForm();
      },
      error: (error) => {
        console.log("Error al guardar el libro:", error);
        alert("Hubo un error al guardar el libro. Por favor, inténtelo de nuevo.");
      }
    });
  }
}
