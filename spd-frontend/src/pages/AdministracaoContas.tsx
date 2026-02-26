import {
  Users,
  UserPlus,
  Search,
  MoreVertical,
  Mail,
  Phone,
  Building2,
  Clock,
  UserCircle2,
} from "lucide-react";
import SearchBar from "@/components/SearchBar";
import CardUsuario, { UserRow } from "@/components/CardUsuario";
import AddUserModal from "@/components/AddUserModal";
import { useState, } from "react";


type Status = "Ativo" | "Inativo";

type Role = "Admin" | "Gestor" | "Servidor" | "Auditor";





const MOCK_USERS: UserRow[] = [
  {
    name: "Admin Sistema",
    role: "Admin",
    status: "Ativo",
    email: "admin@secretaria.gov.br",
    phone: "(11) 98765-4321",
    setor: "Administração Geral",
    lastAccess: "Agora",
  },
  {
    name: "João Silva Santos",
    role: "Gestor",
    status: "Ativo",
    email: "joao.silva@secretaria.gov.br",
    phone: "(11) 98765-1234",
    setor: "Recursos Humanos",
    lastAccess: "Há 2 horas",
  },
  {
    name: "Maria Oliveira Costa",
    role: "Servidor",
    status: "Ativo",
    email: "maria.oliveira@secretaria.gov.br",
    phone: "(11) 98765-5678",
    setor: "Financeiro",
    lastAccess: "Há 5 horas",
  },
  {
    name: "Carlos Eduardo Pereira",
    role: "Auditor",
    status: "Ativo",
    email: "carlos.pereira@secretaria.gov.br",
    phone: "(11) 98765-9012",
    setor: "Jurídico",
    lastAccess: "Há 1 dia",
  },
  
];

export default function AdministracaoContas() {
 //no futuro conectar isso com backend para pegar os dados reais, por enquanto é só mock mesmo
  const totalUsuarios = 5;
  const usuariosAtivos = 4;
  const administradores = 1;
  const [openNovoUsuario, setOpenNovoUsuario] = useState(false);

  return (
    <div className="w-full max-w-7xl mx-auto pt-6">
      <h1 className="text-2xl font-semibold text-slate-900">Administração de Contas</h1>
      <p className="mt-1 text-sm text-slate-500">
        Gerencie usuários e permissões do sistema
      </p>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white">
        
        <div className="flex items-center justify-between gap-4 p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600">
              <Users size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Administração de Contas</p>
              <p className="text-xs text-slate-500">
                Gerencie usuários e permissões do sistema
              </p>
            </div>
          </div>

          <button
  type="button"
  onClick={() => setOpenNovoUsuario(true)}
  className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
>
  <UserPlus size={16} />
  Adicionar Usuário
</button>

        </div>

        {/* barra de busca (componente, só visual)+ filtrar */}
        <div className="px-6 pb-4">
          <div className="flex items-center gap-3">
            <SearchBar placeholder="Buscar usuário" />

            
          </div>
        </div>

        
        <div className="grid grid-cols-1 gap-3 px-6 pb-6 md:grid-cols-3">
          <MetricCard
            title="Total de Usuários"
            value={String(totalUsuarios)}
            tone="blue"
          />
          <MetricCard
            title="Usuários Ativos"
            value={String(usuariosAtivos)}
            tone="green"
          />
          <MetricCard
            title="Administradores"
            value={String(administradores)}
            tone="purple"
          />
        </div>

        
        <div className="px-6 pb-3">
          <div className="inline-flex rounded-full border border-slate-200 bg-white p-1">
            <button
              type="button"
              className="rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white"
            >
              Ativos (4)
            </button>
            <button
              type="button"
              className="rounded-full px-4 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Inativos (1)
            </button>
          </div>
        </div>

        
        <div className=" px-6 pb-6">
  <div className="rounded-2xl ">
    <div className="space-y-2">
  {MOCK_USERS.map((u) => (
    <div key={u.email} className="rounded-xl border border-slate-200">
      <CardUsuario user={u} />
    </div>
  ))}
</div>
  </div>
</div>
        
      </section>
      <AddUserModal
  open={openNovoUsuario}
  onOpenChange={setOpenNovoUsuario}
/>
    </div>
  );
}

function MetricCard({
  title,
  value,
  tone,
}: {
  title: string;
  value: string;
  tone: "blue" | "green" | "purple";
}) {
  const toneClasses =
    tone === "blue"
      ? "bg-blue-50 text-blue-700 border-blue-100"
      : tone === "green"
      ? "bg-green-50 text-green-700 border-green-100"
      : "bg-purple-50 text-purple-700 border-purple-100";

  return (
    <div className={`rounded-xl border p-4 ${toneClasses}`}>
      <p className="text-xs font-semibold opacity-90">{title}</p>
      <p className="mt-1 text-lg font-semibold">{value}</p>
    </div>
  );
}

function UserRowItem({ user }: { user: UserRow }) {
  return (
    <div className="flex items-start justify-between gap-4 p-5">
      <div className="flex gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-slate-100 text-slate-500">
          <UserCircle2 size={22} />
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-slate-900">{user.name}</p>

            <Badge variant="role" role={user.role} />
            <Badge variant="status" status={user.status} />
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
            <InfoItem icon={<Mail size={14} />} text={user.email} />
            <InfoItem icon={<Phone size={14} />} text={user.phone} />
            <InfoItem icon={<Building2 size={14} />} text={user.setor} />
            <InfoItem icon={<Clock size={14} />} text={`Último acesso: ${user.lastAccess}`} />
          </div>
        </div>
      </div>

      <button
        type="button"
        className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100"
        aria-label="Ações"
      >
        <MoreVertical size={18} />
      </button>
    </div>
  );
}

function InfoItem({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="text-slate-400">{icon}</span>
      <span className="truncate">{text}</span>
    </span>
  );
}

function Badge({
  variant,
  role,
  status,
}: {
  variant: "role" | "status";
  role?: Role;
  status?: Status;
}) {
  if (variant === "role") {
    const roleStyles: Record<Role, string> = {
      Admin: "bg-purple-50 text-purple-700 border-purple-100",
      Gestor: "bg-blue-50 text-blue-700 border-blue-100",
      Servidor: "bg-slate-50 text-slate-700 border-slate-200",
      Auditor: "bg-amber-50 text-amber-700 border-amber-100",
    };

    return (
      <span
        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${roleStyles[role!]}`}
      >
        {role}
      </span>
    );
  }

  const statusStyles: Record<Status, string> = {
    Ativo: "bg-green-50 text-green-700 border-green-100",
    Inativo: "bg-slate-100 text-slate-600 border-slate-200",
  };
  


  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${statusStyles[status!]}`}
    >
      {status}
    </span>
  );
}
