// Este archivo recoge y devuelve los errores generados por express-validator.

import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";

export const recolectarErrores = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      ok: false,
      errors: errors.array().map((err) => ({
        msg: err.msg,
        path: err.type === "field" ? err.path : undefined,
      })),
    });
  }

  next();
};
