import { Router } from 'express';
import controller from './lectura.controller.js';

const router = Router();

router.post('/', controller.createLectura);
router.get('/', controller.getAllLecturas);

export default router;
