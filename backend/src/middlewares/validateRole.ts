// Este archivo restringe el acceso a las rutas segun el rol del usuario autenticado.

import { Request, Response, NextFunction } from "express";

export const validateRole = (role: string) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    const userRole = req.user?.role;

    if (userRole !== role) {
      // Si el rol del usuario autenticado no coincide con el rol requerido, se devuelve un error 403 Forbidden.
      return _res.status(403).json({
        ok: false,
        message: "Prohibido: permisos denegados para el rol del usuario",
      });
    }

    next();
  };
};
