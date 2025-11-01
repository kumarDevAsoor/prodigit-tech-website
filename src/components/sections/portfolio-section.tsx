import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const projects = [
  {
    title: "E-commerce Platform Revamp",
    description: "A complete overhaul of a leading online retailer's website, focusing on UX, performance, and a modern tech stack.",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-1'),
    tags: ["UX/UI", "Web Dev", "E-commerce"],
    results: "+40% Conversion Rate"
  },
  {
    title: "SaaS Analytics Dashboard",
    description: "Designed and developed an intuitive analytics dashboard for a B2B SaaS company to visualize complex data.",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-2'),
    tags: ["Data Viz", "SaaS", "React"],
    results: "80% Faster Reporting"
  },
  {
    title: "Global Marketing Campaign",
    description: "Launched a multi-channel digital marketing campaign for a new product, reaching millions of users worldwide.",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-3'),
    tags: ["Marketing", "Content", "Social Media"],
    results: "+200% Social Engagement"
  }
];

export function PortfolioSection() {
  return (
    <section id="work" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">Our Previous Work</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We deliver results. Here's a glimpse of our successful projects.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden flex flex-col group hover:shadow-xl transition-shadow duration-300 rounded-lg">
              {project.image && (
                <div className="overflow-hidden">
                  <Image
                    src={project.image.imageUrl}
                    alt={project.image.description}
                    data-ai-hint={project.image.imageHint}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle className="font-headline">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                </div>
              </CardContent>
              <CardFooter>
                <p className="text-sm font-semibold text-primary">{project.results}</p>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
