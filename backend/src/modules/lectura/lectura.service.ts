

import repository from './lectura.repository.js';
import { type CreateLecturaDTO } from './dtos/lecturaCreateDto.js';

const createLectura = async (dto: CreateLecturaDTO) => {
  if (!dto.asignacionId) throw new Error('asignacionId is required');
  if (dto.contenido === undefined) throw new Error('contenido is required');

  return repository.createLectura(dto);
};

const getAllLecturas = async () => {
  return repository.getAllLecturas();
};

export default {
  createLectura,
  getAllLecturas,
};
