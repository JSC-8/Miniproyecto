// Modal reutilizable con el elemento nativo <dialog> (R11)
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { FOCO } from "../estilos.ts";

interface ModalProps {
  abierto: boolean;
  titulo: string;
  onCerrar: () => void;
  children: ReactNode;
}

export function Modal({ abierto, titulo, onCerrar, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  // Sincroniza la prop `abierto` con el <dialog> real del navegador
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (abierto && !dialog.open) dialog.showModal();
    if (!abierto && dialog.open) dialog.close();
  }, [abierto]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="titulo-modal"
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-xl border border-borde bg-tarjeta p-0 text-texto shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      onCancel={(e) => {
        e.preventDefault();
        onCerrar();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onCerrar();
      }}
    >
      <div className="p-6">
        <header className="mb-6 flex items-center justify-between gap-3">
          <h2 id="titulo-modal" className="text-xl font-bold uppercase text-acento">
            {titulo}
          </h2>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar"
            className={`cursor-pointer rounded-lg px-2 py-1 text-suave transition-colors duration-200 hover:bg-oro/20 hover:text-texto ${FOCO}`}
          >
            ✕
          </button>
        </header>
        {abierto && children}
      </div>
    </dialog>
  );
}
