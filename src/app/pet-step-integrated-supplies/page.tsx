import type { Metadata } from 'next';
import PetStepSuppliesClient from '../../components/PetStepSuppliesClient';

export const metadata: Metadata = {
  title: "Pet Step Integrated Supplies Pvt Ltd | Wholesale Pet Food & Accessories",
  description: "Pet Step Integrated Supplies Pvt Ltd is a leading wholesale supplier of pet foods and accessories for dogs, cats, birds, and aquarium fish.",
  alternates: {
    canonical: "https://www.manasavetpharma.com/pet-step-integrated-supplies",
  },
  openGraph: {
    title: "Pet Step Integrated Supplies Pvt Ltd | Wholesale Pet Food & Accessories",
    description: "Pet Step Integrated Supplies Pvt Ltd is a leading wholesale supplier of pet foods and accessories for dogs, cats, birds, and aquarium fish.",
    images: ["https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=1200"],
    url: "https://www.manasavetpharma.com/pet-step-integrated-supplies",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pet Step Integrated Supplies Pvt Ltd | Wholesale Pet Food & Accessories",
    description: "Pet Step Integrated Supplies Pvt Ltd is a leading wholesale supplier of pet foods and accessories for dogs, cats, birds, and aquarium fish.",
    images: ["https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=1200"],
  }
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WholesaleStore",
            "name": "Pet Step Integrated Supplies Pvt Ltd",
            "image": "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=1200",
            "@id": "https://www.manasavetpharma.com/pet-step-integrated-supplies",
            "url": "https://www.manasavetpharma.com/pet-step-integrated-supplies",
            "telephone": "+91 89514 45659",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Shivamogga",
              "addressRegion": "Karnataka",
              "addressCountry": "IN"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                "opens": "09:30",
                "closes": "19:00"
              }
            ]
          })
        }}
      />
      <PetStepSuppliesClient />
    </>
  );
}
