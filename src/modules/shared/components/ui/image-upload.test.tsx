import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ImageUpload } from "./image-upload";

const { uploadImageMock, createObjectURLMock, revokeObjectURLMock } =
  vi.hoisted(() => ({
    uploadImageMock: vi.fn(),
    createObjectURLMock: vi.fn(() => "blob:image-preview"),
    revokeObjectURLMock: vi.fn(),
  }));

vi.mock("@/lib/api/uploads", () => ({
  uploadImage: uploadImageMock,
}));

describe("ImageUpload", () => {
  beforeEach(() => {
    uploadImageMock.mockReset();
    createObjectURLMock.mockClear();
    revokeObjectURLMock.mockClear();
    URL.createObjectURL = createObjectURLMock;
    URL.revokeObjectURL = revokeObjectURLMock;
  });

  it("opens the file selector from the preview area", async () => {
    const user = userEvent.setup();
    render(<ImageUpload prefix="perfumes" />);
    const input = screen.getByLabelText("Imagen (opcional)");
    const clickSpy = vi.spyOn(input, "click");

    await user.click(
      screen.getByRole("button", { name: "Seleccionar imagen" })
    );

    expect(clickSpy).toHaveBeenCalledOnce();
    expect(
      screen.getAllByRole("button", { name: "Seleccionar imagen" })
    ).toHaveLength(1);
  });

  it("accepts one image and stores the uploaded URL", async () => {
    const user = userEvent.setup();
    const onUploadingChange = vi.fn();
    const file = new File(["image"], "aventus.png", { type: "image/png" });
    uploadImageMock.mockResolvedValue({
      success: true,
      status: 201,
      data: {
        url: "https://cdn.example.com/perfumes/image.png",
        key: "perfumes/image.png",
      },
    });

    const { container } = render(
      <ImageUpload prefix="perfumes" onUploadingChange={onUploadingChange} />
    );
    const input = screen.getByLabelText("Imagen (opcional)");

    expect(input).toHaveAttribute("type", "file");
    expect(input).not.toHaveAttribute("multiple");
    await user.upload(input, file);

    await waitFor(() =>
      expect(
        container.querySelector<HTMLInputElement>('input[name="image"]')
      ).toHaveValue("https://cdn.example.com/perfumes/image.png")
    );
    expect(uploadImageMock).toHaveBeenCalledWith(file, "perfumes");
    expect(onUploadingChange).toHaveBeenNthCalledWith(1, true);
    expect(onUploadingChange).toHaveBeenLastCalledWith(false);
  });

  it("shows the upload error and keeps the previous image", async () => {
    const user = userEvent.setup();
    const file = new File(["image"], "new-image.png", { type: "image/png" });
    uploadImageMock.mockResolvedValue({
      success: false,
      status: 500,
      message: "Cloudinary no está disponible.",
    });

    const { container } = render(
      <ImageUpload
        prefix="designers"
        defaultValue="https://cdn.example.com/designers/current.png"
      />
    );

    await user.upload(screen.getByLabelText("Imagen (opcional)"), file);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Cloudinary no está disponible."
    );
    expect(
      container.querySelector<HTMLInputElement>('input[name="image"]')
    ).toHaveValue("https://cdn.example.com/designers/current.png");
  });

  it("rejects unsupported files before uploading", () => {
    const file = new File(["text"], "notes.txt", { type: "text/plain" });
    render(<ImageUpload prefix="notes" />);

    fireEvent.change(screen.getByLabelText("Imagen (opcional)"), {
      target: { files: [file] },
    });

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Usa una imagen JPEG, PNG, WebP, AVIF o GIF."
    );
    expect(uploadImageMock).not.toHaveBeenCalled();
  });

  it("keeps the intrinsic size without stretching small images", async () => {
    render(
      <ImageUpload
        prefix="notes"
        defaultValue="https://cdn.example.com/notes/current.png"
      />
    );
    const image = screen.getByRole("img", {
      name: "Vista previa de la imagen",
    });
    Object.defineProperties(image, {
      naturalWidth: { value: 64 },
      naturalHeight: { value: 64 },
    });

    fireEvent.load(image);

    await waitFor(() => expect(image).toHaveAttribute("width", "64"));
    expect(image).toHaveAttribute("height", "64");
    expect(image).not.toHaveAttribute("data-nimg", "fill");
    expect(image).toHaveClass("max-h-44", "max-w-full");
  });

  it("removes the current image", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <ImageUpload
        prefix="decants"
        defaultValue="https://cdn.example.com/decants/current.png"
      />
    );

    await user.click(screen.getByRole("button", { name: "Eliminar" }));

    expect(
      container.querySelector<HTMLInputElement>('input[name="image"]')
    ).toHaveValue("");
    expect(
      screen.queryByRole("button", { name: "Eliminar" })
    ).not.toBeInTheDocument();
  });
});
