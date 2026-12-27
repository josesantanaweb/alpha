"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants";
import { useAuth } from "@/modules/auth/store";

export function AdminGuard({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    if (!user) {
      router.replace(`${ROUTES.LOGIN}?redirect=admin`);
    } else if (user.role !== "ADMIN") {
      router.replace(ROUTES.HOME);
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div
        role="status"
        className="bg-canvas text-body flex min-h-screen items-center justify-center gap-3 text-sm"
      >
        <span className="border-gold h-5 w-5 animate-spin rounded-full border-2 border-t-transparent" />
        Verificando acceso...
      </div>
    );
  }

  if (!user || user.role !== "ADMIN") return null;

  return <>{children}</>;
}
