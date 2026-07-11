import express from "express";
import cors from "cors";
import morgan from "morgan";

import authRoutes from "./modules/auth/auth.routes";

const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (_, res) => {
  res.json({
    message: "Restaurant POS API",
    version: "1.0.0",
  });
});

app.use("/api/auth", authRoutes);

export default app;