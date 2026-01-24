import { type Request, type Response } from 'express';
import service from './lectura.service.js';

const createLectura = async (req: Request, res: Response) => {
  try {
    const dto = req.body;
    dto.concentradorId = req.concentradorId;
    const created = await service.createLectura(dto);
    return res.status(201).json(created);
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
