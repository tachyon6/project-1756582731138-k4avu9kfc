import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Claudable - AI-Powered Code Assistant",
  description: "Experience the future of coding with Claudable - an advanced AI assistant that understands your code, accelerates development, and delivers intelligent solutions for modern developers.",
  keywords: ["AI", "coding assistant", "developer tools", "artificial intelligence", "programming", "code generation"],
  authors: [{ name: "Claudable Team" }],
  creator: "Claudable",
  openGraph: {
    title: "Claudable - AI-Powered Code Assistant",
    description: "Experience the future of coding with Claudable - an advanced AI assistant that understands your code, accelerates development, and delivers intelligent solutions for modern developers.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Claudable - AI-Powered Code Assistant",
    description: "Experience the future of coding with Claudable - an advanced AI assistant that understands your code, accelerates development, and delivers intelligent solutions for modern developers.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
