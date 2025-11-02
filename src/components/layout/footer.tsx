import { Twitter, Linkedin, Instagram } from 'lucide-react';
import Link from 'next/link';

const Logo = () => (
  <svg width="80" height="32" viewBox="0 0 80 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="lineGradientFooter" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#D946EF" />
        <stop offset="100%" stopColor="#A78BFA" />
      </linearGradient>
    </defs>
    <text x="0" y="22" fontFamily="Poppins, sans-serif" fontSize="18" fontWeight="bold" fill="#1E1B4B">
      pro
    </text>
    <rect x="0" y="25" width="18" height="2" fill="url(#lineGradientFooter)" />
    <text x="22" y="22" fontFamily="Poppins, sans-serif" fontSize="18" fontWeight="normal" fill="#1E1B4B" letterSpacing="0.05em">
      -DIGIT
    </text>
  </svg>
);


export function Footer() {
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Logo />
            </Link>
            <p className="text-sm text-muted-foreground">Driving digital excellence and innovation for businesses worldwide.</p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground">Navigation</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/" className="text-sm text-muted-foreground hover:text-primary">Home</Link></li>
              <li><Link href="#about" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="#services" className="text-sm text-muted-foreground hover:text-primary">Services</Link></li>
              <li><Link href="#work" className="text-sm text-muted-foreground hover:text-primary">Work</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>contact@prodigitech.digital</li>
              <li>New York, NY</li>
            </ul>
          </div>

        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Pro-Digit. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
