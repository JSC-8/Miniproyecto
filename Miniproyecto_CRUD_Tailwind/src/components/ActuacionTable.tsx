// Tabla de actuaciones: recorre la lista con .map() y una key por fila
import type { Actuacion } from "../tipos.ts";
import { CONTENEDOR, TH } from "../estilos.ts";
import { ActuacionRow } from "./ActuacionRow.tsx";

interface ActuacionTableProps {
  actuaciones: Actuacion[];
  onEditar: (actuacion: Actuacion) => void;
  onBorrar: (actuacion: Actuacion) => void;
}

const COLUMNAS = ["Fecha", "Salmista", "Canto", "Momento", "Celebración", "Nota", "Afinado", "Comentario", "Acciones"];

export function ActuacionTable({ actuaciones, onEditar, onBorrar }: ActuacionTableProps) {
  return (
    <div className={`${CONTENEDOR} overflow-x-auto`}>
      <table className="w-full">
        <thead className="bg-fondo/60">
          <tr>
            {COLUMNAS.map((c) => (
              <th key={c} scope="col" className={TH}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {actuaciones.map((actuacion) => (
            <ActuacionRow key={actuacion.id} actuacion={actuacion} onEditar={onEditar} onBorrar={onBorrar} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
