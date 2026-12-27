/** Holds a full batch, whose attempts take less than 160 bytes each. */
const MAX_BYTES = 80 * 1024;

/** The JSON in the body, or undefined when it is too long or is not JSON. */
export async function readJson(request: Request): Promise<unknown> {
  const text = await readText(request);
  if (text === undefined) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

/** Stops at the limit, since a body may come without its length. */
async function readText(request: Request): Promise<string | undefined> {
  if (!request.body) return undefined;
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";

  for await (const chunk of request.body) {
    size += chunk.byteLength;
    if (size > MAX_BYTES) return undefined;
    text += decoder.decode(chunk, { stream: true });
  }

  return text + decoder.decode();
}
