// Tipos del dominio: actuaciones de salmistas
// Cada registro es UNA actuación: quién cantó, qué canto, en qué momento y cómo lo hizo.

// Uniones de literales (en lugar de enum): listas cerradas de valores válidos
export type Momento =
  | "Entrada"
  | "Gloria"
  | "Salmo"
  | "Aleluya"
  | "Lectura"
  | "Paz"
  | "Santo"
  | "Pan"
  | "Vino"
  | "Final";

export type Celebracion = "Eucaristía" | "Palabra" | "Penitencial";

// Las mismas listas como arrays, para poder recorrerlas con .map() en el formulario
export const MOMENTOS: readonly Momento[] = [
  "Entrada", "Gloria", "Salmo", "Aleluya", "Lectura", "Paz", "Santo", "Pan", "Vino", "Final",
];

export const CELEBRACIONES: readonly Celebracion[] = ["Eucaristía", "Palabra", "Penitencial"];

export const SALMISTAS: readonly string[] = ["Juan", "Migue", "Jorge", "Lucía", "Marcos", "Mario"];

export interface Actuacion {
  id: number;               // lo asigna json-server al crear
  fecha: string;            // "AAAA-MM-DD" (input type="date")
  salmista: string;         // select
  canto: string;            // input de texto
  momento: Momento;         // select
  celebracion: Celebracion; // radio
  nota: number;             // input number (0-10)
  afinado: boolean;         // checkbox
  comentario?: string;      // textarea (opcional)
}

// Al crear todavía no hay id: lo pone json-server
export type NuevaActuacion = Omit<Actuacion, "id">;

// ---------- Validación de lo que llega de la API (nunca `as` a ciegas) ----------

function esMomento(valor: unknown): valor is Momento {
  return typeof valor === "string" && (MOMENTOS as readonly string[]).includes(valor);
}

function esCelebracion(valor: unknown): valor is Celebracion {
  return typeof valor === "string" && (CELEBRACIONES as readonly string[]).includes(valor);
}

// Type guard: comprueba campo a campo que un objeto desconocido es una Actuacion
export function esActuacion(bruto: unknown): bruto is Actuacion {
  return (
    typeof bruto === "object" &&
    bruto !== null &&
    "id" in bruto && typeof bruto.id === "number" &&
    "fecha" in bruto && typeof bruto.fecha === "string" &&
    "salmista" in bruto && typeof bruto.salmista === "string" &&
    "canto" in bruto && typeof bruto.canto === "string" &&
    "momento" in bruto && esMomento(bruto.momento) &&
    "celebracion" in bruto && esCelebracion(bruto.celebracion) &&
    "nota" in bruto && typeof bruto.nota === "number" &&
    "afinado" in bruto && typeof bruto.afinado === "boolean" &&
    (!("comentario" in bruto) || typeof bruto.comentario === "string")
  );
}
