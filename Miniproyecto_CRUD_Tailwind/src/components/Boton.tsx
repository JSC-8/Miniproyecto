// Botón personalizado: extiende los atributos nativos de <button>
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { FOCO } from "../estilos.ts";

type Variante = "primary" | "secondary" | "danger" | "exito";

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variante?: Variante;
  icono?: ReactNode;
  cargando?: boolean;
}

// R2: cada variante con sus clases (R6: misma variante = mismo significado en toda la app)
const CLASES_VARIANTE: Record<Variante, string> = {
  primary: "bg-acento text-white hover:bg-red-700",
  exito: "bg-emerald-600 text-white hover:bg-emerald-700",
  secondary:
    "border border-borde bg-transparent text-texto hover:bg-oro/20 aria-pressed:border-acento aria-pressed:text-acento",
  danger: "border border-red-600 bg-transparent text-red-700 hover:bg-red-600 hover:text-white",
};

export function Boton({
  children,
  variante = "primary",
  icono,
  cargando = false,
  disabled,
  type = "button",
  className = "",
  ...props
}: BotonProps) {
  return (
    <button
      type={type}
      disabled={disabled || cargando}
      aria-busy={cargando}
      className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${FOCO} ${CLASES_VARIANTE[variante]} ${className}`}
      {...props}
    >
      {cargando ? (
        <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : icono ? (
        <span aria-hidden="true">{icono}</span>
      ) : null}
      {children}
    </button>
  );
}
