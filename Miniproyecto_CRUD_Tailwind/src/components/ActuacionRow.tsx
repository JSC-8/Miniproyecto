// Fila de la tabla de actuaciones
import type { Actuacion } from "../tipos.ts";
import { claseNota, etiquetaNota, formatearFecha } from "../formato.ts";
import { FILA, TD } from "../estilos.ts";
import { Boton } from "./Boton.tsx";

interface ActuacionRowProps {
  actuacion: Actuacion;
  onEditar: (actuacion: Actuacion) => void;
  onBorrar: (actuacion: Actuacion) => void;
}

export function ActuacionRow({ actuacion, onEditar, onBorrar }: ActuacionRowProps) {
  return (
    <tr className={FILA}>
      <td className={`${TD} whitespace-nowrap text-suave`}>{formatearFecha(actuacion.fecha)}</td>
      <td className={`${TD} font-semibold`}>{actuacion.salmista}</td>
      <td className={`${TD} min-w-44`}>{actuacion.canto}</td>
      <td className={TD}>{actuacion.momento}</td>
      <td className={TD}>{actuacion.celebracion}</td>
      <td className={`${TD} whitespace-nowrap`}>
        <span className={claseNota(actuacion.nota)}>
          {actuacion.nota} · {etiquetaNota(actuacion.nota)}
        </span>
      </td>
      <td className={TD}>{actuacion.afinado ? "Sí" : "No"}</td>
      <td className={`${TD} max-w-48 truncate text-suave`} title={actuacion.comentario}>
        {actuacion.comentario || "—"}
      </td>
      <td className={TD}>
        <div className="flex gap-2 whitespace-nowrap">
          <Boton variante="secondary" icono="✏️" onClick={() => onEditar(actuacion)} className="px-3 py-1.5">
            Editar
          </Boton>
          <Boton variante="danger" icono="🗑️" onClick={() => onBorrar(actuacion)} className="px-3 py-1.5">
            Borrar
          </Boton>
        </div>
      </td>
    </tr>
  );
}
