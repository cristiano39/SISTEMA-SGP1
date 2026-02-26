import { useMemo, useState } from "react";
import { FileText, Plus } from "lucide-react";
import { useToast } from "@/components/toast/ToastProvider";
import { FundoBranco } from "@/components/FundoBranco";


import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SetorOption = { id: string; label: string };

const SETORES_MOCK: SetorOption[] = [
  { id: "rh", label: "Recursos Humanos" },
  { id: "fin", label: "Financeiro" },
  { id: "jur", label: "Jurídico" },
  { id: "adm", label: "Administração Geral" },
];

type FormState = {
  nomePrograma: string;
  assunto: string;
  interessado: string;
  setorResponsavelId: string;
  descricao: string;
  prazoConclusao: string;

  edital: string;
  proa: string;
  fpe: string;
  termoColaboracao: string;
  gestor: string;
  suplente: string;

  uo: string;
  descricaoUo: string;
  projetoAtividade: string;
  descricaoProjetoAtividade: string;
  subprojeto: string;
  descricaoSubprojeto: string;
  codigoRecurso: string;
  descricaoRecurso: string;
  numeroSro: string;
  numeroSolicitacaoEmpenho: string;
  codigoNad: string;
  descricaoNad: string;

  razaoSocialUniversidade: string;
  siglaUniversidade: string;
  representanteLegalUniversidade: string;
  cpfRepresentanteUniversidade: string;
  cnpjUniversidade: string;
  contaCorrenteUniversidade: string;
  curso: string;
  numeroCotasPrograma: string;

  temMantenedora: boolean;
  razaoSocialMantenedora: string;
  siglaMantenedora: string;
  representanteLegalMantenedora: string;
  cpfRepresentanteMantenedora: string;
};

const INITIAL_STATE: FormState = {
  nomePrograma: "",
  assunto: "",
  interessado: "",
  setorResponsavelId: "",
  descricao: "",
  prazoConclusao: "",

  edital: "",
  proa: "",
  fpe: "",
  termoColaboracao: "",
  gestor: "",
  suplente: "",

  uo: "",
  descricaoUo: "",
  projetoAtividade: "",
  descricaoProjetoAtividade: "",
  subprojeto: "",
  descricaoSubprojeto: "",
  codigoRecurso: "",
  descricaoRecurso: "",
  numeroSro: "",
  numeroSolicitacaoEmpenho: "",
  codigoNad: "",
  descricaoNad: "",

  razaoSocialUniversidade: "",
  siglaUniversidade: "",
  representanteLegalUniversidade: "",
  cpfRepresentanteUniversidade: "",
  cnpjUniversidade: "",
  contaCorrenteUniversidade: "",
  curso: "",
  numeroCotasPrograma: "",

  temMantenedora: false,
  razaoSocialMantenedora: "",
  siglaMantenedora: "",
  representanteLegalMantenedora: "",
  cpfRepresentanteMantenedora: "",
};

export default function NovoProcesso() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const { showToast } = useToast();

  const setorSelecionado = useMemo(
    () => SETORES_MOCK.find((s) => s.id === form.setorResponsavelId),
    [form.setorResponsavelId]
  );

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit() {
    // no futuro: enviar pro backend
    console.log("Criar processo:", form);
  }

  function handleCriarProcesso() {
  const missing = getMissingFields(form);

  if (missing.length > 0) {
    showToast({
      title: "Campos obrigatórios faltando",
      message:
        missing.length === 1
          ? `Falta preencher: ${missing[0]}.`
          : `Faltam preencher: ${missing.join(", ")}.`,
      variant: "error",
      duration: 5000,
    });
    return; // bloqueia o submit
  }

  try {
    handleSubmit();

    const nome = form.nomePrograma.trim() || form.assunto.trim() || "Processo";
    showToast({
      title: "Processo criado",
      message: `Processo "${nome}" criado com sucesso!`,
      variant: "success",
    });
  } catch {
    showToast({
      title: "Erro",
      message: "Erro ao criar o processo.",
      variant: "error",
    });
  }
}

  const REQUIRED_FIELDS: Array<{
  key: keyof FormState;
  label: string;
}> = [
  { key: "nomePrograma", label: "Nome do Programa" },
  { key: "assunto", label: "Assunto" },
  { key: "setorResponsavelId", label: "Setor Responsável" },
  { key: "descricao", label: "Descrição" },
];

