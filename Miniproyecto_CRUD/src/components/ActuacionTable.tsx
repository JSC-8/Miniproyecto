// Tabla de actuaciones: recorre la lista con .map() y una key por fila
import type { Actuacion } from "../tipos.ts";
import { ActuacionRow } from "./ActuacionRow.tsx";

interface ActuacionTableProps {
  actuaciones: Actuacion[];
  onEditar: (actuacion: Actuacion) => void;
  onBorrar: (actuacion: Actuacion) => void;
}

export function ActuacionTable({ actuaciones, onEditar, onBorrar }: ActuacionTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th scope="col">Fecha</th>
          <th scope="col">Salmista</th>
          <th scope="col">Canto</th>
          <th scope="col">Momento</th>
          <th scope="col">Celebración</th>
          <th scope="col">Nota</th>
          <th scope="col">Afinado</th>
          <th scope="col">Comentario</th>
          <th scope="col">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {actuaciones.map((actuacion) => (
          <ActuacionRow
            key={actuacion.id}
            actuacion={actuacion}
            onEditar={onEditar}
            onBorrar={onBorrar}
          />
        ))}
      </tbody>
    </table>
  );
}
