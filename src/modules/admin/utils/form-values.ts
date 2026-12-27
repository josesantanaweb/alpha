export function getOptionalNumber(
  formData: FormData,
  name: string
): number | null {
  const value = String(formData.get(name) ?? "").trim();
  return value ? Number(value) : null;
}
