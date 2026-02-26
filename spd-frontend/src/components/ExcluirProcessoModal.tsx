import * as Dialog from "@radix-ui/react-dialog";
import { AlertTriangle, X } from "lucide-react";
import { useToast } from "@/components/toast/ToastProvider";

export type ProcessoResumo = {
  id: string;
  numero: string;
  assunto: string;
  interessado: string;
  setor: string;
  dataAbertura: string;
};

export default function ExcluirProcesso({
  open,
  onOpenChange,
  processo,
  onConfirm,
}: {
  
  open: boolean;
  onOpenChange: (open: boolean) => void;
  processo: ProcessoResumo;
  onConfirm: (proc: ProcessoResumo) => void;
}) {
  const { showToast } = useToast();
  function handleDeleteProcesso() {
    try {
      onConfirm(processo);

      showToast({
        message: "Processo excluído com sucesso!",
        variant: "success",
      });

      onOpenChange(false);
    } catch {
      showToast({
        message: "Erro ao excluir o processo.",
        variant: "error",
      });
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />

        <Dialog.Content
          className="
            fixed left-1/2 top-1/2 z-50 w-[min(520px,92vw)]
            -translate-x-1/2 -translate-y-1/2
            rounded-2xl border border-slate-200 bg-white shadow-2xl
            data-[state=open]:animate-in data-[state=closed]:animate-out
            data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0
            data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95
          "
        >
          
          <div className="flex items-center justify-between gap-4 p-6">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-red-50 text-red-600">
                <AlertTriangle size={20} />
              </div>
              <Dialog.Title className="text-sm font-semibold text-slate-900">
                Confirmar Exclusão
              </Dialog.Title>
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
            <p className="text-sm text-slate-600">
              Tem certeza que deseja excluir o processo abaixo? Esta ação não pode ser desfeita.
            </p>

           
            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
              <InfoLine label="Número do Processo" value={processo.numero} />
              <InfoLine label="Assunto" value={processo.assunto} />
              <InfoLine label="Interessado" value={processo.interessado} />
              <InfoLine label="Setor" value={processo.setor} />
              <InfoLine label="Data de Abertura" value={processo.dataAbertura} />
            </div>

           
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle size={18} className="mt-0.5 text-red-600" />
                <div>
                  <p className="text-sm font-semibold text-red-700">Atenção</p>
                  <p className="mt-1 text-sm text-red-700/90">
                    Ao excluir este processo, todos os dados, documentos vinculados e histórico
                    serão permanentemente removidos do sistema.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-slate-200" />

         
          <div className="flex items-center justify-between gap-3 p-6">
            <button
              type="button"
              className="w-1/2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </button>

            <button
            type="button"
            onClick={handleDeleteProcesso}
              className="w-1/2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              
            >
              Excluir Processo
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function InfoLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="py-2 first:pt-0 last:pb-0">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="text-sm font-medium text-slate-900">{value}</p>
    </div>
  );
}
