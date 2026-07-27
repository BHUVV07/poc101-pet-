import type { Metadata } from 'next';
import ProductsClient from './ProductsClient';

export const metadata: Metadata = {
  title: "Products Available | Manasa Vet Pharma",
  description: "Browse our comprehensive catalog of certified pharmaceutical products, prescription vaccines, therapeutic diets, B2B wholesale medicines, and pet accessories.",
  alternates: {
    canonical: "https://www.manasavetpharma.com/products",
  },
  openGraph: {
    title: "Products Available | Manasa Vet Pharma",
    description: "Browse our comprehensive catalog of certified pharmaceutical products, prescription vaccines, therapeutic diets, B2B wholesale medicines, and pet accessories.",
    type: "website",
    url: "https://www.manasavetpharma.com/products",
  },
  twitter: {
    card: "summary_large_image",
    title: "Products Available | Manasa Vet Pharma",
    description: "Browse our comprehensive catalog of certified pharmaceutical products, prescription vaccines, therapeutic diets, B2B wholesale medicines, and pet accessories.",
  }
};

export default function Page() {
  return <ProductsClient />;
}
