import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.manasavetpharma.com';

  const blogs = [
    'art-of-veterinary-medicine',
    'understanding-pet-allergies-immunotherapy',
  ];
  
  const blogUrls = blogs.map(slug => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
  }));

  const routes = [
    '',
    '/about',
    '/contact',
    '/manasa-pets-mart',
    '/buddy-kitty',
    '/manasa-vet-pharma',
    '/manasa-vet-pharma-wholesale',
    '/pet-step-integrated-supplies',
    '/gallery',
    '/faq'
  ].map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  return [...routes, ...blogUrls];
}
