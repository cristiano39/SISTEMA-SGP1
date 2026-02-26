import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { NavLink } from "react-router-dom";
import { Settings, User, Shield, Users } from "lucide-react";

export default function SettingsMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          className="w-full flex items-center gap-3 py-2 pr-16 rounded-md text-gray-600 hover:bg-slate-100"
        >
          <Settings size={18} />
          <span>Configurações</span>
        </button>
      </DropdownMenu.Trigger>

      
        <DropdownMenu.Content
          side="bottom"
          align="start"
          sideOffset={8}
          avoidCollisions={false}
          className="
            z-50 w-56 rounded-xl border border-gray-200 bg-white p-1  shadow-lg
            data-[state=open]:animate-in data-[state=closed]:animate-out
            data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0
            data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95
          "
        >
          <DropdownItem to="/perfil" icon={<User size={16} />} label="Perfil" />
          <DropdownItem
            to="/privacidade-segurança"
            icon={<Shield size={16} />}
            label="Privacidade e Segurança"
          />
          <DropdownMenu.Separator className="my-1 h-px bg-gray-100" />
          <DropdownItem
            to="/administração-contas"
            icon={<Users size={16} />}
            label="Administração de Contas"
          />

          

        
        </DropdownMenu.Content>
      
    </DropdownMenu.Root>
  );
}

function DropdownItem({
  to,
  icon,
  label,
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <DropdownMenu.Item asChild>
      <NavLink
        to={to}
        className="
          flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-gray-700
          outline-none hover:bg-gray-50
          data-[highlighted]:bg-gray-50
        "
      >
        {icon}
        <span>{label}</span>
      </NavLink>
    </DropdownMenu.Item>
  );
}
