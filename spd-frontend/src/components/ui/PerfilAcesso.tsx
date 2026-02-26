import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";

export type PerfilAcesso = {
  id: string;          // futuro: id do backend
  label: string;       // "Servidor", "Gestor"...
  description: string; // texto abaixo do campo
};

export default function PerfilAcessoSelect({
  label = "Perfil de Acesso *",
  placeholder = "Selecione um perfil",
  options,
  value,
  onChange,
}: {
  label?: string;
  placeholder?: string;
  options: PerfilAcesso[];
  value?: string; // id selecionado
  onChange: (id: string) => void;
}) {
  const selected = options.find((o) => o.id === value);

  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700">{label}</label>

      <Select.Root value={value} onValueChange={onChange}>
        <Select.Trigger
          className="
            mt-2 flex h-10 w-full items-center justify-between rounded-lg bg-slate-100 px-3
            text-sm text-slate-700 outline-none
            focus:ring-2 focus:ring-slate-200
          "
          aria-label="Perfil de acesso"
        >
          <Select.Value placeholder={placeholder} />
          <Select.Icon className="text-slate-500">
            <ChevronDown size={16} />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Content
            position="popper"
            sideOffset={8}
            className="
              z-[999] w-[var(--radix-select-trigger-width)]
              overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg
            "
          >
            <Select.Viewport className="p-1">
              {options.map((opt) => (
                <Select.Item
                  key={opt.id}
                  value={opt.id}
                  className="
                    relative flex cursor-pointer select-none items-center rounded-lg px-3 py-2 text-sm
                    text-slate-700 outline-none
                    data-[highlighted]:bg-slate-50
                  "
                >
                  <Select.ItemText>{opt.label}</Select.ItemText>

                  <Select.ItemIndicator className="absolute right-3 text-slate-500">
                    <Check size={16} />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>

      {/* descrição do perfil selecionado */}
      <p className="mt-2 text-xs text-slate-500">
        {selected?.description ?? "Selecione um perfil para ver as permissões."}
      </p>
    </div>
  );
}
