import type { Metadata } from "next";
import "./globals.css";
import { getWaggleFaviconUrls } from "@/components/brand/waggle-logo-config";
import { appConfig } from "@/lib/config";
import Providers from "./Providers";

export const metadata: Metadata = {
  title: {
    template: `%s | ${appConfig.projectName}`,
    absolute: appConfig.projectName,
  },
  description: appConfig.description,
  keywords: appConfig.keywords,
  openGraph: {
    title: appConfig.projectName,
    description: appConfig.description,
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: appConfig.projectName,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const faviconUrls = getWaggleFaviconUrls();

  return (
    <html lang="en" className="relative" suppressHydrationWarning>
      <head>
        <link rel="icon" href={faviconUrls.ico} sizes="any" />
        <link
          rel="icon"
          href={faviconUrls.png}
          type="image/png"
          sizes="512x512"
        />
        <link rel="shortcut icon" href={faviconUrls.ico} />
        <link rel="apple-touch-icon" href={faviconUrls.png} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased bg-background">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
