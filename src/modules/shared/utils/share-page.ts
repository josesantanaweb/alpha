export type SharePageResult = "shared" | "copied" | "cancelled";

export const sharePage = async (title?: string): Promise<SharePageResult> => {
  const url = window.location.href;

  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ title: title ?? document.title, url });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return "cancelled";
      }
    }
  }

  if (!navigator.clipboard) {
    throw new Error("El portapapeles no está disponible");
  }

  await navigator.clipboard.writeText(url);
  return "copied";
};
