import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdSense from "@/components/AdSense";

export const metadata: Metadata = {
  title: {
    default: "DevToolsHub - Free Online Developer Tools & Tutorials",
    template: "%s | DevToolsHub",
  },
  description:
    "Free online developer tools, tutorials, and resources. JSON formatter, code beautifier, and more. Boost your development productivity.",
  keywords: [
    "developer tools",
    "json formatter",
    "online tools",
    "web development",
    "programming tutorials",
  ],
  authors: [{ name: "DevToolsHub" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "DevToolsHub",
    title: "DevToolsHub - Free Online Developer Tools & Tutorials",
    description: "Free online developer tools, tutorials, and resources.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevToolsHub - Free Online Developer Tools",
    description: "Free online developer tools, tutorials, and resources.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-gray-900">
        <AdSense />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
