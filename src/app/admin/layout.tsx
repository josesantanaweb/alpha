import type { ReactNode } from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Toaster } from "react-hot-toast";
import {
  ADMIN_SUCCESS_MESSAGE_DURATION_MS,
  AUTH_SESSION_COOKIE,
  ROUTES,
} from "@/constants";
import { verifyToken } from "@/lib/auth";
import { AdminNavbar, AdminSidebar } from "@/modules/admin/components";
import { getAdminById } from "@/modules/auth/actions";
import { AdminGuard } from "@/modules/auth/components";

export const metadata: Metadata = {
  title: "Administración",
  robots: { index: false, follow: false, nocache: true },
};

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_SESSION_COOKIE)?.value;
  const payload = token ? await verifyToken(token) : null;

  if (!payload) {
    redirect(`${ROUTES.LOGIN}?redirect=admin`);
  }

  const admin = await getAdminById(payload.userId);
  if (!admin) {
    redirect(ROUTES.HOME);
  }

  return (
    <AdminGuard>
      <div className="bg-canvas flex min-h-screen w-full">
        <AdminSidebar />
        <main className="flex min-w-0 flex-1 flex-col">
          <AdminNavbar />
          <div className="min-h-0 flex-1 px-5 py-6 lg:px-6">{children}</div>
        </main>
      </div>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: ADMIN_SUCCESS_MESSAGE_DURATION_MS,
          style: {
            background: "var(--surface)",
            border: "1px solid var(--stroke)",
            color: "var(--foreground)",
          },
          success: {
            iconTheme: {
              primary: "var(--success)",
              secondary: "var(--surface)",
            },
          },
        }}
      />
    </AdminGuard>
  );
}
