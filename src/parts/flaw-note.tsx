import { QuestionNote } from "./question-note.tsx";

/** Says that a correct solution does not reach the official answer. */
export function FlawNote() {
  return (
    <QuestionNote>
      Esta pregunta tiene un error en la prueba oficial. La solución lo explica.
    </QuestionNote>
  );
}
