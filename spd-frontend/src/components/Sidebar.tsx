import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Plus,
  Settings,
  LogOut,
} from "lucide-react";
import ConfiguraçõesMenu from "./ui/ConfiguraçõesMenu";



export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col pt-8">
      <div className="flex items-center px-6 pt-2 gap-3 mb-8">
        <div className="w-12 h-11 rounded-lg bg-blue-600 flex items-center justify-center px-1">
          <FileText className="w-7 h-7 text-white" />
        </div>

        <div className="flex flex-col leading-tight">
          <span className="text-base font-semibold text-titulos ">SGP</span>
          <span className="text-xs text-gray-500 ">
            Sistema de Gestão de Processos
          </span>
        </div>
      </div>
      <div className="pb-6 mb-8 border-b border-gray-300 -mx-6"></div>
      <nav className="flex flex-col gap-2 px-6">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-md ${
              isActive
                ? "bg-blue-100 text-azul"
                : "text-titulos hover:bg-slate-100"
            }`
          }
        >
          <LayoutDashboard size={18} />
          Templates
        </NavLink>

        <NavLink
          to="/processos"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-md ${
              isActive
                ? "bg-blue-100 text-azul"
                : "text-titulos hover:bg-slate-100"
            }`
          }
        >
          <FileText size={18} />
          Processos
        </NavLink>

        <NavLink
          to="/novo-processo"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-md ${
              isActive
                ? "bg-blue-100 text-azul"
                : "text-titulos hover:bg-slate-100"
            }`
          }
        >
          <Plus size={18} />
          Novo Processo
        </NavLink>
      </nav>

      <div className="mt-auto px-6 pb-6 ">
        <div className="pb-6 mb-8 border-b border-gray-300 -mx-12"></div>
        <div className="flex flex-col gap-2">
        <ConfiguraçõesMenu />


        <button className="w-full flex items-center gap-3 pr-16 mt-auto py-2 rounded-md text-gray-600 hover:bg-slate-100">
          <LogOut size={18} />
          Sair
        </button>
        <div className="w-full h-11 pb-10 pt-6 rounded-lg bg-gray-100 flex items-center justify-start px-1">
          <div className="mt-4 text-xs text-gray-500">
            <span className="block text-gray-700">Usuário:</span>

            <strong className="block text-gray-700">Admin Sistema</strong>

            <span className="block ">Secretaria do Estado</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
