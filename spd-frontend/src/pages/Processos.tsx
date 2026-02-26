import SearchBar from "@/components/SearchBar";
import CardProcesso, { Processo } from "@/components/CardProcesso";
import TabelaProcessos from "@/components/TabelaProcessos";
import { FundoBranco } from "@/components/FundoBranco";
import EditProcessoModal, { ProcessoEdit } from "@/components/EditProcessoModal";

const MOCK_PROCESSOS: Processo[] = [
  {
    id: "p1",
    numero: "2025/001234-5",
    assunto: "Professores do Amanhã",
    interessado: "Secretaria de Educação",
    setor: "RH",
    prazo: "22/11/2025",
  },
  {
    id: "p2",
    numero: "2025/001235-3",
    assunto: "RS Talentos",
    interessado: "Secretaria de Desenvolvimento",
    setor: "RH",
    prazo: "30/11/2025",
  },
];

export default function Processos() {
  return (
    <div className="w-full max-w-7xl mx-auto pt-6">
      <h1 className="text-2xl font-semibold text-slate-900">Processos</h1>
      <p className="mt-1 text-sm text-slate-500">Gerencie e acompanhe todos os processos</p>

      <FundoBranco className="mt-8" >
      <section className="mt-4 rounded-2xl  ">
        <div className="flex items-center justify-between pl-6 pb-10">
          <p className="text-base font-semibold text-slate-900">Processos</p>

          <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700">
            {MOCK_PROCESSOS.length} processo(s)
          </span>
        </div>

        
        <div className="px-6 pb-4">
          <SearchBar placeholder="Buscar processo pelo número PROA/..." />
        </div>

        
        <div className="px-6 pb-6">
          <div className="rounded-2xl overflow-hidden">

            <TabelaProcessos />
            <div className="h-px bg-slate-200" />

            <div className="divide-y divide-slate-200">
              {MOCK_PROCESSOS.map((p) => (
                <CardProcesso
                  key={p.id}
                  processo={p}
                  onOpen={(proc) => console.log("abrir processo", proc.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      </FundoBranco>
    </div>
  );
}
