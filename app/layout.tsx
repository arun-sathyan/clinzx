import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ClinZX — AI-Powered Digital Growth for Indian Doctors",
  description:
    "Websites, WhatsApp automation, AI marketing for specialist doctors in India. Dermatology, ENT, Ortho, Physiotherapy & more. Go live in 48 hours.",
  keywords:
    "doctor website India, clinic WhatsApp automation, medical website builder India, AI marketing for doctors",
  openGraph: {
    title: "ClinZX — Your Clinic's Digital Powerhouse",
    description:
      "Websites, WhatsApp bots, AI campaigns for Indian specialist doctors.",
    type: "website",
    locale: "en_IN",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
