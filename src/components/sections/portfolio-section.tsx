import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Paintbrush, LayoutTemplate, Monitor, Video } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

const workCategories = [
  {
    title: "Poster Work",
    description: "Creative and impactful poster designs for various campaigns and events.",
    icon: <Paintbrush className="h-10 w-10 text-primary" />,
    href: "/work/poster-work",
    projects: [
      {
        title: "Project Alpha",
        image: PlaceHolderImages.find(p => p.id === 'portfolio-1'),
      },
      {
        title: "Project Beta",
        image: PlaceHolderImages.find(p => p.id === 'portfolio-2'),
      },
    ]
  },
  {
    title: "UI/UX Design",
    description: "Intuitive and engaging user interfaces and experiences for web and mobile.",
    icon: <LayoutTemplate className="h-10 w-10 text-primary" />,
    href: "/work/ui-ux",
    projects: [
      {
        title: "Project Gamma",
        image: PlaceHolderImages.find(p => p.id === 'portfolio-2'),
      },
      {
        title: "Project Delta",
        image: PlaceHolderImages.find(p => p.id === 'portfolio-3'),
      },
    ]
  },
  {
    title: "Websites",
    description: "Modern, responsive, and high-performance websites tailored to your brand.",
    icon: <Monitor className="h-10 w-10 text-primary" />,
    href: "/work/websites",
    projects: [
       {
        title: "Project Epsilon",
        image: PlaceHolderImages.find(p => p.id === 'portfolio-3'),
      },
      {
        title: "Project Zeta",
        image: PlaceHolderImages.find(p => p.id === 'blog-1'),
      },
    ]
  },
  {
    title: "Video Work",
    description: "Compelling video content, from promotional videos to animated explainers.",
    icon: <Video className="h-10 w-10 text-primary" />,
    href: "/work/video-work",
    projects: [
      {
        title: "Project Eta",
        image: PlaceHolderImages.find(p => p.id === 'blog-2'),
      },
      {
        title: "Project Theta",
        image: PlaceHolderImages.find(p => p.id === 'blog-3'),
      },
    ]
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
             <Dialog key={index}>
              <DialogTrigger asChild>
                <div className="group cursor-pointer">
                  <Card className="overflow-hidden flex flex-col h-full text-center items-center hover:shadow-xl transition-shadow duration-300 rounded-lg">
                    <CardHeader className="pt-8">
                      {category.icon}
                    </CardHeader>
                    <CardContent className="flex flex-col flex-grow items-center">
                      <CardTitle className="mb-2 font-headline">{category.title}</CardTitle>
                      <p className="text-muted-foreground flex-grow">{category.description}</p>
                    </CardContent>
                  </Card>
                </div>
              </DialogTrigger>
              <DialogContent className="sm:max-w-4xl">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold font-headline">{category.title}</DialogTitle>
                  <DialogDescription>
                    {category.description}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4 max-h-[70vh] overflow-y-auto">
                  {category.projects.map((project, projIndex) => (
                    <Card key={projIndex} className="overflow-hidden group">
                      {project.image && 
                        <div className="overflow-hidden rounded-t-lg">
                            <Image
                            src={project.image.imageUrl}
                            alt={project.image.description}
                            data-ai-hint={project.image.imageHint}
                            width={600}
                            height={400}
                            className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                      }
                      <CardHeader>
                        <CardTitle className="font-headline text-lg">{project.title}</CardTitle>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
