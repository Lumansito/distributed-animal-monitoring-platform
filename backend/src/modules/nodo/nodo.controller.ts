import { type Request, type Response } from "express";
import service from "./nodo.service.js";

const createNodo = async (req: Request, res: Response) => {
  try {
    const dto = req.body;
    const created = await service.createNodo(dto);
    return res.status(201).json(created);
  } catch (err: any) {
    return res.status(400).json({ error: err.message || "Invalid request" });
  }
};

const getAllNodos = async (req: Request, res: Response) => {
  try {
    const list = await service.getAllNodos();
    return res.status(200).json(list);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Server error" });
  }
};

export default {
  createNodo,
  getAllNodos,
};
