import { Router } from 'express';
import controller from './concentrador.controller.js';

const router = Router();

router.get('/', controller.getAll);

export default router;
