// Fila de la tabla de actuaciones
import type { Actuacion } from "../tipos.ts";
import { etiquetaNota, formatearFecha } from "../formato.ts";
import { Boton } from "./Boton.tsx";

interface ActuacionRowProps {
  actuacion: Actuacion;
  onEditar: (actuacion: Actuacion) => void;
  onBorrar: (actuacion: Actuacion) => void;
}

export function ActuacionRow({ actuacion, onEditar, onBorrar }: ActuacionRowProps) {
  return (
    <tr>
      <td>{formatearFecha(actuacion.fecha)}</td>
      <td>{actuacion.salmista}</td>
      <td>{actuacion.canto}</td>
      <td>{actuacion.momento}</td>
      <td>{actuacion.celebracion}</td>
      <td>
        {actuacion.nota} ({etiquetaNota(actuacion.nota)})
      </td>
      <td>{actuacion.afinado ? "Sí" : "No"}</td>
      <td>{actuacion.comentario ?? "—"}</td>
      <td>
        <Boton variante="primary" icono="✏️" onClick={() => onEditar(actuacion)}>
          Editar
        </Boton>{" "}
        <Boton variante="danger" icono="🗑️" onClick={() => onBorrar(actuacion)}>
          Borrar
        </Boton>
      </td>
    </tr>
  );
}
