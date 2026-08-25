// Este archivo comprueba que el usuario haya verificado su correo electronico.

import { Request, Response, NextFunction } from "express";

export const validateVerified = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const isVerified = req.user?.isVerified ?? true;

  if (!isVerified) {
    return _res.status(403).json({
      ok: false,
      message: "El usuario no está correctamente verificado",
    });
  }

  next();
};
