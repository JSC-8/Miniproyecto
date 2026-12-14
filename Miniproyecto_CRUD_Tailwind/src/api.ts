// Cliente de la API (json-server): GET, POST, PUT y DELETE
import { esActuacion } from "./tipos.ts";
import type { Actuacion, NuevaActuacion } from "./tipos.ts";

const URL_ACTUACIONES = "http://localhost:3000/actuaciones";

// Hace la petición y devuelve el cuerpo como unknown: quien la llama lo valida
async function peticion(url: string, opciones?: RequestInit): Promise<unknown> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...opciones,
  });
  if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
  if (res.status === 204) return undefined;
  return await res.json();
}

// Valida una sola actuación (crear / actualizar devuelven el registro guardado)
function comoActuacion(dato: unknown): Actuacion {
  if (!esActuacion(dato)) throw new Error("La API ha devuelto una actuación con formato incorrecto");
  return dato;
}

export const api = {
  // Trae la colección completa y se queda solo con los registros válidos
  listar: async (signal?: AbortSignal): Promise<Actuacion[]> => {
    const datos = await peticion(URL_ACTUACIONES, { signal });
    if (!Array.isArray(datos)) throw new Error("La API no ha devuelto una lista");
    return datos.filter(esActuacion);
  },

  crear: async (datos: NuevaActuacion): Promise<Actuacion> =>
    comoActuacion(
      await peticion(URL_ACTUACIONES, { method: "POST", body: JSON.stringify(datos) })
    ),

  actualizar: async (id: number, datos: NuevaActuacion): Promise<Actuacion> =>
    comoActuacion(
      await peticion(`${URL_ACTUACIONES}/${id}`, {
        method: "PUT",
        body: JSON.stringify({ ...datos, id }),
      })
    ),

  eliminar: async (id: number): Promise<void> => {
    await peticion(`${URL_ACTUACIONES}/${id}`, { method: "DELETE" });
  },
};
