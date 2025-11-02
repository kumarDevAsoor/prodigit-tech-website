import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { allProjects } from '@/lib/projects';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { notFound } from 'next/navigation';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

const slugify = (text: string) => {
  return text.toString().toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

const deslugify = (slug: string) => {
  return slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}


export default function WorkCategoryPage({ params }: { params: { category: string } }) {
  const categoryName = allProjects.find(p => slugify(p.category) === params.category)?.category;
  
  if (!categoryName) {
    notFound();
  }

  const projects = allProjects.filter(p => slugify(p.category) === params.category);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">{categoryName}</h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Explore our projects in the {categoryName.toLowerCase()} category.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Dialog key={index}>
                <DialogTrigger asChild>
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
      </main>
      <Footer />
    </div>
  );
}
