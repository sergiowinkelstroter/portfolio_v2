import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./navigation.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/Header";

const dmSans = localFont({
  src: "../../public/fonts/DM-Sans-Variable.ttf",
  weight: "100 1000",
  display: "swap",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Sergio Winkelstroter | Desenvolvedor Full-stack",
  keywords: ["Sergio Winkelstroter", "desenvolvedor full-stack", "portfólio", "TypeScript", "Next.js"],
  description: "Portfólio e currículo de Sergio Winkelstroter — Desenvolvedor Full-stack",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`min-h-screen ${dmSans.variable}`}>
        <TooltipProvider>
          <Header />
          {children}
        </TooltipProvider>
      </body>
    </html>
  );
}
