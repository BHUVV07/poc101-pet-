import type { Metadata } from 'next';
import { dbService } from '../../../services/dbService';
import BlogDetailsClient from './BlogDetailsClient';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const blog = await dbService.getBlogBySlug(slug);
  if (!blog) return {};
  return {
    title: `${blog.title} | Manasa Vet Pharma`,
    description: blog.summary ?? undefined,
    alternates: {
      canonical: `https://www.manasavetpharma.com/blog/${slug}`,
    },
    openGraph: {
      title: `${blog.title} | Manasa Vet Pharma`,
      description: blog.summary ?? undefined,
      images: blog.featuredImage ? [blog.featuredImage] : undefined,
      url: `https://www.manasavetpharma.com/blog/${slug}`,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${blog.title} | Manasa Vet Pharma`,
      description: blog.summary ?? undefined,
      images: blog.featuredImage ? [blog.featuredImage] : undefined,
    }
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <BlogDetailsClient params={params} />;
}
