import { useState } from "react";
import api from "@/api/api";

export default function TemplateEditor() {
  const [pdfUrl, setPdfUrl] = useState("");

  const [dados, setDados] = useState({
    numeroProcesso: "",
    razaoSocial: "",
    cnpj: ""
  });

  function handleChange(e: any) {
    setDados({
      ...dados,
      [e.target.name]: e.target.value
    });
  }

  async function gerarPdf() {
    const res = await api.post("/templates/gerar", dados);

    setPdfUrl(`http://localhost:3003${res.data.file}`);
  }

  return (
    <div className="p-6">

      <h1 className="text-xl font-bold mb-4">
        Editar Documento
      </h1>

      {/* CAMPOS EDITÁVEIS */}
      <input
        name="numeroProcesso"
        placeholder="Número do Processo"
        onChange={handleChange}
        className="border p-2 mb-2"
      />

      <input
        name="razaoSocial"
        placeholder="Razão Social"
        onChange={handleChange}
        className="border p-2 mb-2"
      />

      <input
        name="cnpj"
        placeholder="CNPJ"
        onChange={handleChange}
        className="border p-2 mb-2"
      />

      <button
        onClick={gerarPdf}
        className="bg-blue-600 text-white p-2 rounded"
      >
        Atualizar Documento
      </button>

      {/* PREVIEW */}
      {pdfUrl && (
        <iframe
          src={pdfUrl}
          width="100%"
          height="600"
          className="mt-4 border"
        />
      )}
    </div>
  );
}
