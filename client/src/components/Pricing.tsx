import React from 'react';
import { Check } from 'lucide-react';

interface PricingPackage {
  id: number;
  name: string;
  price: string;
  isPopular: boolean;
  features: string[];
}

export const Pricing: React.FC = () => {
  const tiers: PricingPackage[] = [
    { id: 1, name: 'Basic Grooming', price: '899', isPopular: false, features: ['Bath & Shampoo Wash', 'Blow-dry & Brush-out', 'Ear Wipe', 'Basic Coat Check'] },
    { id: 2, name: 'Standard Grooming', price: '1,499', isPopular: true, features: ['Everything in Basic', 'Haircut & Styling', 'Nail Trim', 'Tick Treatment'] },
    { id: 3, name: 'Luxury Spa', price: '2,499', isPopular: false, features: ['Everything in Standard', 'Spa Therapy Soak', 'Teeth Cleaning', 'Aromatherapy & Paw Balm'] }
  ];

  return (
    <section id="pricing" className="w-full bg-[color:var(--bg)] py-16 transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl space-y-3 text-center">
          <div className="inline-flex items-center gap-2">
            <span className="h-0.5 w-4 bg-[color:var(--primary)]" />
            <span className="text-[11px] font-black uppercase tracking-[0.25em] text-[color:var(--primary)]">Pricing</span>
            <span className="h-0.5 w-4 bg-[color:var(--primary)]" />
          </div>

          <h2 className="text-3xl font-black tracking-tight text-[color:var(--text)] sm:text-4xl lg:text-5xl">Simple, honest pricing</h2>
          <p className="mx-auto max-w-xl text-base font-normal leading-relaxed text-[color:var(--text-light)] sm:text-lg">
            Transparent packages with no hidden fees — pick what fits your pet best.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 pt-6 md:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`theme-card relative flex flex-col justify-between rounded-[32px] p-8 transition-all duration-200 hover:shadow-md ${
                tier.isPopular ? 'z-10 scale-100 border-2 border-[color:var(--primary)] lg:scale-[1.02]' : 'z-0 border border-[color:var(--border)]'
              }`}
            >
              {tier.isPopular && (
                <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[color:var(--primary)] px-5 py-1.5 text-[11px] font-black uppercase tracking-wider text-[color:var(--white)]">
                  Most Popular
                </div>
              )}

              <div>
                <h3 className="mb-4 text-xl font-black tracking-tight text-[color:var(--text)]">{tier.name}</h3>
                <div className="mb-8 flex items-baseline gap-1">
                  <span className="text-3xl font-black text-[color:var(--text)]">₹{tier.price}</span>
                  <span className="text-xs font-medium text-[color:var(--muted)]">onwards</span>
                </div>

                <ul className="mb-8 space-y-4">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm font-semibold text-[color:var(--text-light)]">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[color:var(--success-soft)]">
                        <Check className="h-3 w-3 stroke-[3.5] text-[color:var(--success)]" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4">
                {tier.isPopular ? (
                  <button className="theme-button w-full px-6 py-3.5 text-center text-sm font-bold tracking-wide">
                    Book Now
                  </button>
                ) : (
                  <button className="theme-button-secondary w-full px-6 py-3.5 text-center text-sm font-bold tracking-wide">
                    Book Now
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};