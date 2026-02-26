import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SetorSelect({
  label = "Setor Responsável",
  placeholder = "Selecione o setor",
  options,
  value,
  onChange,
}: {
  label?: string;
  placeholder?: string;
  options: string[];
  value?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700">{label}</label>

      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="mt-2 h-10 rounded-lg bg-slate-100 border-0 shadow-none focus:ring-2 focus:ring-slate-200">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt} value={opt}>
              {opt}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
