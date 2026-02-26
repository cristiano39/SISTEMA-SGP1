import * as Dialog from "@radix-ui/react-dialog";
import { X, Lock, Eye } from "lucide-react";
import { useToast } from "@/components/toast/ToastProvider";
//essa é a troca de senha por admin, n pelo próprio usuário, que é a TrocarSenhaModal
export default function ResetPasswordModal({
  open,
  onOpenChange,
  userName,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userName: string;
}) {

  const { showToast } = useToast();
  function handleResetPassword() {
    try {
      
      showToast({
        message: "Senha redefinida com sucesso!",
        variant: "success",
      });

      onOpenChange(false);
    } catch (err) {
      showToast({
        message: "Erro ao redefinir a senha.",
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
                <Lock size={20} />
              </div>
              <Dialog.Title className="text-sm font-semibold text-slate-900">
                Redefinir Senha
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
              Redefinindo senha de:{" "}
              <span className="font-semibold text-slate-700">{userName}</span>
            </p>

            
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
              <div className="flex gap-2">
                <span className="mt-0.5 inline-block h-2 w-2 rounded-full bg-red-500" />
                <p>
                  O usuário receberá um e-mail notificando sobre a alteração de senha e será
                  solicitado a fazer login novamente.
                </p>
              </div>
            </div>

            
            <div className="mt-4 space-y-4">
              <PasswordField label="Nova Senha" placeholder="Digite a nova senha" />
              <PasswordField label="Confirmar Nova Senha" placeholder="Confirme a nova senha" />
            </div>

            
            <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-4">
              <p className="text-xs font-semibold text-blue-900">Requisitos da senha:</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-blue-700">
                <li>Mínimo de 6 caracteres</li>
                <li>Recomendado: combinação de letras, números e caracteres especiais</li>
                <li>Recomendado: Evite combinações óbvias</li>
              </ul>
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
            onClick={handleResetPassword}
              className="flex-1 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              Redefinir Senha
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function PasswordField({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700">{label}</label>
      <div className="mt-2 flex h-10 items-center gap-2 rounded-lg bg-slate-100 px-3">
        <input
          type="password"
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
        <button
          type="button"
          className="grid h-8 w-8 place-items-center rounded-md text-slate-500 hover:bg-slate-200/60"
          aria-label="Mostrar senha"
        >
          <Eye size={16} />
        </button>
      </div>
    </div>
  );
}
