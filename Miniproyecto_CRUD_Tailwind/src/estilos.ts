// Clases de Tailwind compartidas (R2/R4/R13): se definen una vez y se reutilizan
export const CONTENEDOR = "rounded-xl border border-celeste bg-tarjeta shadow-sm";

export const ETIQUETA = "mb-1 block text-sm font-bold text-texto";

export const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento";

const CAMPO_BASE =
  "w-full rounded-lg border bg-fondo px-3 py-2 text-base text-texto placeholder:text-suave " +
  "transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acento";

// El borde se pone rojo mientras el campo tenga error (R15)
export const campo = (conError = false): string =>
  `${CAMPO_BASE} ${conError ? "border-red-500" : "border-borde"}`;

export const TEXTO_ERROR = "mt-1 text-sm font-semibold text-red-600";

export const TH = "px-3 py-3 text-left text-sm font-bold uppercase tracking-wide text-acento";
export const TD = "px-3 py-3 text-sm";
export const FILA = "border-t border-borde transition-colors duration-200 even:bg-oro/10 hover:bg-acento/5";
