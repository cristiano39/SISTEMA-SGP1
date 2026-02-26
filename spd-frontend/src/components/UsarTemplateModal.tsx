import * as Dialog from "@radix-ui/react-dialog";
import { useMemo, useState } from "react";
import { Plus, Pencil, Search, X, ArrowRight } from "lucide-react";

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

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;

  templateTitulo?: string; // ex: "Lista Convênio"
  processos: ProcessoEdit[];

  onProsseguir: (processo: ProcessoEdit) => void;

  // opcional (deixa pronto pro futuro)
  onCriarNovo?: () => void;
  onEditarSelecionado?: (processo: ProcessoEdit) => void;
};

export default function SelecionarProcessoModal({
  open,
  onOpenChange,
  templateTitulo,
  processos,
  onProsseguir,
  onCriarNovo,
  onEditarSelecionado,
}: Props) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = useMemo(
    () => processos.find((p) => p.id === selectedId) ?? null,
    [processos, selectedId]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return processos;

    return processos.filter((p) => {
      const numero = (p.proa ?? p.edital ?? "").toLowerCase();
      const assunto = (p.assunto ?? "").toLowerCase();
      const nomePrograma = (p.nomePrograma ?? "").toLowerCase();
      const interessado = (p.interessado ?? "").toLowerCase();
      return (
        numero.includes(q) ||
        assunto.includes(q) ||
        nomePrograma.includes(q) ||
        interessado.includes(q)
      );
    });
  }, [processos, query]);

  function handleClose(next: boolean) {
    onOpenChange(next);
    if (!next) {
      setQuery("");
      setSelectedId(null);
    }
  }

  function handleProsseguir() {
    if (!selected) return;
    onProsseguir(selected);
    handleClose(false);
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />

        <Dialog.Content
          className="
            fixed left-1/2 top-1/2 z-50 w-[min(860px,92vw)]
            -translate-x-1/2 -translate-y-1/2
            rounded-2xl border border-slate-200 bg-white shadow-2xl
          "
        >
          {/* header */}
          <div className="flex items-start justify-between gap-4 p-6">
            <div className="min-w-0">
              <Dialog.Title className="text-sm font-semibold text-slate-900">
                Selecionar Processo
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-xs text-slate-500">
                Escolha um processo para preencher o template:{" "}
                <span className="font-semibold text-slate-700">
                  {templateTitulo ?? "Template"}
                </span>
              </Dialog.Description>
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

          {/* content */}
          <div className="p-6">
            {/* search */}
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por número ou assunto do processo..."
                className="
                  h-10 w-full rounded-lg border border-slate-200 bg-slate-50
                  pl-9 pr-3 text-sm text-slate-700 outline-none
                  focus:bg-white focus:ring-2 focus:ring-slate-200
                "
              />
            </div>

            {/* list */}
            <div className="mt-4 space-y-3">
              {filtered.length === 0 ? (
                <div className="rounded-xl border border-slate-200 p-4 text-sm text-slate-600">
                  Nenhum processo encontrado.
                </div>
              ) : (
                filtered.map((p) => {
                  const isSelected = p.id === selectedId;

                 
                  const numero =
                    p.proa || p.edital || p.id;

                  const titulo = p.assunto || p.nomePrograma || "Sem título";
                  const infoLinha =
                    p.interessado
                      ? `Interessado: ${p.interessado}`
                      : "";

                  const abertura = p.prazoConclusao
                    ? `Abertura: ${p.prazoConclusao}`
                    : "";

                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedId(p.id)}
                      className={`
                        w-full rounded-xl border p-4 text-left transition
                        ${isSelected
                          ? "border-slate-400 bg-slate-50"
                          : "border-slate-200 bg-white hover:bg-slate-50"}
                      `}
                    >
                      <div className="flex items-start gap-4">
                        {/* bolinha seleção */}
                        <div
                          className={`
                            mt-1 h-4 w-4 rounded-full border
                            ${isSelected
                              ? "border-slate-700 bg-slate-700"
                              : "border-slate-300 bg-white"}
                          `}
                        />

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-3">
                            <p className="text-xs font-semibold text-slate-700">
                              {numero}
                            </p>

                            {/* mini tag do setor */}
                            {p.setorResponsavel ? (
                              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                                {p.setorResponsavel}
                              </span>
                            ) : null}
                          </div>

                          <p className="mt-1 text-sm font-semibold text-slate-900">
                            {titulo}
                          </p>

                          <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                            {infoLinha ? <span>{infoLinha}</span> : null}
                            {abertura ? <span>{abertura}</span> : null}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <div className="h-px bg-slate-200" />

          {/* footer */}
          <div className="flex items-center justify-between gap-3 p-6">
            <div className="flex items-center gap-2">
              <button
  type="button"
  onClick={() => {
    handleClose(false);      
    onCriarNovo?.();         
  }}
  className="inline-flex items-center gap-2 rounded-lg border border-slate-200
    bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
>
  <Plus size={16} />
  Criar Novo Processo
</button>


              <button
                type="button"
                disabled={!selected}
                onClick={() => selected && onEditarSelecionado?.(selected)}
                className="
                  inline-flex items-center gap-2 rounded-lg border border-slate-200
                  bg-white px-3 py-2 text-xs font-semibold text-slate-700
                  hover:bg-slate-50
                  disabled:cursor-not-allowed disabled:opacity-60
                "
              >
                <Pencil size={16} />
                Editar Processo
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleClose(false)}
                className="
                  rounded-lg border border-slate-200 bg-white px-4 py-2
                  text-xs font-semibold text-slate-700 hover:bg-slate-50
                "
              >
                Cancelar
              </button>

              <button
                type="button"
                disabled={!selected}
                onClick={handleProsseguir}
                className="
                  inline-flex items-center gap-2 rounded-lg
                  bg-slate-600 px-4 py-2 text-xs font-semibold text-white
                  hover:bg-slate-700
                  disabled:cursor-not-allowed disabled:opacity-60
                "
              >
                Prosseguir
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
