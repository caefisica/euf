// Reads videos.json, the solutions on YouTube that a paper links to.

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { areaOfCode } from "../src/content/areas.ts";
import type { AreaVideo, VideoLink } from "../src/content/types.ts";
import { naming } from "./front.ts";

/** One video: it solves whole subjects of the paper, or only the questions in `starts`. */
export type Video = {
  id: string;
  channel: string;
  /** The first letters of the codes it covers, such as `mc`. */
  subjects?: string[];
  /** Its place among the videos that share a subject. */
  part?: number;
  /** The rest of the subject is not public. */
  incomplete?: true;
  /** The second at which each question starts. `mc1` stands for its two versions. */
  starts?: Record<string, number>;
};

export function readVideos(folder: string, codes: string[]): Video[] {
  const path = join(folder, "videos.json");
  if (!existsSync(path)) return [];
  return naming(path, () => {
    const videos = JSON.parse(readFileSync(path, "utf8")) as Video[];
    for (const video of videos) check(video, new Set(codes.map(withoutVersion)));
    return videos;
  });
}

function check({ id, channel, subjects = [], starts = {} }: Video, numbers: Set<string>): void {
  if (!/^[\w-]{11}$/.test(id)) throw new Error(`${id} is not the id of a video`);
  if (!channel) throw new Error(`${id} has no channel`);
  if (!subjects.length && !Object.keys(starts).length) throw new Error(`${id} covers nothing`);
  for (const subject of subjects) {
    if (!areaOfCode(subject)) throw new Error(`${id}: no area has questions like ${subject}`);
  }
  for (const number of Object.keys(starts)) {
    if (!numbers.has(number)) throw new Error(`${id}: the paper has no question ${number}`);
  }
}

/** The videos that go through a whole subject, under the area it belongs to. */
export const areaVideos = (videos: Video[]): AreaVideo[] =>
  videos.flatMap((video) => {
    const [subject, ...others] = video.subjects ?? [];
    if (!subject) return [];
    const area = areaOfCode(subject)!;
    const isPartOfArea = area.prefixes.length > 1 && !others.length;
    const part = video.incomplete ? 1 : video.part;
    const details = [isPartOfArea && SUBJECTS[subject], part && `parte ${part}`];
    return { area: area.id, ...link(video, details.filter(Boolean).join(", ")) };
  });

/** The subjects that share an area, which a link to their videos tells apart. */
const SUBJECTS: Record<string, string> = {
  te: "termodinámica",
  fe: "física estadística",
};

/** The videos that solve a question, or its other version, at the second they start. */
export const questionVideos = (videos: Video[], code: string): VideoLink[] =>
  videos.flatMap((video) => {
    const start = video.starts?.[withoutVersion(code)];
    if (start === undefined) return [];
    return start > 0 ? link(video, `desde ${clock(start)}`, start) : link(video, "");
  });

function link({ id, channel }: Video, detail: string, start?: number): VideoLink {
  const href = `https://www.youtube.com/watch?v=${id}${start ? `&t=${start}s` : ""}`;
  return { channel, detail, href };
}

const withoutVersion = (code: string) => code.replace(/[ab]$/, "");

/** `4:13`, or `1:02:09` over an hour. */
function clock(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = String(seconds % 60).padStart(2, "0");
  return hours ? `${hours}:${String(minutes).padStart(2, "0")}:${rest}` : `${minutes}:${rest}`;
}
