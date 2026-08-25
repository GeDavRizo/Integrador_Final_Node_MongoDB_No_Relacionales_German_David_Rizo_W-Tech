import { Router } from "express";
import { body } from "express-validator";

import { postNewIssue } from "../controllers/issues";
import { ROLES } from "../helpers/constants";
import { recolectarErrores } from "../middlewares/recolectarErrores";
import { validateJWT } from "../middlewares/validateJWT";
import { validateRole } from "../middlewares/validateRole";

const router = Router();

router.post(
  "/",
  [
    validateJWT,
    validateRole(ROLES.admin),
    body("title", "El título es obligatorio").trim().notEmpty(),
    body("description", "La descripción es obligatoria").trim().notEmpty(),
    body("priority", "La prioridad debe ser un número entero mayor a cero")
      .isInt({ min: 1 })
      .toInt(),
    recolectarErrores,
  ],
  postNewIssue,
);

export default router;
