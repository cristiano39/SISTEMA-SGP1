import { useEffect, useState } from "react";
import api from "../api/api";
import TemplateModal from "../components/TemplateModal";
//arquivo inicial criado pelo cristiano, nao usado mais
interface Template {
  _id: string;
  titulo: string;
  descricao: string;
  categoria: string;
  downloads: number;
}

export default function Templates() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editando, setEditando] = useState<Template | null>(null);

  // 🔹 Carregar templates
  async function carregar() {
    try {
      setLoading(true);
      const res = await api.get<Template[]>("/templates");
      setTemplates(res.data);
    } catch (error) {
      alert("Erro ao carregar templates");
    } finally {
      setLoading(false);
    }
  }

  // 🔹 Usar template (incrementa downloads)
  async function usarTemplate(id: string) {
    try {
      await api.put(`/templates/${id}/use`);
      carregar();
    } catch (error) {
      alert("Erro ao usar template");
    }
  }

  // 🔹 Excluir template
  async function excluirTemplate(id: string) {
    const confirmar = window.confirm(
      "Tem certeza que deseja excluir este template?"
    );
    if (!confirmar) return;

    try {
      await api.delete(`/templates/${id}`);
      carregar();
    } catch (error) {
      alert("Erro ao excluir template");
    }
  }

  // 🔹 Proteção de rota
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      window.location.href = "/";
      return;
    }
    carregar();
  }, []);

  return (
    <div>
      <h1>Templates</h1>

      <button className="primary" onClick={() => setOpen(true)}>
        + Adicionar Template
      </button>

      {open && (
        <TemplateModal
          onClose={() => setOpen(false)}
          onSaved={carregar}
        />
      )}

      {loading && <p>Carregando templates...</p>}

      <div className="grid">
        {templates.map((t) => (
          <div key={t._id} className="card">
            <h3>{t.titulo}</h3>
            <p>{t.descricao}</p>
            <small>{t.categoria}</small>
            <p>⬇ Downloads: {t.downloads}</p>

            <div style={{ marginTop: 10 }}>
              <button
  onClick={() =>
    window.location.href = `/templates/${t._id}/editar`
  }
>
  ✏️ Usar / Editar
</button>

              <button
                onClick={() => excluirTemplate(t._id)}
                style={{
                  marginLeft: 8,
                  background: "#ef4444",
                  color: "#fff"
                }}
              >
                🗑 Excluir
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
