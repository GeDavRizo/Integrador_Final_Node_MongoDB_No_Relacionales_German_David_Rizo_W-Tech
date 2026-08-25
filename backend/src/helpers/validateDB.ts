// Este archivo comprueba el estado actual de la conexion con MongoDB.

import mongoose from "mongoose";

export const validateDB = async () => {
  const state = mongoose.connection.readyState;

  if (state !== 1) {
    throw new Error("Database is not connected");
  }

  return {
    ok: true,
    message: "Base de datos conectada correctamente",
    state,
  };
};
