import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Plataforma de cursos",
  description: "Aprende en línea con cursos de instructores expertos",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Suspense fallback={<div className="h-[60px] bg-brand-700" />}>
          <SiteHeader />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
