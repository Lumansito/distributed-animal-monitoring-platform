import type { Request, Response, NextFunction } from 'express';
import repository from '../modules/concentrador/concentrador.repository.js';


declare global {
    namespace Express {
        interface Request {
            concentradorId?: string;
        }
    }
}
export const apiKeyAuthMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        // Obtener el ApiKey del header (ej: "Authorization: ApiKey abc123")
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('ApiKey ')) {
            return res.status(401).json({ error: 'ApiKey no proporcionada' });
        }
        const apiKey = authHeader.replace('ApiKey ', '');
        // Buscar el concentrador con ese ApiKey
        const concentrador = await repository.findByApiKey(apiKey);
        if (!concentrador) {
            return res.status(401).json({ error: 'ApiKey inválida' });
        }
        // Adjuntar el ID del concentrador al request para usarlo después
        req.concentradorId = concentrador.id;
        next();
    } catch (error) {
        return res.status(500).json({ error: 'Error de autenticación' });
    }
};