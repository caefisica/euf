type Place = { x: number; y: number };

const HOME: Place = { x: 0, y: 0 };

/** How far an arrow key moves the card, in px. */
const STEP = 32;

/** What stays in view of a card moved all the way down, in px. */
const KEPT = 80;

const ARROWS: Record<string, Place> = {
  ArrowLeft: { x: -STEP, y: 0 },
  ArrowRight: { x: STEP, y: 0 },
  ArrowUp: { x: 0, y: -STEP },
  ArrowDown: { x: 0, y: STEP },
};

/** Every question opens where the last one was left. */
let left = HOME;

const between = (value: number, most: number) => Math.max(0, Math.min(value, most));

/**
 * Lets the grip move the card over the element that holds it, with a pointer or
 * the arrow keys. A double click or Home takes it back. The styles read how far
 * it is from `--dx` and `--dy`, and `data-held` says that it follows a pointer.
 */
export function letDrag(card: HTMLElement, grip: HTMLElement): () => void {
  const desk = card.parentElement!;
  const listeners = new AbortController();
  const { signal } = listeners;
  let start: Place | undefined;

  const show = (place: Place) => {
    card.style.setProperty("--dx", `${place.x}px`);
    card.style.setProperty("--dy", `${place.y}px`);
  };
  const within = (place: Place): Place => ({
    x: between(place.x, desk.clientWidth - card.offsetWidth - 2 * card.offsetLeft),
    y: between(place.y, desk.clientHeight - card.offsetTop - KEPT),
  });
  const moveTo = (place: Place) => {
    left = within(place);
    show(left);
  };
  const release = () => {
    start = undefined;
    card.removeAttribute("data-held");
  };

  grip.addEventListener(
    "pointerdown",
    (event) => {
      if (event.button !== 0) return;
      grip.setPointerCapture(event.pointerId);
      start = { x: event.clientX - left.x, y: event.clientY - left.y };
      card.setAttribute("data-held", "");
    },
    { signal },
  );
  grip.addEventListener(
    "pointermove",
    (event) => {
      if (start) moveTo({ x: event.clientX - start.x, y: event.clientY - start.y });
    },
    { signal },
  );
  grip.addEventListener("lostpointercapture", release, { signal });
  grip.addEventListener("dblclick", () => moveTo(HOME), { signal });
  grip.addEventListener(
    "keydown",
    (event) => {
      const step = event.key === "Home" ? { x: -left.x, y: -left.y } : ARROWS[event.key];
      if (!step) return;
      event.preventDefault();
      event.stopPropagation();
      moveTo({ x: left.x + step.x, y: left.y + step.y });
    },
    { signal },
  );

  /* A smaller window can leave the card outside. `left` stays, for when it grows. */
  const resized = new ResizeObserver(() => show(within(left)));
  resized.observe(desk);

  return () => {
    listeners.abort();
    resized.disconnect();
  };
}
