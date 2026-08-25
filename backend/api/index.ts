import type { VercelRequest, VercelResponse } from "@vercel/node";

import Server from "../src/models/server";
import { connectDB } from "../src/database/config";

const server = new Server();

export default async function handler(
  request: VercelRequest,
  response: VercelResponse,
) {
  try {
    await connectDB();
    return server.app(request, response);
  } catch (error) {
    console.error("Error al conectar con MongoDB:", error);
    return response.status(500).json({
      ok: false,
      message: "No se pudo conectar con la base de datos",
    });
  }
}
