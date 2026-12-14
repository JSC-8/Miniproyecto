// Buscador con input controlado: avisa al padre de cada cambio con onBuscar
import { useState } from "react";
import type { ChangeEvent } from "react";
import { campo, ETIQUETA } from "../estilos.ts";

interface BuscadorProps {
  inicial?: string;
  onBuscar: (texto: string) => void;
}

export function Buscador({ inicial = "", onBuscar }: BuscadorProps) {
  const [texto, setTexto] = useState(inicial);

  function alEscribir(e: ChangeEvent<HTMLInputElement>) {
    const valor = e.target.value;
    setTexto(valor);
    onBuscar(valor);
  }

  return (
    <div className="min-w-56 flex-1">
      <label htmlFor="buscador" className={ETIQUETA}>
        Buscar
      </label>
      <input
        id="buscador"
        type="search"
        value={texto}
        onChange={alEscribir}
        placeholder="Canto o salmista…"
        className={campo()}
      />
    </div>
  );
}
