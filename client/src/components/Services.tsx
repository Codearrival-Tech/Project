import React from 'react';
import { Scissors, Droplet, Sparkles, Smile, Home, ShieldAlert, Wind, Layers } from 'lucide-react';

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const Services: React.FC = () => {
  const servicesData: ServiceItem[] = [
    { id: 1, title: 'Bath & Blow Dry', description: 'Gentle shampoo wash and warm-air blow dry for a fluffy, fresh finish.', icon: <Wind className="h-5 w-5 text-[color:var(--success)]" /> },
    { id: 2, title: 'Hair Styling & Trims', description: 'Breed-specific cuts and styling from our certified grooming team.', icon: <Scissors className="h-5 w-5 text-[color:var(--success)]" /> },
    { id: 3, title: 'Nail Trimming', description: 'Careful, painless nail trims to keep paws healthy and comfortable.', icon: <Layers className="h-5 w-5 text-[color:var(--success)]" /> },
    { id: 4, title: 'Ear Cleaning', description: 'Thorough, vet-approved ear cleaning to prevent infection and irritation.', icon: <Sparkles className="h-5 w-5 text-[color:var(--success)]" /> },
    { id: 5, title: 'Tick & Flea Treatment', description: 'Safe, effective treatment to keep your pet itch-free and protected.', icon: <ShieldAlert className="h-5 w-5 text-[color:var(--success)]" /> },
    { id: 6, title: 'Spa Therapy', description: 'Calming aromatherapy soak and massage for full-body relaxation.', icon: <Droplet className="h-5 w-5 text-[color:var(--success)]" /> },
    { id: 7, title: 'Teeth Cleaning', description: 'Gentle dental care to keep breath fresh and gums healthy.', icon: <Smile className="h-5 w-5 text-[color:var(--success)]" /> },
    { id: 8, title: 'Pet Boarding', description: 'Safe, comfortable overnight stays with round-the-clock care.', icon: <Home className="h-5 w-5 text-[color:var(--success)]" /> }
  ];

  return (
    <section id="services" className="w-full bg-[color:var(--bg)] py-16 transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl space-y-4 text-center">
          <div className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-[color:var(--primary)]" />
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[color:var(--primary)]">Our Services</span>
            <span className="h-0.5 w-4 bg-[color:var(--primary)]" />
          </div>

          <h2 className="text-3xl font-black tracking-tight text-[color:var(--text)] sm:text-4xl lg:text-5xl">
            Grooming, styled around your pet
          </h2>

          <p className="text-base font-normal leading-relaxed text-[color:var(--text-light)] sm:text-lg">
            Eight complete services covering everything from a quick wash to a full spa day.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="theme-card-soft group flex transform flex-col justify-between rounded-[28px] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[color:var(--success-soft)] transition-transform group-hover:scale-105">
                  {service.icon}
                </div>

                <h3 className="mb-2.5 text-xl font-bold tracking-tight text-[color:var(--text)]">{service.title}</h3>
                <p className="mb-6 text-[14px] font-normal leading-relaxed text-[color:var(--muted)]">{service.description}</p>
              </div>

              <a href="#appointment" className="mt-auto inline-flex items-center gap-1 text-[15px] font-bold tracking-wide text-[color:var(--primary)] transition-colors hover:text-[color:var(--primary-hover)] group/btn">
                Book
                <span className="transform text-sm font-black transition-transform group-hover/btn:translate-x-0.5">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};