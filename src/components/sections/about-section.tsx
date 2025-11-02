import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function AboutSection() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'team-collaboration');

  return (
    <section id="about" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">About ProDigitTech</h2>
          <div className="mt-8 mb-12">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                data-ai-hint={aboutImage.imageHint}
                width={800}
                height={500}
                className="rounded-lg shadow-xl w-full h-auto object-cover"
              />
            )}
          </div>
          <div className="space-y-6 text-left">
            <p className="text-lg text-muted-foreground">
              A young-professionals running digital campaign, elevates your brand into digital cosmos. We provide you organic reach to your profile and takes your company to next level. We believe that every brand has a story to tell, and we are here to help you amplify that story through powerful digital strategies. We are more than just a team of creative professionals who are passionate about propelling your success in the digital realm. With a rich background in Digital Marketing and development, we have honed our skills and expertise over years of dedicated practice.
            </p>
            <p className="text-muted-foreground">
              Pro Digit Tech is a dynamic digital marketing agency creating a gateway to online success for businesses. Our agency is at the forefront of the digital revolution, offering comprehensive solutions tailored to your business objectives. With a team of experienced strategists, creative minds, and tech-savvy professionals, we specialize in driving targeted traffic, increasing brand visibility, and maximizing conversions. From search engine optimization (SEO) and social media marketing to content creation and website development, we leverage cutting-edge tools and industry best practices to ensure your online presence thrives. Done projects around India, UAE, USA and Saudi.
            </p>
            <div className="text-center pt-4">
                <Button asChild size="lg" className="rounded-full">
                <Link href="#contact">Learn More</Link>
                </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
