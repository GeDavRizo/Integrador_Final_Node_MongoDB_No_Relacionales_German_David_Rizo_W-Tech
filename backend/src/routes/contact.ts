import { Router } from "express";
import { body } from "express-validator";

import { sendContactMessage } from "../controllers/contact";
import { recolectarErrores } from "../middlewares/recolectarErrores";

const router = Router();

router.post(
  "/",
  [
    body("nombre", "El nombre es obligatorio").trim().notEmpty(),
    body("apellido", "El apellido es obligatorio").trim().notEmpty(),
    body("email", "El email no es válido").isEmail(),
    body("telefono", "El teléfono es obligatorio").trim().notEmpty(),
    body("asunto", "El asunto es obligatorio").trim().notEmpty(),
    body("mensaje", "El mensaje es obligatorio").trim().notEmpty(),
    recolectarErrores,
  ],
  sendContactMessage,
);

export default router;
