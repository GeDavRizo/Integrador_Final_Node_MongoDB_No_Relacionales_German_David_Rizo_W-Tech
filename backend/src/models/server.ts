// Este archivo configura Express, registra middlewares y rutas, y levanta el servidor HTTP.

import express, { Express } from "express";
import cors from "cors";
import morgan from "morgan";

import authRoutes from "../routes/auth";
import userRoutes from "../routes/users";
import productRoutes from "../routes/products";
import categoryRoutes from "../routes/categories";
import orderRoutes from "../routes/orders";
import cartRoutes from "../routes/cart";
import issueRoutes from "../routes/issues";
import contactRoutes from "../routes/contact";
import { connectDB } from "../database/config";
import { errorHandler } from "../middlewares/errorHandler";

export class Server {
  app: Express;
  port: number;

  constructor() {
    this.app = express();
    this.port = Number(process.env.PORT ?? 5000);

    this.middlewares();
    this.routes();
  }

  async conectarDB(): Promise<void> {
    await connectDB();
  }

  middlewares(): void {
    const clientUrl = process.env.CLIENT_URL?.trim().replace(/\/$/, "");

    this.app.use(
      cors({
        origin: clientUrl || "*",
        credentials: true,
      }),
    );

    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(morgan("dev"));
  }

  routes(): void {
    this.app.get("/health", (_req, res) => {
      res.status(200).json({
        ok: true,
        message: "W-Tech_API_GeDavDev is running",
      });
    });

    this.app.use("/api/auth", authRoutes);
    this.app.use("/api/users", userRoutes);
    this.app.use("/api/products", productRoutes);
    this.app.use("/api/categories", categoryRoutes);
    this.app.use("/api/orders", orderRoutes);
    this.app.use("/api/cart", cartRoutes);
    this.app.use("/api/issues", issueRoutes);
    this.app.use("/api/contact", contactRoutes);

    this.app.use(errorHandler);
  }

  listen(): void {
    // levanta la base de datos y el servidor
    this.app.listen(this.port, () => {
      console.log(`Corriendo en puerto ${this.port}`);
    });
  }
}

export default Server;
