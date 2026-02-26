import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import SetorSelect from "@/components/ui/SetorSelect";
import * as React from "react";
import { useToast } from "@/components/toast/ToastProvider";



export type ProcessoEdit = {
  id: string;

  // Informações Básicas
  nomePrograma?: string;
  assunto?: string;
  interessado?: string;
  setorResponsavel?: string;
  descricao?: string;
  prazoConclusao?: string;

  // Dados do Processo
  edital?: string;
  proa?: string;
  fpe?: string;
  termoColaboracao?: string;
  gestor?: string;
  suplente?: string;

  // Informações Orçamentárias
  uo?: string;
  descricaoUo?: string;
  projetoAtividade?: string;
  descricaoProjeto?: string;
  subprojeto?: string;
  descricaoSubprojeto?: string;
  codigoRecurso?: string;
  descricaoRecurso?: string;
  numeroSro?: string;
  numeroSolicitacaoEmpenho?: string;
  codigoNad?: string;
  descricaoNad?: string;

  // Dados da Universidade (ICES)
  razaoSocial?: string;
  sigla?: string;
  representanteLegal?: string;
  cpfRepresentante?: string;
  cnpj?: string;
  contaCorrente?: string;
  curso?: string;
  numeroCotas?: string;

  // Mantenedora
  temMantenedora?: boolean;
};

const SETORES_MOCK = [
  "Recursos Humanos",
  "Financeiro",
  "Jurídico",
  "Administração Geral",
];




