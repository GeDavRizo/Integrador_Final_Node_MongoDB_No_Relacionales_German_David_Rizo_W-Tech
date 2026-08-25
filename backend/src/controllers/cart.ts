// Este archivo contiene los controladores para consultar y modificar el carrito de compras.

import { Request, Response } from "express";

import {
  getCartService,
  addToCartService,
  updateCartService,
  removeFromCartService,
} from "../services/cart";

export const cartController = {
  get: async (req: Request, res: Response) => {
    const userId = req.user?.id;
    const cart = await getCartService(userId);

    res.status(200).json({
      ok: true,
      data: cart,
    });
  },

  add: async (req: Request, res: Response) => {
    const cart = await addToCartService({ ...req.body, userId: req.user?.id });

    res.status(200).json({
      ok: true,
      message: "Producto agregado al carrito",
      data: cart,
    });
  },

  update: async (req: Request, res: Response) => {
    const cart = await updateCartService({
      ...req.body,
      userId: req.user?.id,
    });

    res.status(200).json({
      ok: true,
      message: "Carrito actualizado correctamente",
      data: cart,
    });
  },

  remove: async (req: Request, res: Response) => {
    const productId = Array.isArray(req.params.productId)
      ? req.params.productId[0]
      : req.params.productId;
    const userId = req.user?.id;

    const cart = await removeFromCartService(productId, userId);

    res.status(200).json({
      ok: true,
      message: "Producto eliminado del carrito",
      data: cart,
    });
  },
};
