import { Router } from 'express';
import { apiKeyAuthMiddleware } from '../../middlewares/apiKeyAuth.middleware.js';
import controller from './lectura.controller.js';

const router = Router();

/**
 * @swagger
 * /lecturas:
 *   post:
 *     summary: Crear lecturas
 *     security:
 *       - ApiKeyAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             items:
 *               type: object
 *               properties:
 *                 nodoId:
 *                   type: string
 *                 contenido:
 *                   type: object
 *     responses:
 *       201:
 *         description: Lecturas creadas exitosamente
 *       401:
 *         description: ApiKey inválida
 */
router.post('/', apiKeyAuthMiddleware, controller.createLectura);
router.get('/', controller.getAllLecturas);

export default router;