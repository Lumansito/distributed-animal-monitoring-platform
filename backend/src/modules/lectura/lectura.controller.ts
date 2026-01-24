import { type Request, type Response } from 'express';
import service from './lectura.service.js';
import { type CreateLecturaDTO } from './dtos/lecturaCreateDto.js';

const createLectura = async (req: Request, res: Response) => {
  const dto: CreateLecturaDTO[] = req.body;
  dto.forEach((lectura) => {
    lectura.concentradorId = req.concentradorId!;
  });
  await service.createLecturas(dto);
  return res.status(201).json({ message: 'Lecturas created successfully' });
};

const getAllLecturas = async (_req: Request, res: Response) => {
  const list = await service.getAllLecturas();
  return res.status(200).json(list);
};

export default {
  createLectura,
  getAllLecturas,
};
