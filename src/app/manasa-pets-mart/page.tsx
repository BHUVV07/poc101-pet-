import type { Metadata } from 'next';
import { divisionsData } from '../../data/divisions';
import DivisionPageClient from '../../components/DivisionPageClient';

const SLUG = 'manasa-pets-mart';

export async function generateMetadata(): Promise<Metadata> {
  const division = divisionsData.find(d => d.slug === SLUG);
  if (!division) return {};
  return {
    title: 'Manasa Pets Mart | Pet Store in Shivamogga',
    description: 'Manasa Pets Mart is your one-stop destination for premium pet food, accessories, toys, grooming essentials, and pet care products in Shivamogga.',
    alternates: {
      canonical: `https://www.manasavetpharma.com/${SLUG}`,
    },
    openGraph: {
      title: 'Manasa Pets Mart | Pet Store in Shivamogga',
      description: 'Manasa Pets Mart is your one-stop destination for premium pet food, accessories, toys, grooming essentials, and pet care products in Shivamogga.',
      images: [division.heroImage],
      url: `https://www.manasavetpharma.com/${SLUG}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Manasa Pets Mart | Pet Store in Shivamogga',
      description: 'Manasa Pets Mart is your one-stop destination for premium pet food, accessories, toys, grooming essentials, and pet care products in Shivamogga.',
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
            "@type": "PetStore",
            "name": "Manasa Pets Mart",
            "image": "https://www.manasavetpharma.com/gallery/mart/store%20front.webp",
            "@id": "https://www.manasavetpharma.com/manasa-pets-mart",
            "url": "https://www.manasavetpharma.com/manasa-pets-mart",
            "telephone": "+91 97423 52112",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Shop No. 1, 2, 3 & 4, Behind Nandita Avenue, Vinoba Nagara",
              "addressLocality": "Shivamogga",
              "addressRegion": "Karnataka",
              "postalCode": "577204",
              "addressCountry": "IN"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                "opens": "10:00",
                "closes": "21:00"
              },
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Sunday",
                "opens": "10:00",
                "closes": "14:00"
              }
            ]
          })
        }}
      />
      <DivisionPageClient params={params} />
    </>
  );
}
