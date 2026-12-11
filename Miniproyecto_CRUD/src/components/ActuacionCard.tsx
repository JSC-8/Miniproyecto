// Tarjeta de una actuación: la misma información que la fila, pero apilada
import type { Actuacion } from "../tipos.ts";
import { etiquetaNota, formatearFecha } from "../formato.ts";
import { Boton } from "./Boton.tsx";

interface ActuacionCardProps {
  actuacion: Actuacion;
  onEditar: (actuacion: Actuacion) => void;
  onBorrar: (actuacion: Actuacion) => void;
}

export function ActuacionCard({ actuacion, onEditar, onBorrar }: ActuacionCardProps) {
  return (
    <article>
      <h3>{actuacion.canto}</h3>
      <p>
        <strong>{actuacion.salmista}</strong> · {actuacion.momento} · {actuacion.celebracion}
        <br />
        {formatearFecha(actuacion.fecha)}
      </p>
      <p>
        Nota: {actuacion.nota} — {etiquetaNota(actuacion.nota)}
        <br />
        Afinado: {actuacion.afinado ? "Sí" : "No"}
      </p>
      {actuacion.comentario && <p>“{actuacion.comentario}”</p>}
      <p>
        <Boton variante="primary" icono="✏️" onClick={() => onEditar(actuacion)}>
          Editar
        </Boton>{" "}
        <Boton variante="danger" icono="🗑️" onClick={() => onBorrar(actuacion)}>
          Borrar
        </Boton>
      </p>
      <hr />
    </article>
  );
}
