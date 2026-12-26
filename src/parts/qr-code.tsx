import "./qr-code.css";
import { createMemo } from "solid-js";
import { encode } from "uqr";

/** A text as a QR code, dark on white in both themes, as cameras expect. */
export function QrCode(props: { text: string; label: string }) {
  const code = createMemo(() => encode(props.text, { ecc: "M", border: 0 }));
  return (
    <svg
      class="qr-code"
      role="img"
      aria-label={props.label}
      viewBox={`0 0 ${code().size} ${code().size}`}
      shape-rendering="crispEdges"
    >
      <path d={darkCells(code().data)} />
    </svg>
  );
}

const darkCells = (rows: boolean[][]) =>
  rows.flatMap((row, y) => row.map((dark, x) => (dark ? `M${x} ${y}h1v1h-1z` : ""))).join("");
