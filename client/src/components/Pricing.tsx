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
    {
      id: 1,
      name: 'Basic Grooming',
      price: '899',
      isPopular: false,
      features: [
        'Bath & Shampoo Wash',
        'Blow-dry & Brush-out',
        'Ear Wipe',
        'Basic Coat Check'
      ]
    },
    {
      id: 2,
      name: 'Standard Grooming',
      price: '1,499',
      isPopular: true,
      features: [
        'Everything in Basic',
        'Haircut & Styling',
        'Nail Trim',
        'Tick Treatment'
      ]
    },
    {
      id: 3,
      name: 'Luxury Spa',
      price: '2,499',
      isPopular: false,
      features: [
        'Everything in Standard',
        'Spa Therapy Soak',
        'Teeth Cleaning',
        'Aromatherapy & Paw Balm'
      ]
    }
  ];

  return (
    <section id="pricing" className="w-full bg-[#fffcf7] dark:bg-gray-950 py-16 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Typography Headers */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2">
            <span className="w-4 h-0.5 bg-[#f3a061]" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-black text-[#f3a061]">
              Pricing
            </span>
            <span className="w-4 h-0.5 bg-[#f3a061]" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 dark:text-white tracking-tight">
            Simple, honest pricing
          </h2>
          
          <p className="text-gray-400 dark:text-gray-500 text-base sm:text-lg font-normal max-w-xl mx-auto leading-relaxed">
            Transparent packages with no hidden fees — pick what fits your pet best.
          </p>
        </div>

        {/* 3-Column Package Card Grid Distribution */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-6 max-w-6xl mx-auto">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`bg-white dark:bg-gray-900 rounded-[32px] p-8 flex flex-col justify-between relative transition-all duration-200 shadow-sm hover:shadow-md ${
                tier.isPopular 
                  ? 'border-2 border-[#f3a061] scale-100 lg:scale-[1.02] z-10' 
                  : 'border border-gray-100/80 dark:border-gray-800 z-0'
              }`}
            >
              {/* Highlight Badge for Featured Card */}
              {tier.isPopular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#f3a061] text-white text-[11px] font-black tracking-wider uppercase py-1.5 px-5 rounded-full shadow-sm whitespace-nowrap">
                  Most Popular
                </div>
              )}

              {/* Package Meta Info */}
              <div>
                <h3 className="text-xl font-black text-gray-950 dark:text-white tracking-tight mb-4">
                  {tier.name}
                </h3>
                
                {/* Custom Styled Rupee Currency Layout */}
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-3xl font-black text-gray-950 dark:text-white">₹{tier.price}</span>
                  <span className="text-xs font-medium text-gray-400 dark:text-gray-500">onwards</span>
                </div>

                {/* Features Checklist Grid */}
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm font-semibold text-gray-600 dark:text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400 stroke-[3.5]" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Card Custom Button Toggle Triggers */}
              <div className="pt-4">
                {tier.isPopular ? (
                  <button className="w-full bg-[#f3a061] hover:bg-[#e28f52] text-white font-bold py-3.5 px-6 rounded-2xl shadow-md shadow-orange-100 dark:shadow-none transition-colors text-center text-sm tracking-wide">
                    Book Now
                  </button>
                ) : (
                  <button className="w-full bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-[#f3a061] dark:text-[#f3a061] font-bold py-3.5 px-6 rounded-2xl border-2 border-[#f3a061]/70 transition-colors text-center text-sm tracking-wide">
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