import { LinkButton } from "@risinghq/ui/solid/button";

import { paths } from "../router.ts";
import { CenteredLayout } from "../shell/centered-layout.tsx";
import { ButtonStack } from "../ui/button-stack.tsx";
import { CenteredText } from "../ui/centered-text.tsx";

export default function NotFound() {
  return (
    <CenteredLayout title="Esta página no existe">
      <CenteredText>La dirección puede estar mal escrita.</CenteredText>
      <ButtonStack>
        <LinkButton href={paths()}>Ir al inicio</LinkButton>
      </ButtonStack>
    </CenteredLayout>
  );
}
