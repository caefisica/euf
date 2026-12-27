import { Dialog, DialogClose } from "@risinghq/ui/solid/overlay";

type ConfirmDialogProps = {
  /** The label of the button that asks. */
  trigger: string;
  variant?: "primary" | "secondary" | "ghost";
  title: string;
  description: string;
  /** The label of the button that does it. */
  confirm: string;
  danger?: boolean;
  onConfirm: () => void;
};

/** A button for what cannot be undone. It asks first. */
export function ConfirmDialog(props: ConfirmDialogProps) {
  return (
    <Dialog
      trigger={props.trigger}
      variant={props.variant ?? "secondary"}
      title={props.title}
      description={props.description}
      actions={
        <>
          <DialogClose>Cancelar</DialogClose>
          <DialogClose
            data-variant={props.danger ? "danger" : "primary"}
            onClick={() => props.onConfirm()}
          >
            {props.confirm}
          </DialogClose>
        </>
      }
    />
  );
}
