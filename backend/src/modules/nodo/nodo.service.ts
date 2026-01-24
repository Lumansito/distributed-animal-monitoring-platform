import repository from "./nodo.repository.js";
import type { NodoCreateDto } from "./dtos/nodoCreateDto.js";

const createNodo = async (dto: NodoCreateDto) => {
  dto.creadoEn = new Date();
  dto.actualizadoEn = new Date();
  dto.estado = "activo";
  return repository.createNodo(dto);
};

const getAllNodos = async () => {
  return repository.getAllNodos();
};

export default {
  createNodo,
  getAllNodos,
};
