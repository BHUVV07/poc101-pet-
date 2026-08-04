import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Manasa Connect | Unified Veterinary Ecosystem",
  description: "Connect with Shivamogga's leading veterinary clinics, livestock pharmacies, B2B wholesale depots, and logistics networks.",
  alternates: {
    canonical: "https://www.manasavetpharma.com/connect",
  },
  openGraph: {
    title: "Manasa Connect | Unified Veterinary Ecosystem",
    description: "Connect with Shivamogga's leading veterinary clinics, livestock pharmacies, B2B wholesale depots, and logistics networks.",
    siteName: "Manasa Vet Ecosystem",
    type: "website",
    url: "https://www.manasavetpharma.com/connect",
    images: [
      {
        url: "https://www.manasavetpharma.com/manasa-logo.webp",
        width: 512,
        height: 512,
        alt: "Manasa Vet Ecosystem",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manasa Connect | Unified Veterinary Ecosystem",
    description: "Connect with Shivamogga's leading veterinary clinics, livestock pharmacies, B2B wholesale depots, and logistics networks.",
    images: ["https://www.manasavetpharma.com/manasa-logo.webp"],
  },
};

export default function ConnectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Structured Organization Schema for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Manasa Vet Ecosystem",
    "url": "https://www.manasavetpharma.com",
    "logo": "https://www.manasavetpharma.com/manasa-logo.webp",
    "description": "Unified veterinary care loop bridging clinical pharmacies, specialty pet hospitals, logistics networks, and apothecary wholesales.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Shivamogga",
      "addressRegion": "Karnataka",
      "addressCountry": "IN"
    },
    "sameAs": [
      "https://www.instagram.com/buddynkitty_petsmart",
      "https://www.facebook.com/share/1GSHg8txSm/?mibextid=wwXIfr",
      "https://whatsapp.com/channel/0029VbDVH3oLSmbYfYgV7L47"
    ]
  };

  return (
    <div className="w-full min-h-screen bg-brand-bg flex flex-col antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </div>
  );
}
