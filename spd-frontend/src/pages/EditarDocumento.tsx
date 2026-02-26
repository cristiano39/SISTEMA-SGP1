import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Download, Pencil, X, FileText } from "lucide-react";
import { useToast } from "@/components/toast/ToastProvider";

// essa tela vai precisar de muita alteração depois com o backend, por enquanto é só um mockup pra mostrar a ideia de como vai ser a tela de visualização/edição do documento gerado a partir do template

type ProcessoEdit = {
  id: string;
  nomePrograma?: string;
  assunto?: string;
  interessado?: string;
  setorResponsavel?: string;
  prazoConclusao?: string;
  proa?: string;
  edital?: string;
};

type TemplatePreviewData = {
  id: string;
  titulo: string;
  categoria?: string;
  descricao?: string;
};

type LocationState = {
  processo?: ProcessoEdit;
  template?: TemplatePreviewData;
};

export default function DocumentoTemplate() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state || {}) as LocationState;
  const { showToast } = useToast();

 
  

  const processo = state.processo;
  const template = state.template;

  
  const numeroProcesso = useMemo(() => {
    if (!processo) return "Não informado";
    return processo.proa || processo.edital || processo.id;
  }, [processo]);

  const programa = processo?.nomePrograma || processo?.assunto || "Não informado";
  const interessado = processo?.interessado || "Não informado";
  const setor = processo?.setorResponsavel || "Não informado";
  const prazo = processo?.prazoConclusao || "Não informado";
  const categoria = template?.categoria || "Não informado";
  const tituloTemplate = template?.titulo || "Documento";

  function handleVoltar() {
    navigate(-1);
  }

  function handleFechar() {
    
    navigate("/templates");
  }

  function handleEditarDocumento() {
    // FUTURO: abrir editor, ou trocar rota
    console.log("editar documento (futuro)");
  }

  function handleBaixar() {
    // FUTURO: baixar arquivo gerado via API
    console.log("baixar documento (futuro)");
  }

  function handleDownloadDocumento() {
  try {
    console.log("baixar documento (futuro)");

    showToast({
      title: "Download iniciado",
      message: "O download do documento começou.",
      variant: "success",
    });
  } catch {
    showToast({
      title: "Erro no download",
      message: "Não foi possível baixar o documento.",
      variant: "error",
    });
  }
}
 
  return (
    <div className="w-full pt-6">
      <div className="mx-auto w-full max-w-7xl">
       
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={handleVoltar}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft size={16} />
              Voltar
            </button>

            <div className="h-6 w-px bg-slate-200" />

            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600">
                <FileText size={18} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {tituloTemplate}
                </p>
                <p className="truncate text-xs text-slate-500">
                  Processo {numeroProcesso}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleFechar}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <X size={16} />
              Fechar
            </button>

            <button
              onClick={handleEditarDocumento}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Pencil size={16} />
              Editar Documento
            </button>

            <button
  type="button"
  onClick={handleDownloadDocumento}
  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
>
  <Download size={16} />
  Baixar Documento
</button>

          </div>
        </div>

       
        <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 grid h-9 w-9 place-items-center rounded-lg bg-white text-blue-600">
              <FileText size={18} />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-blue-900">
                Documento Gerado Automaticamente
              </p>
              <p className="mt-1 text-xs text-blue-700">
                Este documento foi preenchido automaticamente com os dados do processo{" "}
                <span className="font-semibold">{numeroProcesso}</span>. Clique em{" "}
                <span className="font-semibold">“Editar Documento”</span> para fazer alterações.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white">
          <div className="p-6">
            <p className="text-sm font-semibold text-slate-900">
              Informações do Processo
            </p>

            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
              <InfoItem label="Número" value={numeroProcesso} />
              <InfoItem label="Programa" value={programa} />
              <InfoItem label="Setor" value={setor} />

              <InfoItem label="Interessado" value={interessado} />
              <InfoItem label="Prazo" value={prazo} />
              <InfoItem label="Categoria" value={categoria} />
            </div>
          </div>
        </div>

        {/* conteúdo do documento */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between gap-4 p-6">
  <p className="text-sm font-semibold text-slate-900">Conteúdo do Documento</p>
</div>

          <div className="h-px bg-slate-200" />

          <div className="p-6">
            <div className="rounded-2xl border border-slate-200 bg-white">
              <div className="max-h-[520px] overflow-auto p-6">
                
  {/* placeholder: FUTURO você troca por conteúdo vindo da API */}
  <div className="space-y-6">
    <p className="text-xs font-semibold tracking-wide text-slate-700">
      {tituloTemplate.toUpperCase()}
    </p>

    <div className="text-sm text-slate-700">
      <p className="font-semibold">1. DADOS CADASTRAIS</p>
      <p className="mt-2">
        Programa: <span className="font-medium">{programa}</span>
      </p>
      <p>
        Processo nº: <span className="font-medium">{numeroProcesso}</span>
      </p>
      <p>
        Interessado: <span className="font-medium">{interessado}</span>
      </p>

      <div className="mt-8">
        <p className="font-semibold">2. CONTEÚDO</p>
        <p className="mt-2 text-slate-500">
          (Sem conteúdo ainda) — aqui você vai renderizar o documento vindo da
          API no futuro.
        </p>
      </div>

      <div className="mt-10">
        <p className="text-slate-500">
          Setor Responsável: <span className="font-medium">{setor}</span>
        </p>
      </div>
    </div>
  </div>
</div>



                
              </div>
            </div>
          </div>
        </div>

        
        <div className="h-10" />
      </div>
    
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}
