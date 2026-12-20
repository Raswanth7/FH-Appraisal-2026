import type { Metadata } from "next";
import type { ReactNode } from "react";
import { profile } from "@/content";
import { cn } from "@/lib/utils";
import { fontVariables } from "./fonts";
import "./globals.css";

type RootLayoutProps = {
  children: ReactNode;
};

export const metadata: Metadata = {
  title: `${profile.name} · ${profile.period}`,
  description: `A year of work by ${profile.name}, ${profile.role}.`,
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={cn(fontVariables, "antialiased")}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
