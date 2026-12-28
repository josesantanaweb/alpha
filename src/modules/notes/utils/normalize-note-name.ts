export function normalizeNoteName(name: string): string {
  return name.trim().replace(/\s+/g, " ").toLocaleLowerCase("es");
}
