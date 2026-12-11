// Formulario controlado de una actuación (crear y editar) con validación
import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { CELEBRACIONES, MOMENTOS, SALMISTAS } from "../tipos.ts";
import type { Actuacion, Celebracion, Momento, NuevaActuacion } from "../tipos.ts";
import { Boton } from "./Boton.tsx";

interface ActuacionFormProps {
  inicial?: Actuacion;                       // si llega, estamos editando
  guardando?: boolean;
  onGuardar: (datos: NuevaActuacion) => void;
  onCancelar: () => void;
}

// Estado del formulario: lo que se escribe en los controles.
// Los números se guardan como texto (así se pueden teclear) y se convierten al enviar.
interface ValoresForm {
  fecha: string;
  salmista: string;
  canto: string;
  momento: string;
  celebracion: string;
  nota: string;
  afinado: boolean;
  comentario: string;
}

type ErroresForm = Partial<Record<keyof ValoresForm, string>>;

const MAX_COMENTARIO = 300;

function valoresIniciales(inicial?: Actuacion): ValoresForm {
  return {
    fecha: inicial?.fecha ?? new Date().toISOString().slice(0, 10), // hoy por defecto
    salmista: inicial?.salmista ?? "",
    canto: inicial?.canto ?? "",
    momento: inicial?.momento ?? "",
    celebracion: inicial?.celebracion ?? "Eucaristía",
    nota: inicial ? String(inicial.nota) : "",
    afinado: inicial?.afinado ?? true,
    comentario: inicial?.comentario ?? "",
  };
}

// Type guards para pasar de string (lo que da el control) a la unión de literales
function esMomento(valor: string): valor is Momento {
  return (MOMENTOS as readonly string[]).includes(valor);
}
function esCelebracion(valor: string): valor is Celebracion {
  return (CELEBRACIONES as readonly string[]).includes(valor);
}

function validar(v: ValoresForm): ErroresForm {
  const errores: ErroresForm = {};
  if (!v.fecha) errores.fecha = "La fecha es obligatoria";
  else if (new Date(v.fecha) > new Date()) errores.fecha = "La fecha no puede ser futura";
  if (!SALMISTAS.includes(v.salmista)) errores.salmista = "Elige un salmista";
  const canto = v.canto.trim();
  if (canto.length < 2 || canto.length > 100) errores.canto = "Escribe el nombre del canto (entre 2 y 100 caracteres)";
  else if (!/[a-záéíóúüñ]/i.test(canto)) errores.canto = "El canto tiene que contener letras";
  else if (!/^[a-záéíóúüñ0-9 ,.;:¿?¡!'()-]+$/i.test(canto)) errores.canto = "El canto contiene caracteres no válidos";
  if (!esMomento(v.momento)) errores.momento = "Elige el momento de la celebración";
  if (!esCelebracion(v.celebracion)) errores.celebracion = "Elige el tipo de celebración";
  const nota = Number(v.nota);
  if (!v.nota.trim() || Number.isNaN(nota) || nota < 0 || nota > 10) {
    errores.nota = "La nota debe ser un número entre 0 y 10";
  }
  if (v.comentario.length > MAX_COMENTARIO) {
    errores.comentario = `Máximo ${MAX_COMENTARIO} caracteres`;
  }
  return errores;
}

export function ActuacionForm({ inicial, guardando = false, onGuardar, onCancelar }: ActuacionFormProps) {
  const [valores, setValores] = useState<ValoresForm>(() => valoresIniciales(inicial));
  const [errores, setErrores] = useState<ErroresForm>({});

  // Un solo handler para input, select, radio y textarea: el `name` dice qué campo cambia
  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setValores((v) => ({ ...v, [name]: value })); // copia nueva, sin mutar
  }

  // El checkbox no usa value sino checked (boolean)
  function handleCheckbox(e: ChangeEvent<HTMLInputElement>) {
    const { checked } = e.target;
    setValores((v) => ({ ...v, afinado: checked }));
  }

  function enviar(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const nuevosErrores = validar(valores);
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    // Tras validar, TS necesita volver a estrechar los literales
    if (!esMomento(valores.momento) || !esCelebracion(valores.celebracion)) return;

    const comentario = valores.comentario.trim();
    onGuardar({
      fecha: valores.fecha,
      salmista: valores.salmista,
      canto: valores.canto.trim(),
      momento: valores.momento,
      celebracion: valores.celebracion,
      nota: Number(valores.nota),
      afinado: valores.afinado,
      ...(comentario ? { comentario } : {}), // solo se envía si hay texto
    });
  }

  return (
    <form onSubmit={enviar} noValidate>
      <p>
        <label htmlFor="fecha">Fecha</label>
        <br />
        <input id="fecha" name="fecha" type="date" value={valores.fecha} onChange={handleChange} />
        {errores.fecha && <span role="alert"> ⚠ {errores.fecha}</span>}
      </p>

      <p>
        <label htmlFor="salmista">Salmista</label>
        <br />
        <select id="salmista" name="salmista" value={valores.salmista} onChange={handleChange}>
          <option value="">Selecciona un salmista…</option>
          {SALMISTAS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {errores.salmista && <span role="alert"> ⚠ {errores.salmista}</span>}
      </p>

      <p>
        <label htmlFor="canto">Canto</label>
        <br />
        <input id="canto" name="canto" value={valores.canto} onChange={handleChange} placeholder="Ej.: Sión, madre de todos los pueblos" />
        {errores.canto && <span role="alert"> ⚠ {errores.canto}</span>}
      </p>

      <p>
        <label htmlFor="momento">Momento</label>
        <br />
        <select id="momento" name="momento" value={valores.momento} onChange={handleChange}>
          <option value="">Selecciona el momento…</option>
          {MOMENTOS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        {errores.momento && <span role="alert"> ⚠ {errores.momento}</span>}
      </p>

      <fieldset>
        <legend>Celebración</legend>
        {CELEBRACIONES.map((c) => (
          <label key={c}>
            <input
              type="radio"
              name="celebracion"
              value={c}
              checked={valores.celebracion === c}
              onChange={handleChange}
            />{" "}
            {c}{" "}
          </label>
        ))}
        {errores.celebracion && <span role="alert"> ⚠ {errores.celebracion}</span>}
      </fieldset>

      <p>
        <label htmlFor="nota">Nota (0-10)</label>
        <br />
        <input id="nota" name="nota" type="number" min={0} max={10} step={0.5} value={valores.nota} onChange={handleChange} />
        {errores.nota && <span role="alert"> ⚠ {errores.nota}</span>}
      </p>

      <p>
        <label>
          <input type="checkbox" name="afinado" checked={valores.afinado} onChange={handleCheckbox} /> Afinó bien
        </label>
      </p>

      <p>
        <label htmlFor="comentario">Comentario (opcional)</label>
        <br />
        <textarea id="comentario" name="comentario" rows={3} cols={40} value={valores.comentario} onChange={handleChange} />
        <br />
        <small>
          {valores.comentario.length}/{MAX_COMENTARIO}
        </small>
        {errores.comentario && <span role="alert"> ⚠ {errores.comentario}</span>}
      </p>

      <p>
        <Boton type="submit" variante="exito" cargando={guardando}>
          {guardando ? "Guardando…" : "Guardar"}
        </Boton>{" "}
        <Boton variante="secondary" onClick={onCancelar} disabled={guardando}>
          Cancelar
        </Boton>
      </p>
    </form>
  );
}
