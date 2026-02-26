import { Schema, model, Document } from "mongoose";

/**
 * Interface TypeScript
 * Todos os dados ficam atrelados ao Nº do Processo
 */
export interface IProcess extends Document {
  numeroProcesso: string;
  numeroFPE?: string;
  numeroTermoColaboracao?: string;
  razaoSocial?: string;
  nomeFantasia?: string;
  cnpj?: string;

  documentos: {
    doc1?: string;
    doc2?: string;
    doc3?: string;
    doc4?: string;
    doc5?: string;
    doc6?: string;
  };

  createdAt: Date;
  updatedAt: Date;
}

/**
 * Schema MongoDB
 */
const ProcessSchema = new Schema<IProcess>(
  {
    numeroProcesso: {
      type: String,
      required: true,
      unique: true,
      index: true
    },

    numeroFPE: {
      type: String
    },

    numeroTermoColaboracao: {
      type: String
    },

    razaoSocial: {
      type: String
    },

    nomeFantasia: {
      type: String
    },

    cnpj: {
      type: String
    },

    documentos: {
      doc1: { type: String },
      doc2: { type: String },
      doc3: { type: String },
      doc4: { type: String },
      doc5: { type: String },
      doc6: { type: String }
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

export default model<IProcess>("Process", ProcessSchema);
