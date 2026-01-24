import lecturaRepository from "./lectura.repository.js";
import asignacionRepository from "../asignacion/asignacion.repository.js";
import { type CreateLecturaDTO } from "./dtos/lecturaCreateDto.js";
import { BusinessError } from "../../errors/BusinessError.js";

const createLecturas = async (dtos: CreateLecturaDTO[]) => {
  for (const dto of dtos) {
    console.log(dto);
    if (!dto.nodoId) throw new BusinessError("nodoId is required");

    const asignacion = await asignacionRepository.getActiveAsignacionByNodoId(dto.nodoId);
    if (!asignacion) throw new BusinessError("No asignacion found for the given nodoId");

    if (dto.contenido === undefined) throw new BusinessError("contenido is required");

    dto.asignacionId = asignacion.id;
    await lecturaRepository.createLectura(dto);
  }
};

const getAllLecturas = async () => {
  return lecturaRepository.getAllLecturas();
};

export default {
  createLecturas,
  getAllLecturas,
};
