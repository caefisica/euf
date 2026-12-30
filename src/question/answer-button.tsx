import { Button } from "@risinghq/ui/solid/button";
import { Show } from "solid-js";

/** Only a press gives up: Enter on an option checks nothing until one is chosen. */
export function AnswerButton(props: { blank: boolean; onBlank: () => void }) {
  return (
    <Show
      when={props.blank}
      fallback={
        <Button type="submit" size="lg" variant="primary">
          Comprobar
        </Button>
      }
    >
      <Button type="button" size="lg" onClick={() => props.onBlank()}>
        No sé
      </Button>
    </Show>
  );
}
