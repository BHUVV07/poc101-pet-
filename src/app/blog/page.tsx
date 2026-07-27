import type { Metadata } from 'next';
import BlogClient from './BlogClient';

export const metadata: Metadata = {
  title: "Editorial Blog | Manasa Vet Pharma",
  description: "Read our veterinary science blog posts covering pet allergies, clinical diagnostics, vaccine protocols, immunotherapy, and home-care wellness guidelines.",
  alternates: {
    canonical: "https://www.manasavetpharma.com/blog",
  },
  openGraph: {
    title: "Editorial Blog | Manasa Vet Pharma",
    description: "Read our veterinary science blog posts covering pet allergies, clinical diagnostics, vaccine protocols, immunotherapy, and home-care wellness guidelines.",
    type: "website",
    url: "https://www.manasavetpharma.com/blog",
  },
  twitter: {
    card: "summary_large_image",
    title: "Editorial Blog | Manasa Vet Pharma",
    description: "Read our veterinary science blog posts covering pet allergies, clinical diagnostics, vaccine protocols, immunotherapy, and home-care wellness guidelines.",
  }
};

export default function Page() {
  return <BlogClient />;
}