function getMissingFields(form: FormState) {
  return REQUIRED_FIELDS
    .filter(({ key }) => String(form[key] ?? "").trim().length === 0)
    .map(({ label }) => label);
}

  return (
    <div className="w-full max-w-7xl mx-auto pt-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-slate-900">Novo Processo</h1>
        <p className="text-sm text-slate-500">Cadastre um novo processo no sistema</p>
      </div>

      
      <div className="mt-6">
        <FundoBranco>
          {/* topo do card */}
          <div className="flex items-center gap-3 px-6 pt-6">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-slate-700">
              <FileText size={18} />
            </div>
            <p className="text-sm font-semibold text-slate-900">Novo Processo</p>
          </div>

          <div className="px-6 pb-8 pt-6">
            
            <SectionTitle>Informações Básicas</SectionTitle>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <Input
                label="Nome do Programa *"
                placeholder="Digite o nome do programa"
                value={form.nomePrograma}
                onChange={(v) => setField("nomePrograma", v)}
              />
              <Input
                label="Assunto *"
                placeholder="Digite o assunto do processo"
                value={form.assunto}
                onChange={(v) => setField("assunto", v)}
              />

              <Input
                label="Interessado"
                placeholder="Nome do interessado ou requerente"
                value={form.interessado}
                onChange={(v) => setField("interessado", v)}
              />

              {/* select Radix */}
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Setor Responsável *
                </label>

                <div className="mt-2">
                  <Select
                    value={form.setorResponsavelId}
                    onValueChange={(v) => setField("setorResponsavelId", v)}
                  >
                    <SelectTrigger className="h-10 rounded-lg bg-slate-100 border-0 shadow-none focus:ring-2 focus:ring-slate-200">
                      <SelectValue placeholder="Selecione o setor" />
                    </SelectTrigger>

                    <SelectContent>
                      {SETORES_MOCK.map((s) => (
                        <SelectItem key={s.id} value={s.id}>
                          {s.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                
                <p className="mt-2 text-xs text-slate-500">
                  {setorSelecionado
                    ? `Setor selecionado: ${setorSelecionado.label}`
                    : "Selecione um setor responsável pelo processo."}
                </p>
              </div>

              <Textarea
                className="md:col-span-2"
                label="Descrição *"
                placeholder="Descreva detalhadamente o processo..."
                value={form.descricao}
                onChange={(v) => setField("descricao", v)}
              />

              <Input
                className="md:col-span-2"
                label="Prazo para Conclusão"
                placeholder="Ex: 30 dias"
                value={form.prazoConclusao}
                onChange={(v) => setField("prazoConclusao", v)}
              />
            </div>

            <Divider />

            
            <SectionTitle>Dados do Processo</SectionTitle>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <Input label="Edital" placeholder="Ex: 01/2025" value={form.edital} onChange={(v) => setField("edital", v)} />
              <Input label="PROA (Processo Administrativo)" placeholder="Ex: 25/2500-0000016-2" value={form.proa} onChange={(v) => setField("proa", v)} />

              <Input label="FPE" placeholder="Ex: 0372/2025" value={form.fpe} onChange={(v) => setField("fpe", v)} />
              <Input label="Termo de Colaboração" placeholder="Digite o número do termo" value={form.termoColaboracao} onChange={(v) => setField("termoColaboracao", v)} />

              <Input label="Gestor" placeholder="Nome completo do gestor" value={form.gestor} onChange={(v) => setField("gestor", v)} />
              <Input label="Suplente" placeholder="Nome completo do suplente" value={form.suplente} onChange={(v) => setField("suplente", v)} />
            </div>

            <Divider />

            
            <SectionTitle>Informações Orçamentárias</SectionTitle>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <Input label="Unidade Orçamentária (UO)" placeholder="Ex: 25.01 - Gabinete e Órgãos Centrais" value={form.uo} onChange={(v) => setField("uo", v)} />
              <Input label="Descrição da UO" placeholder="Descrição da unidade orçamentária" value={form.descricaoUo} onChange={(v) => setField("descricaoUo", v)} />

              <Input label="Projeto/Atividade" placeholder="Código do projeto/atividade" value={form.projetoAtividade} onChange={(v) => setField("projetoAtividade", v)} />
              <Input label="Descrição do Projeto/Atividade" placeholder="Descrição do projeto/atividade" value={form.descricaoProjetoAtividade} onChange={(v) => setField("descricaoProjetoAtividade", v)} />

              <Input label="Subprojeto" placeholder="Ex: 3471.00001 - Professor do Amanhã" value={form.subprojeto} onChange={(v) => setField("subprojeto", v)} />
              <Input label="Descrição do Subprojeto" placeholder="Descrição do subprojeto" value={form.descricaoSubprojeto} onChange={(v) => setField("descricaoSubprojeto", v)} />

              <Input label="Código do Recurso" placeholder="Código do recurso" value={form.codigoRecurso} onChange={(v) => setField("codigoRecurso", v)} />
              <Input label="Descrição do Recurso" placeholder="Descrição do recurso" value={form.descricaoRecurso} onChange={(v) => setField("descricaoRecurso", v)} />

              <Input label="N° da SRO" placeholder="Número da SRO" value={form.numeroSro} onChange={(v) => setField("numeroSro", v)} />
              <Input label="N° da Solicitação de Empenho" placeholder="Número" value={form.numeroSolicitacaoEmpenho} onChange={(v) => setField("numeroSolicitacaoEmpenho", v)} />

              <Input label="Código da Natureza da Despesa (NAD)" placeholder="Ex: 3.3.90.32.3210" value={form.codigoNad} onChange={(v) => setField("codigoNad", v)} />
              <Input label="Descrição NAD" placeholder="Ex: Mensalidades Escolares" value={form.descricaoNad} onChange={(v) => setField("descricaoNad", v)} />
            </div>

            <Divider />

           
            <SectionTitle>Dados da Universidade (ICES)</SectionTitle>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <Input label="Razão Social da Universidade" placeholder="Razão social completa" value={form.razaoSocialUniversidade} onChange={(v) => setField("razaoSocialUniversidade", v)} />
              <Input label="Sigla da Universidade" placeholder="Ex: UFRJ" value={form.siglaUniversidade} onChange={(v) => setField("siglaUniversidade", v)} />

              <Input label="Representante Legal" placeholder="Nome completo do representante" value={form.representanteLegalUniversidade} onChange={(v) => setField("representanteLegalUniversidade", v)} />
              <Input label="CPF do Representante Legal" placeholder="000.000.000-00" value={form.cpfRepresentanteUniversidade} onChange={(v) => setField("cpfRepresentanteUniversidade", v)} />

              <Input label="CNPJ" placeholder="00.000.000/0000-00" value={form.cnpjUniversidade} onChange={(v) => setField("cnpjUniversidade", v)} />
              <Input label="Conta Corrente" placeholder="Número da conta corrente" value={form.contaCorrenteUniversidade} onChange={(v) => setField("contaCorrenteUniversidade", v)} />

              <Input label="Curso" placeholder="Nome do curso" value={form.curso} onChange={(v) => setField("curso", v)} />
              <Input label="Número de Cotas do Programa" placeholder="Quantidade de cotas (opcional)" value={form.numeroCotasPrograma} onChange={(v) => setField("numeroCotasPrograma", v)} />
            </div>

            <Divider />

            
            <div className="flex items-center justify-between">
              <SectionTitle>Dados da Mantenedora</SectionTitle>

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
                Tem Mantenedora?
                <button
                  type="button"
                  onClick={() => setField("temMantenedora", !form.temMantenedora)}
                  className={[
                    "relative h-5 w-9 rounded-full transition-colors",
                    form.temMantenedora ? "bg-slate-900" : "bg-slate-200",
                  ].join(" ")}
                  aria-pressed={form.temMantenedora}
                >
                  <span
                    className={[
                      "absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform",
                      form.temMantenedora ? "translate-x-4" : "translate-x-0.5",
                    ].join(" ")}
                  />
                </button>
              </label>
            </div>

            {form.temMantenedora ? (
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <Input
                  label="Razão Social da Mantenedora *"
                  placeholder="Razão social completa"
                  value={form.razaoSocialMantenedora}
                  onChange={(v) => setField("razaoSocialMantenedora", v)}
                />
                <Input
                  label="Sigla da Mantenedora *"
                  placeholder="Sigla"
                  value={form.siglaMantenedora}
                  onChange={(v) => setField("siglaMantenedora", v)}
                />
                <Input
                  label="Nome do Representante Legal da Mantenedora *"
                  placeholder="Nome completo"
                  value={form.representanteLegalMantenedora}
                  onChange={(v) => setField("representanteLegalMantenedora", v)}
                />
                <Input
                  label="CPF do Representante Legal da Mantenedora *"
                  placeholder="000.000.000-00"
                  value={form.cpfRepresentanteMantenedora}
                  onChange={(v) => setField("cpfRepresentanteMantenedora", v)}
                />
              </div>
            ) : null}

            
            <div className="mt-8">
              <button
            type="button"
            onClick={handleCriarProcesso}
                className="w-full rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-900"
              >
                <span className="inline-flex items-center justify-center gap-2">
                  <Plus size={16} />
                  Criar Processo
                </span>
              </button>
            </div>
          </div>
        </FundoBranco>
      </div>
    </div>
  );
}



function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-sm font-semibold text-slate-900">{children}</h2>;
}

function Divider() {
  return <div className="my-8 h-px bg-slate-200" />;
}

function Input({
  label,
  placeholder,
  value,
  onChange,
  className = "",
}: {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-xs font-semibold text-slate-700">{label}</label>
      <div className="mt-2 flex h-10 items-center rounded-lg bg-slate-100 px-3">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
      </div>
    </div>
  );
}

function Textarea({
  label,
  placeholder,
  value,
  onChange,
  className = "",
}: {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-xs font-semibold text-slate-700">{label}</label>
      <div className="mt-2 rounded-lg bg-slate-100 px-3 py-2">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="min-h-[92px] w-full resize-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
      </div>
    </div>
  );
}
