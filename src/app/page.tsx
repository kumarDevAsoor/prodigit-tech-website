import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { HeroSection } from '@/components/sections/hero-section';
import { ServicesSection } from '@/components/sections/services-section';
import { ClientsSection } from '@/components/sections/clients-section';
import { PortfolioSection } from '@/components/sections/portfolio-section';
import { CareersSection } from '@/components/sections/careers-section';
import { BlogSection } from '@/components/sections/blog-section';
import { ContactSection } from '@/components/sections/contact-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ServicesSection />
        <PortfolioSection />
        <ClientsSection />
        <TestimonialsSection />
        <BlogSection />
        <CareersSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
