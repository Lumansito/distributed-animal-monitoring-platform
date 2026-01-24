import prisma from "@/config/prismaClient.js";
import type { CreateAnimalDTO } from "./dtos/animalCreateDto.js";

const createAnimal = async (data: CreateAnimalDTO) => {
  return prisma.animal.create({ data: data });
};

const getAllAnimals = async () => {
  return prisma.animal.findMany();
};

export default {
  createAnimal,
  getAllAnimals,
};
