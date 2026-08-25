// Este archivo amplia los tipos de Express para conservar el usuario autenticado en cada request.

declare global {
  namespace Express {
    interface Request {
      user?: {
        id?: string;
        email?: string;
        role?: string;
        isVerified?: boolean;
      };
    }
  }
}

export {};
