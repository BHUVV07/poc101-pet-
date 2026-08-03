import type { Metadata } from 'next';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
  title: "Manasa Pets Mart",
  description: "Your one-stop destination for pet food, accessories, grooming products, and pet essentials in Shivamogga.",
  keywords: "veterinary pharmacy, vet medicines, B2B vet supply, animal clinic, Buddy Kitty hospital, Manasa Vet Pharma, Shivamogga",
  alternates: {
    canonical: "https://www.manasavetpharma.com/",
  },
  openGraph: {
    title: "Manasa Pets Mart",
    description: "Your one-stop destination for pet food, accessories, grooming products, and pet essentials in Shivamogga.",
    type: "website",
    url: "https://www.manasavetpharma.com/",
    images: ["/manasa-logo.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manasa Pets Mart",
    description: "Your one-stop destination for pet food, accessories, grooming products, and pet essentials in Shivamogga.",
    images: ["/manasa-logo.webp"],
  }
};

export default function Page() {
  return <HomeClient />;
}
