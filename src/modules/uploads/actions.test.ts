import type { UploadApiErrorResponse, UploadApiResponse } from "cloudinary";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { upload } from "./actions";

const { endMock, uploadStreamMock } = vi.hoisted(() => ({
  endMock: vi.fn(),
  uploadStreamMock: vi.fn(),
}));

vi.mock("server-only", () => ({}));

vi.mock("@/lib/cloudinary", () => ({
  cloudinary: {
    uploader: {
      upload_stream: uploadStreamMock,
    },
  },
}));

function createImageFile(): File {
  const file = new File(["image"], "aventus.png", { type: "image/png" });
  Object.defineProperty(file, "arrayBuffer", {
    value: async () => new Uint8Array([1, 2, 3]).buffer,
  });
  return file;
}

describe("upload with Cloudinary", () => {
  beforeEach(() => {
    endMock.mockReset();
    uploadStreamMock.mockReset();
    vi.stubEnv("CLOUDINARY_CLOUD_NAME", "aura");
    vi.stubEnv("CLOUDINARY_API_KEY", "api-key");
    vi.stubEnv("CLOUDINARY_API_SECRET", "api-secret");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("uploads the image and returns its secure URL and public ID", async () => {
    uploadStreamMock.mockImplementation(
      (
        _options: unknown,
        callback: (
          error?: UploadApiErrorResponse,
          result?: UploadApiResponse
        ) => void
      ) => {
        callback(undefined, {
          secure_url:
            "https://res.cloudinary.com/aura/image/upload/v1/perfumes/image.png",
          public_id: "perfumes/image",
        } as UploadApiResponse);
        return { end: endMock };
      }
    );
    const file = createImageFile();

    const result = await upload([file], "perfumes");

    expect(result).toEqual({
      success: true,
      status: 201,
      data: [
        {
          url: "https://res.cloudinary.com/aura/image/upload/v1/perfumes/image.png",
          key: "perfumes/image",
        },
      ],
    });
    expect(uploadStreamMock).toHaveBeenCalledWith(
      {
        folder: "perfumes",
        public_id: expect.any(String),
        resource_type: "image",
        overwrite: false,
      },
      expect.any(Function)
    );
    expect(endMock).toHaveBeenCalledWith(expect.any(Buffer));
  });

  it("returns a configuration error without calling Cloudinary", async () => {
    vi.stubEnv("CLOUDINARY_CLOUD_NAME", "");
    const file = createImageFile();

    const result = await upload([file], "perfumes");

    expect(result).toEqual({
      success: false,
      status: 500,
      message: "Error de configuración del servidor de archivos.",
    });
    expect(uploadStreamMock).not.toHaveBeenCalled();
  });

  it("returns the provider error message", async () => {
    uploadStreamMock.mockImplementation(
      (
        _options: unknown,
        callback: (
          error?: UploadApiErrorResponse,
          result?: UploadApiResponse
        ) => void
      ) => {
        callback({
          message: "Credenciales inválidas.",
        } as UploadApiErrorResponse);
        return { end: endMock };
      }
    );
    const file = createImageFile();

    const result = await upload([file], "perfumes");

    expect(result).toEqual({
      success: false,
      status: 500,
      message: "Credenciales inválidas.",
    });
  });
});
