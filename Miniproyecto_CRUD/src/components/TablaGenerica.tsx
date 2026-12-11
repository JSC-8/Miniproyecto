// Tabla genérica <T>: sirve para pintar cualquier lista de objetos
import type { ReactNode } from "react";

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
    return <p>No hay datos disponibles.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          {columnas.map((col) => (
            <th key={col.key} scope="col">
              {col.titulo}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {datos.map((fila) => (
          <tr key={keyExtractor(fila)}>
            {columnas.map((col) => (
              <td key={col.key}>{col.render ? col.render(fila) : String(fila[col.key])}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
