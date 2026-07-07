import React from 'react';

interface StoryStat {
  id: number;
  value: string;
  label: string;
}

export const OurStory: React.FC = () => {
  const stats: StoryStat[] = [
    { id: 1, value: '2016', label: 'Founded' },
    { id: 2, value: '700+', label: 'Pets served' },
    { id: 3, value: '12', label: 'Team members' }
  ];

  return (
    <section id="story" className="w-full bg-[color:var(--bg)] py-20 transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Top Subheading Ribbon Indicator --- */}
        <div className="text-center space-y-4 mb-12">
          <div className="flex items-center justify-center gap-2">
            <span className="w-4 h-0.5 bg-[color:var(--primary)]" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-black text-[color:var(--primary)]">
              Our Story
            </span>
            <span className="w-4 h-0.5 bg-[color:var(--primary)]" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[color:var(--text)] leading-tight">
            Family-owned, Chennai-raised
          </h2>
        </div>

        {/* --- Main Story Text Body Context --- */}
        <div className="text-center max-w-3xl mx-auto space-y-6 text-base sm:text-lg font-normal leading-relaxed tracking-wide text-[color:var(--text-light)]">
          <p>
            SGD Pet Park started in Kilpauk Garden as a family's answer to the question every pet 
            parent asks: where can I trust someone else with my dog or cat? Today we're a full-
            service grooming and wellness studio built on the same idea — gentle hands, clean 
            spaces, and honest care.
          </p>
          
          <p>
            Our mission is simple: make every grooming visit calm, safe, and genuinely enjoyable for 
            the pet, and completely stress-free for the owner. We use vet-approved products, 
            sanitize every station between pets, and never rush a nervous animal.
          </p>
          
          <p>
            Safety comes first, always. Every groomer is trained in pet first aid, and we keep 
            vaccination checks and gentle handling techniques at the center of everything we do.
          </p>
        </div>

        {/* --- Bottom Three Column Metrics Counter Row --- */}
        <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto mt-16 pt-4 text-center">
          {stats.map((stat) => (
            <div key={stat.id} className="space-y-1">
              <div className="text-3xl sm:text-4xl lg:text-[44px] font-black tracking-tight leading-none text-[color:var(--text)]">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold tracking-wide text-[color:var(--muted)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};