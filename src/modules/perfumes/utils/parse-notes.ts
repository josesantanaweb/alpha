export function parsePerfumeNotes(value: FormDataEntryValue | null): unknown {
  if (typeof value !== "string" || !value) return [];

  try {
    return JSON.parse(value) as unknown;
  } catch {
    return value;
  }
}
