// Este archivo configura y establece la conexion entre el backend y MongoDB.

import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async (): Promise<void> => {
  try {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
      throw new Error("La URL no está correctamente definida en los .env");
    }

    await mongoose.connect(mongoUri);
    console.log("MongoDB conectado");
  } catch (error) {
    console.log(error);
    throw new Error("Error a la hora de iniciar la DB");
  }
};
