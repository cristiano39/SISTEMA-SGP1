import React from "react";
import { Download } from "lucide-react";

type GridCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  tag?: string;
  atualizado?: string;
  onPreview?: () => void;
   onUse?: () => void;
};

export function GridCard({
  icon,
  title,
  description,
  tag,
  atualizado,
  onPreview, 
   onUse,
  
}: GridCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 flex flex-col justify-between">
      {/* header */}
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
          {icon}
        </div>

        {tag && (
          <span className="text-xs px-2 py-1 rounded-full border border-gray-200 text-gray-600">
            {tag}
          </span>
        )}
      </div>

      {/* conteudo */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        <p className="text-xs text-gray-500 mt-1">{description}</p>
      </div>

      {/* atualizações */}
      <div className="flex items-center justify-between text-xs text-gray-400">
        <span>{atualizado}</span>
      </div>

      {/* ações */}
      <div className="mt-4 flex gap-2">
        <button
  type="button"
  onClick={onPreview}
  disabled={!onPreview}
  className="flex items-center gap-2 rounded-md border px-3 py-1 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
>
  Visualizar
</button>

        <button
          onClick={onUse} 
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-md bg-gray-900 text-white text-sm hover:bg-gray-800"
        >
         <Download size={16} />   Usar
        </button>
      </div>
    </div>
  );
}
