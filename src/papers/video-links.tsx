import type { VideoLink } from "../content/types.ts";
import { LabelledLinks } from "../ui/labelled-links.tsx";

/** Other people's solutions on YouTube, to compare with ours. */
export function VideoLinks(props: { videos: VideoLink[] }) {
  return (
    <LabelledLinks
      label="En video"
      links={props.videos.map(({ href, channel, detail }) => ({
        href,
        text: [channel, detail].filter(Boolean).join(", "),
      }))}
    />
  );
}
