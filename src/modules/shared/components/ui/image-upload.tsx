"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type ReactElement,
} from "react";
import Image from "next/image";
import { ImageIcon, Loader2, Trash2, Upload } from "lucide-react";
import { uploadImage } from "@/lib/api/uploads";
import { cn } from "@/modules/shared/utils";
import { ALLOWED_MIME_TYPES, MAX_FILE_SIZE } from "@/modules/uploads/schema";
import { Button } from "./button";

interface ImageUploadProps {
  name?: string;
  label?: string;
  defaultValue?: string | null;
  prefix: string;
  error?: string;
  disabled?: boolean;
  onUploadingChange?: (isUploading: boolean) => void;
}

const ACCEPTED_FILE_TYPES = ALLOWED_MIME_TYPES.join(",");

export const ImageUpload = ({
  name = "image",
  label = "Imagen (opcional)",
  defaultValue,
  prefix,
  error,
  disabled = false,
  onUploadingChange,
}: ImageUploadProps): ReactElement => {
  const inputId = `image-upload-${useId()}`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [imageUrl, setImageUrl] = useState(defaultValue ?? "");
  const [localPreview, setLocalPreview] = useState<string>();
  const [uploadError, setUploadError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [loadedImage, setLoadedImage] = useState<{
    src: string;
    width: number;
    height: number;
  } | null>(null);
  const displayedImage = localPreview ?? imageUrl;
  const imageSize =
    loadedImage?.src === displayedImage ? loadedImage : undefined;
  const currentError = uploadError || error;
  const isDisabled = disabled || isUploading;

  useEffect(() => {
    if (!localPreview) return;
    return () => URL.revokeObjectURL(localPreview);
  }, [localPreview]);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError("");

    if (
      !ALLOWED_MIME_TYPES.includes(
        file.type as (typeof ALLOWED_MIME_TYPES)[number]
      )
    ) {
      setUploadError("Usa una imagen JPEG, PNG, WebP, AVIF o GIF.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setUploadError("La imagen no puede superar los 10 MB.");
      event.target.value = "";
      return;
    }

    setLocalPreview(URL.createObjectURL(file));
    setIsUploading(true);
    onUploadingChange?.(true);

    const result = await uploadImage(file, prefix);

    if (result.success && result.data) {
      setImageUrl(result.data.url);
      setLocalPreview(undefined);
    } else {
      setUploadError(result.message ?? "No pudimos subir la imagen.");
      setLocalPreview(undefined);
    }

    setIsUploading(false);
    onUploadingChange?.(false);
    event.target.value = "";
  };

  const handleRemove = () => {
    setImageUrl("");
    setLocalPreview(undefined);
    setUploadError("");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="flex w-full flex-col gap-2">
      <label
        htmlFor={inputId}
        className={cn(
          "text-sm font-bold uppercase",
          currentError ? "text-error" : "text-foreground"
        )}
      >
        {label}
      </label>
      <input type="hidden" name={name} value={imageUrl} readOnly />
      <div
        className={cn(
          "border-stroke bg-canvas/40 relative flex h-52 w-full items-center justify-center overflow-hidden rounded-lg border border-dashed",
          currentError && "border-error"
        )}
      >
        {displayedImage ? (
          <Image
            key={displayedImage}
            src={displayedImage}
            alt="Vista previa de la imagen"
            width={imageSize?.width ?? 1}
            height={imageSize?.height ?? 1}
            unoptimized
            onLoad={(event) => {
              const image = event.currentTarget;
              setLoadedImage({
                src: displayedImage,
                width: image.naturalWidth,
                height: image.naturalHeight,
              });
            }}
            className="h-auto max-h-44 w-auto max-w-full object-contain"
          />
        ) : (
          <div className="text-body flex flex-col items-center gap-2 text-center text-sm">
            <ImageIcon size={28} aria-hidden="true" />
            <span>Selecciona una imagen para verla aquí</span>
          </div>
        )}
        {isUploading && (
          <div className="bg-canvas/80 text-foreground absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm font-medium">
            <Loader2 className="animate-spin" size={24} aria-hidden="true" />
            <span>Subiendo imagen...</span>
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isDisabled}
          onClick={() => inputRef.current?.click()}
          className="normal-case"
        >
          <Upload size={16} aria-hidden="true" />
          {imageUrl ? "Cambiar imagen" : "Seleccionar imagen"}
        </Button>
        {imageUrl && (
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={isDisabled}
            onClick={handleRemove}
            className="text-error normal-case"
          >
            <Trash2 size={16} aria-hidden="true" />
            Eliminar
          </Button>
        )}
      </div>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={ACCEPTED_FILE_TYPES}
        disabled={isDisabled}
        onChange={handleFileChange}
        className="sr-only"
        aria-invalid={Boolean(currentError)}
        aria-describedby={`${inputId}-help${currentError ? ` ${inputId}-error` : ""}`}
      />
      <p id={`${inputId}-help`} className="text-body text-xs">
        Una sola imagen. JPEG, PNG, WebP, AVIF o GIF; máximo 10 MB.
      </p>
      {currentError && (
        <p id={`${inputId}-error`} role="alert" className="text-error text-xs">
          {currentError}
        </p>
      )}
    </div>
  );
};
