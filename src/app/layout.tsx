import type { Metadata, Viewport } from "next";
import { Rubik } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Look } from "@/components/Look";
import { site } from "@/lib/site";
import "./globals.css";

const rubik = Rubik({ subsets: ["latin"], variable: "--font-rubik" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Wobble: Kids learn with AI", template: "%s | Wobble" },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "en" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#2743ff", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={rubik.variable}>
      <body className="font-sans text-lg antialiased">
        <a href="#main" className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-ink px-6 py-4 font-bold text-white focus:translate-y-0">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <Look />
      </body>
    </html>
  );
}
