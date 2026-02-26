import * as Dialog from "@radix-ui/react-dialog";
import { X, Trash2, AlertTriangle, Info } from "lucide-react";
import { useToast } from "@/components/toast/ToastProvider";

type RemoveUser = {
  name: string;
  email: string;
  phone: string;
  setor: string;
  perfil: string;
  status: "Ativo" | "Inativo";
  lastAccess: string; // ex: "Há 7 dias"
};

export default function RemoverUserModal({
  open,
  onOpenChange,
  user,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: RemoveUser;
}) {
  const { showToast } = useToast();
  function handleDeleteUser() {
    try {
     

      showToast({
        message: "Usuário excluído com sucesso!",
        variant: "success",
      });

      onOpenChange(false);
    } catch (err) {
      showToast({
        message: "Erro ao excluir o usuário.",
        variant: "error",
      });
    }
  }
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/40 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />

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
                <Trash2 size={20} />
              </div>

              <Dialog.Title className="text-sm font-semibold text-slate-900">
                Remover Usuário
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
            
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
              <div className="flex gap-3">
                <AlertTriangle size={16} className="mt-0.5 shrink-0 text-red-600" />
                <div className="min-w-0">
                  <p className="font-semibold">Atenção: Esta ação é irreversível!</p>
                  <p className="mt-1">
                    Você está prestes a remover permanentemente o usuário{" "}
                    <span className="font-semibold">{user.name}</span> do sistema.
                  </p>
                </div>
              </div>
            </div>

            
            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold text-slate-700">Informações do Usuário</p>

              <div className="mt-3 space-y-2 text-xs">
                <Row label="Nome:" value={user.name} />
                <Row label="E-mail:" value={user.email} />
                <Row label="Telefone:" value={user.phone} />
                <Row label="Setor:" value={user.setor} />
                <Row label="Perfil:" value={user.perfil} />
                <Row
                  label="Status:"
                  value={<Pill tone={user.status === "Ativo" ? "green" : "slate"}>{user.status}</Pill>}
                />
                <Row label="Último Acesso:" value={user.lastAccess} />
              </div>
            </div>

            
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
              <p className="font-semibold">Consequências:</p>
              <ul className="mt-2 list-disc space-y-1 pl-4">
                <li>O usuário perderá acesso imediato ao sistema</li>
                <li>Todos os dados e histórico serão removidos</li>
                <li>Esta ação não pode ser desfeita</li>
                <li>Para reativar, será necessário criar um novo cadastro</li>
              </ul>
            </div>

            
            <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs text-blue-900">
              <div className="flex gap-3">
                <Info size={16} className="mt-0.5 shrink-0 text-blue-700" />
                <p>
                  <span className="font-semibold">Alternativa:</span> Se você deseja apenas impedir o
                  acesso temporariamente, considere <span className="font-semibold">desativar</span>{" "}
                  o usuário ao invés de removê-lo.
                </p>
              </div>
            </div>
          </div>

          <div className="h-px bg-slate-200" />

          {/* Footer */}
          <div className="flex gap-3 p-6">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="flex-1 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancelar
            </button>

            <button
            type="button"
            onClick={handleDeleteUser}
              className="flex-1 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              Remover Usuário
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-slate-700 text-right">{value}</span>
    </div>
  );
}

function Pill({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone: "green" | "slate";
}) {
  const cls =
    tone === "green"
      ? "bg-green-50 text-green-700 border-green-100"
      : "bg-slate-100 text-slate-700 border-slate-200";

  return (
    <span className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-semibold ${cls}`}>
      {children}
    </span>
  );
}
