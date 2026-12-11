// Utilidades de presentación (texto, sin diseño)

// "2026-12-05" → "05/12/2026"
export function formatearFecha(iso: string): string {
  const [anio, mes, dia] = iso.split("-");
  return anio && mes && dia ? `${dia}/${mes}/${anio}` : iso;
}

// Etiqueta según la nota: Record con claves cerradas
type Nivel = "excelente" | "bien" | "mejorable";

const ETIQUETAS: Record<Nivel, string> = {
  excelente: "⭐ Excelente",
  bien: "👍 Bien",
  mejorable: "🔧 Mejorable",
};

export function etiquetaNota(nota: number): string {
  const nivel: Nivel = nota >= 8.5 ? "excelente" : nota >= 6 ? "bien" : "mejorable";
  return ETIQUETAS[nivel];
}
