import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  templateUrl: './usuarios.html',
  styleUrls: ['./usuarios.scss']
})
export class Usuarios {

  model = {
    nombre: '',
    email: '',
    telefono: ''
  };

  private apiURL = "http://localhost:3000/saveUsuario";

  constructor(private http: HttpClient) {}

  onSubmit(form: any) {
    if (form.invalid) {
      alert("Por favor, complete todos los campos requeridos.");
      return;
    }

    this.http.post(this.apiURL, this.model).subscribe({
      next: (response) => {
        console.log("Respuesta del servidor:", response);
        alert("Usuario guardado exitosamente.");
        form.resetForm();
      },
      error: (error) => {
        console.log("Error al guardar el usuario:", error);
        alert("Hubo un error al guardar el usuario. Por favor, inténtelo de nuevo.");
      }
    });
  }
}
