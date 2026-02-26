import { useEffect, useState } from "react";
import api from "../api/api";
//arquivo inicial criado pelo cristiano, nao usado mais
interface Template {
  _id: string;
  titulo: string;
  descricao: string;
  categoria: string;
}

interface Props {
  onClose: () => void;
  onSaved: () => void;
  template?: Template;
}

export default function TemplateModal({ onClose, onSaved, template }: Props) {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [categoria, setCategoria] = useState("");
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  // 🔹 Preencher dados ao editar
  useEffect(() => {
    if (template) {
      setTitulo(template.titulo);
      setDescricao(template.descricao);
      setCategoria(template.categoria);
    }
  }, [template]);

  async function salvar() {
    if (!titulo || !descricao || !categoria) {
      alert("Preencha todos os campos");
      return;
    }

    if (!template && !arquivo) {
      alert("Selecione um arquivo PDF ou DOCX");
      return;
    }

    try {
      setLoading(true);

      const form = new FormData();
      form.append("titulo", titulo);
      form.append("descricao", descricao);
      form.append("categoria", categoria);

      if (arquivo) {
        form.append("arquivo", arquivo);
      }

      if (template) {
        // ✏️ UPDATE
        await api.put(`/templates/${template._id}`, form, {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        });
      } else {
        // ➕ CREATE
        await api.post("/templates", form, {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        });
      }

      onSaved();
      onClose();
    } catch (error: any) {
      console.error("Erro ao salvar template:", error.response?.data || error);
      alert("Erro ao salvar template");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>{template ? "Editar Template" : "Novo Template"}</h3>

        <input
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Título"
        />

        <textarea
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Descrição"
        />

        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          <option value="">Selecione a categoria</option>
          <option>Técnico</option>
          <option>Administrativo</option>
          <option>Jurídico</option>
          <option>Financeiro</option>
        </select>

        {/* 📎 Upload de arquivo */}
        <input
          type="file"
          accept=".pdf,.docx"
          onChange={(e) => setArquivo(e.target.files?.[0] || null)}
        />

        <div style={{ marginTop: 12 }}>
          <button
            className="primary"
            onClick={salvar}
            disabled={loading}
          >
            {loading ? "Salvando..." : "💾 Salvar"}
          </button>

          <button
            onClick={onClose}
            style={{ marginLeft: 8 }}
            disabled={loading}
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
