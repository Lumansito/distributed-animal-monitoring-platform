import type { contenidoLectura } from "../../../types/index.js";
export interface CreateLecturaDTO {
  nodoId: string;
  asignacionId?: string;
  fechaHoraLectura?: string;
  contenido: contenidoLectura;
  concentradorId: string;
}
