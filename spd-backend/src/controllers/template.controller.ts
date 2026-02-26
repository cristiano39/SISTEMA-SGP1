import { Request, Response } from "express";
import { gerarDocx } from "../services/docx.service";

export async function gerarTemplate(
  req: Request,
  res: Response
) {
  const arquivo = await gerarDocx(req.body);

  return res.json({
    file: `/templates/${arquivo}`
  });
}
