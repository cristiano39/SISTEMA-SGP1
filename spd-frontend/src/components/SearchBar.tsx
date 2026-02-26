import { Search } from "lucide-react";

type SearchBarProps = {
  placeholder?: string;
  className?: string;
};

export default function SearchBar({
  placeholder = "Buscar...",
  className,
}: SearchBarProps) {
  return (
    <div
      className={`
        flex items-center gap-2
        w-full
        px-4 py-2
        bg-gray-200
         border-gray-300
        rounded-lg
        focus-within:border-gray-400
        focus-within:ring-4
        focus-within:ring-neutral-300
        transition
        
        ${className ?? ""}
      `}
    >
      <Search size={18} className="text-gray-400" />

      <input
        type="text"
        placeholder={placeholder}
        className="
          w-full
          bg-transparent
          text-sm
          text-gray-700
          placeholder-gray-400
          outline-none
        "
      />
    </div>
  );
}
