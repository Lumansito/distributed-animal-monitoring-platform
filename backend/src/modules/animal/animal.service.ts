import repository from "./animal.repository.js";
import { type CreateAnimalDTO } from "./dtos/animalCreateDto.js";

const createAnimal = async (dto: CreateAnimalDTO) => {
  dto.creadoEn = new Date();
  dto.actualizadoEn = new Date();
  return repository.createAnimal(dto);
};

const getAllAnimals = async () => {
  return repository.getAllAnimals();
};

export default {
  createAnimal,
  getAllAnimals,
};
