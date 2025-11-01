"use client";

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Search, Megaphone, PenTool, Code, TrendingUp, Users } from 'lucide-react';

const AnimatedIcon = ({ icon, className, style }: { icon: React.ReactNode, className?: string, style?: React.CSSProperties }) => {
    return (
        <div className={`absolute text-white/20 animate-float ${className}`} style={style}>
            {icon}
        </div>
    )
}

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#4A148C] to-[#8E24AA] text-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center justify-center min-h-[85vh] md:min-h-[80vh] text-center py-20">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4 font-headline animate-fade-in-up">
              Innovate. Captivate. Dominate.
            </h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-violet-200 mb-8 animate-fade-in-up animation-delay-300">
              Prodigittech is your partner in navigating the digital landscape. We craft bespoke strategies and solutions that drive growth, engagement, and success.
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

       {/* Animated Service Icons */}
      <AnimatedIcon icon={<Search size={48} />} className="top-1/4 left-10" style={{ animationDelay: '0s' }} />
      <AnimatedIcon icon={<Megaphone size={56} />} className="top-10 right-1/4" style={{ animationDelay: '1s' }} />
      <AnimatedIcon icon={<PenTool size={40} />} className="top-3/4 right-12" style={{ animationDelay: '2s' }} />
      <AnimatedIcon icon={<Code size={64} />} className="bottom-10 left-1/3" style={{ animationDelay: '3s' }} />
      <AnimatedIcon icon={<TrendingUp size={52} />} className="bottom-1/2 right-1/3" style={{ animationDelay: '4s' }} />
      <AnimatedIcon icon={<Users size={48} />} className="bottom-1/4 left-24" style={{ animationDelay: '5s' }} />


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
