import type { Metadata } from 'next';
import { divisionsData } from '../../data/divisions';
import DivisionPageClient from '../../components/DivisionPageClient';

const SLUG = 'buddy-kitty';

export async function generateMetadata(): Promise<Metadata> {
  const division = divisionsData.find(d => d.slug === SLUG);
  if (!division) return {};
  return {
    title: 'Buddy & Kitty | Multispeciality Pet Hospital & Grooming',
    description: 'Buddy & Kitty offers advanced veterinary care, grooming, vaccinations, and emergency pet services in Shivamogga.',
    alternates: {
      canonical: `https://www.manasavetpharma.com/${SLUG}`,
    },
    openGraph: {
      title: 'Buddy & Kitty | Multispeciality Pet Hospital & Grooming',
      description: 'Buddy & Kitty offers advanced veterinary care, grooming, vaccinations, and emergency pet services in Shivamogga.',
      images: [division.heroImage],
      url: `https://www.manasavetpharma.com/${SLUG}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Buddy & Kitty | Multispeciality Pet Hospital & Grooming',
      description: 'Buddy & Kitty offers advanced veterinary care, grooming, vaccinations, and emergency pet services in Shivamogga.',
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
            "@type": "VeterinaryCare",
            "name": "Buddy & Kitty - Multispeciality Pet Hospital & Grooming",
            "image": "https://www.manasavetpharma.com/gallery/hospital/hero-banner.webp",
            "@id": "https://www.manasavetpharma.com/buddy-kitty",
            "url": "https://www.manasavetpharma.com/buddy-kitty",
            "telephone": "+91 83108 81168",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "100 Feet Road, Near Kariyanna Building, Vinoba Nagar",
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
                "closes": "20:30"
              },
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Sunday",
                "opens": "10:00",
                "closes": "12:00"
              }
            ]
          })
        }}
      />
      <DivisionPageClient params={params} />
    </>
  );
}
