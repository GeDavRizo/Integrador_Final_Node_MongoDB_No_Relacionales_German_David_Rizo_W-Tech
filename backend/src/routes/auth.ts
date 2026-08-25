// Este archivo define las rutas de registro, login, verificacion y perfil de usuario.

import { Router } from "express";
import { body, check } from "express-validator";

import { login, profile, register, verifyUser } from "../controllers/auth";
import { existeEmail } from "../helpers/validacionesDB";
import { recolectarErrores } from "../middlewares/recolectarErrores";
import { validateJWT } from "../middlewares/validateJWT";

const router = Router();

router.post(
  "/register",
  [
    body().custom((_value, { req }) => {
      if (!req.body.name && !req.body.nombre) {
        throw new Error("El nombre es obligatorio");
      }

      return true;
    }),
    check("name", "El nombre es obligatorio")
      .optional({ values: "falsy" })
      .not()
      .isEmpty(),
    check("nombre", "El nombre es obligatorio")
      .optional({ values: "falsy" })
      .not()
      .isEmpty(),
    check("email", "El email es obligatorio").isEmail(),
    check("password", "El password debe ser de 6 caracteres mínimo").isLength({
      min: 6,
    }),
    check("email").custom(existeEmail),
    recolectarErrores,
  ],
  register,
);

router.post(
  "/login",
  [
    check("email", "El email es obligatorio").not().isEmpty(),
    check("email", "El email no es válido").isEmail(),
    check("password", "El password debe ser de 6 caracteres mínimo").isLength({
      min: 6,
    }),
    recolectarErrores,
  ],
  login,
);

router.patch(
  "/verify",
  [
    check("email", "El email es obligatorio").not().isEmpty(),
    check("email", "El email no es válido").isEmail(),
    check("verificationCode", "El código debe tener 6 dígitos")
      .isLength({ min: 6, max: 6 })
      .isNumeric(),
    recolectarErrores,
  ],
  verifyUser,
);

router.get("/profile", validateJWT, profile);

export default router;
