import MenuAcoes from "@/components/MenuAcoes";
import { Trash2 } from "lucide-react";
import EditProcessoModal, { ProcessoEdit } from "@/components/EditProcessoModal";
import { useState } from "react";
import ExcluirProcesso from "@/components/ExcluirProcessoModal";


export type ProcessStatus = "Aberto" | "Em andamento" | "Concluído";

export type Processo = {
  id: string; // key
  numero: string;
  assunto: string;
  interessado: string;
  setor: string;
  prazo: string; // "22/11/2025"
  
};

export default function CardProcesso({
  processo,
  onOpen,
}: {
  processo: Processo;
  onOpen?: (p: Processo) => void; // opcional: clicar na linha abre detalhes
}) {
    const [openEdit, setOpenEdit] = useState(false);
      const [openExcluir, setOpenExcluir] = useState(false);

  return (
    <div
      className="
        grid grid-cols-[180px_1.4fr_1.6fr_90px_120px_56px]
        items-center gap-4 px-4 py-3
        text-sm text-slate-700
        hover:bg-slate-50
      "
    >
      <button
        type="button"
        onClick={() => onOpen?.(processo)}
        className="text-left font-semibold text-slate-900 hover:underline"
      >
        {processo.numero}
      </button>

      <span className="truncate">{processo.assunto}</span>
      <span className="truncate">{processo.interessado}</span>
      <span className="truncate">{processo.setor}</span>
      <span className="truncate">{processo.prazo}</span>

      <div className="flex justify-end">
        <MenuAcoes
          items={[
            
            { label: "Editar processo", onSelect: () => setOpenEdit(true) },
            {
                label: "Excluir Processo",
                danger: true,
                onSelect: () => setOpenExcluir(true),
              },
          
          

          ]}
          
        />
      </div>
      <EditProcessoModal
        open={openEdit}
        onOpenChange={setOpenEdit}
        processo={processo}
        onSave={(data) => console.log("salvar", data)}
      />
      <ExcluirProcesso
        open={openExcluir}
        onOpenChange={setOpenExcluir}
        processo={{
          id: processo.id,
          numero: processo.numero,
          assunto: processo.assunto,
          interessado: processo.interessado,
          setor: processo.setor,
          dataAbertura: "08/11/2025", //data temporaria
        }}
        onConfirm={(proc) => {
          console.log("excluir", proc.id);
          setOpenExcluir(false);
        }}
      />
    </div>
  );
}
