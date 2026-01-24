import prisma from "@/config/prismaClient.js";
import { type CreateLecturaDTO } from "./dtos/lecturaCreateDto.js";

const createLectura = async (data: CreateLecturaDTO) => {
  const payload: any = {
    asignacionId: data.asignacionId,
    contenido: data.contenido,
    concentradorId: data.concentradorId,
  };

  if (data.fechaHoraLectura) {
    payload.fechaHoraLectura = new Date(data.fechaHoraLectura);
  }

  return prisma.lectura.create({ data: payload });
};

const getAllLecturas = async () => {
  return prisma.lectura.findMany({ orderBy: { fechaHoraLectura: "desc" } });
};

export default {
  createLectura,
  getAllLecturas,
};
