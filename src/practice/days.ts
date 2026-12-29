const DAY = 24 * 60 * 60 * 1000;

const inSpanish = new Intl.RelativeTimeFormat("es", { numeric: "auto" });

/** The day of a later time as the reader says it: "hoy", "mañana", "dentro de 5 días". */
export const daysUntil = (time: number, now: number): string =>
  // A day with a clock change is an hour longer or shorter.
  inSpanish.format(Math.round((midnightOf(time) - midnightOf(now)) / DAY), "day");

const midnightOf = (time: number) => new Date(time).setHours(0, 0, 0, 0);
