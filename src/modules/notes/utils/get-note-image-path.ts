import { normalizeNoteName } from "./normalize-note-name";

export function getNoteImagePath(name: string): string {
  return `/images/notes/${normalizeNoteName(name)}.png`;
}
