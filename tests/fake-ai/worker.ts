import { WorkerEntrypoint } from "cloudflare:workers";

import { NEURONS, REFUSED_WIDTH, SLOPPY } from "./answers.ts";

type Question = {
  messages: [{ content: [{ image_url: { url: string } }, { text: string }] }];
};

export default class FakeAi extends WorkerEntrypoint {
  run(model: string, { messages: [{ content }] }: Question) {
    const [, picture] = content[0].image_url.url.split("base64,");
    if (widthOf(picture!) === REFUSED_WIDTH) throw new Error("It cannot read this");

    const text = model.includes("gemma") ? SLOPPY.first : SLOPPY.second;
    return { choices: [{ message: { content: text } }], usage: { neurons: NEURONS / 2 } };
  }
}

/** A PNG says its width in the four bytes from the sixteenth. */
function widthOf(picture: string): number {
  const header = Uint8Array.from(atob(picture.slice(0, 32)), (char) => char.charCodeAt(0));
  return new DataView(header.buffer).getUint32(16);
}
