import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { allProjects } from '@/lib/projects';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const projectCategories = [
  "Poster Work",
  "UI/UX Design",
  "Websites",
  "Video Work",
];

const slugify = (text: string) => {
  return text.toString().toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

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
        
        <div className="space-y-16">
          {projectCategories.map((category) => {
            const projectsForCategory = allProjects.filter(p => p.category === category);
            const categorySlug = slugify(category);
            
            return (
              <div key={category}>
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl md:text-3xl font-bold font-headline">{category}</h3>
                  <Button asChild variant="outline" className="rounded-full">
                    <Link href={`/work/${categorySlug}`}>Show More</Link>
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {projectsForCategory.slice(0, 3).map((project, index) => (
                    <Link key={index} href={`/work/${categorySlug}`}>
                        <Card className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300 rounded-lg">
                        {project.image && 
                            <div className="relative overflow-hidden aspect-[4/3]">
                                <Image
                                src={project.image.imageUrl}
                                alt={project.image.description}
                                data-ai-hint={project.image.imageHint}
                                fill
                                style={{objectFit: "cover"}}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <h3 className="text-white font-bold text-lg font-headline">{project.title}</h3>
                                <p className="text-violet-200 text-sm">{project.category}</p>
                                </div>
                            </div>
                        }
                        </Card>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
