import { Request, Response } from "express";
import Process from "../models/Process";

export const createProcess = async (req: Request, res: Response) => {
  const process = await Process.create(req.body);
  res.status(201).json(process);
};

export const getProcessByNumero = async (req: Request, res: Response) => {
  const process = await Process.findOne({
    numeroProcesso: req.params.numero
  });

  if (!process) {
    return res.status(404).json({ message: "Processo não encontrado" });
  }

  res.json(process);
};

export const updateProcess = async (req: Request, res: Response) => {
  const process = await Process.findOneAndUpdate(
    { numeroProcesso: req.params.numero },
    req.body,
    { new: true }
  );

  
  res.json(process);
};
export async function uploadDocumento(req, res) {
  return res.json({
    message: "Upload realizado",
    file: req.file
  });
}