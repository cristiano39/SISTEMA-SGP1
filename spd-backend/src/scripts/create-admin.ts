import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/user";
import "dotenv/config";

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);

    const hash = await bcrypt.hash("123456", 10);

    await User.create({
      usuario: "admin",
      senha: hash
    });

    console.log("✅ Usuário admin criado com sucesso");
    process.exit(0);

  } catch (error) {
    console.error("❌ Erro ao criar usuário admin:", error);
    process.exit(1);
  }
}

createAdmin();
