import type { ReactElement } from "react";
import type { Metadata } from "next";
import { AuthGuard } from "@/modules/shared/components/auth-guard";
import { Favorites } from "@/modules/favorites/components";

export const metadata: Metadata = {
  title: "Mis favoritos",
  robots: { index: false, follow: false, nocache: true },
};

export default function FavoritesPage(): ReactElement {
  return (
    <AuthGuard>
      <Favorites />
    </AuthGuard>
  );
}
