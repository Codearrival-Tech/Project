import React from 'react';
import { 
  Scissors, 
  Droplet, 
  Sparkles, 
  Smile, 
  Home, 
  ShieldAlert,
  Wind,
  Layers
} from 'lucide-react';

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const Services: React.FC = () => {
  const servicesData: ServiceItem[] = [
    {
      id: 1,
      title: 'Bath & Blow Dry',
      description: 'Gentle shampoo wash and warm-air blow dry for a fluffy, fresh finish.',
      icon: <Wind className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
    },
    {
      id: 2,
      title: 'Hair Styling & Trims',
      description: 'Breed-specific cuts and styling from our certified grooming team.',
      icon: <Scissors className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
    },
    {
      id: 3,
      title: 'Nail Trimming',
      description: 'Careful, painless nail trims to keep paws healthy and comfortable.',
      icon: <Layers className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
    },
    {
      id: 4,
      title: 'Ear Cleaning',
      description: 'Thorough, vet-approved ear cleaning to prevent infection and irritation.',
      icon: <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
    },
    {
      id: 5,
      title: 'Tick & Flea Treatment',
      description: 'Safe, effective treatment to keep your pet itch-free and protected.',
      icon: <ShieldAlert className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
    },
    {
      id: 6,
      title: 'Spa Therapy',
      description: 'Calming aromatherapy soak and massage for full-body relaxation.',
      icon: <Droplet className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
    },
    {
      id: 7,
      title: 'Teeth Cleaning',
      description: 'Gentle dental care to keep breath fresh and gums healthy.',
      icon: <Smile className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
    },
    {
      id: 8,
      title: 'Pet Boarding',
      description: 'Safe, comfortable overnight stays with round-the-clock care.',
      icon: <Home className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
    }
  ];

  return (
    <section id="services" className="w-full bg-[#fffcf7] dark:bg-gray-950 py-16 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Labels */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-[#f3a061]" />
            <span className="text-[11px] uppercase tracking-[0.2em] font-black text-[#f3a061]">
              Our Services
            </span>
            <span className="h-0.5 w-4 bg-[#f3a061]" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
            Grooming, styled around your pet
          </h2>
          
          <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg font-normal leading-relaxed">
            Eight complete services covering everything from a quick wash to a full spa day.
          </p>
        </div>

        {/* Dynamic 4-Column Grid Structure */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {servicesData.map((service) => (
            <div 
              key={service.id}
              className="bg-white dark:bg-gray-900 border border-gray-100/70 dark:border-gray-800 p-6 rounded-[28px] shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group transform hover:-translate-y-0.5"
            >
              <div>
                {/* Custom Icon Circle Container */}
                <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  {service.icon}
                </div>

                {/* Service Title */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight mb-2.5">
                  {service.title}
                </h3>

                {/* Service Description Card Context */}
                <p className="text-gray-400 dark:text-gray-500 text-[14px] leading-relaxed font-normal mb-6">
                  {service.description}
                </p>
              </div>

              {/* Explicit Dynamic CTA Anchor Link Trigger */}
              <a 
                href="#appointment" 
                className="inline-flex items-center gap-1 text-[#f3a061] hover:text-[#e28f52] text-[15px] font-bold tracking-wide transition-colors group/btn mt-auto"
              >
                Book
                <span className="transform group-hover/btn:translate-x-0.5 transition-transform text-sm font-black">
                  →
                </span>
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};