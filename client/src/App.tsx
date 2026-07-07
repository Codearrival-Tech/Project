import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MessageCircle, MessageSquare, Phone } from 'lucide-react';
import { Services } from './components/Services';
import { WhyUs } from './components/WhyUs';
import { Pricing } from './components/Pricing';
import { AppointmentForm } from './components/AppointmentForm';
import { GalleryTransform } from './components/GalleryTransform';
import { Testimonials } from './components/Testimonials';
import { OurTeam } from './components/OurTeam';
import { OurStory } from './components/OurStory';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { ContactFooter } from './components/ContactFooter';

const App: React.FC = () => {
  return (
    <div className="theme-shell min-h-screen antialiased font-sans transition-colors duration-200">
      <Navbar />

      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Pricing />
        <AppointmentForm />
        <GalleryTransform />
        <Testimonials />
        <OurTeam />
        <OurStory />
        <FAQ />
        <Contact />
        <ContactFooter />
      </main>

      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3.5 items-center">
        <a
          href="https://wa.me/911234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="theme-floating-action w-14 h-14 flex items-center justify-center transition-all hover:scale-110 active:scale-95 group relative"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-[color:var(--white)] text-[color:var(--white)]" />
          <span className="absolute right-16 bg-[color:var(--text)] text-[color:var(--white)] text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
            WhatsApp Us
          </span>
        </a>

        <button
          className="theme-floating-action w-14 h-14 flex items-center justify-center transition-all hover:scale-110 active:scale-95 group relative"
          aria-label="Open Chat Messenger"
        >
          <MessageSquare className="w-6 h-6 fill-[color:var(--white)] text-[color:var(--white)]" />
          <span className="absolute right-16 bg-[color:var(--text)] text-[color:var(--white)] text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
            Live Support
          </span>
        </button>

        <a
          href="tel:+911234567890"
          className="theme-floating-action w-14 h-14 flex items-center justify-center transition-all hover:scale-110 active:scale-95 group relative"
          aria-label="Direct Call Center"
        >
          <Phone className="w-5 h-5 fill-[color:var(--white)] text-[color:var(--white)]" />
          <span className="absolute right-16 bg-[color:var(--text)] text-[color:var(--white)] text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
            Call Hotline
          </span>
        </a>
      </div>
    </div>
  );
};

export default App;