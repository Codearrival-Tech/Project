import React from 'react';
import { Star,  Heart, GraduationCap, ShieldCheck } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="w-full bg-[color:var(--bg)] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        
        {/* Main Split Layout: Text vs Illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Copy & Content */}
          <div className="space-y-6 text-left order-2 lg:order-1">
            
            {/* Geo Tag Location Badge */}
            <div className="inline-flex items-center gap-2 bg-[color:var(--surface-strong)] px-4 py-1.5 rounded-full border border-[color:var(--border)] shadow-sm transition-transform hover:scale-102">
              <span className="text-[color:var(--primary)] text-sm font-bold">🧡</span>
              <span className="text-sm font-semibold text-[color:var(--text-light)]">Kilpauk Garden, Chennai</span>
            </div>

            {/* Main Catchy Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black tracking-tight text-[color:var(--text)] leading-[1.1]">
              Chennai's Trusted <br className="hidden sm:inline" />
              Premium Pet <br />
              Grooming & Pet Care
            </h1>

            {/* Descriptive Body Text */}
            <p className="text-[color:var(--text-light)] text-base sm:text-lg max-w-xl font-normal leading-relaxed">
              Professional grooming, spa, bathing, nail trimming, pet styling and complete pet wellness — booked online in under two minutes.
            </p>

            {/* Action Grid Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button className="theme-button w-full sm:w-auto font-bold py-4 px-10 transition-all transform active:scale-[0.98] text-center text-base tracking-wide">
                Book Appointment
              </button>
              
              <a 
                href="tel:+911234567890" 
                className="w-full sm:w-auto bg-[color:var(--text)] hover:bg-[color:var(--text-light)] text-[color:var(--white)] font-bold py-4 px-10 rounded-2xl text-center transition-colors flex items-center justify-center gap-2 text-base"
              >
                Call Now
              </a>
            </div>

            {/* User Review Trust Metrics */}
            <div className="pt-4 flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Profile Avatar Piles */}
              <div className="flex -space-x-3">
                <div className="w-9 h-9 rounded-full bg-[color:var(--success)] border-2 border-[color:var(--bg)] flex items-center justify-center text-xs font-bold text-[color:var(--white)]">A</div>
                <div className="w-9 h-9 rounded-full bg-[color:var(--warning)] border-2 border-[color:var(--bg)] flex items-center justify-center text-xs font-bold text-[color:var(--white)]">R</div>
                <div className="w-9 h-9 rounded-full bg-[color:var(--primary)] border-2 border-[color:var(--bg)] flex items-center justify-center text-xs font-bold text-[color:var(--white)]">M</div>
                <div className="w-9 h-9 rounded-full bg-[color:var(--text)] border-2 border-[color:var(--bg)] flex items-center justify-center text-xs font-bold text-[color:var(--white)]">S</div>
              </div>

              {/* Stars & Text Details */}
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[color:var(--primary)] stroke-[color:var(--primary)]" />
                  ))}
                  <span className="text-sm font-bold text-[color:var(--text)] ml-1">4.7 Rating</span>
                </div>
                <p className="text-xs text-[color:var(--muted)] font-medium">700+ happy customers</p>
              </div>
            </div>

          </div>

          {/* Right Column: Complete Graphics & Illustration Showcase */}
          <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end">
            
            {/* Main Rounded Orange Background Card */}
            <div className="w-full max-w-[460px] aspect-square theme-hero-visual relative overflow-hidden flex items-end justify-center p-6">
              
              {/* Outer Decorative Circle backdrop behind characters */}
              <div className="absolute w-[80%] aspect-square bg-[color:var(--primary-soft)] rounded-full bottom-8 left-1/2 transform -translate-x-1/2 z-0" />

              {/* Minimal Dog Character Representation */}
              <div className="w-56 h-56 bg-[color:var(--light-orange)] rounded-full relative z-10 flex flex-col items-center pt-14 transform translate-y-6">
                {/* Ears */}
                <div className="w-14 h-20 bg-[color:var(--light-orange)] rounded-full absolute -top-8 left-4 rotate-[-12deg]" />
                <div className="w-14 h-20 bg-[color:var(--light-orange)] rounded-full absolute -top-8 right-4 rotate-[12deg]" />
                {/* Eyes */}
                <div className="flex gap-10">
                  <div className="w-3.5 h-3.5 bg-[color:var(--text)] rounded-full" />
                  <div className="w-3.5 h-3.5 bg-[color:var(--text)] rounded-full" />
                </div>
                {/* Nose & Mouth */}
                <div className="w-7 h-5 bg-[color:var(--text)] rounded-full mt-4" />
                <div className="w-14 h-4 border-b-2 border-[color:var(--text)] rounded-full mt-1" />
              </div>

              {/* White overlay layout curve block at very bottom edge */}
              <div className="absolute bottom-0 left-0 w-full h-12 bg-[color:var(--bg)] rounded-t-[24px] z-20" />
            </div>

            {/* Floating Badge 1: Propositions */}
            <div className="absolute top-4 left-4 sm:left-12 bg-[color:var(--surface-strong)]/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-[color:var(--border)] z-30 hidden sm:block">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                  <span>✓</span> Certified Groomers
                </div>
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                  <span>✓</span> Same-Day Appointment
                </div>
              </div>
            </div>

            {/* Floating Badge 2: Next Slot */}
            <div className="absolute bottom-8 right-0 sm:right-6 bg-[color:var(--surface-strong)]/90 backdrop-blur-md px-5 py-3 rounded-2xl shadow-xl border border-[color:var(--border)] z-30">
              <p className="text-xs font-bold text-[color:var(--text)]">
                Next slot: <span className="text-[color:var(--primary)]">Today, 4:30 PM</span>
              </p>
            </div>

            {/* Micro Circle Icon Badge Left 1 */}
            <div className="absolute left-[-15px] top-[45%] w-14 h-14 bg-[color:var(--surface-strong)] rounded-full shadow-lg border border-[color:var(--border)] flex items-center justify-center z-30">
              <div className="w-8 h-8 rounded-full bg-[color:var(--section)] flex items-center justify-center text-[color:var(--primary)] font-bold">🐾</div>
            </div>

            {/* Micro Circle Icon Badge Left 2 */}
            <div className="absolute left-[10px] top-[62%] w-14 h-14 bg-[color:var(--surface-strong)] rounded-full shadow-lg border border-[color:var(--border)] flex items-center justify-center z-30">
              <div className="w-8 h-8 rounded-full bg-[color:var(--section)] flex items-center justify-center text-[color:var(--primary)] font-bold">🐱</div>
            </div>

          </div>

        </div>

        {/* --- 4-Column Metric Statistics Grid Container Section --- */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-20">
          
          {/* Card 1 */}
          <div className="theme-card-soft p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 rounded-xl bg-[color:var(--success-soft)] text-[color:var(--success)] flex items-center justify-center mb-4 transition-transform group-hover:scale-105">
              <Heart className="w-6 h-6 fill-[color:var(--success)]" />
            </div>
            <h3 className="text-3xl font-black text-[color:var(--text)]">700+</h3>
            <p className="text-sm font-medium text-[color:var(--muted)] mt-1">Happy pets groomed</p>
          </div>

          {/* Card 2 */}
          <div className="theme-card-soft p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 rounded-xl bg-[color:var(--success-soft)] text-[color:var(--success)] flex items-center justify-center mb-4 transition-transform group-hover:scale-105">
              <Star className="w-6 h-6 fill-[color:var(--success)]" />
            </div>
            <h3 className="text-3xl font-black text-[color:var(--text)]">4.7★</h3>
            <p className="text-sm font-medium text-[color:var(--muted)] mt-1">Google rating</p>
          </div>

          {/* Card 3 */}
          <div className="theme-card-soft p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 rounded-xl bg-[color:var(--success-soft)] text-[color:var(--success)] flex items-center justify-center mb-4 transition-transform group-hover:scale-105">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-3xl font-black text-[color:var(--text)]">12+</h3>
            <p className="text-sm font-medium text-[color:var(--muted)] mt-1">Years experienced staff</p>
          </div>

          {/* Card 4 */}
          <div className="theme-card-soft p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 rounded-xl bg-[color:var(--success-soft)] text-[color:var(--success)] flex items-center justify-center mb-4 transition-transform group-hover:scale-105">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-3xl font-black text-[color:var(--text)]">100%</h3>
            <p className="text-sm font-medium text-[color:var(--muted)] mt-1">Safe grooming products</p>
          </div>

        </div>

      </div>
    </section>
  );
};