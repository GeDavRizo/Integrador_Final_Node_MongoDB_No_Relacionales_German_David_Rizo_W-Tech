// Este archivo contiene los controladores para consultar y actualizar usuarios.

import { Request, Response } from "express";

import {
  getUsersService,
  getUserByIdService,
  getUsersWithOrdersService,
  updateUserService,
  deleteUserService,
} from "../services/users";

export const usersController = {
  getAll: async (_req: Request, res: Response) => {
    const users = await getUsersService();

    res.status(200).json({
      ok: true,
      data: users,
    });
  },

  getAdminOverview: async (_req: Request, res: Response) => {
    const users = await getUsersWithOrdersService();

    res.status(200).json({
      ok: true,
      data: users,
    });
  },

  getById: async (req: Request, res: Response) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const user = await getUserByIdService(id);

    res.status(200).json({
      ok: true,
      data: user,
    });
  },

  update: async (req: Request, res: Response) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    if (req.user?.id !== id) {
      res.status(403).json({
        ok: false,
        message: "No puedes editar el perfil de otro usuario",
      });
      return;
    }

    const user = await updateUserService(id, req.body);

    res.status(200).json({
      ok: true,
      message: "Usuario actualizado correctamente",
      data: user,
    });
  },

  remove: async (req: Request, res: Response) => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const user = await deleteUserService(id);

    if (!user) {
      res.status(404).json({
        ok: false,
        message: "Usuario no encontrado",
      });
      return;
    }

    res.status(200).json({
      ok: true,
      message: "Usuario eliminado correctamente",
      data: user,
    });
  },
};
