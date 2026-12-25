# euf

Preguntas del EUF, el examen unificado de ingreso a los posgrados en física de
Brasil, para practicar en la computadora, la tablet o el celular. Cada pregunta
trae pistas y una solución paso a paso en español.

El sitio está en <https://euf.caefisica.workers.dev>. Funciona sin conexión
después de la primera visita, y guarda tu progreso y tus hojas en tu
dispositivo.

## Desarrollo

[mise](https://mise.jdx.dev) instala las herramientas:

```sh
mise install
bun install
bun run dev
```

`bun run check` corre todas las revisiones. Las pruebas del navegador necesitan
antes `bunx playwright install chromium-headless-shell`.

`bun run look DIR /pruebas/2025-1/mc1a` toma capturas en los tres tamaños, con
tema claro y oscuro. Con `!` al final de la ruta, la captura muestra la pregunta
ya respondida.

## Agregar una pregunta

Cada prueba es una carpeta de `content/`. Su `paper.json` lista las preguntas en
el orden impreso, y cada pregunta es un archivo Markdown:

```md
---
title: Soga levantada con velocidad constante
topics: [muchas-particulas, newton]
paper: false
---

# pt

El enunciado original, con fórmulas entre $ y figuras de `figures/`.

- [x] La respuesta oficial, siempre primero
- [ ] Las otras cuatro

# es

La traducción. Las opciones se omiten cuando solo son fórmulas.

# pistas

1. De la más general a la más concreta.

# solución

Los pasos hasta la respuesta oficial.
```

- `topics` usa los identificadores de `src/content/areas.ts`.
- `paper` dice si la pregunta necesita lápiz y papel. Las que no, salen en el
  modo sin papel.
- El sitio mezcla las opciones, así que la solución no las nombra por su letra.
- `mc1a` y `mc1b` son dos versiones de la misma idea. Quien falla una recibe la
  otra al día siguiente.
- Un bloque `plot` dibuja un gráfico a partir de sus puntos. `build/plot.ts`
  describe sus campos.

La compilación rechaza una pregunta incompleta y dice qué le falta.

## Licencia

El código, las traducciones y las soluciones usan la licencia Apache 2.0. Los
enunciados son de los autores del examen. Los detalles están en
[NOTICE](NOTICE).
