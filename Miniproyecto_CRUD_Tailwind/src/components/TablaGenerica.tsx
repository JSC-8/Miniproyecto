// Tabla genérica <T>: sirve para pintar cualquier lista de objetos
import type { ReactNode } from "react";
import { CONTENEDOR, FILA, TD, TH } from "../estilos.ts";

export interface Columna<T> {
  key: keyof T & string;            // solo claves que existan en T
  titulo: string;
  render?: (fila: T) => ReactNode;  // opcional: cómo pintar la celda
}

interface TablaGenericaProps<T> {
  datos: T[];
  columnas: Columna<T>[];
  keyExtractor: (fila: T) => string | number;
}

export function TablaGenerica<T>({ datos, columnas, keyExtractor }: TablaGenericaProps<T>) {
  if (datos.length === 0) {
    return <p className="text-suave">No hay datos disponibles.</p>;
  }

  return (
    <div className={`${CONTENEDOR} overflow-x-auto`}>
    <table className="w-full">
      <thead className="bg-fondo/60">
        <tr>
          {columnas.map((col) => (
            <th key={col.key} scope="col" className={TH}>
              {col.titulo}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {datos.map((fila) => (
          <tr key={keyExtractor(fila)} className={FILA}>
            {columnas.map((col) => (
              <td key={col.key} className={TD}>{col.render ? col.render(fila) : String(fila[col.key])}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}
