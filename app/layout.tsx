import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CorpoFacial | Estética, Academia e Insumos — Pereira",
  description:
    "Centro de estética, academia e insumos en Pereira. Tratamientos faciales, corporales y cursos de belleza. 5.0★ en Google. Agenda tu cita por WhatsApp.",
  keywords: "estética pereira, spa pereira, academia belleza pereira, tratamientos faciales pereira, corpofacial",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
