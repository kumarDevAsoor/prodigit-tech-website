import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Paintbrush, LayoutTemplate, Monitor, Video } from 'lucide-react';

const workCategories = [
  {
    title: "Poster Work",
    description: "Creative and impactful poster designs for various campaigns and events.",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-1'),
    icon: <Paintbrush className="h-10 w-10 text-primary" />,
    href: "/work/poster-work"
  },
  {
    title: "UI/UX Design",
    description: "Intuitive and engaging user interfaces and experiences for web and mobile.",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-2'),
    icon: <LayoutTemplate className="h-10 w-10 text-primary" />,
    href: "/work/ui-ux"
  },
  {
    title: "Websites",
    description: "Modern, responsive, and high-performance websites tailored to your brand.",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-3'),
    icon: <Monitor className="h-10 w-10 text-primary" />,
    href: "/work/websites"
  },
  {
    title: "Video Work",
    description: "Compelling video content, from promotional videos to animated explainers.",
    image: PlaceHolderImages.find(p => p.id === 'blog-2'),
    icon: <Video className="h-10 w-10 text-primary" />,
    href: "/work/video-work"
  }
];

export function PortfolioSection() {
  return (
    <section id="work" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">Our Work</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We deliver results. Here's a glimpse of what we can do.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {workCategories.map((category, index) => (
            <Link key={index} href={category.href} className="block group">
              <Card className="overflow-hidden flex flex-col h-full text-center items-center hover:shadow-xl transition-shadow duration-300 rounded-lg">
                <CardHeader className="pt-8">
                  {category.icon}
                </CardHeader>
                <CardContent className="flex flex-col flex-grow items-center">
                  <CardTitle className="mb-2 font-headline">{category.title}</CardTitle>
                  <p className="text-muted-foreground flex-grow">{category.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
