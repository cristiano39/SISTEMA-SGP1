import { useState } from "react"
import { FileText, Plus, Trash2 } from "lucide-react";
import SearchBar from "../components/SearchBar";
import { GridCard } from "../components/GridCard";
import { FundoBranco } from "../components/FundoBranco";
import { AddTemplateModal } from "../components/AddTemplateModal";
import ExcluirTemplateModal, { TemplateItem } from "@/components/ExcluirTemplateModal";
import PreviewTemplateModal, { TemplatePreviewData } from "@/components/PreviewTemplateModal";
import UsarTemplateModal, { ProcessoEdit } from "@/components/UsarTemplateModal";
import { useNavigate } from "react-router-dom";
import SelecionarProcessoModal from "@/components/UsarTemplateModal";
import EditProcessoModal from "@/components/EditProcessoModal";




//isa
//alguns mocks nao tem como abrir o visualizar porque falta data de "atualizado" neles que é obrigatorio / pq tem dois tipos de mock diferentes, quando tiver back tem que juntar tudo num tipo só e garantir que tem tudo que precisa pra mostrar na tela, ai da pra usar o visualizar em todos
export default function Templates() {

const MOCK_TEMPLATES: TemplateItem[] = [
  {
    id: "1",
    titulo: "Termo de Colaboração Padrão",
    arquivo: "termo_colaboracao_padrao.docx",
    categoria: "Termo de Colaboração",
    uploadEm: "01/11/2025",
  },
  {
    id: "2",
    titulo: "Convênio Estadual",
    arquivo: "convenio_estadual.docx",
    categoria: "Convênio",
    uploadEm: "15/10/2025",
  },
];
const MOCK_TEMPLATES_PREVIEW: TemplatePreviewData[] = [
  {
    id: "t1",
    titulo: "Parecer Técnico",
    categoria: "Técnico",
    descricao: "Template para elaboração de pareceres técnicos especializados e análises",
  
  },
  {
    id: "t2",
    titulo: "Convênio Estadual",
    categoria: "Convênio",
    descricao: "Modelo padrão para convênios",
  },
];
const MOCK_PROCESSOS: ProcessoEdit[] = [
  {
    id: "p1",
    proa: "2025/001002-3",
    assunto: "sad",
    setorResponsavel: "RH",
    prazoConclusao: "11/02/2026",
  },
  {
    id: "p2",
    proa: "2025/001235-3",
    assunto: "RS Talentos",
    interessado: "Secretaria de Desenvolvimento",
    setorResponsavel: "RH",
    prazoConclusao: "09/11/2025",
  },
];


  {/* essa linha de baixo faz o botao de adicionar e excluir template abrir*/}
  const [isOpen, setIsOpen] = useState(false);
  const [openExcluir, setOpenExcluir] = useState(false);

//botao de usar template
const [openUsar, setOpenUsar] = useState(false);
const [templateParaUsar, setTemplateParaUsar] = useState<TemplatePreviewData | null>(null);
function handleUse(template: TemplatePreviewData) {
  setTemplateParaUsar(template);
  setOpenUsar(true);
}

const [openEditarProcesso, setOpenEditarProcesso] = useState(false);
const [processoParaEditar, setProcessoParaEditar] = useState<ProcessoEdit | null>(null);

    //pra preview do template (futuro: passar o template real selecionado)
    const [openPreview, setOpenPreview] = useState(false);
const [selectedTemplate, setSelectedTemplate] = useState<TemplatePreviewData | null>(null);
function handlePreview(t: TemplatePreviewData) {
  console.log("clicou visualizar:", t);
  setSelectedTemplate(t);
  setOpenPreview(true);
}
const navigate = useNavigate();



  return (
    <div className="w-full pt-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        <div className="flex items-start justify-between">
          <div className="text-left">
            <h1 className=" text-2xl font-semibold text-titulos">
              Templates de Documentos
            </h1>
            <p className="text-sm text-textocorpo mt-1">
              Escolha um template para criar documentos padronizados
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <button  onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700">
              <Plus size={18} />
              Adicionar Template
            </button>
             {/* Modal */}
      {isOpen && <AddTemplateModal onClose={() => setIsOpen(false)} />}
        

            <button onClick={() => setOpenExcluir(true)} className="flex items-center gap-2 px-4 py-2 rounded-md border border-red-500 text-red-500 text-sm hover:bg-red-50">
              <Trash2 size={18} />
              Excluir Template
            </button>
          </div>
        </div>
        <FundoBranco>
        <SearchBar placeholder="Buscar templates de documento" />
        </FundoBranco>

        {/* Isso é só pra testar se o componente funciona, não tem back nenhum implementado ainda, então os dados estão hardcoded */}
        <div className="
  grid
  grid-cols-4
  gap-6
  px-6
  -ml-5 -mr-5
">

          {MOCK_TEMPLATES_PREVIEW.map((template) => (
  <GridCard
    key={template.id}
    icon={<FileText className="text-gray-600" size={18} />}
    title={template.titulo}
    description={template.descricao}
    tag={template.categoria}
    atualizado="Atualizado em 20/11/2025"
    onPreview={() => handlePreview(template)}
    onUse={() => handleUse(template)}
  />
))}

          <GridCard
            icon={<FileText className="text-gray-600" size={18} />}
            title="Plano de Trabalho"
            description="Modelo padrão para elaboração de planos"
            tag="Administrativo"
          />
          <GridCard
            icon={<FileText className="text-gray-600" size={18} />}
            title="Plano de Trabalho"
            description="Modelo padrão para elaboração de planos"
            tag="Administrativo"
          />
          <GridCard
            icon={<FileText className="text-gray-600" size={18} />}
            title="Plano de Trabalho"
            description="Modelo padrão para elaboração de planos"
            tag="Administrativo"
          />

           <ExcluirTemplateModal
  open={openExcluir}
  onOpenChange={setOpenExcluir}
  templates={MOCK_TEMPLATES}
  onConfirmDelete={(id) => console.log("excluir template", id)}
/>


        </div>
        <PreviewTemplateModal
  open={openPreview}
  onOpenChange={setOpenPreview}
  template={selectedTemplate}
/>

<UsarTemplateModal
  open={openUsar}
  onOpenChange={setOpenUsar}
  templateTitulo={templateParaUsar?.titulo}
  processos={MOCK_PROCESSOS}
  onProsseguir={(processo) => {
    setOpenUsar(false); // fecha modal
    navigate("/documento-template", {
      state: { processo, template: selectedTemplate },
      });
    // futuro: chamar API para gerar documento preenchido
  }}
  onCriarNovo={() => navigate("/novo-processo")}
   onEditarSelecionado={(p) => {
    setProcessoParaEditar(p);
    setOpenEditarProcesso(true);
  }}
  

  />

  {processoParaEditar && (
  <EditProcessoModal
    open={openEditarProcesso}
    onOpenChange={setOpenEditarProcesso}
    processo={processoParaEditar}
  />
)}
      </div>
      
    </div>
  );
}
