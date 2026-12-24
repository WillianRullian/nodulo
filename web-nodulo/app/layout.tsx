import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import {
  DM_Sans,
  Fraunces,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  JetBrains_Mono,
  Newsreader,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-editorial-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-editorial-sans",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-swiss-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-swiss-mono",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-botanica-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-botanica-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-shared-mono",
  display: "swap",
});

const fontVariables = [
  newsreader.variable,
  plusJakartaSans.variable,
  ibmPlexSans.variable,
  ibmPlexMono.variable,
  fraunces.variable,
  dmSans.variable,
  jetbrainsMono.variable,
].join(" ");

export const metadata: Metadata = {
  title: "NÓDULO — IA sob seu controle",
  description:
    "Plataforma open source para autonomia digital e conhecimento institucional verificável.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      data-theme="light"
      data-palette="botanica"
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <Script id="nodulo-theme-bootstrap" strategy="beforeInteractive">
          {`try{var t=localStorage.getItem("nodulo:chat-theme:v1");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t}var p=localStorage.getItem("nodulo:design-palette:v1");if(p==="editorial"||p==="swiss"||p==="botanica"){document.documentElement.dataset.palette=p}}catch(e){}`}
        </Script>
      </head>
      <body>
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
