"use client";

import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#4A148C] to-[#8E24AA] text-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center justify-center min-h-[85vh] md:min-h-[80vh] text-center py-20">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4 font-headline animate-fade-in-up">
              Innovate. Captivate. Dominate.
            </h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-violet-200 mb-8 animate-fade-in-up animation-delay-300">
              ProdigiTech Digital is your partner in navigating the digital landscape. We craft bespoke strategies and solutions that drive growth, engagement, and success.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up animation-delay-600">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-200 rounded-full shadow-lg transition-transform transform hover:scale-105">
                <Link href="#services">Our Services</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary rounded-full shadow-lg transition-transform transform hover:scale-105">
                <Link href="#contact">Get in Touch</Link>
              </Button>
            </div>
        </div>
      </div>

       {/* Animated Shapes */}
      <div className="absolute -top-20 -left-20 w-32 h-32 bg-white/10 rounded-full animate-float z-0" style={{ animationDelay: '0s' }}></div>
      <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-white/10 rounded-full animate-float z-0" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 -right-40 w-24 h-24 bg-white/10 rounded-full animate-float z-0" style={{ animationDelay: '4s' }}></div>
      <div className="absolute bottom-1/4 -left-32 w-24 h-24 bg-white/10 rounded-full animate-float z-0" style={{ animationDelay: '6s' }}></div>


      <style jsx>{`
        .animation-delay-300 {
          animation-delay: 300ms;
        }
        .animation-delay-600 {
          animation-delay: 600ms;
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}
