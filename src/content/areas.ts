import type { AreaId } from "./types.ts";

export type Area = {
  id: AreaId;
  name: string;
  /** The question codes that belong to the area, by their first letters. */
  prefixes: string[];
  topics: Record<string, string>;
};

// From heat to quanta, the order of their colours in the spectrum. The official
// syllabus lists thermodynamics and statistical physics as one area.
export const AREAS: Area[] = [
  {
    id: "termica",
    name: "Termodinámica y estadística",
    prefixes: ["te", "fe", "est"],
    topics: {
      procesos: "Primera ley y procesos",
      ciclos: "Ciclos y segunda ley",
      entropia: "Entropía",
      potenciales: "Potenciales termodinámicos",
      cinetica: "Teoría cinética",
      ensembles: "Ensembles",
      "gases-cuanticos": "Gases cuánticos",
      probabilidad: "Probabilidad y conteo",
    },
  },
  {
    id: "mecanica",
    name: "Mecánica clásica",
    prefixes: ["mc"],
    topics: {
      newton: "Leyes de Newton",
      oscilaciones: "Oscilaciones",
      gravitacion: "Gravitación y fuerzas centrales",
      lagrange: "Lagrange y Hamilton",
      "muchas-particulas": "Sistemas de partículas",
      "no-inerciales": "Marcos no inerciales",
      "cuerpo-rigido": "Cuerpo rígido",
      "oscilaciones-acopladas": "Oscilaciones acopladas",
    },
  },
  {
    id: "electromagnetismo",
    name: "Electromagnetismo",
    prefixes: ["em"],
    topics: {
      electrostatica: "Electrostática",
      circuitos: "Circuitos",
      magnetostatica: "Magnetostática",
      induccion: "Inducción",
      materiales: "Medios materiales",
      maxwell: "Ecuaciones de Maxwell",
      ondas: "Ondas y radiación",
    },
  },
  {
    id: "moderna",
    name: "Física moderna",
    prefixes: ["fm"],
    topics: {
      relatividad: "Relatividad especial",
      cuantos: "Fotones y cuerpo negro",
      atomos: "Modelos atómicos",
      moleculas: "Moléculas y sólidos",
      nuclear: "Núcleos y decaimientos",
    },
  },
  {
    id: "cuantica",
    name: "Mecánica cuántica",
    prefixes: ["mq"],
    topics: {
      formalismo: "Formalismo",
      "potenciales-1d": "Potenciales en una dimensión",
      oscilador: "Oscilador armónico",
      "momento-angular": "Momento angular y espín",
      hidrogeno: "Átomo de hidrógeno",
      perturbaciones: "Perturbaciones",
      evolucion: "Evolución temporal",
      identicas: "Partículas idénticas",
    },
  },
];

export const areaById = (id: string) => AREAS.find((area) => area.id === id);

export const areaOfCode = (code: string) =>
  AREAS.find((area) => area.prefixes.some((prefix) => code.startsWith(prefix)));

export type Topic = { id: string; name: string; area: Area };

export const TOPICS: Topic[] = AREAS.flatMap((area) =>
  Object.entries(area.topics).map(([id, name]) => ({ id, name, area })),
);

export const AREA_IDS = AREAS.map(({ id }) => id);

export const topicById = (id: string) => TOPICS.find((topic) => topic.id === id);
