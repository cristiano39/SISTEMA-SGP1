import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { MoreVertical } from "lucide-react";
///componente dos tres pontos
type Item = {
  label: React.ReactNode;
  onSelect?: () => void;
  icon?: React.ReactNode;
  danger?: boolean;
  disabled?: boolean;
};

export default function MenuAcoes({
  items,
  align = "end",
  side = "bottom",
}: {
  items: Item[];
  align?: "start" | "center" | "end";
  side?: "top" | "right" | "bottom" | "left";
}) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label="Ações"
          className="
            grid h-9 w-9 place-items-center rounded-lg text-slate-500
            hover:bg-slate-100
            focus:outline-none focus:ring-2 focus:ring-slate-200
          "
        >
          <MoreVertical size={18} />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side={side}
          align={align}
          sideOffset={8}
          className="
            z-50 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-lg
            data-[state=open]:animate-in data-[state=closed]:animate-out
            data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0
            data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95
          "
        >
          {items.map((item, i) => (
            <DropdownMenu.Item
              key={`${item.label}-${i}`}
              disabled={item.disabled}
              onSelect={(e) => {
                // só impede o comportamento padrão quando você realmente tem uma ação
                if (item.onSelect) {
                
                  item.onSelect();
                }
              }}
              className={[
                "flex cursor-pointer select-none items-center rounded-lg px-3 py-2 text-sm outline-none",
                "data-[highlighted]:bg-slate-50",
                "data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed",
                item.icon ? "gap-2" : "",
                item.danger ? "text-red-600" : "text-slate-700",
              ].join(" ")}
            >
              {item.icon ? <span className="shrink-0">{item.icon}</span> : null}
              <span className="truncate">{item.label}</span>
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
