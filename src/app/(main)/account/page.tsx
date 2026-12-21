import type { Metadata } from "next";
import { AuthGuard } from "@/modules/shared/components/auth-guard";
import { Account } from "@/modules/account/components";

export const metadata: Metadata = {
  title: "Mi cuenta",
  robots: { index: false, follow: false, nocache: true },
};

export default function AccountPage() {
  return (
    <AuthGuard>
      <Account />
    </AuthGuard>
  );
}
