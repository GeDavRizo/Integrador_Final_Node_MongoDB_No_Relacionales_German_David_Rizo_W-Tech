// Este archivo valida el token JWT recibido en el header x-token o en Authorization: Bearer.

import { Request, Response, NextFunction } from "express";

import { verifyJWT } from "../helpers/generateJWT";
import User from "../models/User";

const getTokenFromRequest = (req: Request): string | null => {
  const headerToken = req.headers["x-token"];

  if (typeof headerToken === "string" && headerToken.trim()) {
    return headerToken.trim();
  }

  const authHeader = req.headers.authorization;

  if (typeof authHeader === "string") {
    const [scheme, token] = authHeader.split(" ");

    if (scheme?.toLowerCase() === "bearer" && token?.trim()) {
      return token.trim();
    }
  }

  return null;
};

export const validateJWT = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void | Response> => {
  const token = getTokenFromRequest(req);

  if (!token) {
    return res.status(401).json({
      ok: false,
      message: "No hay token en la petición",
    });
  }

  try {
    const decoded = verifyJWT(token);

    if (!decoded.id || !decoded.email) {
      return res.status(401).json({
        ok: false,
        message: "Token inválido: usuario no identificado",
      });
    }

    const confirmedUser = await User.findById(decoded.id).select(
      "-password -verificationCode",
    );

    if (!confirmedUser) {
      return res.status(404).json({
        ok: false,
        message: "El usuario no se ha encontrado en la base de datos",
      });
    }

    req.user = {
      id: confirmedUser._id.toString(),
      email: confirmedUser.email,
      role: confirmedUser.role,
      isVerified: confirmedUser.verified,
    };

    return next();
  } catch (error) {
    return res.status(401).json({
      ok: false,
      message: "Token inválido o expirado",
    });
  }
};
