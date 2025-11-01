const clientLogos = [
  "Quantum",
  "Nebula",
  "Apex",
  "Zenith",
  "Fusion",
  "Pioneer",
  "Evolve",
  "Synergy",
  "Momentum",
  "Visionary",
];

export function ClientsSection() {
  return (
    <section id="clients" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">Trusted by Industry Leaders</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We are proud to have partnered with a diverse range of innovative companies.
          </p>
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="flex animate-infinite-scroll hover:pause-animation">
            {[...clientLogos, ...clientLogos].map((logo, index) => (
              <div key={index} className="flex-shrink-0 w-1/4 md:w-1/5 flex items-center justify-center mx-4 h-24">
                <span className="text-2xl font-semibold text-muted-foreground font-headline">{logo}</span>
              </div>
            ))}
          </div>
          <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-secondary to-transparent pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-secondary to-transparent pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
}
