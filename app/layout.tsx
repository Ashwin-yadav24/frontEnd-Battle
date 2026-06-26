import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const siteUrl = "https://neuronflow.ai";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NeuronFlow AI — Automate Everything. Scale Beyond Limits.",
    template: "%s | NeuronFlow AI",
  },
  description:
    "Build intelligent AI workflows that eliminate repetitive work and accelerate business growth. Deploy autonomous AI agents, automate complex workflows, and scale your operations.",
  keywords: [
    "AI automation",
    "workflow automation",
    "AI agents",
    "enterprise AI platform",
    "NeuronFlow",
    "data automation",
    "business automation",
    "AI SaaS",
  ],
  authors: [{ name: "NeuronFlow AI", url: siteUrl }],
  creator: "NeuronFlow AI",
  publisher: "NeuronFlow AI",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type:        "website",
    url:         siteUrl,
    siteName:    "NeuronFlow AI",
    title:       "NeuronFlow AI — Automate Everything. Scale Beyond Limits.",
    description:
      "Build intelligent AI workflows that eliminate repetitive work and accelerate business growth.",
    locale:      "en_US",
  },
  twitter: {
    card:        "summary_large_image",
    site:        "@neuronflowai",
    creator:     "@neuronflowai",
    title:       "NeuronFlow AI — Automate Everything. Scale Beyond Limits.",
    description:
      "Deploy intelligent AI agents, automate complex workflows, and scale your business with NeuronFlow AI.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
