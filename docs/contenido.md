# Agregar preguntas y teoría

La compilación rechaza un archivo incompleto y dice qué le falta.

## Una pregunta

Cada prueba es una carpeta de `content/pruebas/`. Su `paper.json` lista las
preguntas en el orden impreso, y cada pregunta es un archivo Markdown:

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
- `annulled: true` marca una pregunta que la prueba anuló. En un simulacro cuenta
  como correcta.
- El sitio mezcla las opciones, así que la solución no las nombra por su letra.
- La solución muestra todo el camino. Nombra el principio y dice por qué se
  aplica, define cada símbolo, escribe cada línea de álgebra y justifica cada
  aproximación. No pone «al resolver» ni «se obtiene» en lugar de la cuenta.
  Las fórmulas del formulario del examen se pueden citar por su nombre.
- `calculations/<prueba>.py` vuelve a calcular los resultados de las soluciones.
  Corre `bun run calculate` cuando escribas o cambies una, o
  `bun run calculate 2022-1` para una sola prueba.
- En un celular, una fórmula en su propia línea se parte sola antes del segundo
  `=`, antes de `\Rightarrow` y entre las fórmulas de una lista. Una suma larga se
  parte donde lleve `\allowbreak`.
- `mc1a` y `mc1b` son dos versiones de la misma idea. Quien falla una recibe la
  otra al día siguiente; quien la responde con pistas, a los tres días; y quien
  la responde sin ayuda, a las tres semanas.
- La práctica no trae preguntas nuevas de las pruebas de `src/practice/mocks.ts`,
  reservadas para los simulacros.
- Un bloque `plot` dibuja un gráfico a partir de sus puntos. `build/plot.ts`
  describe sus campos.

## La teoría de un tema

Cada tema de `src/content/areas.ts` tiene su hoja en `content/teoria/`, con el
identificador del tema como nombre:

```md
---
notes:
  Leyes de Kepler: mecánica-analítica/7-fuerzas-centrales
---

## Ideas

## Fórmulas

## Cómo atacar un problema

## Cuidado
```

- `notes` enlaza los apuntes de [@caefisica](https://web.caefisica.workers.dev/apuntes/),
  con el título y la parte de la dirección que sigue a `/apuntes/`. Si no hay
  ninguno, se escribe `notes: {}`.
- La hoja se lee al lado de la pregunta y también en un celular. Las fórmulas
  largas van en su propia línea, partidas en varias si hace falta.

## El formulario

`content/formulario.md` es la hoja oficial de 2017-2, con sus erratas corregidas
y anotadas al principio. No se le agregan fórmulas, para que quien practica se
acostumbre a lo que tendrá en el examen. Cada `##` es una sección que se abre
sola. La de cada área lleva el nombre exacto del área, porque la pregunta la abre
primero.
