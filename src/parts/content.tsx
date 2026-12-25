import "temml/dist/Temml-Local.css";
import "./content.css";

/** Text from content/, which the build turned into HTML. */
export function Content(props: { html: string; class?: string }) {
  return <div class={["content", props.class]} innerHTML={props.html} />;
}
