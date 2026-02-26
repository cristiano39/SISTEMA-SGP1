import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Shield,
  Lock,
  Eye,
  History,
  Trash2,
  Info,
  Smartphone,
  Bell,
  AlertTriangle,
} from "lucide-react";
import TrocarPasswordModal from "../components/TrocarSenhaModal";


type ToggleRowProps = {
  title: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  leftIcon?: React.ReactNode;
};

function ToggleRow({ title, description, checked, onChange, leftIcon }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 px-4 py-4">
      <div className="flex items-start gap-3">
        {leftIcon ? <div className="mt-0.5 text-slate-500">{leftIcon}</div> : null}
        <div>
          <p className="text-sm font-semibold text-slate-900">{title}</p>
          <p className="mt-0.5 text-xs text-slate-500">{description}</p>
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={[
          "relative inline-flex h-5 w-9 items-center rounded-full transition",
          checked ? "bg-slate-900" : "bg-slate-300",
        ].join(" ")}
      >
        <span
          className={[
            "inline-block h-4 w-4 rounded-full bg-white shadow transition",
            checked ? "translate-x-4" : "translate-x-1",
          ].join(" ")}
        />
      </button>
    </div>
  );
}

function SectionCard({
  icon,
  title,
  subtitle,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-start gap-3 p-6">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-slate-50 text-slate-700">
          {icon}
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">{title}</p>
          {subtitle ? <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p> : null}
        </div>
      </div>

      <div className="px-6 pb-6">{children}</div>
    </section>
  );
}

export default function PrivacidadeSeguranca() {
  const navigate = useNavigate();

  // mocks / estados locais (depois troca por dados do backend)
  const [twoFA, setTwoFA] = useState(false);
  const [loginAlerts, setLoginAlerts] = useState(true);
  const [suspiciousAlerts, setSuspiciousAlerts] = useState(true);

  const [perfilVisivel, setPerfilVisivel] = useState(true);
  const [mostrarEmail, setMostrarEmail] = useState(false);
  const [mostrarTelefone, setMostrarTelefone] = useState(false);
  const [coletaUso, setColetaUso] = useState(false);
  const [compartilharTerceiros, setCompartilharTerceiros] = useState(false);
   const [open, setOpen] = useState(false);

  const ultimaAlteracaoSenha = useMemo(() => "há 30 dias", []);

  return (
    <div className="w-full max-w-7xl mx-auto pt-6 pb-10">
      <h1 className="text-2xl font-semibold text-slate-900">Privacidade e Segurança</h1>
      <p className="mt-1 text-sm text-slate-500">Configure suas preferências de segurança</p>

     
      <div className="mt-6 space-y-6">
        
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-4">
            

            <div className="ml-2 flex items-start gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600">
                <Shield size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Privacidade e Segurança</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Gerencie suas configurações de privacidade e segurança
                </p>
              </div>
            </div>
          </div>
        </div>

        
        <SectionCard
          icon={<Lock size={18} />}
          title="Segurança da Conta"
          subtitle="Proteja sua conta com configurações de segurança"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 px-4 py-4">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 text-slate-500">
                  <Lock size={16} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Senha</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Última alteração: {ultimaAlteracaoSenha}
                  </p>
                </div>
              </div>

              <button
        className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold"
        onClick={() => setOpen(true)}
      >
        Trocar Senha
      </button>
            </div>

            <ToggleRow
              title="Autenticação de Dois Fatores"
              description="Adicione uma camada extra de segurança à sua conta"
              checked={twoFA}
              onChange={setTwoFA}
              leftIcon={<Smartphone size={16} />}
            />

            <ToggleRow
              title="Notificações de Login"
              description="Receba alertas quando houver login em sua conta"
              checked={loginAlerts}
              onChange={setLoginAlerts}
              leftIcon={<Bell size={16} />}
            />

            <ToggleRow
              title="Alertas de Atividade Suspeita"
              description="Seja notificado sobre atividades incomuns"
              checked={suspiciousAlerts}
              onChange={setSuspiciousAlerts}
              leftIcon={<AlertTriangle size={16} />}
            />
          </div>
        </SectionCard>

        
        <SectionCard
          icon={<Eye size={18} />}
          title="Privacidade de Dados"
          subtitle="Controle como seus dados são usados e compartilhados"
        >
          <div className="space-y-3">
            <ToggleRow
              title="Visibilidade do Perfil"
              description="Permitir que outros usuários vejam seu perfil"
              checked={perfilVisivel}
              onChange={setPerfilVisivel}
            />
            <ToggleRow
              title="Exibir E-mail no Perfil"
              description="Mostrar seu e-mail para outros usuários"
              checked={mostrarEmail}
              onChange={setMostrarEmail}
            />
            <ToggleRow
              title="Exibir Telefone no Perfil"
              description="Mostrar seu telefone para outros usuários"
              checked={mostrarTelefone}
              onChange={setMostrarTelefone}
            />
            <ToggleRow
              title="Coleta de Dados de Uso"
              description="Permitir coleta de dados para melhorar o sistema"
              checked={coletaUso}
              onChange={setColetaUso}
            />
            <ToggleRow
              title="Compartilhamento com Terceiros"
              description="Compartilhar dados com parceiros para fins analíticos"
              checked={compartilharTerceiros}
              onChange={setCompartilharTerceiros}
            />
          </div>
        </SectionCard>

        

        
        <div className="rounded-2xl border border-blue-200 bg-blue-50 px-6 py-5">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 text-blue-600">
              <Info size={18} />
            </div>
            <div className="text-sm text-blue-900">
              <p className="text-sm font-semibold">Proteção de Dados - LGPD</p>
              <p className="mt-2 text-xs text-blue-800">
                Este sistema está em conformidade com a Lei Geral de Proteção de Dados (LGPD).
                Seus dados pessoais são processados de forma segura e apenas para finalidades
                administrativas do Estado do Rio Grande do Sul.
              </p>
              <ul className="mt-3 space-y-1 text-xs text-blue-800">
                <li>✓ Seus dados são criptografados e armazenados com segurança</li>
                <li>✓ Você tem direito de acesso, correção e exclusão dos seus dados</li>
                <li>✓ Não compartilhamos dados com terceiros sem seu consentimento</li>
              </ul>
            </div>
          </div>
        </div>

       
            

          
            <TrocarPasswordModal
        open={open}
        onOpenChange={setOpen}
        onConfirm={({ password }) => {
          console.log("enviar pro backend", password);
        }}
      />
          
        </div>
      </div>
    
  );
}
