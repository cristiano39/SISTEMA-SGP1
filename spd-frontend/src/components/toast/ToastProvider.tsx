import * as React from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { CircleCheckBig, Info, XCircle } from "lucide-react";

//isso é o alert/notificação que aparece no canto da tela, tem a opção de quando dá erro ou pra quando precisa de uma info, exemplo "precisa preencher o campo X", precisa ser configurado melhor

type ToastVariant = "success" | "error" | "info";

type ToastState = {
  open: boolean;
  title?: string;
  message: string;
  variant: ToastVariant;
  duration: number;
};

type ToastContextType = {
  showToast: (opts: {
    message: string;
    title?: string;
    variant?: ToastVariant;
    duration?: number;
  }) => void;
};

const ToastContext = React.createContext<ToastContextType | null>(null);

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = React.useState<ToastState>({
    open: false,
    message: "",
    variant: "success",
    duration: 3000,
  });

  const showToast: ToastContextType["showToast"] = ({
    message,
    title,
    variant = "success",
    duration = 3000,
  }) => {
    // fecha e reabre pra garantir que dispara mesmo repetindo msg
    setToast((t) => ({ ...t, open: false }));
    setTimeout(() => {
      setToast({ open: true, message, title, variant, duration });
    }, 10);
  };

  const icon = {
    success: <CircleCheckBig size={22} className="text-black" />,
    info: <Info size={22} className="text-blue-600" />,
    error: <XCircle size={22} className="text-rose-600" />,
  }[toast.variant];

  return (
    <ToastContext.Provider value={{ showToast }}>
      <ToastPrimitive.Provider duration={toast.duration} swipeDirection="right">
        {children}

        <ToastPrimitive.Root
          open={toast.open}
          onOpenChange={(open) => setToast((t) => ({ ...t, open }))}
          className="
  z-[9999]
  flex items-start gap-4
  rounded-xl
  border border-slate-200
  bg-white
  px-6 py-4            /* ⬅ mais espaço */
  shadow-lg
  min-w-[340px]        /* ⬅ toast mais largo */
  data-[state=open]:animate-in data-[state=closed]:animate-out
  data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0
  data-[state=closed]:slide-out-to-right-2 data-[state=open]:slide-in-from-top-2
"

        >
          <div className="mt-0.5">{icon}</div>

          <div className="min-w-0">
            {toast.title ? (
             <ToastPrimitive.Title className="text-base font-semibold text-slate-900">

                {toast.title}
              </ToastPrimitive.Title>
            ) : null}

            <ToastPrimitive.Description className="text-base leading-relaxed text-slate-900">

              {toast.message}
            </ToastPrimitive.Description>
          </div>
        </ToastPrimitive.Root>

        <ToastPrimitive.Viewport
          className="
            fixed right-6 top-6 z-[9999] flex w-[360px] max-w-[90vw] flex-col gap-2 outline-none
          "
        />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}
