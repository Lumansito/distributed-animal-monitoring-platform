import { Router } from 'express';
import { apiKeyAuthMiddleware } from '../../middlewares/apiKeyAuth.middleware.js';
import controller from './lectura.controller.js';

const router = Router();

router.post('/', apiKeyAuthMiddleware, controller.createLectura);
router.get('/', controller.getAllLecturas);

export default router;
