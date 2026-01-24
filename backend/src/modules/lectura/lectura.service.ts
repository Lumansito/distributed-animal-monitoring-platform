import repository from "./lectura.repository.js";
import { type CreateLecturaDTO } from "./dtos/lecturaCreateDto.js";

const createLectura = async (dto: CreateLecturaDTO) => {
  if (!dto.nodoId) throw new Error("nodoId is required");
  const asignacion = await repository.getActiveAsignacionByNodoId(dto.nodoId);

  if (!asignacion) throw new Error("No asignacion found for the given nodoId");
  dto.asignacionId = asignacion.id;

  if (dto.contenido === undefined) throw new Error("contenido is required");
  dto.asignacionId = asignacion.id;

  return repository.createLectura(dto);
};

const getAllLecturas = async () => {
  return repository.getAllLecturas();
};

export default {
  createLectura,
  getAllLecturas,
};
