import * as Dialog from "@radix-ui/react-dialog";
import { FileText, Download, X } from "lucide-react";
import PdfPreview from "@/components/PdfPreview";
import { useToast } from "@/components/toast/ToastProvider";
export type TemplatePreviewData = {
  id: string;
  titulo: string;
  categoria?: string; // "Técnico", etc
  descricao: string; // texto no rodapé
  // futuro (API):
  // contentHtml?: string;
  // fileUrl?: string;
};
 

export default function PreviewTemplateModal({
  open,
  onOpenChange,
  template,
  onDownload,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  template?: TemplatePreviewData | null;
  onDownload?: (templateId: string) => void; // futuro: baixar via API
}) {
  const { showToast } = useToast(); 
function handleDownloadTemplate(templateId: string) {
  try {
    // 1. executa o download (mock ou real)
    onDownload?.(templateId);

    // 2. feedback visual
    showToast({
      title: "Download iniciado",
      message: "O download do template começou.",
      variant: "success",
    });
  } catch (err) {
    showToast({
      title: "Erro no download",
      message: "Não foi possível baixar o template.",
      variant: "error",
    });
  }
  onOpenChange(false);
}

  
  if (!template) return null;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />

        <Dialog.Content
          className="
            fixed left-1/2 top-1/2 z-50 w-[min(980px,94vw)] h-[min(720px,88vh)]
            -translate-x-1/2 -translate-y-1/2
            rounded-2xl border border-slate-200 bg-white shadow-2xl
            overflow-hidden
            data-[state=open]:animate-in data-[state=closed]:animate-out
            data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0
            data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95
          "
        >
          
          <div className="flex items-start justify-between gap-4 px-6 py-5">
            <div className="flex items-start gap-3 min-w-0">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600">
                <FileText size={18} />
              </div>

              <div className="min-w-0">
                <Dialog.Title className="text-sm font-semibold text-slate-900 truncate">
                  {template.titulo}
                </Dialog.Title>
                <Dialog.Description className="mt-0.5 text-xs text-slate-500">
                  {template.categoria ?? "—"}
                </Dialog.Description>
              </div>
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

          
          <div className="px-6 py-6 h-[calc(100%-152px)]">
            <div
              className="
                h-full rounded-2xl border border-slate-200 bg-white
                overflow-auto
              "
            >
              {/* Placeholder (futuro: render do doc via API) */}
              <div className="min-h-full p-6">
                <div className="text-xs text-slate-500">
                  Pré-visualização do documento (em breve).
                </div>

                <div className="preview-area">
  <PdfPreview />
</div>

              </div>
            </div>
          </div>

          <div className="h-px bg-slate-200" />

          
          <div className="flex items-center justify-between gap-3 px-6 py-4">
            <p className="text-xs text-slate-500">
              {template.descricao ?? "Template para elaboração de documentos."}
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                onClick={() => onOpenChange(false)}
              >
                Fechar
              </button>

              <button
  type="button"
  onClick={() => handleDownloadTemplate(template.id)}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Download size={16} />
                Baixar Template
              </button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
