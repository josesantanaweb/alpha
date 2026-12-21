import Image from "next/image";
import { cn } from "@/modules/shared/utils/cn";

interface AvatarProps {
  src?: string | null;
  name?: string | null;
  size?: number;
  className?: string;
}

export const Avatar = ({ src, name, size = 40, className }: AvatarProps) => {
  const style = {
    width: size,
    height: size,
    fontSize: Math.round(size * 0.4),
  };
  const trimmedName = name?.trim() ?? "";
  const initial = (trimmedName.charAt(0) || "?").toUpperCase();
  const accessibleName = trimmedName ? `Avatar de ${trimmedName}` : "Avatar";

  const containerClass = cn(
    "shrink-0 rounded-full border border-stroke font-semibold inline-flex items-center justify-center overflow-hidden",
    "bg-surface text-white",
    className
  );

  return (
    <span
      style={style}
      className={containerClass}
      role={src ? undefined : "img"}
      aria-label={src ? undefined : accessibleName}
    >
      {src ? (
        <Image
          src={src}
          alt={accessibleName}
          width={size}
          height={size}
          style={{ width: "100%", height: "100%" }}
          className="object-cover"
        />
      ) : (
        <span
          className="flex h-full w-full items-center justify-center"
          aria-hidden="true"
        >
          {initial}
        </span>
      )}
    </span>
  );
};
