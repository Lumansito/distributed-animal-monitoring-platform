export interface contenidoLectura {
  temperatura: number;
  humedad: number;
  nivelAgua: number;
  estadoComida: string;
}

export interface lectura {
  id: string;
  asignacionId: string;
  fechaHoraLectura: Date;
  contenido: contenidoLectura;
}
