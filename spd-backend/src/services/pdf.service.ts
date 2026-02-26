import { PDFDocument } from "pdf-lib";
import fs from "fs";

export async function criarPdfEditavel() {

  const pdfBytes = fs.readFileSync("templates/termo.pdf");

  const pdfDoc = await PDFDocument.load(pdfBytes);

  const form = pdfDoc.getForm();

  // cria campo editável
  const campoNome = form.createTextField("razaoSocial");

  campoNome.setText("");
  campoNome.addToPage(pdfDoc.getPages()[0], {
    x: 100,
    y: 500,
    width: 300,
    height: 20
  });

  const bytes = await pdfDoc.save();

  fs.writeFileSync("templates/termo-editavel.pdf", bytes);
}
