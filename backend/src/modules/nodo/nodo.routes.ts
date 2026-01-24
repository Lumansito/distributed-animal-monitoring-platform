import { Router } from "express";
import controller from "./nodo.controller.js";

const router = Router();

router.post("/", controller.createNodo);
router.get("/", controller.getAllNodos);

export default router;
