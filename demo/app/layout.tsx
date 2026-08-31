import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Talos UI — Workbook demo",
  description: "Nominal-inspired industrial workbook shell",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=switzer@400,500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={jetbrainsMono.variable}
        style={
          {
            "--font-sans": '"Switzer", ui-sans-serif, system-ui, sans-serif',
          } as CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}
