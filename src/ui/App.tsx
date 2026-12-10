// La app: carga el progreso, enseña Hoy, Reglas, Progreso o Ajustes, y abre las
// rondas a pantalla completa.

import { useCallback, useMemo, useState, type ReactElement } from 'react';
import { almacenDelDispositivo } from '../almacen/indexeddb';
import { formasActivas, guardarAjustes, leerAjustes, type Ajustes as DatosAjustes } from '../estado/ajustes';
import { opcionesDeRonda } from '../estado/ronda';
import { useDatos } from '../estado/useDatos';
import { useVoz } from '../estado/voz';
import { dominioDe, HISTORIAL_VACIO, nivelPorDestreza, PROGRESO_VACIO, type Almacen, type Pista } from '../motor';
import { PISTAS } from '../neerlandes/paquete';
import { Boton } from './componentes/Boton';
import { Ajustes } from './pantallas/Ajustes';
import { Hoy } from './pantallas/Hoy';
import { Progreso } from './pantallas/Progreso';
import { Reglas } from './pantallas/Reglas';
import { Ronda } from './pantallas/Ronda';

type Pestana = 'hoy' | 'reglas' | 'progreso' | 'ajustes';

const PESTANAS: readonly { id: Pestana; nombre: string }[] = [
  { id: 'hoy', nombre: 'Hoy' },
  { id: 'reglas', nombre: 'Reglas' },
  { id: 'progreso', nombre: 'Progreso' },
  { id: 'ajustes', nombre: 'Ajustes' },
];

interface Props {
  /** Para las pruebas: un almacén en memoria. */
  readonly almacen?: Almacen;
}

export function App({ almacen }: Props): ReactElement {
  const [elAlmacen] = useState<Almacen>(() => almacen ?? almacenDelDispositivo());
  const datos = useDatos(elAlmacen);
  const [ajustes, setAjustes] = useState<DatosAjustes>(leerAjustes);
  const [pestana, setPestana] = useState<Pestana>('hoy');
  const [ronda, setRonda] = useState<readonly Pista[] | null>(null);
  const vozDelDispositivo = useVoz(true, ajustes.vozLenta);
  const voz = useVoz(ajustes.voz, ajustes.vozLenta);
  const formas = useMemo(() => formasActivas(ajustes, vozDelDispositivo.disponible), [ajustes, vozDelDispositivo.disponible]);
  const historial = datos.datos.historial;
  const niveles = useMemo(() => nivelPorDestreza(historial), [historial]);
  const dominio = useMemo(() => dominioDe(niveles), [niveles]);
  const opciones = useMemo(() => opcionesDeRonda(ajustes, formas, false, dominio), [ajustes, formas, dominio]);

  const cambiarAjustes = useCallback((nuevos: DatosAjustes) => {
    setAjustes(nuevos);
    guardarAjustes(nuevos);
  }, []);

  // Lo que pasa con el guardado se dice en todas las pantallas, también durante la ronda.
  const aviso =
    datos.guardado === 'fallo' ? (
      <p className="aviso">No se ha podido guardar el último avance. Se reintentará solo.</p>
    ) : datos.guardado === 'sin-guardar' ? (
      <p className="aviso">Esta sesión no se guarda en el dispositivo, porque no se pudo abrir lo guardado. Antes de cerrar la app, saca una copia en Ajustes.</p>
    ) : null;

  if (datos.estado === 'cargando') {
    return (
      <main className="app">
        <p className="texto-2">Cargando…</p>
      </main>
    );
  }

  if (datos.estado === 'danado' || datos.estado === 'inaccesible') {
    return (
      <main className="app columna">
        <h1>No se puede leer tu progreso</h1>
        <p className="texto-2">{datos.error ?? 'Error desconocido.'}</p>
        {datos.estado === 'inaccesible' ? <p className="texto-2">Prueba antes a reintentar o a cerrar la app del todo y volver a abrirla.</p> : null}
        <Boton ancho onClick={datos.reintentar}>
          Reintentar
        </Boton>
        <Boton
          ancho
          variante="secundario"
          onClick={() => {
            void datos.reemplazar({ progreso: PROGRESO_VACIO, historial: HISTORIAL_VACIO });
          }}
        >
          {datos.estado === 'danado' ? 'Empezar de cero (lo guardado se aparta, no se borra)' : 'Seguir sin guardar (lo guardado no se toca)'}
        </Boton>
      </main>
    );
  }

  if (ronda) {
    return (
      <main className="app app--ronda">
        {aviso}
        <Ronda
          pistas={ronda}
          progreso={datos.datos.progreso}
          ajustes={ajustes}
          formas={formas}
          voz={voz}
          dominio={dominio}
          onRespuesta={datos.responder}
          onSalir={() => {
            setRonda(null);
          }}
        />
      </main>
    );
  }

  return (
    <>
      <main className="app">
        {aviso}
        {pestana === 'hoy' ? <Hoy pistas={PISTAS} datos={datos.datos} opciones={opciones} onEmpezar={setRonda} /> : null}
        {pestana === 'reglas' ? <Reglas voz={voz} onPracticar={setRonda} /> : null}
        {pestana === 'progreso' ? <Progreso pistas={PISTAS} datos={datos.datos} niveles={niveles} gruposAbiertos={ajustes.gruposAbiertos} /> : null}
        {pestana === 'ajustes' ? (
          <Ajustes
            ajustes={ajustes}
            voz={voz}
            hayVozEnElDispositivo={vozDelDispositivo.disponible}
            datos={datos.datos}
            onCambiar={cambiarAjustes}
            onReemplazar={datos.reemplazar}
          />
        ) : null}
      </main>
      <nav className="barra" aria-label="Secciones">
        {PESTANAS.map((p) => (
          <button
            key={p.id}
            type="button"
            className="barra__boton"
            aria-current={pestana === p.id ? 'page' : undefined}
            onClick={() => {
              setPestana(p.id);
            }}
          >
            {p.nombre}
          </button>
        ))}
      </nav>
    </>
  );
}
