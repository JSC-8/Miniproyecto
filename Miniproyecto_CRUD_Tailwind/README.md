# Salmistas · Valoración de actuaciones (Miniproyecto CRUD · Tailwind)

SPA en React + TypeScript para registrar y valorar las actuaciones de los salmistas.
CRUD completo contra una API local con `json-server`. Entrega B: misma lógica que `Miniproyecto_CRUD`, con el diseño aplicado con **Tailwind CSS v4** siguiendo las reglas de `usabilidad_juansalas.md`.

## Ejecutar

Hacen falta **dos terminales** dentro de esta carpeta:

```bash
npm install          # solo la primera vez

# Terminal 1: API en http://localhost:3000/actuaciones
npm run api

# Terminal 2: app en http://localhost:5175
npm run dev
```

Comprobar tipos: `npm run typecheck`.

## Estructura

```
├── actuaciones.json            Datos iniciales para json-server (colección "actuaciones")
├── src/
│   ├── tipos.ts                Actuacion, NuevaActuacion, uniones Momento/Celebracion, type guard esActuacion
│   ├── api.ts                  Cliente fetch: listar, crear, actualizar, eliminar (valida lo que llega)
│   ├── formato.ts              formatearFecha y etiquetaNota (Record<Nivel, string>)
│   ├── App.tsx                 Pantalla: carga, filtros, vista tabla/tarjetas, ranking y modal
│   ├── main.tsx                Punto de entrada
│   └── components/
│       ├── ActuacionForm.tsx   Formulario controlado con validación (input, date, number, select, radio, checkbox, textarea)
│       ├── ActuacionTable.tsx  Tabla (listas con key)
│       ├── ActuacionRow.tsx    Fila de la tabla
│       ├── ActuacionCard.tsx   Tarjeta (vista alternativa)
│       ├── Boton.tsx           Botón personalizado: extends ButtonHTMLAttributes
│       ├── Buscador.tsx        Input controlado con onBuscar
│       ├── Modal.tsx           Modal con <dialog> nativo (Escape y clic fuera)
│       ├── Spinner.tsx         Indicador de carga (role="status")
│       └── TablaGenerica.tsx   Tabla genérica <T> (se usa para el ranking)
```

## Conceptos aplicados

| Concepto | Dónde |
|---|---|
| Interfaces, `Omit`, uniones de literales | `tipos.ts` |
| Type guard (nunca `as` a ciegas) | `esActuacion` en `tipos.ts`, usado en `api.ts` |
| `fetch` + `async/await` + `res.ok` | `api.ts` |
| `useState` | estado de datos, filtros, modal y formulario |
| `useEffect` con limpieza | carga con `AbortController`, `localStorage`, aviso temporal, `<dialog>` |
| `useMemo` | lista visible (filtrar + ordenar) y ranking por salmista |
| `localStorage` | búsqueda y vista (tabla/tarjetas) se recuerdan |
| Renderizado condicional | spinner / error / sin resultados / tabla o tarjetas |
| Listas con `key` | tabla, tarjetas, opciones de los `select` |
| Formulario controlado + validación | `ActuacionForm.tsx` |
| Props y callbacks (`onEditar`, `onBorrar`, `onGuardar`) | componentes de la lista y del formulario |
| `children` | `Modal` recibe el formulario |
| Componente genérico `<T>` | `TablaGenerica` (ranking) |
| `extends ButtonHTMLAttributes` + `...props` | `Boton.tsx` |
| `Map`, `reduce`, `filter`, `toSorted` (sin mutar) | ranking y lista visible en `App.tsx` |
| `Record<K, V>` | `formato.ts` |
