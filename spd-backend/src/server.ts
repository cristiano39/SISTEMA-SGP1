import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import authRoutes from "./routes/auth.routes";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🔥 SERVIR TEMPLATES (ADICIONE ISTO)
app.use(
  "/templates",
  express.static(path.resolve("templates"))
);

// Rotas API
app.use("/api", authRoutes);

// Rota teste
app.get("/", (req, res) => {
  res.send("API SPD rodando corretamente 🚀");
});

// Porta
const PORT = process.env.PORT || 3003;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
