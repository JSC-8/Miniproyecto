// Indicador de carga (renderizado condicional desde App)
interface SpinnerProps {
  texto?: string;
}

export function Spinner({ texto = "Cargando…" }: SpinnerProps) {
  return (
    <p role="status" aria-live="polite">
      ⏳ {texto}
    </p>
  );
}
