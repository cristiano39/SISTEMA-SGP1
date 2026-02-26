import {
  Mail,
  Phone,
  Building2,
  User,
  Lock,
  Camera,
  Shield,
} from "lucide-react";
import TrocarPasswordModal from "../components/TrocarSenhaModal";
import { useState } from "react";
import { useToast } from "@/components/toast/ToastProvider";

export default function Perfil() {
  const [open, setOpen] = useState(false);
  const { showToast } = useToast();
  function salvarAlterações() {
    try {
      

      showToast({
        message: "Alterações feitas com sucessso!",
        variant: "success",
      });

    } catch (err) {
      showToast({
        message: "Erro ao salvar alterações.",
        variant: "error",
      });
    }
  }
  return (
    <div className="w-full pt-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-semibold text-slate-900">Perfil</h1>
      <p className="mt-1 text-sm text-slate-500">
        Gerencie suas informações pessoais
      </p>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center gap-6 p-8">
          <div className="relative">
            <div className="grid h-20 w-20 place-items-center rounded-full bg-slate-100">
              <User className="text-slate-400" size={34} />
            </div>

            <button
              type="button"
              className="absolute bottom-0 right-0 grid h-8 w-8 place-items-center rounded-full bg-blue-600 text-white shadow-sm hover:bg-blue-700"
              aria-label="Alterar foto"
            >
              <span className="text-xs">
                <Camera size={16} />
              </span>
            </button>
          </div>

          <div>
            <p className="text-base font-semibold text-slate-900">
              Admin Sistema
            </p>
            <p className="text-sm text-slate-500">Administrador Principal</p>
            <p className="text-sm text-slate-500">Secretaria de Estado</p>
          </div>
        </div>

        <div className="h-px bg-slate-200" />

        <div className="p-8">
          <h2 className="text-sm font-semibold text-slate-700">
            Informações Pessoais
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field
              label="Nome Completo"
              icon={<User size={16} />}
              value="Admin Sistema"
            />
            <Field
              label="E-mail"
              icon={<Mail size={16} />}
              value="admin@secretaria.gov.br"
            />

            <Field
              label="Telefone"
              icon={<Phone size={16} />}
              value="(11) 98765-4321"
            />
            <Field
              label="Setor"
              icon={<Building2 size={16} />}
              value="Administração Geral"
            />

            <div className="md:col-span-2">
              <Field
                label="Cargo"
                icon={<Shield size={16} />}
                value="Administrador do Sistema"
              />
            </div>
          </div>

          <div className="my-8 h-px bg-slate-200" />

          <h2 className="text-sm font-semibold text-slate-700">Segurança</h2>
          <div className="mt-4">
            <button
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold"
              onClick={() => setOpen(true)}
            >
              Trocar Senha
            </button>
          </div>
        </div>

        <div className="h-px bg-slate-200" />

        <div className="flex items-center justify-end gap-3 p-6">
          <button
            type="button"
            className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={salvarAlterações}
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Salvar Alterações
          </button>
        </div>
      </section>
      <TrocarPasswordModal
        open={open}
        onOpenChange={setOpen}
        onConfirm={({ password }) => {
          console.log("enviar pro backend", password);
        }}
      />
    </div>
  );
}

function Field({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700">
        {label}
      </label>

      <div className="mt-2 flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700">
        <span className="text-slate-500">{icon}</span>
        <input
          value={value}
          readOnly
          className="w-full bg-transparent outline-none"
        />
      </div>
    </div>
  );
}
