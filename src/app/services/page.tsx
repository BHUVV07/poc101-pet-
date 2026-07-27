import type { Metadata } from 'next';
import ServicesClient from './ServicesClient';

export const metadata: Metadata = {
  title: "Services Directory | Manasa Vet Pharma",
  description: "Explore our range of veterinary services, from specialized surgical care and diagnostics to prescription consultation and cold-chain vaccine delivery.",
  alternates: {
    canonical: "https://www.manasavetpharma.com/services",
  },
  openGraph: {
    title: "Services Directory | Manasa Vet Pharma",
    description: "Explore our range of veterinary services, from specialized surgical care and diagnostics to prescription consultation and cold-chain vaccine delivery.",
    type: "website",
    url: "https://www.manasavetpharma.com/services",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services Directory | Manasa Vet Pharma",
    description: "Explore our range of veterinary services, from specialized surgical care and diagnostics to prescription consultation and cold-chain vaccine delivery.",
  }
};

export default function Page() {
  return <ServicesClient />;
}
