import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mora Botanica — Botanical Jewelry",
  description: "Small-batch botanical jewelry shaped by hand and inspired by the wild.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
