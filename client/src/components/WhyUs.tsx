import React from 'react';
import { Check } from 'lucide-react';

interface FeatureItem {
  id: number;
  text: string;
}

export const WhyUs: React.FC = () => {
  const features: FeatureItem[] = [
    { id: 1, text: 'Professional Groomers' },
    { id: 2, text: 'Safe, Vet-Approved Products' },
    { id: 3, text: 'Pet-Friendly Staff' },
    { id: 4, text: 'Affordable, Transparent Pricing' },
    { id: 5, text: 'Spotless, Sanitized Environment' },
    { id: 6, text: 'Quick Same-Day Appointments' },
    { id: 7, text: 'Emergency Support' },
    { id: 8, text: 'Modern Grooming Equipment' },
  ];

  return (
    <section id="why-us" className="w-full bg-[color:var(--bg)] py-16 transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex w-full justify-center lg:justify-start">
            <div className="relative flex aspect-[4/3] w-full max-w-[460px] items-end justify-center overflow-hidden rounded-[40px] bg-[color:var(--section)] p-6 shadow-sm sm:aspect-square">
              <div className="absolute left-10 top-10 flex flex-col gap-1 opacity-20">
                <div className="ml-3 flex gap-1">
                  <div className="h-2 w-2 rounded-full bg-[color:var(--primary)]" />
                  <div className="h-2 w-2 rounded-full bg-[color:var(--primary)]" />
                  <div className="h-2 w-2 rounded-full bg-[color:var(--primary)]" />
                </div>
                <div className="h-5 w-6 rounded-b-full rounded-t-sm bg-[color:var(--primary)]" />
              </div>

              <div className="flex w-full translate-y-4 items-end justify-center gap-2">
                <div className="relative z-10 flex h-44 w-40 flex-col items-center rounded-t-full bg-[color:var(--light-orange)] pt-10 shadow-sm sm:h-52 sm:w-48">
                  <div className="absolute -top-6 left-2 h-16 w-12 rotate-[-10deg] rounded-full bg-[color:var(--light-orange)]" />
                  <div className="absolute -top-6 right-2 h-16 w-12 rotate-[10deg] rounded-full bg-[color:var(--light-orange)]" />
                  <div className="mt-2 flex gap-8">
                    <div className="h-3 w-3 rounded-full bg-[color:var(--text)]" />
                    <div className="h-3 w-3 rounded-full bg-[color:var(--text)]" />
                  </div>
                  <div className="mt-3 h-4 w-5 rounded-full bg-[color:var(--text)]" />
                </div>

                <div className="relative z-0 flex h-36 w-36 flex-col items-center rounded-t-full bg-[color:var(--surface)] pt-10 shadow-sm sm:h-40 sm:w-40">
                  <div className="absolute -top-6 left-4 h-0 w-0 rotate-[-15deg] border-b-[30px] border-l-[15px] border-r-[15px] border-b-[color:var(--surface)] border-l-transparent border-r-transparent" />
                  <div className="absolute -top-6 right-4 h-0 w-0 rotate-[15deg] border-b-[30px] border-l-[15px] border-r-[15px] border-b-[color:var(--surface)] border-l-transparent border-r-transparent" />
                  <div className="flex gap-8">
                    <div className="h-2.5 w-2.5 rounded-full bg-[color:var(--text)]" />
                    <div className="h-2.5 w-2.5 rounded-full bg-[color:var(--text)]" />
                  </div>
                  <div className="mt-2 h-3 w-6 rounded-full border-b-2 border-[color:var(--text)]" />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="h-0.5 w-4 bg-[color:var(--primary)]" />
              <span className="text-[11px] font-black uppercase tracking-[0.25em] text-[color:var(--primary)]">Why SGD Pet Park</span>
            </div>

            <h2 className="text-3xl font-black tracking-tight text-[color:var(--text)] sm:text-4xl lg:text-5xl">
              Care that feels like family
            </h2>

            <div className="grid grid-cols-1 gap-x-6 gap-y-4 pt-4 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.id} className="group flex items-center gap-3 py-1">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[color:var(--border)] bg-[color:var(--success-soft)] transition-transform group-hover:scale-105">
                    <Check className="h-3.5 w-3.5 stroke-[3] text-[color:var(--success)]" />
                  </div>
                  <span className="text-sm font-bold tracking-wide text-[color:var(--text-light)]">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};