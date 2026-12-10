# 0008. Pestaña Reglas y cinco grupos nuevos de orden

10 de diciembre de 2026. El dueño del repositorio pidió una sección para practicar y aprender la gramática de sus apuntes; la forma la decidió Claude.

## Qué se decidió

1. **Cinco grupos nuevos en el orden de la frase**: conectores (los que dejan el orden, como «want», frente a los que mandan el verbo al final, como «omdat»), futuro («gaan» y «zullen», con el presente también aceptado), «om … te», relativas («die» y «dat») y «er». Son los temas de los apuntes que la app no practicaba; lo demás (inversión, modales, perfectum, separables, «niet», preguntas, subordinadas, pasado simple) ya tenía su grupo.
   - Van al final de `GRUPOS_ORDEN`. Un grupo metido en medio dejaría sin nada nuevo de los grupos de detrás a quien ya los había empezado, hasta ver el grupo metido entero (los grupos se abren en orden).
   - Por la misma razón, las frases con «zullen» van en el grupo nuevo de futuro y no en el de modales: una frase nueva en un grupo ya completo lo vuelve a dejar a medias.
   - Las relativas y «om te» se quitan de lo que falta para B2 en Progreso (T16 retirado; T17 y T18 dicen ahora lo que sigue faltando).
2. **El diagnóstico entiende los grupos nuevos** con lo que ya había para las subordinadas (el verbo al final detrás de «omdat», «die» o «om») y cinco explicaciones nuevas: «die» o «dat», el orden normal tras «want, maar, dus», «te» y el infinitivo al final, «te» en medio de un separable («op te staan») y el «te» que falta. Las relativas y «om te» llevan su propia regla en el nivel (destrezas `relativas` y `om-te`), aunque el texto del verbo al final sea el de las subordinadas.
3. **Pestaña Reglas, para consultar.** Los temas de los apuntes, corregidos, con su regla, ejemplos que se pueden escuchar, tablas (pronombres, pasados, participios, separables, adjetivos) y un botón para practicar solo los grupos de ese tema.
   - No cambia la decisión 0001 (intentar antes de ver): la regla de cada grupo se sigue presentando al abrirlo, y ningún ejemplo de Reglas es una frase que la app pregunte (una prueba lo comprueba). Leer la regla en general no da hecha ninguna respuesta.
   - Practicar un tema usa la misma parte con solo sus grupos: el progreso es el mismo y lo nuevo de ese tema entra aunque su grupo aún no esté abierto en la ronda de hoy, porque se ha pedido a propósito.
4. **Un tipo nuevo de revisión, G**, para los temas de Reglas: cada uno es un bloque (regla, ejemplos, tabla y “ojo”) y en una línea de lista de los T no se leía bien. Va en la fase 1, porque es lo que se lee para aprender.

## Lo que hay que saber

- Los apuntes de los que sale tenían errores, corregidos aquí (por ejemplo «Daaroom», «Nederlands leven», «en huis», «ik bem», «het in niet mooi», «waar ik ga werken» por «maar», «ga ik maar huis» por «naar huis» y las filas de objeto de los pronombres desplazadas).
- Todo lo nuevo está pendiente de revisión nativa en `docs/revision.md`.
- Las frases y los ejemplos nuevos no tienen audio grabado hasta que se lance `npm run audio` en el Mac; mientras, los lee la voz del dispositivo.
