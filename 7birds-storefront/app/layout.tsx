import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "7BIRDS — Quality Without the Label",
  description: "Thoughtfully selected everyday clothing. Quality you can feel. Prices that make sense."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><Providers><SiteHeader /><main>{children}</main><SiteFooter /></Providers></body>
    </html>
  );
}
