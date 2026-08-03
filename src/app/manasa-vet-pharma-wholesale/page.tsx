import type { Metadata } from 'next';
import { divisionsData } from '../../data/divisions';
import DivisionPageClient from '../../components/DivisionPageClient';

const SLUG = 'manasa-vet-pharma-wholesale';

export async function generateMetadata(): Promise<Metadata> {
  const division = divisionsData.find(d => d.slug === SLUG);
  if (!division) return {};
  return {
    title: 'Manasa Vet Pharma Wholesale | Veterinary Wholesale Supplier',
    description: 'Leading wholesale supplier of veterinary medicines and healthcare products serving clinics, hospitals, and distributors.',
    alternates: {
      canonical: `https://www.manasavetpharma.com/${SLUG}`,
    },
    openGraph: {
      title: 'Manasa Vet Pharma Wholesale | Veterinary Wholesale Supplier',
      description: 'Leading wholesale supplier of veterinary medicines and healthcare products serving clinics, hospitals, and distributors.',
      images: [division.heroImage],
      url: `https://www.manasavetpharma.com/${SLUG}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Manasa Vet Pharma Wholesale | Veterinary Wholesale Supplier',
      description: 'Leading wholesale supplier of veterinary medicines and healthcare products serving clinics, hospitals, and distributors.',
      images: [division.heroImage],
    }
  };
}

export default async function Page() {
  const params = Promise.resolve({ slug: SLUG });
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WholesaleStore",
            "name": "Manasa Vet Pharma Wholesale",
            "image": "https://www.manasavetpharma.com/gallery/wholesale/hero-banner.webp",
            "@id": "https://www.manasavetpharma.com/manasa-vet-pharma-wholesale",
            "url": "https://www.manasavetpharma.com/manasa-vet-pharma-wholesale",
            "telephone": "+91 98869 54762",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "1st Floor, 'Abhijnana, Dr CL Ramanna Rd, beside Kote Police Quarters, KR Puram",
              "addressLocality": "Shivamogga",
              "addressRegion": "Karnataka",
              "postalCode": "577202",
              "addressCountry": "IN"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                "opens": "10:00",
                "closes": "19:30"
              }
            ]
          })
        }}
      />
      <DivisionPageClient params={params} />
    </>
  );
}
