// Este archivo define las rutas HTTP para consultar, actualizar y eliminar usuarios.

import { Router } from "express";

import { usersController } from "../controllers/users";
import { ROLES } from "../helpers/constants";
import { validateJWT } from "../middlewares/validateJWT";
import { validateRole } from "../middlewares/validateRole";

const router = Router();

router.get(
  "/admin/overview",
  validateJWT,
  validateRole(ROLES.admin),
  usersController.getAdminOverview,
);
router.get("/", validateJWT, validateRole(ROLES.admin), usersController.getAll);
router.get(
  "/:id",
  validateJWT,
  validateRole(ROLES.admin),
  usersController.getById,
);
router.put("/:id", validateJWT, usersController.update);
router.delete(
  "/:id",
  validateJWT,
  validateRole(ROLES.admin),
  usersController.remove,
);

export default router;
