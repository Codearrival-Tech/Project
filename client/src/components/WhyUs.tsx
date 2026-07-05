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
    <section id="why-us" className="w-full bg-[#fffcf7] dark:bg-gray-950 py-16 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Visual Illustration Box */}
          <div className="w-full flex justify-center lg:justify-start">
            <div className="w-full max-w-[460px] aspect-[4/3] sm:aspect-square bg-[#fee6d3] dark:bg-orange-950/20 rounded-[40px] relative flex items-end justify-center p-6 overflow-hidden shadow-sm">
              
              {/* Simple Paw Print Icon Silhouette background indicator */}
              <div className="absolute top-10 left-10 flex flex-col gap-1 opacity-20">
                <div className="flex gap-1 ml-3">
                  <div className="w-2 h-2 bg-orange-600 rounded-full" />
                  <div className="w-2 h-2 bg-orange-600 rounded-full" />
                  <div className="w-2 h-2 bg-orange-600 rounded-full" />
                </div>
                <div className="w-6 h-5 bg-orange-600 rounded-b-full rounded-t-sm" />
              </div>

              {/* Flex Container for Character Vectors */}
              <div className="flex items-end justify-center gap-2 w-full translate-y-4">
                
                {/* Minimal Dog Character Representation */}
                <div className="w-40 h-44 sm:w-48 sm:h-52 bg-[#f4cb96] rounded-t-full relative flex flex-col items-center pt-10 shadow-sm z-10">
                  {/* Ears */}
                  <div className="w-12 h-16 bg-[#f4cb96] rounded-full absolute -top-6 left-2 rotate-[-10deg]" />
                  <div className="w-12 h-16 bg-[#f4cb96] rounded-full absolute -top-6 right-2 rotate-[10deg]" />
                  {/* Eyes */}
                  <div className="flex gap-8 mt-2">
                    <div className="w-3 h-3 bg-gray-900 rounded-full" />
                    <div className="w-3 h-3 bg-gray-900 rounded-full" />
                  </div>
                  {/* Nose */}
                  <div className="w-5 h-4 bg-gray-900 rounded-full mt-3" />
                </div>

                {/* Minimal Cat Character Representation */}
                <div className="w-36 h-36 sm:w-40 sm:h-40 bg-[#ebdcd0] rounded-t-full relative flex flex-col items-center pt-10 shadow-sm z-0">
                  {/* Pointy Cat Ears */}
                  <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[30px] border-b-[#ebdcd0] absolute -top-6 left-4 rotate-[-15deg]" />
                  <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[30px] border-b-[#ebdcd0] absolute -top-6 right-4 rotate-[15deg]" />
                  {/* Eyes */}
                  <div className="flex gap-8">
                    <div className="w-2.5 h-2.5 bg-gray-900 rounded-full" />
                    <div className="w-2.5 h-2.5 bg-gray-900 rounded-full" />
                  </div>
                  {/* Smiling Mouth line hook */}
                  <div className="w-6 h-3 border-b-2 border-gray-900 rounded-full mt-2" />
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: Information Headers & Dynamic Features List */}
          <div className="space-y-6">
            
            {/* Subsection Little Category Ribbon */}
            <div className="flex items-center gap-2">
              <span className="w-4 h-0.5 bg-[#f3a061]" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-black text-[#f3a061]">
                Why SGD Pet Park
              </span>
            </div>

            {/* Subtitle Accent Line Text */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-gray-950 dark:text-white">
              Care that feels like family
            </h2>

            {/* Grid distribution for checkmark items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-4">
              {features.map((feature) => (
                <div 
                  key={feature.id} 
                  className="flex items-center gap-3 group py-1"
                >
                  {/* Pill Circular Backdrop Icon container check */}
                  <div className="w-6 h-6 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center shrink-0 border border-emerald-100/50 dark:border-emerald-900/30 group-hover:scale-105 transition-transform">
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 stroke-[3]" />
                  </div>
                  
                  {/* Feature Text Info */}
                  <span className="text-sm font-bold text-gray-700 dark:text-gray-300 tracking-wide">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};