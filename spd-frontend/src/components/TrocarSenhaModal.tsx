// essa é  pro Trocar senha feito pelo próprio usuário, não é o reset password que é feito pelo adminimport * as Dialog from "@radix-ui/react-dialog";


import { Eye, EyeOff, Lock, X } from "lucide-react";
import { useMemo, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useToast } from "@/components/toast/ToastProvider";

type ChangePasswordModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm?: (data: { password: string; confirmPassword: string }) => void;
};

export default function TrocarPasswordModal({
  open,
  onOpenChange,
  onConfirm,
}: ChangePasswordModalProps) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const canSubmit = useMemo(() => {
    if (!password || !confirmPassword) return false;
    if (password.length < 6) return false;
    if (password !== confirmPassword) return false;
    return true;
  }, [password, confirmPassword]);

  function handleCancel() {
    onOpenChange(false);
  }

  function handleConfirm() {
    onConfirm?.({ password, confirmPassword });
    onOpenChange(false);
  }
const { showToast } = useToast();

function handleSalvarSenha() {
  try {
    onConfirm?.({ password, confirmPassword });

    showToast({
      message: "Senha trocada com sucesso!",
      variant: "success",
    });

    onOpenChange(false);
  } catch {
    showToast({
      message: "Erro ao trocar a senha.",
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
          {/* header */}
          <div className="flex items-center justify-between gap-4 p-6">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600">
                <Lock size={18} />
              </div>

              <div className="leading-tight">
                <Dialog.Title className="text-sm font-semibold text-slate-900">
                  Trocar Senha
                </Dialog.Title>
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

          {/* body */}
          <div className="p-6">
            <p className="text-sm text-slate-500">
              Digite sua nova senha e confirme para alterá-la.
            </p>

            <div className="mt-5 space-y-4">
              <PasswordInput
                label="Nova Senha"
                placeholder="Digite a nova senha"
                value={password}
                onChange={setPassword}
                visible={showPass}
                onToggleVisible={() => setShowPass((v) => !v)}
              />

              <PasswordInput
                label="Confirmar Nova Senha"
                placeholder="Confirme a nova senha"
                value={confirmPassword}
                onChange={setConfirmPassword}
                visible={showConfirm}
                onToggleVisible={() => setShowConfirm((v) => !v)}
              />

              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-blue-800">
                <p className="text-xs font-semibold">Requisitos da senha:</p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs">
                  <li>Mínimo de 6 caracteres</li>
                  <li>Recomendado: combinação de letras e números</li>
                  <li>Evite informações pessoais óbvias</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="h-px bg-slate-200" />

          {/* footer */}
          <div className="flex items-center justify-between gap-3 p-6">
            <button
              type="button"
              className="w-1/2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              onClick={handleCancel}
            >
              Cancelar
            </button>

            <button
  type="button"
  onClick={handleSalvarSenha}
  disabled={!canSubmit}
  className="w-1/2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white
             hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
>
  Salvar Senha
</button>

          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function PasswordInput({
  label,
  placeholder,
  value,
  onChange,
  visible,
  onToggleVisible,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  visible: boolean;
  onToggleVisible: () => void;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700">{label}</label>

      <div className="mt-2 flex h-10 items-center gap-2 rounded-lg bg-slate-100 px-3">
        <input
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />

        <button
          type="button"
          onClick={onToggleVisible}
          className="grid h-8 w-8 place-items-center rounded-md text-slate-500 hover:bg-slate-200/60"
          aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  );
}
