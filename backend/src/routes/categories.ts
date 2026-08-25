// Este archivo define las rutas HTTP para administrar categorias.

import { Router } from "express";

import { categoriesController } from "../controllers/categories";

const router = Router();

router.get("/", categoriesController.getAll);
router.get("/:id", categoriesController.getById);
router.post("/", categoriesController.create);
router.put("/:id", categoriesController.update);
router.delete("/:id", categoriesController.remove);

export default router;
