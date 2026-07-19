import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://todo-para-el-herrero.vercel.app"),
  title: "Todo Para El Herrero | Herramientas y materiales en Acatic",
  description:
    "Generadores, soldadura, acero, pinturas y herramientas para taller, obra y hogar en Acatic, Jalisco. Cotiza directamente por WhatsApp.",
  icons: { icon: "/logo.jpg", shortcut: "/logo.jpg" },
  openGraph: {
    title: "Todo Para El Herrero",
    description: "Herramientas, materiales y atención cercana en Acatic, Jalisco.",
    locale: "es_MX",
    type: "website",
    images: [{ url: "/hero-workshop.png", width: 1536, height: 1024 }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es-MX">
      <body>{children}</body>
    </html>
  );
}
