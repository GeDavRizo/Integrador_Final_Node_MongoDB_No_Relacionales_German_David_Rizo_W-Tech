// Este archivo contiene los controladores para listar y administrar productos.

import { Request, Response } from "express";

import {
  getProductsService,
  getProductByIdService,
  createProductService,
  updateProductService,
  deleteProductService,
} from "../services/products";

export const productsController = {
  getAll: async (_req: Request, res: Response) => {
    const products = await getProductsService();

    res.status(200).json({
      ok: true,
      data: products,
    });
  },

  getById: async (req: Request, res: Response) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const product = await getProductByIdService(id);

    res.status(200).json({
      ok: true,
      data: product,
    });
  },

  create: async (req: Request, res: Response) => {
    const product = await createProductService(req.body);

    res.status(201).json({
      ok: true,
      message: "Producto creado correctamente",
      data: product,
    });
  },

  update: async (req: Request, res: Response) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const product = await updateProductService(id, req.body);

    res.status(200).json({
      ok: true,
      message: "Producto actualizado correctamente",
      data: product,
    });
  },

  remove: async (req: Request, res: Response) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const product = await deleteProductService(id);

    res.status(200).json({
      ok: true,
      message: "Producto eliminado correctamente",
      data: product,
    });
  },
};
