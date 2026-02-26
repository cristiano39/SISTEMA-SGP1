import { X, Upload, ArrowLeft } from "lucide-react";
import { useRef, useState } from "react";
import { useToast } from "@/components/toast/ToastProvider";


import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type AddTemplateModalProps = {
  onClose: () => void;
};
export function AddTemplateModal({ onClose }: AddTemplateModalProps) {
   const { showToast } = useToast(); 
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile);
  }

  function openFilePicker() {
    fileInputRef.current?.click();
  }

  


   function handleCreateTemplate() {
    
  
     try {
    handleCreateTemplate(); 

    showToast({
      message: "Template criado com sucesso!",
      variant: "success",
    });

    onClose(); // fecha o modal
  } catch (error) {
    showToast({
      message: "Erro ao criar o template. Tente novamente.",
      variant: "error",
    });
  }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* overlay */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* modal */}
      <div className="relative z-10 w-full max-w-2xl  rounded-xl bg-white shadow-lg">
        {/* header */}
        <div className="flex items-center justify-between  px-6 pt-4 pb-10">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="rounded-md p-1 text-black hover:bg-gray-100"
            >
              <ArrowLeft size={18} />
            </button>
            <div className=" flex flex-col">
              <h2 className="text-base font-semibold text-gray-800 gap-1">
                Adicionar Template
              </h2>
              <p className="block text-sm text-gray-500">
                Faça upload de um novo template de documento
              </p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-md p-1 text-black ">
            <X size={18} />
          </button>
        </div>

        {/* body */}
        <div className="px-6 py-4 space-y-4">
          {/* Arquivo do Template */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Arquivo do Template *
            </label>

            <div
              onClick={openFilePicker}
              className="
        flex flex-col items-center justify-center gap-2
        rounded-lg border-2 border-dashed border-blue-400
        bg-blue-50/30 px-4 py-6
        cursor-pointer transition
        hover:bg-blue-50
      "
            >
              <Upload className="text-blue-600" size={22} />

              {file ? (
                <span className="text-sm text-gray-700">{file.name}</span>
              ) : (
                <>
                  <span className="text-sm font-medium text-gray-700">
                    Clique aqui para fazer upload
                  </span>
                  <span className="text-xs text-gray-500">
                    Apenas arquivos .doc, .docx ou .pdf
                  </span>
                </>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".doc,.docx,.pdf"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Título do Template *
            </label>
            <input
              type="text"
              placeholder="Ex: Parecer Técnico"
              className="w-full rounded-md  bg-gray-100 px-3 py-2 text-sm
              focus:outline-none   
        focus-within:ring-4
        focus-within:ring-neutral-300
        transition"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Tipo de arquivo *
            </label>
            <Select>
              {" "}
              {/* esse select é importado de uma biblioteca */}
              <SelectTrigger
                className="
      w-full
      bg-gray-100
      border-none
      focus:ring-4
      focus:ring-neutral-300
    "
              >
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tecnico">Técnico</SelectItem>
                <SelectItem value="administrativo">Administrativo</SelectItem>
                <SelectItem value="juridico">Jurídico</SelectItem>
                <SelectItem value="financeiro">Financeiro</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Descrição
            </label>
            <textarea
              rows={3}
              placeholder="Ex: Template para parecer técnico de vistoria..."
              className="w-full rounded-md bg-gray-100  border-gray-300 px-3 py-2 text-sm focus:outline-none   
        focus-within:ring-4
        focus-within:ring-neutral-300
        transition"
            />
          </div>
        </div>
        <div className="border-b border-gray-200" />
        {/* footer */}
        <div className="flex justify-end gap-2 px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-md px-4 py-2 text-sm text-gray-700 border border-gray-300 hover:bg-gray-200"
          >
            Cancelar
            </button>
          <button
            type="button"
            onClick={handleCreateTemplate}
            className="rounded-md flex items-center gap-3 bg-[#7FBC98] px-4 py-2 text-sm text-white hover:bg-green-700"
          >
            <Upload size={18} />
            Criar Template
          </button>
        </div>
      </div>
    </div>
  );
}
