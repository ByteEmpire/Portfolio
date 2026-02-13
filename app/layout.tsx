import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shubhranshu Kumar — Software Engineer",
  description: "Software engineer with experience in MERN, real-time systems, and production web applications. LeetCode Knight (1898). Recent graduate from IIIT Lucknow.",
  keywords: [
    "Shubhranshu Kumar",
    "Software Engineer",
    "Full Stack Developer",
    "MERN Stack",
    "React",
    "Node.js",
    "IIIT Lucknow",
    "LeetCode",
    "Web Development",
  ],
  authors: [{ name: "Shubhranshu Kumar" }],
  creator: "Shubhranshu Kumar",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Shubhranshu Kumar — Software Engineer",
    description: "Software engineer building production-ready systems. MERN · Real-time · Payments · ML · DSA",
    siteName: "Shubhranshu Kumar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubhranshu Kumar — Software Engineer",
    description: "Software engineer building production-ready systems. MERN · Real-time · Payments · ML · DSA",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
