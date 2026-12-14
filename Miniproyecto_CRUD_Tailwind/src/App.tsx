import { useEffect, useMemo, useState } from "react";
import { api } from "./api.ts";
import { claseNota } from "./formato.ts";
import { campo, CONTENEDOR, ETIQUETA } from "./estilos.ts";
import { SALMISTAS } from "./tipos.ts";
import type { Actuacion, NuevaActuacion } from "./tipos.ts";
import { ActuacionCard } from "./components/ActuacionCard.tsx";
import { ActuacionForm } from "./components/ActuacionForm.tsx";
import { ActuacionTable } from "./components/ActuacionTable.tsx";
import { Boton } from "./components/Boton.tsx";
import { Buscador } from "./components/Buscador.tsx";
import { Modal } from "./components/Modal.tsx";
import { Spinner } from "./components/Spinner.tsx";
import { TablaGenerica } from "./components/TablaGenerica.tsx";
import type { Columna } from "./components/TablaGenerica.tsx";

type Vista = "tabla" | "tarjetas";
type Orden = "fecha" | "nota";

// Claves de localStorage
const LS_BUSQUEDA = "salmistas.busqueda";
const LS_VISTA = "salmistas.vista";

// ---------- Ranking de salmistas (se pinta con la TablaGenerica) ----------
interface ResumenSalmista {
  salmista: string;
  actuaciones: number;
  media: number;
  afinadas: number; // porcentaje 0-100
}

const COLUMNAS_RANKING: Columna<ResumenSalmista>[] = [
  { key: "salmista", titulo: "Salmista" },
  { key: "actuaciones", titulo: "Actuaciones" },
  { key: "media", titulo: "Nota media", render: (fila) => <span className={claseNota(fila.media)}>{fila.media.toFixed(2)}</span> },
  { key: "afinadas", titulo: "% afinadas", render: (fila) => `${fila.afinadas.toFixed(0)} %` },
];

function leerVistaGuardada(): Vista {
  const guardada = localStorage.getItem(LS_VISTA);
  return guardada === "tarjetas" ? "tarjetas" : "tabla"; // si no hay nada válido: tabla
}

