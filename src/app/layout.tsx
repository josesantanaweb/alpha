import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Lato } from "next/font/google";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_URL,
} from "@/constants";
import { QueryProvider } from "@/modules/shared/components/providers/query-provider";
import { JsonLd } from "@/modules/shared/components/seo/json-ld";
import { getAbsoluteUrl } from "@/modules/shared/utils/absolute-url";
import { AuthInitializer } from "@/modules/auth/components/auth-initializer";
import { PushNotificationManager } from "@/modules/push/components/push-notification-manager";
import "./globals.css";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Aura Perfumes | Encuentra tu próxima fragancia",
    template: `%s | ${SITE_SHORT_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  category: "shopping",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Aura Perfumes | Encuentra tu próxima fragancia",
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    locale: "es_VE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aura Perfumes | Encuentra tu próxima fragancia",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Aura",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0E",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es" className={`${lato.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: SITE_NAME,
              url: getAbsoluteUrl(),
              logo: getAbsoluteUrl("/icons/icon-512.png"),
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              name: SITE_NAME,
              url: getAbsoluteUrl(),
              inLanguage: "es",
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
          ]}
        />
        <QueryProvider>
          <AuthInitializer />
          <PushNotificationManager />
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
