import { ButtonStack } from "../ui/button-stack.tsx";
import { ProviderButton } from "./provider-button.tsx";
import type { Session } from "./session.ts";

/** The ways into an account. */
export function SignInButtons(props: { session: Session }) {
  return (
    <ButtonStack>
      <ProviderButton
        provider="google"
        disabled={props.session.busy()}
        onClick={() => props.session.enter("google")}
      />
      <ProviderButton
        provider="github"
        disabled={props.session.busy()}
        onClick={() => props.session.enter("github")}
      />
    </ButtonStack>
  );
}

export const PRIVACY =
  "Puedes practicar sin cuenta. Si entras, el servidor guarda tus respuestas y resultados, no tu correo ni tus hojas.";
