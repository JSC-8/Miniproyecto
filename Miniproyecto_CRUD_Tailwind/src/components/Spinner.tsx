// Indicador de carga (R17): spinner animado y accesible
interface SpinnerProps {
  texto?: string;
}

export function Spinner({ texto = "Cargando…" }: SpinnerProps) {
  return (
    <div role="status" aria-live="polite" className="flex items-center justify-center gap-3 py-12 text-suave">
      <span aria-hidden="true" className="size-6 animate-spin rounded-full border-4 border-acento border-t-transparent" />
      <span>{texto}</span>
    </div>
  );
}
