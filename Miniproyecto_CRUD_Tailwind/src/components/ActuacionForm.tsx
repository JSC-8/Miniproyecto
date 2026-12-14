// Formulario controlado de una actuación (crear y editar) con validación
import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { CELEBRACIONES, MOMENTOS, SALMISTAS } from "../tipos.ts";
import type { Actuacion, Celebracion, Momento, NuevaActuacion } from "../tipos.ts";
import { Boton } from "./Boton.tsx";
import { campo, ETIQUETA, FOCO, TEXTO_ERROR } from "../estilos.ts";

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
    <form onSubmit={enviar} noValidate className="grid grid-cols-1 gap-x-4 gap-y-3 md:grid-cols-2">
      <div>
        <label htmlFor="fecha" className={ETIQUETA}>Fecha</label>
        <input id="fecha" name="fecha" type="date" value={valores.fecha} onChange={handleChange} className={campo(!!errores.fecha)} />
        {errores.fecha && <p role="alert" className={TEXTO_ERROR}>{errores.fecha}</p>}
      </div>

      <div>
        <label htmlFor="salmista" className={ETIQUETA}>Salmista</label>
        <select id="salmista" name="salmista" value={valores.salmista} onChange={handleChange} className={campo(!!errores.salmista)}>
          <option value="">Selecciona un salmista…</option>
          {SALMISTAS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {errores.salmista && <p role="alert" className={TEXTO_ERROR}>{errores.salmista}</p>}
      </div>

      <div className="md:col-span-2">
        <label htmlFor="canto" className={ETIQUETA}>Canto</label>
        <input id="canto" name="canto" value={valores.canto} onChange={handleChange} placeholder="Ej.: Sión, madre de todos los pueblos" className={campo(!!errores.canto)} />
        {errores.canto && <p role="alert" className={TEXTO_ERROR}>{errores.canto}</p>}
      </div>

      <div>
        <label htmlFor="momento" className={ETIQUETA}>Momento</label>
        <select id="momento" name="momento" value={valores.momento} onChange={handleChange} className={campo(!!errores.momento)}>
          <option value="">Selecciona el momento…</option>
          {MOMENTOS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        {errores.momento && <p role="alert" className={TEXTO_ERROR}>{errores.momento}</p>}
      </div>

      <div>
        <label htmlFor="nota" className={ETIQUETA}>Nota (0-10)</label>
        <input id="nota" name="nota" type="number" min={0} max={10} step={0.5} value={valores.nota} onChange={handleChange} className={campo(!!errores.nota)} />
        {errores.nota && <p role="alert" className={TEXTO_ERROR}>{errores.nota}</p>}
      </div>

      <fieldset className="md:col-span-2">
        <legend className={ETIQUETA}>Celebración</legend>
        <div className="flex flex-wrap gap-4">
          {CELEBRACIONES.map((c) => (
            <label key={c} className="inline-flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="celebracion"
                value={c}
                checked={valores.celebracion === c}
                onChange={handleChange}
                className={`size-4 accent-acento ${FOCO}`}
              />
              {c}
            </label>
          ))}
        </div>
        {errores.celebracion && <p role="alert" className={TEXTO_ERROR}>{errores.celebracion}</p>}
      </fieldset>

      <div className="md:col-span-2">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
          <input type="checkbox" name="afinado" checked={valores.afinado} onChange={handleCheckbox} className={`size-4 accent-acento ${FOCO}`} />
          Afinó bien
        </label>
      </div>

      <div className="md:col-span-2">
        <label htmlFor="comentario" className={ETIQUETA}>Comentario (opcional)</label>
        <textarea id="comentario" name="comentario" rows={3} value={valores.comentario} onChange={handleChange} aria-describedby="contador-comentario" className={campo(!!errores.comentario)} />
        <p id="contador-comentario" className="mt-1 text-right text-sm text-suave">
          {valores.comentario.length}/{MAX_COMENTARIO}
        </p>
        {errores.comentario && <p role="alert" className={TEXTO_ERROR}>{errores.comentario}</p>}
      </div>

      <div className="mt-3 flex justify-end gap-3 md:col-span-2">
        <Boton variante="secondary" onClick={onCancelar} disabled={guardando}>
          Cancelar
        </Boton>
        <Boton type="submit" variante="primary" cargando={guardando}>
          {guardando ? "Guardando…" : "Guardar"}
        </Boton>
      </div>
    </form>
  );
}
