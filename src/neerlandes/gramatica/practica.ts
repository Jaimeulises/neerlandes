// Practicar un tema de la gramática: la parte de la app donde se practica,
// solo con sus grupos. Es la misma parte (mismo id y mismos elementos), así que
// lo que se responde cuenta para su progreso como en la ronda de siempre.

import type { Pista } from '../../motor';
import { pistaPorId } from '../paquete';
import type { PracticaDeTema } from './datos';

/** La parte de la app con solo los grupos del tema, o null si no existe. */
export function pistaDePractica(p: PracticaDeTema): Pista | null {
  const pista = pistaPorId(p.pista);
  if (!pista) return null;
  if (!p.grupos) return pista;
  const grupos = pista.grupos.filter((g) => p.grupos?.includes(g));
  if (grupos.length === 0) return null;
  return { ...pista, grupos, elementos: pista.elementos.filter((e) => grupos.includes(e.grupo)) };
}

/** Lo que dice el botón: «Practicar: Orden de la frase, «Om … te»». */
export function nombreDePractica(p: PracticaDeTema): string {
  const pista = pistaPorId(p.pista);
  if (!pista) return 'Practicar';
  const grupos = (p.grupos ?? []).map((g) => pista.nombresDeGrupo?.[g] ?? g);
  return grupos.length > 0 ? `${pista.nombre}: ${grupos.join(', ')}` : pista.nombre;
}
