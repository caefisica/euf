import { Show } from "solid-js";

import { accountEmail } from "../store/sync.ts";
import { ButtonStack } from "../ui/button-stack.tsx";
import { CenteredText } from "../ui/centered-text.tsx";
import { Failure } from "../ui/failure.tsx";
import { AccountControls } from "./account-controls.tsx";
import { ProgressCopy } from "./progress-copy.tsx";
import type { Session } from "./session.ts";
import { SheetsDownload } from "./sheets-download.tsx";
import { PRIVACY, SignInButtons } from "./sign-in-buttons.tsx";
import { stateText } from "./state-text.ts";
import type { Task } from "./task.ts";

/** The account of someone without answers on this device: a way in, and little else. */
export function Entrance(props: { session: Session; copying: Task }) {
  return (
    <>
      <Show when={accountEmail()}>
        {(email) => <CenteredText look="strong">{email()}</CenteredText>}
      </Show>
      <CenteredText role="status">
        {props.session.busy() && !accountEmail() ? "Entrando…" : stateText()}
      </CenteredText>
      <Show when={accountEmail()} fallback={<SignInButtons session={props.session} />}>
        <ButtonStack>
          <AccountControls session={props.session} />
        </ButtonStack>
      </Show>
      <div class="ui-page">
        <Failure message={props.session.failure()} />
      </div>
      <Show when={!accountEmail()}>
        <CenteredText look="note">{PRIVACY}</CenteredText>
      </Show>
      <SheetsDownload />
      <ProgressCopy task={props.copying} />
    </>
  );
}
