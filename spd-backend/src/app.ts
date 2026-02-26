import express from "express";
import cors from "cors";
import helmet from "helmet";
import path from "path";

import processRoutes from "./routes/process.routes";
import authRoutes from "./routes/auth.routes";
import templateRoutes from "./routes/template.routes";

const app = express();

app.use(
  helmet({
    contentSecurityPolicy: false
  })
);

app.use(cors());
app.use(express.json());

// arquivos estáticos
app.use("/uploads", express.static(path.resolve("uploads")));
app.use("/templates", express.static(path.resolve("templates")));

// rotas
app.use("/api", processRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", templateRoutes);

export default app;
