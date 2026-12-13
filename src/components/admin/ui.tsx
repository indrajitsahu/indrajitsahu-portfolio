"use client";

import { Check, CircleAlert } from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

export const inputClass =
  "w-full rounded-lg border border-white/15 bg-page px-3 py-2.5 text-sm text-white transition-colors placeholder:text-muted/60 hover:border-white/30 focus:border-orange focus:outline-none";

const looks = {
  primary: "bg-orange text-white hover:bg-orange/85",
  plain: "border border-white/15 bg-raised hover:border-white/40",
  danger: "border border-red/50 text-red hover:bg-red hover:text-ink",
  quiet: "text-muted hover:bg-white/10 hover:text-white",
};

export function AdminButton({
  look = "plain",
  square,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { look?: keyof typeof looks; square?: boolean }) {
  return (
    <button
      type="button"
      className={`inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-40 ${
        square ? "w-10" : "px-3.5"
      } ${looks[look]} ${className}`}
      {...props}
    />
  );
}

interface Toast {
  text: string;
  bad?: boolean;
}

const ToastContext = createContext<(toast: Toast) => void>(() => {});
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), toast.bad ? 7000 : 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext value={setToast}>
      {children}
      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-6 z-50 grid place-items-center">
        {toast && (
          <p
            className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-ink shadow-xl shadow-black/60 ${
              toast.bad ? "bg-red" : "bg-white"
            }`}
          >
            {toast.bad ? <CircleAlert aria-hidden className="size-4 shrink-0" /> : <Check aria-hidden className="size-4 shrink-0" />}
            {toast.text}
          </p>
        )}
      </div>
    </ToastContext>
  );
}
