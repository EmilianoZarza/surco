import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#14532D",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://surco.ar"
  ),
  title: {
    default: "Surco — El sistema operativo del campo argentino",
    template: "%s | Surco",
  },
  description:
    "Datos claros para decidir antes de salir al lote: dólar agro, granos, ventana de pulverización, calculadora de dosis y suite operativa B2B.",
  icons: {
    icon: [
      {
        url: "/surco-mark.svg",
        type: "image/svg+xml",
      },
    ],
    shortcut: "/surco-mark.svg",
    apple: "/surco-mark.svg",
  },
  openGraph: {
    title: "Surco — Datos y gestión para el campo",
    description:
      "Portal público gratuito + suite B2B para productores, agrónomos y agronomías.",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F7F6F1] text-[#111814] antialiased">
        {children}
      </body>
    </html>
  );
}
