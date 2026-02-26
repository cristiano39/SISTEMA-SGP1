import fs from "fs";
import path from "path";
import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";
import libre from "libreoffice-convert";

export async function gerarDocx(dados: any) {
  const templatePath = path.resolve("templates/termo.docx");

  const content = fs.readFileSync(templatePath, "binary");

  const zip = new PizZip(content);

  const doc = new Docxtemplater(zip);

  doc.render({
    numeroProcesso: dados.numeroProcesso,
    razaoSocial: dados.razaoSocial,
    cnpj: dados.cnpj
  });

  const docxBuffer = doc.getZip().generate({
    type: "nodebuffer"
  });

  const docxPath = path.resolve("templates/termo-gerado.docx");
  fs.writeFileSync(docxPath, docxBuffer);

  // ⭐ converter para PDF
  const pdfBuffer = await new Promise<Buffer>((resolve, reject) => {
    libre.convert(docxBuffer, ".pdf", undefined, (err, done) => {
      if (err) reject(err);
      else resolve(done);
    });
  });

  const pdfPath = path.resolve("templates/termo-gerado.pdf");
  fs.writeFileSync(pdfPath, pdfBuffer);

  return "termo-gerado.pdf";
}
