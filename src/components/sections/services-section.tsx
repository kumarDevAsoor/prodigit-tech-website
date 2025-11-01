import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Megaphone, Code, TrendingUp, PenTool, Search, Users } from 'lucide-react';

const services = [
  {
    icon: <Search className="h-10 w-10 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'SEO & SEM',
    description: 'Boost your visibility and rank higher on search engines with our data-driven SEO and SEM strategies.',
  },
  {
    icon: <Megaphone className="h-10 w-10 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Social Media Marketing',
    description: 'Engage your audience and build your brand presence across all major social media platforms.',
  },
  {
    icon: <PenTool className="h-10 w-10 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Content Creation',
    description: 'From compelling blog posts to captivating videos, we create content that tells your story and converts.',
  },
  {
    icon: <Code className="h-10 w-10 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Web Development',
    description: 'We design and build beautiful, responsive, and high-performing websites that deliver exceptional user experiences.',
  },
  {
    icon: <TrendingUp className="h-10 w-10 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Analytics & Data',
    description: 'Make informed decisions with our in-depth analytics and data reporting services.',
  },
  {
    icon: <Users className="h-10 w-10 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Community Management',
    description: 'Foster a loyal community around your brand with our expert community management services.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">Our Digital Marketing Services</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A comprehensive suite of services to elevate your brand's digital presence.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group text-center flex flex-col items-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 rounded-lg transform hover:-translate-y-2 hover:shadow-2xl border">
              <CardHeader className="pt-8">
                {service.icon}
              </CardHeader>
              <CardContent className="flex flex-col flex-grow items-center">
                <CardTitle className="mb-2 font-headline">{service.title}</CardTitle>
                <p className="text-muted-foreground group-hover:text-violet-200 transition-colors duration-300">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
