// Modal reutilizable con el elemento nativo <dialog>:
// el navegador ya lo muestra por encima del resto y lo cierra con Escape, sin necesidad de CSS.
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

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
      // Escape: el navegador lanza "cancel"; avisamos al padre para que actualice su estado
      onCancel={(e) => {
        e.preventDefault();
        onCerrar();
      }}
      // Clic fuera del contenido (sobre el fondo del diálogo): cierra
      onClick={(e) => {
        if (e.target === dialogRef.current) onCerrar();
      }}
    >
      <header>
        <h2 id="titulo-modal">{titulo}</h2>
        <button type="button" onClick={onCerrar} aria-label="Cerrar">
          ✕
        </button>
      </header>
      {/* Solo se monta el contenido cuando está abierto: el formulario empieza limpio cada vez */}
      {abierto && children}
    </dialog>
  );
}
