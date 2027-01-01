import { Show } from "solid-js";

import { accountEmail } from "../store/sync.ts";
import { Failure } from "../ui/failure.tsx";
import { Lead } from "../ui/lead.tsx";
import styles from "./account-head.module.css";
import type { Session } from "./session.ts";
import { PRIVACY, SignInButtons } from "./sign-in-buttons.tsx";
import { stateText } from "./state-text.ts";

type AccountHeadProps = {
  title: string;
  titleRef: (title: HTMLElement) => void;
  session: Session;
};

/** Whose progress this is and where it is kept, or the way to keep it in an account. */
export function AccountHead(props: AccountHeadProps) {
  return (
    <div>
      <Lead title={props.title} titleRef={props.titleRef}>
        <Show when={accountEmail()}>{(email) => <p>{email()}</p>}</Show>
        <p role="status">{props.session.busy() && !accountEmail() ? "Entrando…" : stateText()}</p>
      </Lead>
      <Show when={!accountEmail()}>
        <div class="ui-page">
          <div class={styles.entrance}>
            <SignInButtons session={props.session} />
            <p class={styles.note}>{PRIVACY}</p>
          </div>
        </div>
      </Show>
      {/* With an account, the buttons that can fail are elsewhere and say it there. */}
      <div class="ui-page">
        <Failure message={accountEmail() ? undefined : props.session.failure()} />
      </div>
    </div>
  );
}
