export type AdminFormErrors = Record<string, string>;

export function toFirstErrorMap(
  errors: Record<string, string[] | undefined>
): AdminFormErrors {
  const firstErrors: AdminFormErrors = {};

  for (const [key, messages] of Object.entries(errors)) {
    if (messages?.length) firstErrors[key] = messages[0];
  }

  return firstErrors;
}
