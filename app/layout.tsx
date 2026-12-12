import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Mohammad Saif — Android Engineer Portfolio",
  description:
    "Mohammad Saif, Android Engineer crafting resilient mobile applications with Kotlin, Jetpack Compose, Clean Architecture, and modern concurrency.",
  keywords: ["Android Developer", "Mobile App Developer", "Kotlin", "Java"],
  authors: [{ name: "Mohammad Saif" }],
  openGraph: {
    title: "Mohammad Saif — Android Engineer",
    description:
      "Android Engineer | Building resilient mobile apps with Kotlin, Jetpack Compose & Clean Architecture",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased bg-[#06070B] text-[#F4F6FB] selection:bg-indigo-500/35">
        {children}
      </body>
    </html>
  );
}
