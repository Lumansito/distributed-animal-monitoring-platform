import lecturaRepository from "./lectura.repository.js";
import asignacionRepository from "../asignacion/asignacion.repository.js";
import { type CreateLecturaDTO } from "./dtos/lecturaCreateDto.js";

const createLecturas = async (dtos: CreateLecturaDTO[]) => {
  dtos.forEach(async (dto) => {
    if (!dto.nodoId) throw new Error("nodoId is required");
    const asignacion = await asignacionRepository.getActiveAsignacionByNodoId(dto.nodoId);

    if (!asignacion) throw new Error("No asignacion found for the given nodoId");
    dto.asignacionId = asignacion.id;

    if (dto.contenido === undefined) throw new Error("contenido is required");
    dto.asignacionId = asignacion.id;

    await lecturaRepository.createLectura(dto);
  });
};

const getAllLecturas = async () => {
  return lecturaRepository.getAllLecturas();
};

export default {
  createLecturas,
  getAllLecturas,
};
