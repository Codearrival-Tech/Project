import React from 'react';

interface TeamMember {
  id: number;
  name: string;
  experience: string;
  specialty: string;
  initial: string;
  circleColor: string;
}

export const OurTeam: React.FC = () => {
  const team: TeamMember[] = [
    {
      id: 1,
      name: 'Divya S.',
      experience: '8 years experience',
      specialty: 'Spa & Styling',
      initial: 'D',
      circleColor: 'from-orange-400 to-[#f3a061] text-white shadow-orange-100 dark:shadow-none'
    },
    {
      id: 2,
      name: 'Rahul K.',
      experience: '10 years experience',
      specialty: 'Large Breeds',
      initial: 'R',
      circleColor: 'from-emerald-400 to-emerald-500 text-white shadow-emerald-50 dark:shadow-none'
    },
    {
      id: 3,
      name: 'Priya N.',
      experience: '6 years experience',
      specialty: 'Cats & Small Pets',
      initial: 'P',
      circleColor: 'from-amber-300 to-amber-400 text-white shadow-amber-50 dark:shadow-none'
    },
    {
      id: 4,
      name: 'Arun V.',
      experience: '7 years experience',
      specialty: 'Medical Grooming',
      initial: 'A',
      circleColor: 'from-gray-800 to-gray-900 text-white shadow-gray-100 dark:shadow-none'
    }
  ];

  return (
    <section id="about" className="w-full bg-[#fffcf7] dark:bg-gray-950 py-20 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header Content Area --- */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="flex items-center justify-center gap-2">
            <span className="w-4 h-0.5 bg-[#f3a061]" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-black text-[#f3a061]">
              Our Team
            </span>
            <span className="w-4 h-0.5 bg-[#f3a061]" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-gray-950 dark:text-white leading-tight">
            Meet the hands that care for your pet
          </h2>
          
          <p className="text-gray-400 dark:text-gray-500 text-base sm:text-lg font-normal">
            Certified, experienced groomers who treat every pet like their own.
          </p>
        </div>

        {/* --- 4-Column Responsive Cards Flex Grid Layout --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {team.map((member) => (
            <div
              key={member.id}
              className="bg-white dark:bg-gray-900 border border-gray-100/70 dark:border-gray-800 rounded-[32px] p-8 flex flex-col items-center justify-between text-center shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5 group"
            >
              <div className="w-full flex flex-col items-center">
                {/* Perfect Profile Circle Vector Vector Graphic */}
                <div className={`w-28 h-28 bg-gradient-to-br ${member.circleColor} rounded-full flex items-center justify-center text-4xl font-black tracking-tight mb-6 shadow-xl transition-transform group-hover:scale-105`}>
                  {member.initial}
                </div>

                {/* Team Info Elements */}
                <h3 className="text-xl font-black text-gray-950 dark:text-white tracking-tight mb-1">
                  {member.name}
                </h3>
                
                <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 mb-4">
                  {member.experience}
                </p>

                {/* Individual Core Specialty Pill Ribbon */}
                <span className="bg-orange-50/60 dark:bg-orange-950/20 text-[#e28f52] font-bold text-[12px] px-4 py-1.5 rounded-full border border-orange-100/30">
                  {member.specialty}
                </span>
              </div>

              {/* Direct Schedule Dynamic Context Buttons */}
              <div className="w-full pt-8">
                <a
                  href="#appointment"
                  className="inline-flex items-center justify-center gap-1.5 text-[#f3a061] hover:text-[#e28f52] text-sm font-bold tracking-wide transition-colors group/btn"
                >
                  Book with {member.name.split(' ')[0]}
                  <span className="transform group-hover/btn:translate-x-0.5 transition-transform text-xs font-black">
                    →
                  </span>
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};