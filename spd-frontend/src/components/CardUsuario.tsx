import { Mail, Phone, Building2, Clock, UserCircle2 } from "lucide-react";
import MenuAcoes from "@/components/MenuAcoes";
import EditUser from "@/components/EditUserModal";
import { useState } from "react";
import AlterarPermissoesModal from "@/components/PermissoesModal";
import ResetPasswordModal from "@/components/ResetPasswordModal";
import DesativarUserModal from "@/components/DesativarUserModal";
import ReactivateUserModal from "@/components/ReativarUserModal"; //nao vai ter o rende rno final do código nem no label por enquanto
import RemoverUserModal from "@/components/RemoverUserModal";

export type Status = "Ativo" | "Inativo";
export type Role = "Admin" | "Gestor" | "Servidor" | "Auditor";

export type UserRow = {
  name: string;
  role: Role;
  status: Status;
  email: string;
  phone: string;
  setor: string;
  lastAccess: string;
};

export default function CardUsuario({ user }: { user: UserRow }) {
  const [openEdit, setOpenEdit] = useState(false);
  const [openPerm, setOpenPerm] = useState(false);
  const [openReset, setOpenReset] = useState(false);
  const [openDeactivate, setOpenDeactivate] = useState(false);
  const [openReactivate, setOpenReactivate] = useState(false);
  const [openRemove, setOpenRemove] = useState(false);



  return (
    <>
      <div className="flex items-start justify-between gap-4 p-5">
        <div className="flex gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-slate-100 text-slate-500">
            <UserCircle2 size={22} />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-semibold text-slate-900">
                {user.name}
              </p>
              <Badge variant="role" role={user.role} />
              <Badge variant="status" status={user.status} />
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
              <Info icon={<Mail size={14} />} text={user.email} />
              <Info icon={<Phone size={14} />} text={user.phone} />
              <Info icon={<Building2 size={14} />} text={user.setor} />
              <Info
                icon={<Clock size={14} />}
                text={`Último acesso: ${user.lastAccess}`}
              />
            </div>
          </div>
        </div>

        <MenuAcoes
          items={[
            { label: "Editar usuário", onSelect: () => setOpenEdit(true) },
            { label: "Alterar Permissões", onSelect: () => setOpenPerm(true) },
            { label: "Redefinir Senha", onSelect: () => setOpenReset(true) },

            { label: "Desativar", danger: true, onSelect: () => setOpenDeactivate(true) },

            { label: "Remover Usuário", danger: true, onSelect: () => setOpenRemove(true) },
          ]}
        />
      </div>
      

      <EditUser
        open={openEdit}
        onOpenChange={setOpenEdit}
        user={{
          name: user.name,
          email: user.email,
          phone: user.phone,
          setor: user.setor,
        }}
      />
      <AlterarPermissoesModal
        open={openPerm}
        onOpenChange={setOpenPerm}
        user={{ name: user.name, roleId: user.role.toLowerCase() }} // se seus ids baterem
      />
      <ResetPasswordModal
  open={openReset}
  onOpenChange={setOpenReset}
  userName={user.name}
/>
<DesativarUserModal
  open={openDeactivate}
  onOpenChange={setOpenDeactivate}
  user={{
    name: user.name,
    email: user.email,
    setor: user.setor,
    perfil: user.role, // se quiser mostrar "Admin", "Gestor"...
    statusAtual: user.status,
  }}
/>
<RemoverUserModal
  open={openRemove}
  onOpenChange={setOpenRemove}
  user={{
    name: user.name,
    email: user.email,
    phone: user.phone,
    setor: user.setor,
    perfil: user.role,
    status: user.status,
    lastAccess: user.lastAccess,
  }}
/>


    </>
  );
}

function Info({ icon, text }: { icon: React.ReactNode; text: string }) {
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
    const styles: Record<Role, string> = {
      Admin: "bg-purple-50 text-purple-700 border-purple-100",
      Gestor: "bg-blue-50 text-blue-700 border-blue-100",
      Servidor: "bg-slate-50 text-slate-700 border-slate-200",
      Auditor: "bg-amber-50 text-amber-700 border-amber-100",
    };
    return (
      <span
        className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${styles[role!]}`}
      >
        {role}
      </span>
    );
  }

  const styles: Record<Status, string> = {
    Ativo: "bg-green-50 text-green-700 border-green-100",
    Inativo: "bg-slate-100 text-slate-600 border-slate-200",
  };

  return (
    <span
      className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${styles[status!]}`}
    >
      {status}
    </span>
  );
}
