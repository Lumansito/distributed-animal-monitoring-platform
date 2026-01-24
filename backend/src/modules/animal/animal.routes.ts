import { Router } from "express";
import controller from "./animal.controller.js";

const router = Router();

router.post("/", controller.createAnimal);
router.get("/", controller.getAllAnimals);

export default router;