export default function EditProcessoModal({
  open,
  onOpenChange,
  processo,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  processo: ProcessoEdit;
  onSave?: (data: ProcessoEdit) => void;
}) {
  const initial = useMemo(() => processo, [processo]);

  const [form, setForm] = useState<ProcessoEdit>(initial);
  

  useEffect(() => {
    setForm(initial);
  }, [initial]);

  const set = <K extends keyof ProcessoEdit>(key: K, value: ProcessoEdit[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));
  
  const [setorResponsavel, setSetorResponsavel] = React.useState("Recursos Humanos");
  const { showToast } = useToast();

function handleATTClick() {
  try {
  
    showToast({
      message: "Processo atualizado com sucesso!",
      variant: "success",
    });

    onOpenChange(false); // fecha o modal
  } catch (error) {
    showToast({
      message: "Erro ao atualizar o processo. Tente novamente.",
      variant: "error",
    });
    onOpenChange(false);
  }
}

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />

        <Dialog.Content
          className="
            fixed left-1/2 top-1/2 z-50 w-[min(980px,92vw)]
            -translate-x-1/2 -translate-y-1/2
            rounded-2xl border border-slate-200 bg-white shadow-2xl
            data-[state=open]:animate-in data-[state=closed]:animate-out
            data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0
            data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95
          "
        >
          
          <div className="flex items-center justify-between gap-4 px-6 py-5">
            <Dialog.Title className="text-sm font-semibold text-slate-900">
              Editar Processo
            </Dialog.Title>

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

          {/* body com scroll */}
          <div className="max-h-[72vh] overflow-y-auto px-6 py-5">
            
            <SectionTitle>Informações Básicas</SectionTitle>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field
                label="Nome do Programa *"
                value={form.nomePrograma ?? ""}
                onChange={(v) => set("nomePrograma", v)}
              />

              <Field
                label="Assunto *"
                value={form.assunto ?? ""}
                onChange={(v) => set("assunto", v)}
              />

              <Field
                label="Interessado"
                value={form.interessado ?? ""}
                onChange={(v) => set("interessado", v)}
              />

              <SetorSelect
  options={SETORES_MOCK}
  value={setorResponsavel}
  onChange={setSetorResponsavel}
/>


              <TextArea
                className="md:col-span-2"
                label="Descrição *"
                value={form.descricao ?? ""}
                onChange={(v) => set("descricao", v)}
                placeholder="Descreva o processo..."
                rows={3}
              />

              <Field
                className="md:col-span-2"
                label="Prazo para Conclusão"
                value={form.prazoConclusao ?? ""}
                onChange={(v) => set("prazoConclusao", v)}
                placeholder="dd/mm/aaaa"
              />
            </div>

            <Divider />

            
            <SectionTitle>Dados do Processo</SectionTitle>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field
                label="Edital"
                value={form.edital ?? ""}
                onChange={(v) => set("edital", v)}
                placeholder="Ex: 01/2025"
              />
              <Field
                label="PROA (Processo Administrativo)"
                value={form.proa ?? ""}
                onChange={(v) => set("proa", v)}
                placeholder="Ex: 25/2500-0000016-2"
              />

              <Field
                label="FPE"
                value={form.fpe ?? ""}
                onChange={(v) => set("fpe", v)}
                placeholder="Ex: 0372/2025"
              />
              <Field
                label="Termo de Colaboração"
                value={form.termoColaboracao ?? ""}
                onChange={(v) => set("termoColaboracao", v)}
                placeholder="Digite o número do termo"
              />

              <Field
                label="Gestor"
                value={form.gestor ?? ""}
                onChange={(v) => set("gestor", v)}
                placeholder="Nome completo do gestor"
              />
              <Field
                label="Suplente"
                value={form.suplente ?? ""}
                onChange={(v) => set("suplente", v)}
                placeholder="Nome completo do suplente"
              />
            </div>

            <Divider />

            
            <SectionTitle>Informações Orçamentárias</SectionTitle>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field
                label="Unidade Orçamentária (UO)"
                value={form.uo ?? ""}
                onChange={(v) => set("uo", v)}
                placeholder="Ex: 25.01"
              />
              <Field
                label="Descrição da UO"
                value={form.descricaoUo ?? ""}
                onChange={(v) => set("descricaoUo", v)}
                placeholder="Descrição da unidade"
              />

              <Field
                label="Projeto/Atividade"
                value={form.projetoAtividade ?? ""}
                onChange={(v) => set("projetoAtividade", v)}
                placeholder="Código do projeto"
              />
              <Field
                label="Descrição do Projeto"
                value={form.descricaoProjeto ?? ""}
                onChange={(v) => set("descricaoProjeto", v)}
                placeholder="Descrição"
              />

              <Field
                label="Subprojeto"
                value={form.subprojeto ?? ""}
                onChange={(v) => set("subprojeto", v)}
                placeholder="Ex: 3471.00001"
              />
              <Field
                label="Descrição do Subprojeto"
                value={form.descricaoSubprojeto ?? ""}
                onChange={(v) => set("descricaoSubprojeto", v)}
                placeholder="Descrição"
              />

              <Field
                label="Código do Recurso"
                value={form.codigoRecurso ?? ""}
                onChange={(v) => set("codigoRecurso", v)}
                placeholder="Código"
              />
              <Field
                label="Descrição do Recurso"
                value={form.descricaoRecurso ?? ""}
                onChange={(v) => set("descricaoRecurso", v)}
                placeholder="Descrição"
              />

              <Field
                label="Nº da SRO"
                value={form.numeroSro ?? ""}
                onChange={(v) => set("numeroSro", v)}
                placeholder="Número da SRO"
              />
              <Field
                label="Nº da Solicitação de Empenho"
                value={form.numeroSolicitacaoEmpenho ?? ""}
                onChange={(v) => set("numeroSolicitacaoEmpenho", v)}
                placeholder="Número"
              />

              <Field
                label="Código NAD"
                value={form.codigoNad ?? ""}
                onChange={(v) => set("codigoNad", v)}
                placeholder="Ex: 3.3.90.32.3210"
              />
              <Field
                label="Descrição NAD"
                value={form.descricaoNad ?? ""}
                onChange={(v) => set("descricaoNad", v)}
                placeholder="Descrição"
              />
            </div>

            <Divider />

            
            <SectionTitle>Dados da Universidade (ICES)</SectionTitle>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field
                label="Razão Social"
                value={form.razaoSocial ?? ""}
                onChange={(v) => set("razaoSocial", v)}
                placeholder="Razão social completa"
              />
              <Field
                label="Sigla"
                value={form.sigla ?? ""}
                onChange={(v) => set("sigla", v)}
                placeholder="Ex: UFRGS"
              />

              <Field
                label="Representante Legal"
                value={form.representanteLegal ?? ""}
                onChange={(v) => set("representanteLegal", v)}
                placeholder="Nome completo"
              />
              <Field
                label="CPF do Representante"
                value={form.cpfRepresentante ?? ""}
                onChange={(v) => set("cpfRepresentante", v)}
                placeholder="000.000.000-00"
              />

              <Field
                label="CNPJ"
                value={form.cnpj ?? ""}
                onChange={(v) => set("cnpj", v)}
                placeholder="00.000.000/0000-00"
              />
              <Field
                label="Conta Corrente"
                value={form.contaCorrente ?? ""}
                onChange={(v) => set("contaCorrente", v)}
                placeholder="Número da conta"
              />

              <Field
                label="Curso"
                value={form.curso ?? ""}
                onChange={(v) => set("curso", v)}
                placeholder="Nome do curso"
              />
              <Field
                label="Número de Cotas"
                value={form.numeroCotas ?? ""}
                onChange={(v) => set("numeroCotas", v)}
                placeholder="Quantidade de cotas"
              />
            </div>

            <Divider />

            
            <div className="flex items-center justify-between">
              <SectionTitle>Dados da Mantenedora</SectionTitle>

              <label className="inline-flex items-center gap-3 text-xs font-semibold text-slate-700">
                Tem Mantenedora?
                <Switch
                  checked={!!form.temMantenedora}
                  onChange={(v) => set("temMantenedora", v)}
                />
              </label>
            </div>

            {/* (de propósito vazio por enquanto: você pode expandir depois) */}
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
              {form.temMantenedora
                ? "Depois vou adicionar os dados da mantenedora"
                : "Ative para preencher dados da mantenedora (quando necessário)."}
            </div>
          </div>

          
          <div className="h-px bg-slate-200" />
          <div className="flex items-center justify-end gap-3 px-6 py-4">
            <button
              type="button"
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </button>

            <button
            type="button"
            onClick={handleATTClick}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              
              
            >
              Salvar Alterações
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

function Divider() {
  return <div className="my-6 h-px bg-slate-200" />;
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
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

function TextArea({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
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
          rows={rows}
          className="w-full resize-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
      </div>
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700">{label}</label>
      <div className="mt-2 flex h-10 items-center rounded-lg bg-slate-100 px-3">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-sm text-slate-700 outline-none"
        >
          <option value="">{placeholder ?? "Selecione"}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

function Switch({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={[
        "relative inline-flex h-6 w-11 items-center rounded-full border transition",
        checked ? "bg-blue-600 border-blue-600" : "bg-slate-200 border-slate-200",
      ].join(" ")}
    >
      <span
        className={[
          "inline-block h-5 w-5 rounded-full bg-white transition",
          checked ? "translate-x-5" : "translate-x-1",
        ].join(" ")}
      />
    </button>
  );
}
