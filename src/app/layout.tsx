import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeScript } from "@/components/ui/theme-toggle";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { MotionProvider } from "@/components/ui/motion-provider";
import { Clarity } from "@/components/ui/clarity";

const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-sans" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--font-bricolage" });

export const metadata: Metadata = {
  title: "Catálogo Bitcoin · conceitos explicados",
  description: "Um catálogo de conceitos sobre Bitcoin, do básico ao avançado: fundamentos, blockchain, mineração, carteiras, evolução do protocolo e segurança.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={cn("antialiased scroll-smooth motion-reduce:scroll-auto", bricolage.variable, plexSans.variable, plexMono.variable)}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-dvh bg-ground text-ink">
        <MotionProvider>
          <TooltipProvider>
            {children}
            <Toaster />
          </TooltipProvider>
        </MotionProvider>
        <Clarity id="zpkh0lugqq" dominio="bitcoin.marciowendell.com.br" />
      </body>
    </html>
  );
}
