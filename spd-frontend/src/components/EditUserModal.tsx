import * as Dialog from "@radix-ui/react-dialog";
import { X, UserCog, Mail, Phone, Building2 } from "lucide-react";
import { useToast } from "@/components/toast/ToastProvider";

export type EditUserData = {
  name: string;
  email: string;
  phone: string;
  setor: string;
};

export default function EditUser({
  open,
  onOpenChange,
  user,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: EditUserData;
}) {

  const { showToast } = useToast();
  function handleEditUser() {
    try {
     

      showToast({
        message: "Usuário editado com sucesso!",
        variant: "success",
      });

      onOpenChange(false);
    } catch {
      showToast({
        message: "Erro ao editar informações do usuário.",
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
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600">
                <UserCog size={20} />
              </div>
              <Dialog.Title className="text-sm font-semibold text-slate-900">
                Editar Usuário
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

          <div className="p-6 space-y-4">
            <Field label="Nome Completo *" defaultValue={user.name} />
            <Field
              label="E-mail *"
              defaultValue={user.email}
              leftIcon={<Mail size={16} className="text-slate-400" />}
            />
            <Field
              label="Telefone"
              defaultValue={user.phone}
              leftIcon={<Phone size={16} className="text-slate-400" />}
            />
            <Field
              label="Setor"
              defaultValue={user.setor}
              leftIcon={<Building2 size={16} className="text-slate-400" />}
            />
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
            onClick={handleEditUser}
              className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Salvar Alterações
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Field({
  label,
  defaultValue,
  leftIcon,
}: {
  label: string;
  defaultValue?: string;
  leftIcon?: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700">
        {label}
      </label>
      <div className="mt-2 flex h-10 items-center gap-2 rounded-lg bg-slate-100 px-3">
        {leftIcon}
        <input
          defaultValue={defaultValue}
          className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
      </div>
    </div>
  );
}
