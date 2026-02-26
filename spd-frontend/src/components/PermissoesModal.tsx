import * as Dialog from "@radix-ui/react-dialog";
import { X, Shield } from "lucide-react";
import { useMemo, useState } from "react";
import PerfilAcessoSelect, { PerfilAcesso } from "@/components/ui/PerfilAcesso";
import { useToast } from "@/components/toast/ToastProvider";

export type AlterarPermissoesUser = {
  name: string;
  roleId: string; // ex: "admin", "gestor"...
};

const PERFIS_MOCK: PerfilAcesso[] = [
  { id: "auditor", label: "Auditor", description: "Pode visualizar documentos e relatórios, sem permissão de edição." },
  { id: "servidor", label: "Servidor", description: "Pode criar documentos e editar seus próprios documentos." },
  { id: "gestor", label: "Gestor", description: "Pode criar, editar e aprovar documentos do seu setor." },
  { id: "admin", label: "Administrador", description: "Acesso total: gerencia usuários, permissões e configurações do sistema." },
];

export default function AlterarPermissoesModal({
  open,
  onOpenChange,
  user,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: AlterarPermissoesUser;
}) {
  // perfil atual (quando abrir, começa no role atual)
  const [perfilId, setPerfilId] = useState<string>(user.roleId);

  // se abrir para outro usuário, reseta seleção
 
  const currentRoleId = user.roleId;
  useMemo(() => setPerfilId(currentRoleId), [currentRoleId]);

  const selected = PERFIS_MOCK.find((p) => p.id === perfilId);
  const current = PERFIS_MOCK.find((p) => p.id === user.roleId);
  const { showToast } = useToast();
  function handleEditPermissoes() {
    try {
      

      showToast({
        message: "Permissões alteradas com sucesso!",
        variant: "success",
      });

      onOpenChange(false);
    } catch (err) {
      showToast({
        message: "Erro ao excluir o processo.",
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
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-purple-50 text-blue-600">
                <Shield size={20} />
              </div>
              <Dialog.Title className="text-sm font-semibold text-slate-900">
                Alterar Permissões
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
            <p className="text-xs text-slate-500">
              Alterando permissões de:{" "}
              <span className="font-semibold text-slate-700">{user.name}</span>
            </p>

            <div className="mt-4">
              <PerfilAcessoSelect
                label="Perfil de Acesso"
                options={PERFIS_MOCK}
                value={perfilId}
                onChange={setPerfilId}
              />
            </div>

            
            {selected ? (
              <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 h-5 w-5 rounded-full bg-white/70 border border-blue-200 flex items-center justify-center">
                    <span className="h-2 w-2 rounded-full bg-blue-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-blue-800">{selected.label}</p>
                    <p className="mt-1 text-xs text-blue-700">{selected.description}</p>
                  </div>
                </div>
              </div>
            ) : null}

            
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
              <span className="font-semibold">Atenção:</span>{" "}
              Esta alteração terá efeito imediato e mudará as permissões de acesso de{" "}
              <span className="font-semibold">{user.name}</span>{" "}
              de{" "}
              <span className="font-semibold">{current?.label ?? user.roleId}</span>{" "}
              para{" "}
              <span className="font-semibold">{selected?.label ?? "—"}</span>.
            </div>
          </div>

          <div className="h-px bg-slate-200" />

          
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
              onClick={handleEditPermissoes}
              className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Alterar Permissões
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
