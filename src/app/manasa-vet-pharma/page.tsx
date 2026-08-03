import type { Metadata } from 'next';
import { divisionsData } from '../../data/divisions';
import DivisionPageClient from '../../components/DivisionPageClient';

const SLUG = 'manasa-vet-pharma';

export async function generateMetadata(): Promise<Metadata> {
  const division = divisionsData.find(d => d.slug === SLUG);
  if (!division) return {};
  return {
    title: 'Manasa Vet Pharma | Veterinary Pharmacy in Shivamogga',
    description: 'Manasa Vet Pharma provides quality veterinary medicines, vaccines, nutritional supplements, and healthcare products for livestock and farm animals.',
    alternates: {
      canonical: `https://www.manasavetpharma.com/${SLUG}`,
    },
    openGraph: {
      title: 'Manasa Vet Pharma | Veterinary Pharmacy in Shivamogga',
      description: 'Manasa Vet Pharma provides quality veterinary medicines, vaccines, nutritional supplements, and healthcare products for livestock and farm animals.',
      images: [division.heroImage],
      url: `https://www.manasavetpharma.com/${SLUG}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Manasa Vet Pharma | Veterinary Pharmacy in Shivamogga',
      description: 'Manasa Vet Pharma provides quality veterinary medicines, vaccines, nutritional supplements, and healthcare products for livestock and farm animals.',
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
            "@type": "Pharmacy",
            "name": "Manasa Vet Pharma",
            "image": "https://www.manasavetpharma.com/gallery/pharma/IMG_8034.webp",
            "@id": "https://www.manasavetpharma.com/manasa-vet-pharma",
            "url": "https://www.manasavetpharma.com/manasa-vet-pharma",
            "telephone": "+91 91647 56699",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "DSL Complex, Garden Area 1st Cross Road, Opposite Modern Talkies",
              "addressLocality": "Shivamogga",
              "addressRegion": "Karnataka",
              "postalCode": "577201",
              "addressCountry": "IN"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                "opens": "09:30",
                "closes": "20:45"
              }
            ]
          })
        }}
      />
      <DivisionPageClient params={params} />
    </>
  );
}
