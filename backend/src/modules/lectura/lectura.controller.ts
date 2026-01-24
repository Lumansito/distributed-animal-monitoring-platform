import { type Request, type Response } from 'express';
import service from './lectura.service.js';
import { type CreateLecturaDTO } from './dtos/lecturaCreateDto.js';

const createLectura = async (req: Request, res: Response) => {
  try {
    const dto: CreateLecturaDTO[] = req.body;
    dto.forEach((lectura) => {
      lectura.concentradorId = req.concentradorId!;
    });
    await service.createLecturas(dto);
    return res.status(201).json({ message: 'Lecturas created successfully' });
  } catch (err: any) {
    return res.status(400).json({ error: err.message || 'Invalid request' });
  }
};

const getAllLecturas = async (_req: Request, res: Response) => {
  try {
    const list = await service.getAllLecturas();
    return res.status(200).json(list);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
};

export default {
  createLectura,
  getAllLecturas,
};
