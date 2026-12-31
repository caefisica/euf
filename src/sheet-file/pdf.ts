// Writes a PDF: pages of lines, pictures and links. Places are in points from
// the top left of the page, as on a screen.

export type Color = readonly [red: number, green: number, blue: number];

/** Where something goes on the page, in points. */
export type Box = { left: number; top: number; width: number; height: number };

export type PageSize = { width: number; height: number };

/** A part of a line with one width, through two or more places. */
export type Path = { width: number; places: (readonly [x: number, y: number])[] };

export type PdfPage = {
  /** Draws it in greys. */
  drawPicture(picture: ImageData, box: Box): void;
  /** Draws the parts of a line one after another, with round ends. */
  drawLine(color: Color, paths: Path[]): void;
  addLink(href: string, box: Box): void;
  /** Ends the page once its pictures are packed. Nothing can go on it afterwards. */
  finish(): Promise<void>;
};

export type Pdf = {
  addPage(size: PageSize): PdfPage;
  toBlob(): Blob;
};

const CATALOG = 1;
const PAGES = 2;
const INFO = 3;

export function createPdf(title: string): Pdf {
  // An object's number is its place in this list, from 1.
  const objects: BlobPart[][] = [[], [], []];
  const pageNumbers: number[] = [];

  const add = (object: BlobPart[]): number => objects.push(object);

  const addStream = async (entries: string, content: BlobPart): Promise<number> => {
    const packed = await deflate(content);
    const head = `<<${entries}/Filter/FlateDecode/Length ${packed.byteLength}>>\nstream\n`;
    return add([head, packed, "\nendstream"]);
  };

  function addPage({ width, height }: PageSize): PdfPage {
    // A page counts from its foot. This turns it to count from the top.
    const content = [`1 0 0 -1 0 ${height} cm 1 J 1 j`];
    const pictures: Promise<number>[] = [];
    const links: string[] = [];
    // Its number is taken now: pages are in the order they were added, not finished.
    const pageNumber = add([]);
    pageNumbers.push(pageNumber);

    return {
      drawPicture(picture, box) {
        const entries =
          `/Type/XObject/Subtype/Image/Width ${picture.width}/Height ${picture.height}` +
          `/ColorSpace/DeviceGray/BitsPerComponent 8`;
        pictures.push(addStream(entries, greysOf(picture)));

        const foot = box.top + box.height;
        const place = [box.width, 0, 0, -box.height, box.left, foot].map(short).join(" ");
        content.push(`q ${place} cm /P${pictures.length} Do Q`);
      },

      drawLine(color, paths) {
        content.push(`${color.map((part) => short(part / 255)).join(" ")} RG`);
        for (const path of paths) {
          const places = path.places.map((place) => place.map(short).join(" "));
          content.push(`${short(path.width)} w ${places[0]} m ${places.slice(1).join(" l ")} l S`);
        }
      },

      addLink(href, box) {
        const foot = height - box.top - box.height;
        const corners = [box.left, foot, box.left + box.width, foot + box.height];
        links.push(
          `<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[${corners.map(short).join(" ")}]` +
            `/A<</S/URI/URI(${new URL(href).href.replace(/[\\()]/g, "\\$&")})>>>>`,
        );
      },

      async finish() {
        const contents = await addStream("", content.join("\n"));
        const numbers = await Promise.all(pictures);
        const names = numbers.map((number, index) => `/P${index + 1} ${number} 0 R`).join("");
        const page =
          `<</Type/Page/Parent ${PAGES} 0 R/MediaBox[0 0 ${width} ${height}]` +
          `/Contents ${contents} 0 R/Resources<</XObject<<${names}>>>>/Annots[${links.join("")}]>>`;
        objects[pageNumber - 1] = [page];
      },
    };
  }

  function toBlob(): Blob {
    const kids = pageNumbers.map((number) => `${number} 0 R`).join(" ");
    objects[CATALOG - 1] = [`<</Type/Catalog/Pages ${PAGES} 0 R/Lang(es)>>`];
    objects[PAGES - 1] = [`<</Type/Pages/Kids[${kids}]/Count ${pageNumbers.length}>>`];
    objects[INFO - 1] = [`<</Title ${textString(title)}>>`];
    return fileOf(objects);
  }

  return { addPage, toBlob };
}

/** The objects one after another, and the table that says at which byte each starts. */
function fileOf(objects: BlobPart[][]): Blob {
  const parts: BlobPart[] = [];
  let length = 0;
  const put = (part: BlobPart) => {
    parts.push(part);
    length += sizeOf(part);
  };

  put("%PDF-1.7\n");
  const starts = objects.map((object, index) => {
    const start = length;
    put(`${index + 1} 0 obj\n`);
    object.forEach(put);
    put("\nendobj\n");
    return start;
  });

  const table = length;
  // Each row of the table has to be 20 bytes long.
  const rows = starts.map((start) => `${String(start).padStart(10, "0")} 00000 n \n`);
  put(`xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${rows.join("")}`);
  put(
    `trailer\n<</Size ${objects.length + 1}/Root ${CATALOG} 0 R/Info ${INFO} 0 R>>\n` +
      `startxref\n${table}\n%%EOF\n`,
  );
  return new Blob(parts, { type: "application/pdf" });
}

const sizeOf = (part: BlobPart): number => new Blob([part]).size;

async function deflate(content: BlobPart): Promise<ArrayBuffer> {
  const packed = new Blob([content]).stream().pipeThrough(new CompressionStream("deflate"));
  return new Response(packed).arrayBuffer();
}

/** One byte for each dot: print has no colour, and in grey the file is a third as large. */
function greysOf({ data, width, height }: ImageData): Uint8Array<ArrayBuffer> {
  const greys = new Uint8Array(width * height);
  for (let dot = 0; dot < greys.length; dot++) {
    const [red, green, blue] = [data[4 * dot]!, data[4 * dot + 1]!, data[4 * dot + 2]!];
    greys[dot] = Math.round(0.299 * red + 0.587 * green + 0.114 * blue);
  }
  return greys;
}

/** Text outside a page is UTF-16, which holds every letter. */
function textString(text: string): string {
  const units = Array.from({ length: text.length }, (_, index) => text.charCodeAt(index));
  return `<FEFF${units.map((unit) => unit.toString(16).padStart(4, "0")).join("")}>`;
}

/** A hundredth of a point is finer than any printer. PDF has no exponents. */
const short = (value: number): string => String(Math.round(value * 100) / 100);
