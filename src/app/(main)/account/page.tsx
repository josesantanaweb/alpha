import type { Metadata } from "next";
import { Account } from "@/modules/account/components";
import { AuthGuard } from "@/modules/auth/components/auth-guard";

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
