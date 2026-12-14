// Tarjeta de una actuación: la misma información que la fila, pero apilada
import type { Actuacion } from "../tipos.ts";
import { claseNota, etiquetaNota, formatearFecha } from "../formato.ts";
import { CONTENEDOR } from "../estilos.ts";
import { Boton } from "./Boton.tsx";

interface ActuacionCardProps {
  actuacion: Actuacion;
  onEditar: (actuacion: Actuacion) => void;
  onBorrar: (actuacion: Actuacion) => void;
}

export function ActuacionCard({ actuacion, onEditar, onBorrar }: ActuacionCardProps) {
  return (
    <article className={`${CONTENEDOR} flex flex-col gap-3 p-6 transition-colors duration-200 hover:border-acento/60`}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold">{actuacion.canto}</h3>
        <span className={`${claseNota(actuacion.nota)} shrink-0`}>{actuacion.nota}</span>
      </div>
      <p className="text-sm">
        <span className="font-semibold">{actuacion.salmista}</span>
        <span className="text-suave"> · {actuacion.momento} · {actuacion.celebracion}</span>
      </p>
      <p className="text-sm text-suave">
        {formatearFecha(actuacion.fecha)} · {etiquetaNota(actuacion.nota)} · Afinado: {actuacion.afinado ? "Sí" : "No"}
      </p>
      {actuacion.comentario && <p className="text-sm text-suave">“{actuacion.comentario}”</p>}
      <div className="mt-auto flex justify-end gap-2 pt-2">
        <Boton variante="secondary" icono="✏️" onClick={() => onEditar(actuacion)}>
          Editar
        </Boton>
        <Boton variante="danger" icono="🗑️" onClick={() => onBorrar(actuacion)}>
          Borrar
        </Boton>
      </div>
    </article>
  );
}
