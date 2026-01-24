import prisma from "@/config/prismaClient.js";

const createNodo = async (data: any) => {
  return prisma.nodo.create({ data: data });
};

const getAllNodos = async () => {
  return prisma.nodo.findMany();
};

export default {
  createNodo,
  getAllNodos,
};
