// Este archivo define las rutas HTTP para consultar y crear ordenes.

import { Router } from "express";
import { body } from "express-validator";

import { ordersController } from "../controllers/orders";
import { recolectarErrores } from "../middlewares/recolectarErrores";
import { validateJWT } from "../middlewares/validateJWT";
import { validateVerified } from "../middlewares/validateVerified";
import { validateRole } from "../middlewares/validateRole";
import { ROLES } from "../helpers/constants";

const router = Router();

router.get(
  "/admin",
  validateJWT,
  validateRole(ROLES.admin),
  ordersController.getAllAdmin,
);
router.patch(
  "/:id/status",
  validateJWT,
  validateRole(ROLES.admin),
  ordersController.updateStatus,
);
router.get("/", [validateJWT, recolectarErrores], ordersController.getAll);
router.get("/:id", [validateJWT, recolectarErrores], ordersController.getById);
router.post(
  "/",
  [
    validateJWT,
    validateVerified,
    body("subtotal", "El subtotal es obligatorio")
      .isFloat({ min: 0 })
      .toFloat(),
    body("shippingCost", "El costo de envío es obligatorio")
      .isFloat({ min: 0 })
      .toFloat(),
    body("total", "El precio total es obligatorio")
      .isFloat({ min: 0 })
      .toFloat(),
    body(
      "shippingDetails",
      "Los detalles de envío son obligatorios",
    ).isObject(),
    body("items", "El array de productos es obligatorio").isArray({ min: 1 }),
    recolectarErrores,
  ],
  ordersController.create,
);

export default router;
