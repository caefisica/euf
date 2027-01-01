import { Icon } from "@risinghq/ui/solid/icon";
import textRecognition from "tabler:text-recognition";

type CleanCopyButtonProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** There is nothing to read on an empty sheet. */
  disabled: boolean;
};

/** A button of the sheet's bar that opens the typed rows. */
export function CleanCopyButton(props: CleanCopyButtonProps) {
  return (
    <button
      type="button"
      data-slot="ink-action"
      aria-label="Pasar a limpio"
      title="Pasar a limpio"
      aria-expanded={props.open ? "true" : "false"}
      aria-disabled={props.disabled ? "true" : "false"}
      onClick={() => {
        if (!props.disabled) props.onOpenChange(!props.open);
      }}
    >
      <Icon icon={textRecognition} stroke-width="1.8" />
    </button>
  );
}
