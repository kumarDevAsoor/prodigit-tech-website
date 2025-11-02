import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function AboutSection() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'team-collaboration');

  return (
    <section id="about" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">About ProDigitTech</h2>
            <p className="text-lg text-muted-foreground">
              We are a passionate team of digital experts dedicated to helping businesses thrive in the online world. Our mission is to deliver innovative and results-driven solutions that exceed expectations.
            </p>
            <p className="text-muted-foreground">
              From cutting-edge web development to strategic digital marketing, we combine creativity with technology to build brands and drive growth. We believe in partnership, transparency, and a commitment to excellence.
            </p>
            <Button asChild size="lg" className="rounded-full">
              <Link href="#contact">Learn More</Link>
            </Button>
          </div>
          <div>
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                data-ai-hint={aboutImage.imageHint}
                width={600}
                height={400}
                className="rounded-lg shadow-xl w-full h-auto object-cover"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
