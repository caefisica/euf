import { For, Show } from "solid-js";

import type { VideoLink } from "../content/types.ts";
import styles from "./video-links.module.css";

/** Other people's solutions on YouTube, to compare with ours. */
export function VideoLinks(props: { videos: VideoLink[] }) {
  return (
    <Show when={props.videos.length}>
      <div class={styles.videos}>
        <span>En video:</span>
        <For each={props.videos}>
          {(video) => (
            <a href={video.href}>{[video.channel, video.detail].filter(Boolean).join(", ")}</a>
          )}
        </For>
      </div>
    </Show>
  );
}