function App() {
  // Datos y estado de la carga
  const [actuaciones, setActuaciones] = useState<Actuacion[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const [recargar, setRecargar] = useState(0);

  // Filtros y vista (búsqueda y vista se recuerdan en localStorage)
  const [busqueda, setBusqueda] = useState<string>(() => localStorage.getItem(LS_BUSQUEDA) ?? "");
  const [filtroSalmista, setFiltroSalmista] = useState("");
  const [orden, setOrden] = useState<Orden>("fecha");
  const [vista, setVista] = useState<Vista>(leerVistaGuardada);

  // Modal de crear / editar
  const [modalAbierto, setModalAbierto] = useState(false);
  const [enEdicion, setEnEdicion] = useState<Actuacion | null>(null); // null = crear
  const [guardando, setGuardando] = useState(false);

  // Carga de datos: al empezar y cada vez que cambia `recargar`
  useEffect(() => {
    const controller = new AbortController();

    async function cargar() {
      setCargando(true);
      setError(null);
      try {
        const datos = await api.listar(controller.signal);
        setActuaciones(datos);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(`No se han podido cargar las actuaciones. ¿Está arrancado json-server? (${err.message})`);
        }
      } finally {
        if (!controller.signal.aborted) setCargando(false);
      }
    }

    void cargar();
    return () => controller.abort(); // cancela la petición si el componente se desmonta
  }, [recargar]);

  // Persistencia en localStorage
  useEffect(() => {
    localStorage.setItem(LS_BUSQUEDA, busqueda);
  }, [busqueda]);

  useEffect(() => {
    localStorage.setItem(LS_VISTA, vista);
  }, [vista]);

  // El aviso de éxito desaparece solo a los 3 segundos
  useEffect(() => {
    if (!aviso) return;
    const temporizador = window.setTimeout(() => setAviso(null), 3000);
    return () => window.clearTimeout(temporizador);
  }, [aviso]);

  // Lista visible: filtrada y ordenada SIN mutar la original (useMemo: solo se recalcula si cambian sus dependencias)
  const visibles = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    const filtradas = actuaciones.filter((a) => {
      const coincideTexto =
        a.canto.toLowerCase().includes(texto) ||
        a.salmista.toLowerCase().includes(texto) ||
        a.momento.toLowerCase().includes(texto);
      const coincideSalmista = filtroSalmista === "" || a.salmista === filtroSalmista;
      return coincideTexto && coincideSalmista;
    });
    return orden === "nota"
      ? filtradas.toSorted((a, b) => b.nota - a.nota)
      : filtradas.toSorted((a, b) => b.fecha.localeCompare(a.fecha)); // más recientes primero
  }, [actuaciones, busqueda, filtroSalmista, orden]);

  // Ranking: agrupa por salmista con un Map y calcula media y % de afinadas
  const ranking = useMemo<ResumenSalmista[]>(() => {
    const porSalmista = new Map<string, Actuacion[]>();
    for (const a of actuaciones) {
      const lista = porSalmista.get(a.salmista) ?? [];
      lista.push(a);
      porSalmista.set(a.salmista, lista);
    }
    return [...porSalmista.entries()]
      .map(([salmista, lista]) => ({
        salmista,
        actuaciones: lista.length,
        media: lista.reduce((total, a) => total + a.nota, 0) / lista.length,
        afinadas: (lista.filter((a) => a.afinado).length / lista.length) * 100,
      }))
      .toSorted((a, b) => b.media - a.media);
  }, [actuaciones]);

  // ---------- Acciones del CRUD ----------
  const abrirCrear = () => {
    setEnEdicion(null);
    setModalAbierto(true);
  };

  const abrirEditar = (actuacion: Actuacion) => {
    setEnEdicion(actuacion);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setEnEdicion(null);
  };

  const guardar = async (datos: NuevaActuacion) => {
    setGuardando(true);
    setError(null);
    try {
      if (enEdicion) {
        await api.actualizar(enEdicion.id, datos);
        setAviso("Actuación actualizada");
      } else {
        await api.crear(datos);
        setAviso("Actuación creada");
      }
      cerrarModal();
      setRecargar((n) => n + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido al guardar");
    } finally {
      setGuardando(false);
    }
  };

  const borrar = async (actuacion: Actuacion) => {
    const confirmado = window.confirm(`¿Borrar "${actuacion.canto}" de ${actuacion.salmista}?`);
    if (!confirmado) return;
    setError(null);
    try {
      await api.eliminar(actuacion.id);
      setAviso("Actuación borrada");
      setRecargar((n) => n + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido al borrar");
    }
  };

  return (
    <div className="min-h-screen bg-fondo text-texto">
      <header className="border-b-4 border-oro">
        <div className="mx-auto max-w-7xl px-4 py-8 text-center">
          <h1 className="text-4xl font-bold uppercase tracking-wide text-acento">Salmistas</h1>
          <p className="mt-2 font-script text-3xl text-acento">Valoración de actuaciones del coro</p>
          <p className="mt-2 text-sm font-semibold text-suave">Registra, puntúa y compara las actuaciones en cada celebración.</p>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6">
        <section aria-label="Acciones" className={`${CONTENEDOR} flex flex-wrap items-end gap-3 p-6`}>
          <Buscador inicial={busqueda} onBuscar={setBusqueda} />
          <div>
            <label htmlFor="filtro-salmista" className={ETIQUETA}>
              Salmista
            </label>
            <select id="filtro-salmista" value={filtroSalmista} onChange={(e) => setFiltroSalmista(e.target.value)} className={campo()}>
              <option value="">Todos</option>
              {SALMISTAS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="orden" className={ETIQUETA}>
              Ordenar por
            </label>
            <select id="orden" value={orden} onChange={(e) => setOrden(e.target.value === "nota" ? "nota" : "fecha")} className={campo()}>
              <option value="fecha">Fecha (recientes primero)</option>
              <option value="nota">Nota (mejores primero)</option>
            </select>
          </div>
          <div className="flex flex-wrap gap-3">
            <Boton variante="secondary" icono="🔄" onClick={() => setRecargar((n) => n + 1)} disabled={cargando}>
              Recargar
            </Boton>
            <Boton
              variante="secondary"
              icono="☰"
              onClick={() => setVista("tabla")}
              aria-pressed={vista === "tabla"}
            >
              Tabla
            </Boton>
            <Boton
              variante="secondary"
              icono="▦"
              onClick={() => setVista("tarjetas")}
              aria-pressed={vista === "tarjetas"}
            >
              Tarjetas
            </Boton>
            <Boton variante="exito" icono="➕" onClick={abrirCrear}>
              Nueva actuación
            </Boton>
          </div>
        </section>

        {aviso && (
          <p role="status" className="rounded-lg border-l-4 border-emerald-500 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-800">
            {aviso}
          </p>
        )}
        {error && (
          <p role="alert" className="rounded-lg border-l-4 border-red-500 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-800">
            {error}
          </p>
        )}

        <section aria-label="Actuaciones" className="flex flex-col gap-3">
          <h2 className="text-center text-xl font-bold uppercase text-acento">
            Actuaciones <span className="text-base font-normal normal-case text-suave">({visibles.length} de {actuaciones.length})</span>
          </h2>
          {cargando ? (
            <Spinner texto="Cargando actuaciones…" />
          ) : visibles.length === 0 ? (
            <p className={`${CONTENEDOR} p-6 text-center text-suave`}>No hay actuaciones que coincidan con los filtros.</p>
          ) : vista === "tabla" ? (
            <ActuacionTable actuaciones={visibles} onEditar={abrirEditar} onBorrar={borrar} />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {visibles.map((a) => (
                <ActuacionCard key={a.id} actuacion={a} onEditar={abrirEditar} onBorrar={borrar} />
              ))}
            </div>
          )}
        </section>

        <section aria-label="Ranking" className="flex flex-col gap-3">
          <h2 className="text-center text-xl font-bold uppercase text-acento">Ranking de salmistas</h2>
          <TablaGenerica datos={ranking} columnas={COLUMNAS_RANKING} keyExtractor={(fila) => fila.salmista} />
        </section>
      </main>

      <Modal abierto={modalAbierto} titulo={enEdicion ? "Editar actuación" : "Nueva actuación"} onCerrar={cerrarModal}>
        <ActuacionForm
          inicial={enEdicion ?? undefined}
          guardando={guardando}
          onGuardar={guardar}
          onCancelar={cerrarModal}
        />
      </Modal>
    </div>
  );
}

export default App;
