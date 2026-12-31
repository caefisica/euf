import { useLocation, useNavigate } from "@solidjs/router";
import { createMemo, createSignal, onSettled, Show } from "solid-js";

import { AccountAside } from "../account/account-aside.tsx";
import { AccountControls } from "../account/account-controls.tsx";
import { AccountHead } from "../account/account-head.tsx";
import { AccountSection } from "../account/account-section.tsx";
import { AnswerHistory } from "../account/answer-history.tsx";
import { Entrance } from "../account/entrance.tsx";
import { ProgressCopy } from "../account/progress-copy.tsx";
import { createSession, type Session } from "../account/session.ts";
import { SheetsDownload } from "../account/sheets-download.tsx";
import { createTask, type Task } from "../account/task.ts";
import { TOPICS } from "../content/areas.ts";
import { QUESTIONS } from "../content/papers.ts";
import { MockHistory } from "../mock/mock-history.tsx";
import { WeakTopics } from "../mock/weak-topics.tsx";
import { weakestTopics } from "../practice/progress.ts";
import { paths } from "../router.ts";
import { CenteredLayout } from "../shell/centered-layout.tsx";
import { PageLayout } from "../shell/page-layout.tsx";
import { WholeSpectrum } from "../spectrum/live-spectrum.tsx";
import { isNewReader, latest } from "../store/attempts.ts";
import { finishedRuns } from "../store/mocks.ts";
import { accountEmail } from "../store/sync.ts";
import { Columns } from "../ui/columns.tsx";
import { Section } from "../ui/section.tsx";

/** A way in for whoever starts, and then what the reader has done. */
export default function AccountPage() {
  const location = useLocation();
  const navigate = useNavigate();
  /** What the provider's page put in the address when it sent the reader back. */
  const returned = new URLSearchParams(location.search);

  // The buttons go away when they are pressed, so the focus goes to the title.
  const [heading, setHeading] = createSignal<HTMLElement>();
  const session = createSession({
    busy: returned.has("state"),
    onDone: () => heading()?.focus(),
  });

  // Loading a copy can bring the first answers, which changes the layout. How
  // it went has to outlive that.
  const copying = createTask();

  onSettled(() => {
    const state = returned.get("state");
    if (state === null) return;
    navigate(paths.cuenta(), { replace: true });
    void session.comeBack({ code: returned.get("code"), state });
  });

  return (
    <Show
      when={isNewReader()}
      fallback={<Overview session={session} copying={copying} titleRef={setHeading} />}
    >
      <CenteredLayout title={accountEmail() ? "Tu cuenta" : "Entrar"} titleRef={setHeading}>
        <Entrance session={session} copying={copying} />
      </CenteredLayout>
    </Show>
  );
}

const overviewTitle = () => (accountEmail() ? "Tu cuenta" : "Tu progreso");

type OverviewProps = {
  session: Session;
  copying: Task;
  titleRef: (title: HTMLElement) => void;
};

function Overview(props: OverviewProps) {
  const weakest = createMemo(() => weakestTopics(TOPICS, QUESTIONS, latest()));
  return (
    <PageLayout
      title={overviewTitle()}
      head={
        <AccountHead title={overviewTitle()} titleRef={props.titleRef} session={props.session} />
      }
      light={<WholeSpectrum />}
    >
      <Columns class="ui-page" first="40rem">
        <Section title="Tus respuestas">
          <AnswerHistory />
        </Section>
        <AccountAside>
          <Show when={weakest().length}>
            <Section size="small" title="Tus temas más flojos">
              <WeakTopics scores={weakest()} />
            </Section>
          </Show>
          <Show when={finishedRuns().length}>
            <Section size="small" title="Tus simulacros">
              <MockHistory results={finishedRuns()} />
            </Section>
          </Show>
          <SheetsDownload />
          <ProgressCopy task={props.copying} />
          <Show when={accountEmail()}>
            <AccountSection
              title="Sesión"
              task={{ busy: props.session.busy, message: props.session.failure }}
            >
              <AccountControls session={props.session} />
            </AccountSection>
          </Show>
        </AccountAside>
      </Columns>
    </PageLayout>
  );
}
