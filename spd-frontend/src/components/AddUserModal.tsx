import * as Dialog from "@radix-ui/react-dialog";
import { X, UserPlus, Mail, Phone, Building2, Briefcase, ChevronDown, Eye } from "lucide-react";
import PerfilAcessoSelect, { PerfilAcesso } from "@/components/ui/PerfilAcesso";
import { useState } from "react";
import { useToast } from "@/components/toast/ToastProvider";

const PERFIS_MOCK: PerfilAcesso[] = [
  {
    id: "auditor",
    label: "Auditor",
    description: "Pode visualizar documentos e relatórios, sem permissão de edição.",
  },
  {
    id: "servidor",
    label: "Servidor",
    description: "Pode criar documentos e editar seus próprios documentos.",
  },
  {
    id: "gestor",
    label: "Gestor",
    description: "Pode criar, editar e aprovar documentos do seu setor.",
  },
  {
    id: "admin",
    label: "Administrador",
    description: "Acesso total: gerencia usuários, permissões e configurações do sistema.",
  },
];




export default function AddUserModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
     const [perfilId, setPerfilId] = useState<string>("servidor");
     const { showToast } = useToast();
  function handleAddUser() {
    try {
      

      showToast({
        message: "Usuário adicionado com sucesso!",
        variant: "success",
      });

      onOpenChange(false);
    } catch (err) {
      showToast({
        message: "Erro ao adicionar o usuário.",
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
            fixed left-1/2 top-1/2 z-50 w-[min(920px,92vw)]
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
                <UserPlus size={20} />
              </div>
              <Dialog.Title className="text-sm font-semibold text-slate-900">
                Adicionar Novo Usuário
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
  
  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
   
    <div className="md:col-span-2">
      <p className="text-xs font-semibold text-slate-700">Informações Pessoais</p>
    </div>

    
    <Field label="Nome Completo *" placeholder="Digite o nome completo" />
    <Field
      label="E-mail *"
      placeholder="usuario@secretaria.gov.br"
      leftIcon={<Mail size={16} className="text-slate-400" />}
    />

    
    <Field
      label="Telefone"
      placeholder="(00) 00000-0000"
      leftIcon={<Phone size={16} className="text-slate-400" />}
    />
    <Field
      label="Setor"
      placeholder="Digite o setor"
      leftIcon={<Building2 size={16} className="text-slate-400" />}
    />

    
    <Field
      label="Cargo"
      placeholder="Digite o cargo"
      leftIcon={<Briefcase size={16} className="text-slate-400" />}
    />
    <PerfilAcessoSelect
  options={PERFIS_MOCK}
  value={perfilId}
  onChange={setPerfilId}
/>
   
    <div className="md:col-span-2 pt-2">
      <p className="text-xs font-semibold text-slate-700">Credenciais de Acesso</p>
    </div>

    
    <PasswordField label="Senha *" placeholder="Digite a senha" />
    <PasswordField label="Confirmar Senha *" placeholder="Confirme a senha" />

    
    <div className="md:col-span-2">
      <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">
        <p className="text-xs font-semibold">Requisitos da senha:</p>
        <ul className="mt-2 list-disc space-y-1 pl-4 text-xs">
          <li>Mínimo de 6 caracteres</li>
          <li>Recomendado: combinação de letras, números e caracteres especiais</li>
        </ul>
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
            onClick={handleAddUser}
              className="w-1/2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <span className="inline-flex items-center justify-center gap-2">
                <UserPlus size={16} />
                Adicionar Usuário
              </span>
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold text-slate-700">{children}</p>;
}

function Field({
  label,
  placeholder,
  leftIcon,
}: {
  label: string;
  placeholder: string;
  leftIcon?: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700">{label}</label>
      <div className="mt-2 flex h-10 items-center gap-2 rounded-lg bg-slate-100 px-3">
        {leftIcon}
        <input
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
      </div>
    </div>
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

function SelectField({
  label,
  value,
  helper,
}: {
  label: string;
  value: string;
  helper?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700">{label}</label>

      <button
        type="button"
        className="mt-2 flex h-10 w-full items-center justify-between rounded-lg bg-slate-100 px-3 text-left text-sm text-slate-700"
      >
        <span>{value}</span>
        <ChevronDown size={16} className="text-slate-500" />
      </button>

      {helper ? <p className="mt-2 text-xs text-slate-500">{helper}</p> : null}
    </div>
  );
}
