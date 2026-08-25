// Este archivo define las rutas para consultar y modificar el carrito de compras.

import { Router } from "express";

import { cartController } from "../controllers/cart";
import { validateJWT } from "../middlewares/validateJWT";

const router = Router();

router.get("/", validateJWT, cartController.get);
router.post("/add", validateJWT, cartController.add);
router.put("/update", validateJWT, cartController.update);
router.delete("/remove/:productId", validateJWT, cartController.remove);

export default router;
