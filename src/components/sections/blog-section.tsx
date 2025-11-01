import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: "The Future of SEO in a Cookieless World",
    excerpt: "As privacy regulations tighten, the digital marketing landscape is shifting. Here's how to prepare your SEO strategy...",
    image: PlaceHolderImages.find(p => p.id === 'blog-1'),
    date: "July 15, 2024",
  },
  {
    title: "Unlocking Growth with Social Media Storytelling",
    excerpt: "Discover how to leverage storytelling on platforms like Instagram and TikTok to build a loyal community and drive sales.",
    image: PlaceHolderImages.find(p => p.id === 'blog-2'),
    date: "July 10, 2024",
  },
  {
    title: "5 Web Design Trends to Watch in 2025",
    excerpt: "From AI-driven design to immersive 3D elements, we explore the trends that will define web design in the coming year.",
    image: PlaceHolderImages.find(p => p.id === 'blog-3'),
    date: "July 5, 2024",
  }
];

export function BlogSection() {
  return (
    <section id="blog" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">From Our Blog</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Get the latest insights on digital marketing, design, and technology.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Card key={index} className="overflow-hidden flex flex-col group hover:shadow-xl transition-shadow duration-300 rounded-lg">
              {post.image && (
                <Link href="#" className="block overflow-hidden">
                  <Image
                    src={post.image.imageUrl}
                    alt={post.image.description}
                    data-ai-hint={post.image.imageHint}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
              )}
              <CardHeader className="flex-grow">
                <p className="text-sm text-muted-foreground">{post.date}</p>
                <CardTitle className="font-headline mt-1 leading-tight">
                  <Link href="#" className="hover:text-primary transition-colors">{post.title}</Link>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{post.excerpt}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button variant="link" asChild className="p-0 font-semibold">
                  <Link href="#">Read More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
