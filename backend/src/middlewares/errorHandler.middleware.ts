import type { Request, Response, NextFunction } from 'express';
import { BusinessError } from '../errors/BusinessError.js';
export const errorHandler = (
    err: Error,
    _req: Request,
    res: Response,
    _next: NextFunction
) => {
    const isDev = process.env.NODE_ENV === 'dev' || process.env.NODE_ENV === 'development';

    if (err instanceof BusinessError) {
        return res.status(err.statusCode).json({
            error: err.name,
            message: err.message,
            ...(isDev && { stack: err.stack })
        });
    }

    res.status(500).json({
        message: 'Internal Server Error',
        ...(isDev && {
            originalMessage: err.message,
            stack: err.stack
        })
    });
};