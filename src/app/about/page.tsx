import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: "About Our Ecosystem | Manasa Vet Pharma",
  description: "Learn about the Manasa Vet Ecosystem, our story, history, and unified veterinary care model in Shivamogga, Karnataka.",
  alternates: {
    canonical: "https://www.manasavetpharma.com/about",
  },
  openGraph: {
    title: "About Our Ecosystem | Manasa Vet Pharma",
    description: "Learn about the Manasa Vet Ecosystem, our story, history, and unified veterinary care model in Shivamogga, Karnataka.",
    type: "website",
    url: "https://www.manasavetpharma.com/about",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Our Ecosystem | Manasa Vet Pharma",
    description: "Learn about the Manasa Vet Ecosystem, our story, history, and unified veterinary care model in Shivamogga, Karnataka.",
  }
};

export default function Page() {
  return <AboutClient />;
}
