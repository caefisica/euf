import { useLocation } from "@solidjs/router";
import type { QuestionSummary } from "../content/types.ts";
import { REPORTS } from "../site.ts";
import styles from "./report-link.module.css";

/**
 * Reports an error in a question by email, with the question and its address already written.
 * The address is in the text because a computer without a mail program ignores the link.
 */
export function ReportLink(props: { question: QuestionSummary }) {
  const page = useLocation();

  const href = () => {
    const subject = `Error en ${props.question.id}`;
    const body = `${window.location.origin}${page.pathname}${page.search}\n\n`;
    return `mailto:${REPORTS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <a class={styles.report} href={href()}>
      ¿Viste un error? Escribe a {REPORTS}
    </a>
  );
}
