import { type Request, type Response } from 'express';
import service from './concentrador.service.js';


const getAll = async (_req: Request, res: Response) => {
  try {
    const list = await service.getAll();
    return res.status(200).json(list);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
};

export default {
  getAll,
};
