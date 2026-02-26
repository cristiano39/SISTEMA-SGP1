export default function TabelaProcessos() {
  return (
    <div
      className="
        grid grid-cols-[180px_1.4fr_1.6fr_90px_120px_56px]
        items-center gap-4 px-4 py-3
        text-xs font-semibold text-slate-500
      "
    >
      <span>Número</span>
      <span>Assunto</span>
      <span>Interessado</span>
      <span>Setor</span>
      <span>Prazo</span>
      <span className="text-right">Ações</span>
    </div>
  );
}
