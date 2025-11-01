import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

const allProjects = [
  {
    title: "Project Alpha",
    category: "Poster Work",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-1'),
  },
  {
    title: "Project Beta",
    category: "Poster Work",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-2'),
  },
  {
    title: "Project Gamma",
    category: "UI/UX Design",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-2'),
  },
  {
    title: "Project Delta",
    category: "UI/UX Design",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-3'),
  },
  {
    title: "Project Epsilon",
    category: "Websites",
    image: PlaceHolderImages.find(p => p.id === 'portfolio-3'),
  },
  {
    title: "Project Zeta",
    category: "Websites",
    image: PlaceHolderImages.find(p => p.id === 'blog-1'),
  },
  {
    title: "Project Eta",
    category: "Video Work",
    image: PlaceHolderImages.find(p => p.id === 'blog-2'),
  },
  {
    title: "Project Theta",
    category: "Video Work",
    image: PlaceHolderImages.find(p => p.id === 'blog-3'),
  },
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allProjects.map((project, index) => (
             <Dialog key={index}>
              <DialogTrigger asChild>
                <Card className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300 rounded-lg">
                  {project.image && 
                    <div className="relative overflow-hidden">
                        <Image
                        src={project.image.imageUrl}
                        alt={project.image.description}
                        data-ai-hint={project.image.imageHint}
                        width={600}
                        height={400}
                        className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <h3 className="text-white font-bold text-lg font-headline">{project.title}</h3>
                          <p className="text-violet-200 text-sm">{project.category}</p>
                        </div>
                    </div>
                  }
                </Card>
              </DialogTrigger>
              <DialogContent className="sm:max-w-4xl">
                {project.image && (
                    <Image
                    src={project.image.imageUrl}
                    alt={project.image.description}
                    data-ai-hint={project.image.imageHint}
                    width={1200}
                    height={800}
                    className="w-full h-auto object-contain rounded-lg"
                    />
                )}
                <DialogHeader className="mt-4 text-left">
                  <DialogTitle className="text-2xl font-bold font-headline">{project.title}</DialogTitle>
                  <DialogDescription>
                    {project.category}
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
