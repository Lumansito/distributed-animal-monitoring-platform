import { axiosInstance } from "./axiosInstance.js";

export interface Lectura {
  id?: number;
  asignacionId?: number;
  contenido?: unknown;
  fechaHoraLectura?: string;
  [key: string]: any;
}

/**
 * Obtener todas las lecturas del backend.
 * Devuelve la lista tal como la responde el backend (array de objetos).
 */
export const getAllLecturas = async (): Promise<Lectura[]> => {
  const res = await axiosInstance.get("/lecturas");
  return res.data;
};

export default { getAllLecturas };
