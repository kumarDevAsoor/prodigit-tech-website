import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Code, Megaphone, PenTool, Smartphone, Camera, Package, Clapperboard, Target } from 'lucide-react';

const services = [
  {
    icon: <Lightbulb className="h-10 w-10 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Branding',
    description: 'We craft unique brand identities that resonate with your audience and stand out in the market.',
  },
  {
    icon: <Code className="h-10 w-10 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Web Design & Development',
    description: 'We build beautiful, responsive websites with a focus on UI/UX to deliver great user experiences.',
  },
  {
    icon: <Megaphone className="h-10 w-10 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Digital Marketing',
    description: 'Our digital marketing strategies drive traffic, boost visibility, and maximize conversions.',
  },
  {
    icon: <PenTool className="h-10 w-10 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Graphic Design',
    description: 'From logos to marketing materials, our designs capture attention and communicate your message.',
  },
  {
    icon: <Smartphone className="h-10 w-10 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'App Design & Development',
    description: 'We create intuitive and powerful mobile applications for both iOS and Android platforms.',
  },
  {
    icon: <Camera className="h-10 w-10 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Photoshoot & Videography',
    description: 'High-quality visual content to showcase your products and tell your brand\'s story.',
  },
  {
    icon: <Package className="h-10 w-10 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Package Designs',
    description: 'Creative and attractive packaging that makes your product leap off the shelves.',
  },
  {
    icon: <Clapperboard className="h-10 w-10 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Motion Graphics',
    description: 'Engaging animations and motion graphics to bring your brand\'s narrative to life.',
  },
  {
    icon: <Target className="h-10 w-10 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Ad Campaign & CGs',
    description: 'Compelling ad campaigns and computer graphics that captivate and convert.',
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
