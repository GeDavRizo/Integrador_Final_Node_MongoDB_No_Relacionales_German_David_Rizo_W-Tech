// Este archivo genera y verifica tokens JWT para autenticar las solicitudes del backend.

import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";

export type Payload = {
  id: string;
  email: string;
  role?: string;
};

export const generateJWT = (payload: Payload): Promise<string> => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET no esta definida");
  }

  return new Promise((resolve, reject) => {
    const options: SignOptions = {
      expiresIn: "4h",
    };

    jwt.sign(payload, secret, options, (error, token) => {
      if (error || !token) {
        console.log(error);
        reject(new Error("No se pudo generar el JWT"));
        return;
      }

      resolve(token);
    });
  });
};

export const verifyJWT = (token: string) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET no esta definida");
  }

  return jwt.verify(token, secret) as JwtPayload & Payload;
};
