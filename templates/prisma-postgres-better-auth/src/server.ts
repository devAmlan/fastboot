import express from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth.js";
import protectedRoutes from "./routes/protected.routes.js";

export function createServer() {
  const app = express();

  app.all("/api/auth/*", toNodeHandler(auth));

  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.use("/api", protectedRoutes);

  return app;
}
