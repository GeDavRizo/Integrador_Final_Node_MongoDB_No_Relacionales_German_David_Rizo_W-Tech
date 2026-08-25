import { Request, Response } from "express";

import Issue from "../models/Issue";

export const postNewIssue = async (req: Request, res: Response) => {
  const { title, description, priority } = req.body;
  const userId = req.user?.id;

  if (!userId) {
    return res.status(401).json({
      ok: false,
      message: "Usuario no autenticado",
    });
  }

  const issue = await Issue.create({
    title,
    description,
    priority,
    user: userId,
  });

  return res.status(201).json({
    ok: true,
    issue,
  });
};
