// Este archivo carga las variables de entorno, conecta la base de datos e inicia el servidor de W-Tech.

import dotenv from "dotenv";

import Server from "./models/server";

dotenv.config();

const server = new Server();

server
  .conectarDB()
  .then(() => {
    server.listen();
  })
  .catch((error) => {
    console.error("Error starting server:", error);
    process.exit(1);
  });
