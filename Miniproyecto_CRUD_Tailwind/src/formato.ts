// Utilidades de presentación

// "2026-12-05" → "05/12/2026"
export function formatearFecha(iso: string): string {
  const [anio, mes, dia] = iso.split("-");
  return anio && mes && dia ? `${dia}/${mes}/${anio}` : iso;
}

// Nivel según la nota: 7 o más correcto, de 5 a 6,9 medio, menos de 5 suspenso
type Nivel = "correcto" | "medio" | "suspenso";

function nivelNota(nota: number): Nivel {
  return nota >= 7 ? "correcto" : nota >= 5 ? "medio" : "suspenso";
}

const ETIQUETAS: Record<Nivel, string> = {
  correcto: "Correcto",
  medio: "Regular",
  suspenso: "Suspenso",
};

export function etiquetaNota(nota: number): string {
  return ETIQUETAS[nivelNota(nota)];
}

// Insignia de la nota (R9): verde, naranja o rojo; el color acompaña al número, nunca lo sustituye
const CLASES_NOTA: Record<Nivel, string> = {
  correcto: "bg-emerald-600 text-white",
  medio: "bg-orange-500 text-white",
  suspenso: "bg-red-600 text-white",
};

export function claseNota(nota: number): string {
  return `inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-sm font-semibold ${CLASES_NOTA[nivelNota(nota)]}`;
}
