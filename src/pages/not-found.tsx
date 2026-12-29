import { LinkButton } from "@risinghq/ui/solid/button";

import { ButtonStack } from "../parts/button-stack.tsx";
import { CenteredLayout } from "../parts/centered-layout.tsx";
import { CenteredText } from "../parts/centered-text.tsx";
import { WholeSpectrum } from "../parts/live-spectrum.tsx";
import { paths } from "../router.ts";

export default function NotFound() {
  return (
    <CenteredLayout title="Esta página no existe" light={<WholeSpectrum />}>
      <CenteredText>La dirección puede estar mal escrita.</CenteredText>
      <ButtonStack>
        <LinkButton href={paths()}>Ir al inicio</LinkButton>
      </ButtonStack>
    </CenteredLayout>
  );
}
