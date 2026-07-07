import React from 'react';

interface TeamMember {
  id: number;
  name: string;
  experience: string;
  specialty: string;
  initial: string;
}

export const OurTeam: React.FC = () => {
  const team: TeamMember[] = [
    {
      id: 1,
      name: 'Divya S.',
      experience: '8 years experience',
      specialty: 'Spa & Styling',
      initial: 'D'
    },
    {
      id: 2,
      name: 'Rahul K.',
      experience: '10 years experience',
      specialty: 'Large Breeds',
      initial: 'R'
    },
    {
      id: 3,
      name: 'Priya N.',
      experience: '6 years experience',
      specialty: 'Cats & Small Pets',
      initial: 'P'
    },
    {
      id: 4,
      name: 'Arun V.',
      experience: '7 years experience',
      specialty: 'Medical Grooming',
      initial: 'A'
    }
  ];

  return (
    <section id="about" className="w-full bg-[color:var(--bg)] py-20 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header Content Area --- */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="flex items-center justify-center gap-2">
            <span className="w-4 h-0.5 bg-[color:var(--primary)]" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-black text-[color:var(--primary)]">
              Our Team
            </span>
            <span className="w-4 h-0.5 bg-[color:var(--primary)]" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[color:var(--text)] leading-tight">
            Meet the hands that care for your pet
          </h2>
          
          <p className="text-base sm:text-lg font-normal text-[color:var(--muted)]">
            Certified, experienced groomers who treat every pet like their own.
          </p>
        </div>

        {/* --- 4-Column Responsive Cards Flex Grid Layout --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {team.map((member) => (
            <div
              key={member.id}
              className="flex flex-col items-center justify-between rounded-[32px] border border-[color:var(--border)] bg-[color:var(--surface-strong)] p-8 text-center shadow-sm transition-all duration-200 transform hover:-translate-y-0.5 hover:shadow-md group"
            >
              <div className="w-full flex flex-col items-center">
                {/* Perfect Profile Circle Vector Vector Graphic */}
                <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--primary),var(--secondary))] text-4xl font-black tracking-tight text-[color:var(--white)] shadow-xl transition-transform group-hover:scale-105">
                  {member.initial}
                </div>

                {/* Team Info Elements */}
                <h3 className="mb-1 text-xl font-black tracking-tight text-[color:var(--text)]">
                  {member.name}
                </h3>
                
                <p className="mb-4 text-xs font-semibold text-[color:var(--muted)]">
                  {member.experience}
                </p>

                {/* Individual Core Specialty Pill Ribbon */}
                <span className="rounded-full border border-[color:var(--primary-soft-strong)] bg-[color:var(--primary-soft)] px-4 py-1.5 text-[12px] font-bold text-[color:var(--primary)]">
                  {member.specialty}
                </span>
              </div>

              {/* Direct Schedule Dynamic Context Buttons */}
              <div className="w-full pt-8">
                <a
                  href="#appointment"
                  className="inline-flex items-center justify-center gap-1.5 text-sm font-bold tracking-wide text-[color:var(--primary)] transition-colors hover:text-[color:var(--primary-hover)] group/btn"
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