// La gramática para consultar: códigos en orden, ejemplos que no son frases
// que la app pregunta y prácticas que existen.

import { describe, expect, it } from 'vitest';
import { normalizar } from '../../motor';
import { ELEMENTOS_ORDEN } from '../orden/pista';
import { PISTAS } from '../paquete';
import { TEMAS_GRAMATICA } from './datos';
import { nombreDePractica, pistaDePractica } from './practica';

describe('la gramática para consultar', () => {
  it('cada tema lleva su código G, sin repetir y en orden, y su id es único', () => {
    expect(TEMAS_GRAMATICA.map((t) => t.codigo)).toEqual(TEMAS_GRAMATICA.map((_, i) => `G${String(i + 1)}`));
    expect(new Set(TEMAS_GRAMATICA.map((t) => t.id)).size).toBe(TEMAS_GRAMATICA.length);
  });

  it('ningún ejemplo es una frase que la app pregunta: se intenta antes de verla (decisión 0001)', () => {
    const preguntadas = new Set(ELEMENTOS_ORDEN.flatMap((e) => e.validas.map(normalizar)));
    for (const t of TEMAS_GRAMATICA) {
      for (const e of t.ejemplos) expect(preguntadas.has(normalizar(e.nl)), `${t.codigo}: ${e.nl}`).toBe(false);
    }
  });

  it('los ejemplos son frases con su punto o su interrogación, y las tablas tienen todas sus celdas', () => {
    for (const t of TEMAS_GRAMATICA) {
      for (const e of t.ejemplos) expect(e.nl, t.codigo).toMatch(/[.?]$/);
      const ancho = t.tabla?.[0]?.length;
      for (const fila of t.tabla ?? []) expect(fila.length, `${t.codigo}: ${fila.join(' | ')}`).toBe(ancho);
    }
  });

  it('cada práctica es una parte con esos grupos, y practicarla trae solo sus elementos', () => {
    for (const t of TEMAS_GRAMATICA) {
      for (const p of t.practica) {
        const completa = PISTAS.find((x) => x.id === p.pista);
        expect(completa, `${t.codigo}: ${p.pista}`).toBeDefined();
        for (const g of p.grupos ?? []) expect(completa?.grupos, `${t.codigo}: ${g}`).toContain(g);
        const pista = pistaDePractica(p);
        expect(pista?.id).toBe(p.pista);
        expect(pista?.elementos.length, t.codigo).toBeGreaterThan(0);
        for (const e of pista?.elementos ?? []) expect(p.grupos ?? completa?.grupos, t.codigo).toContain(e.grupo);
        expect(nombreDePractica(p), t.codigo).toContain(completa?.nombre ?? '');
      }
    }
  });

  it('los grupos nuevos de orden se pueden practicar desde su tema', () => {
    const practicados = new Set(TEMAS_GRAMATICA.flatMap((t) => t.practica.filter((p) => p.pista === 'orden').flatMap((p) => p.grupos ?? [])));
    const orden = PISTAS.find((p) => p.id === 'orden');
    for (const g of orden?.grupos ?? []) expect(practicados, g).toContain(g);
  });
});
