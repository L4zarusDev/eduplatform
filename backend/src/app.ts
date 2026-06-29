import express from "express";
import cors from "cors";

import authRoutes from "./modules/auth/auth.routes";
import { authMiddleware } from "./middlewares/auth.middleware";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_, res) => {
  res.json({
    message: "EduPlatform API 🚀",
  });
});

app.use("/api/auth", authRoutes);

app.get("/api/me", authMiddleware, (req, res) => {
  res.json({
    message: "Usuario autenticado",
    user: (req as any).user,
  });
});

export default app;