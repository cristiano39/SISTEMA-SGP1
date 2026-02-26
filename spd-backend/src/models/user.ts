import { Schema, model } from "mongoose";

const UserSchema = new Schema({
  nome: String,
  email: { type: String, unique: true },
  senha: String,
  role: {
    type: String,
    enum: ["ADMIN", "SERVIDOR", "GESTOR"],
    default: "SERVIDOR"
  }
});

export default model("User", UserSchema);
