import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "TECHKRITI '26 — Futuristic Technical Festival",
    template: "%s | TECHKRITI '26",
  },
  description:
    "Annual futuristic technical and innovation festival featuring autonomous robotics, applied AI, aerospace engineering, and hands-on workshops.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-[#05060b] text-slate-100 selection:bg-cyan-400/30 selection:text-cyan-100">
        {/* Global ambient futuristic backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="bg-tech-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_20%,#000_60%,transparent_100%)]" />
          <div className="absolute -top-44 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-cyan-500/12 blur-[140px]" />
          <div className="absolute right-[-10%] bottom-[-15%] h-[460px] w-[460px] rounded-full bg-indigo-600/15 blur-[130px]" />
        </div>

        <Navbar />

        <main className="flex flex-1 flex-col">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
