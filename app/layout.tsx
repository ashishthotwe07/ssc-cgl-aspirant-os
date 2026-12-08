import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/app-shell";

export const metadata: Metadata = {
  title: "CGL Desk — SSC CGL Preparation Workspace",
  description: "A focused preparation workspace for SSC CGL aspirants: daily practice, current affairs, PYQs, mock analysis and study planning."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><AppShell>{children}</AppShell></body></html>;
}
