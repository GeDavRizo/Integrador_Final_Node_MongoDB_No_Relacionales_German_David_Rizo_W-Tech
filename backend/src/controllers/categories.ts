// Este archivo contiene los controladores para listar, crear, actualizar y eliminar categorias.

import { Request, Response } from "express";

import {
  getCategoriesService,
  getCategoryByIdService,
  createCategoryService,
  updateCategoryService,
  deleteCategoryService,
} from "../services/categories";

export const categoriesController = {
  getAll: async (_req: Request, res: Response) => {
    const categories = await getCategoriesService();

    res.status(200).json({
      ok: true,
      data: categories,
    });
  },

  getById: async (req: Request, res: Response) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const category = await getCategoryByIdService(id);

    res.status(200).json({
      ok: true,
      data: category,
    });
  },

  create: async (req: Request, res: Response) => {
    const category = await createCategoryService(req.body);

    res.status(201).json({
      ok: true,
      message: "Categoría creada correctamente",
      data: category,
    });
  },

  update: async (req: Request, res: Response) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const category = await updateCategoryService(id, req.body);

    res.status(200).json({
      ok: true,
      message: "Categoría actualizada correctamente",
      data: category,
    });
  },

  remove: async (req: Request, res: Response) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const category = await deleteCategoryService(id);

    res.status(200).json({
      ok: true,
      message: "Categoría eliminada correctamente",
      data: category,
    });
  },
};
