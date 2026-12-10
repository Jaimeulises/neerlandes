// La gramática para consultar: los temas, cada uno con su regla,
// sus ejemplos (que se pueden escuchar) y un botón para practicarlo. Se abre un
// tema cada vez, para que la lista se lea de un vistazo en el móvil.

import type { ReactElement } from 'react';
import type { Voz } from '../../estado/voz';
import type { Pista } from '../../motor';
import { TEMAS_GRAMATICA, type TemaGramatica } from '../../neerlandes/gramatica/datos';
import { nombreDePractica, pistaDePractica } from '../../neerlandes/gramatica/practica';
import { Boton } from '../componentes/Boton';
import { BotonVoz } from '../componentes/BotonVoz';
import { ConNeerlandes } from '../componentes/ConNeerlandes';

interface Props {
  readonly voz: Voz;
  readonly onPracticar: (pistas: readonly Pista[]) => void;
}

function Tabla({ filas }: { readonly filas: readonly (readonly string[])[] }): ReactElement {
  const [cabecera, ...resto] = filas;
  return (
    <table className="tabla-regla">
      {cabecera ? (
        <thead>
          <tr>
            {cabecera.map((c, i) => (
              <th key={i} scope="col">
                <ConNeerlandes texto={c} />
              </th>
            ))}
          </tr>
        </thead>
      ) : null}
      <tbody>
        {resto.map((fila, i) => (
          <tr key={i}>
            {fila.map((c, j) => (
              <td key={j}>
                <ConNeerlandes texto={c} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Tema({ tema, voz, onPracticar }: { readonly tema: TemaGramatica } & Props): ReactElement {
  return (
    <details className="tarjeta tema">
      <summary>
        <h2>
          <ConNeerlandes texto={tema.titulo} />
        </h2>
      </summary>
      <div className="columna tema__cuerpo">
        <p>
          <ConNeerlandes texto={tema.regla} />
        </p>
        {tema.ejemplos.length > 0 ? (
          <ul className="tema__ejemplos">
            {tema.ejemplos.map((e) => (
              <li key={e.nl} className="fila">
                <div className="ejemplo">
                  <span lang="nl" className="nl">
                    {e.nl}
                  </span>
                  <span className="texto-3 pequeno">{e.es}</span>
                </div>
                <BotonVoz voz={voz} texto={e.nl} />
              </li>
            ))}
          </ul>
        ) : null}
        {tema.tabla ? <Tabla filas={tema.tabla} /> : null}
        {tema.ojo ? (
          <p className="texto-2 pequeno">
            <strong>Ojo: </strong>
            <ConNeerlandes texto={tema.ojo} />
          </p>
        ) : null}
        {tema.practica.map((p) => {
          const pista = pistaDePractica(p);
          if (!pista) return null;
          return (
            <Boton
              key={`${p.pista}:${(p.grupos ?? []).join(',')}`}
              variante="secundario"
              onClick={() => {
                onPracticar([pista]);
              }}
            >
              <ConNeerlandes texto={`Practicar ${nombreDePractica(p)}`} />
            </Boton>
          );
        })}
      </div>
    </details>
  );
}

export function Reglas({ voz, onPracticar }: Props): ReactElement {
  return (
    <div className="columna">
      <header className="cabecera columna" style={{ gap: 4 }}>
        <h1>Reglas</h1>
        <p className="texto-2">La gramática que más se usa al hablar, tema a tema. Léela cuando quieras; al practicar, intenta primero sin mirar.</p>
      </header>
      {TEMAS_GRAMATICA.map((t) => (
        <Tema key={t.id} tema={t} voz={voz} onPracticar={onPracticar} />
      ))}
      <p className="aviso">Las reglas y los ejemplos los ha escrito una IA y están pendientes de revisión por una persona nativa.</p>
    </div>
  );
}
