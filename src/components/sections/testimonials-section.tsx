
"use client";

import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Sarah Johnson",
    title: "CEO, Quantum Innovations",
    testimonial: "Prodigittech transformed our digital presence. Their expertise in SEO and content strategy led to a 200% increase in organic traffic within just six months. We couldn't be happier!",
    avatar: PlaceHolderImages.find(p => p.id === 'avatar-1'),
  },
  {
    name: "Michael Chen",
    title: "Marketing Director, Nebula Co.",
    testimonial: "The team at Prodigittech is a pleasure to work with. Their social media campaigns are creative, engaging, and have significantly boosted our brand's reach and engagement.",
    avatar: PlaceHolderImages.find(p => p.id === 'avatar-2'),
  },
  {
    name: "Jessica Rodriguez",
    title: "Founder, Fusion Startups",
    testimonial: "From web development to community management, Prodigittech has been an invaluable partner. They are responsive, insightful, and truly care about our success.",
    avatar: PlaceHolderImages.find(p => p.id === 'avatar-3'),
  }
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">What Our Clients Say</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We're proud to have earned the trust of our amazing clients.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-xs sm:max-w-xl md:max-w-2xl lg:max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="flex flex-col justify-between p-6 rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300 h-full">
                    <CardContent className="p-0">
                      <div className="flex text-yellow-400 mb-4">
                        {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                      </div>
                      <blockquote className="text-muted-foreground italic">"{testimonial.testimonial}"</blockquote>
                    </CardContent>
                    <div className="mt-6 flex items-center">
                      {testimonial.avatar && (
                        <Avatar className="h-12 w-12 mr-4">
                          <AvatarImage src={testimonial.avatar.imageUrl} alt={testimonial.name} />
                          <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                      )}
                      <div>
                        <p className="font-semibold text-secondary-foreground">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
