import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import GlobalLayoutWrapper from "../components/common/GlobalLayoutWrapper";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.manasavetpharma.com"),

  title: {
    default: "Manasa Pets Mart",
    template: "%s | Manasa Pets Mart",
  },

  description:
    "Your one-stop destination for pet food, accessories, grooming products, and pet essentials in Shivamogga.",

  keywords: [
    "Manasa Pets Mart",
    "Pet Store Shivamogga",
    "Pet Food",
    "Pet Accessories",
    "Pet Grooming Products",
    "Veterinary Pharmacy",
    "Manasa Vet Pharma",
    "Buddy Kitty Hospital",
    "Shivamogga",
  ],

  icons: {
    icon: "/icon.png",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },

  openGraph: {
    title: "Manasa Pets Mart",
    description:
      "Your one-stop destination for pet food, accessories, grooming products, and pet essentials in Shivamogga.",
    url: "https://www.manasavetpharma.com",
    siteName: "Manasa Pets Mart",
    type: "website",
    images: [
      {
        url: "https://www.manasavetpharma.com/manasa-logo.webp",
        width: 1200,
        height: 630,
        alt: "Manasa Pets Mart",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Manasa Pets Mart",
    description:
      "Your one-stop destination for pet food, accessories, grooming products, and pet essentials in Shivamogga.",
    images: [
      "https://www.manasavetpharma.com/manasa-logo.webp",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />

        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Inter:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head>

      <body className="min-h-full flex flex-col bg-brand-bg text-text-dark">
        <GlobalLayoutWrapper>{children}</GlobalLayoutWrapper>
        <Analytics />
      </body>
    </html>
  );
}