import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user";

// LOGIN
export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    console.log("📥 Dados recebidos:", username, password);

    if (!username || !password) {
      return res.status(400).json({ message: "Username e password são obrigatórios" });
    }

    // procura no banco pelo campo "username"
    const user = await User.findOne({ username });
    console.log("👤 Usuário encontrado:", user);

    if (!user) {
      return res.status(401).json({ message: "Usuário não encontrado" });
    }

    // compara senha digitada com senha criptografada
    const senhaOk = await bcrypt.compare(password, user.senha);
    console.log("🔐 Senha confere?", senhaOk);

    if (!senhaOk) {
      return res.status(401).json({ message: "Senha inválida" });
    }

    // gera token JWT
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "segredo123",
      { expiresIn: "1d" }
    );

    return res.json({
      message: "Login realizado com sucesso",
      token,
      user: {
        id: user._id,
        usuario: user.usuario,
      },
    });
  } catch (error) {
    console.error("🔥 ERRO REAL NO LOGIN:", error);
    return res.status(500).json({ message: "Erro interno no login" });
  }
};
