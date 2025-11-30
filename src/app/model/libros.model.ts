interface Libros {
  id_libro: number;
  titulo: string;
  autor?: string;
  anio_publicacion?: number;
  categoria?: string;
  cantidad_disponible: number;
}

interface Usuario {
  id_usuario: number;
  nombre: string;
  email?: string;
  telefono?: string;
}

interface Prestamo {
  id_prestamo: number;
  id_usuario: number;
  id_libro: number;
  fecha_prestamo: string;
  fecha_devolucion?: string;
  estado: string;
}
