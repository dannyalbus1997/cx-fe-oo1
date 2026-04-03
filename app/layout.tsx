import { Layout } from "@root/layouts/root";
import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

  // const manrope = Manrope({
  //   variable: "--font-manrope",
  //   subsets: ["latin"],
  //   weight: ["300", "400", "500", "600", "700", "800"],
  // });

export const metadata: Metadata = {
  title: "Cosmonyx",
  description: "Powered by Cosmonyx",
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        type: "image/x-icon",
      },
    ],
    shortcut: "/favicon.ico",
    apple: [
      {
        url: "/meta-logo.png",
        type: "image/png",
        sizes: "180x180",
      },
    ],
    other: [
      {
        rel: "icon",
        type: "image/png",
        sizes: "16x16",
        url: "/meta-logo.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        url: "/meta-logo.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "192x192",
        url: "/meta-logo.png",
      },
    ],
  },
  openGraph: {
    title: "Cosmonyx",
    description: "Powered by Cosmonyx",
    url: "https://app-dev.cosmonyx.co",
    siteName: "cosmonyx",
    type: "website",
    images: [
      {
        url: "https://app-dev.cosmonyx.co/og-img.png",
        width: 1200,
        height: 630,
        alt: "Powered by Cosmonyx",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "cosmonyx",
    description: "Powered by Cosmonyx",
    images: ["https://app-dev.cosmonyx.co/og-img.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={` ${outfit.variable} `}>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
