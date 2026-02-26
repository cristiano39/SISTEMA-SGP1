
import * as Dialog from "@radix-ui/react-dialog";
import { useMemo, useState } from "react";
import { FileText, Search, Trash2, X } from "lucide-react";
import SearchBar from "./SearchBar";
import { useToast } from "@/components/toast/ToastProvider";

export type TemplateItem = {
  
  id: string;
  titulo: string;
  arquivo: string; // ex: termo_colaboracao_padrao.docx
  categoria: string; // ex: "Termo de Colaboração"
  uploadEm: string; // ex: "01/11/2025"
};


export default function ExcluirTemplateModal({
  
  open,
  onOpenChange,
  templates,
  onConfirmDelete,
}:

{
  
  open: boolean;
  onOpenChange: (open: boolean) => void;
  templates: TemplateItem[];
  onConfirmDelete: (templateId: string) => void;
}) {
  const { showToast } = useToast(); 

  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return templates;
    return templates.filter((t) => {
      return (
        t.titulo.toLowerCase().includes(q) ||
        t.arquivo.toLowerCase().includes(q) ||
        t.categoria.toLowerCase().includes(q) ||
        t.uploadEm.toLowerCase().includes(q)
      );
    });
  }, [query, templates]);

  function handleClose(next: boolean) {
    onOpenChange(next);
    if (!next) {
      setQuery("");
      setSelectedId(null);
    }
  }

  function handleDelete() {
    if (!selectedId) return;
    onConfirmDelete(selectedId);
    handleClose(false);
  }

   function handleDeleteTemplate() {


    showToast({ message: "Template excluído com sucesso!", variant: "success" });

    // opcional: fechar modal
    onOpenChange(false); //funcina no lugar de onClose 

  }

  function handleDeleteClick() {
  try {
    handleDelete(); 

    showToast({
      message: "Template excluído com sucesso!",
      variant: "success",
    });

    onOpenChange(false); // fecha o modal
  } catch (error) {
    showToast({
      message: "Erro ao excluir o template. Tente novamente.",
      variant: "error",
    });
  }
}

  return (
    <Dialog.Root open={open} onOpenChange={handleClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />

        <Dialog.Content
          className="
            fixed left-1/2 top-1/2 z-50 w-[min(760px,92vw)]
            -translate-x-1/2 -translate-y-1/2
            rounded-2xl border border-slate-200 bg-white shadow-2xl
            data-[state=open]:animate-in data-[state=closed]:animate-out
            data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0
            data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95
          "
        >
          
          <div className="flex items-start justify-between gap-4 p-6">
            <div className="min-w-0">
              <Dialog.Title className="text-sm font-semibold text-slate-900">
                Excluir Template
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-xs text-slate-500">
                Selecione um template para excluir
              </Dialog.Description>
            </div>

            <Dialog.Close asChild>
              <button
                type="button"
                className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100"
                aria-label="Fechar"
              >
                <X size={18} />
              </button>
            </Dialog.Close>
          </div>

          <div className="h-px bg-slate-200" />

          
          <div className="p-6">
            
            <div className="mb-4">
              <SearchBar placeholder="Buscar template por nome" />
            </div>

            
            <div className="mt-5 space-y-4">
              {filtered.length === 0 ? (
                <div className="rounded-xl border border-slate-200 p-4 text-sm text-slate-600">
                  Nenhum template encontrado.
                </div>
              ) : (
                filtered.map((t) => {
  const selected = t.id === selectedId;

  return (
    <button
      key={t.id}
      type="button"
      onClick={() => setSelectedId(t.id)}
      className={`
        w-full text-left rounded-2xl border p-4 transition
        ${selected
          ? "border-red-500 bg-red-50"
          : "border-slate-200 bg-white hover:bg-slate-50"}
      `}
    >
      <div className="flex items-start gap-4">
        <div
          className={`
            grid h-12 w-12 shrink-0 place-items-center rounded-xl
            ${selected ? "bg-red-100 text-red-600" : "bg-blue-50 text-blue-600"}
          `}
        >
          <FileText size={20} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-900">{t.titulo}</p>
          <p className="mt-0.5 text-xs text-slate-500">{t.arquivo}</p>

          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span
              className={`
                rounded-md px-2 py-1 font-semibold
                ${selected ? "bg-red-100 text-red-700" : "bg-blue-50 text-blue-700"}
              `}
            >
              {t.categoria}
            </span>

            <span>
              Upload: <span className="font-medium">{t.uploadEm}</span>
            </span>
          </div>
        </div>
      </div>
    </button>
  );
})

              )}
            </div>
          </div>

          <div className="h-px bg-slate-200" />

          
          <div className="flex items-center justify-end gap-3 p-6">
            <button
              type="button"
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              onClick={() => handleClose(false)}
            >
              Cancelar
            </button>

            <button
              type="button"
                onClick={handleDeleteClick}
              disabled={!selectedId}
              className="
                inline-flex items-center gap-2
                rounded-lg bg-rose-400 px-4 py-2 text-sm font-semibold text-white
                hover:bg-rose-500
                disabled:cursor-not-allowed disabled:opacity-60
              "
            >
              <Trash2 size={16} />
              Excluir Template
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
