import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { MapPin, Briefcase } from 'lucide-react';

const jobPostings = [
  {
    title: "Senior Digital Marketer",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "React Developer",
    location: "New York, NY",
    type: "Full-time",
  },
  {
    title: "UX/UI Designer Intern",
    location: "Remote",
    type: "Internship",
  },
];

export function CareersSection() {
  return (
    <section id="careers" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">Join Our Team</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We're looking for passionate and talented individuals to help us shape the future of digital.
          </p>
        </div>
        <div className="max-w-4xl mx-auto space-y-6">
          {jobPostings.map((job, index) => (
            <Card key={index} className="transition-shadow hover:shadow-lg rounded-lg">
              <div className="md:flex justify-between items-center p-6">
                <div className="flex-grow">
                  <CardTitle className="font-headline text-xl">{job.title}</CardTitle>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground mt-2">
                    <div className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {job.location}</div>
                    <div className="flex items-center gap-1.5"><Briefcase className="h-4 w-4" /> {job.type}</div>
                  </div>
                </div>
                <div className="mt-4 md:mt-0 md:ml-6">
                  <Button asChild>
                    <Link href="#contact">Apply Now</Link>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
