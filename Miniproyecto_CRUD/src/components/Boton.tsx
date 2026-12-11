// Botón personalizado: extiende los atributos nativos de <button>
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variante = "primary" | "secondary" | "danger" | "exito";

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variante?: Variante; // sin diseño: se guarda en data-variante para darle estilo en la entrega B
  icono?: ReactNode;
  cargando?: boolean;
}

export function Boton({
  children,
  variante = "primary",
  icono,
  cargando = false,
  disabled,
  type = "button",
  ...props // el resto de atributos nativos (onClick, title, aria-*...) se pasan tal cual
}: BotonProps) {
  return (
    <button
      type={type}
      disabled={disabled || cargando}
      aria-busy={cargando}
      data-variante={variante}
      {...props}
    >
      {cargando ? "⏳ " : icono ? <>{icono} </> : null}
      {children}
    </button>
  );
}
