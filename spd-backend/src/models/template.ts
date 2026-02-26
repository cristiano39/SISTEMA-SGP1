import { Schema, model } from "mongoose";
const TemplateSchema = new Schema(
  {
    titulo: String,
    descricao: String,
    categoria: String,
    conteudo: String,
    arquivo: String,
    autor: String,
    instituicao: String,
    local: String,
    ano: String,
    downloads: { type: Number, default: 0 }
  },
  { timestamps: true }
);
export default model("Template", TemplateSchema);
