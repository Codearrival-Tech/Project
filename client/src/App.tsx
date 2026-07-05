import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MessageCircle, MessageSquare, Phone } from 'lucide-react';
import {Services} from './components/Services';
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
    <div className="min-h-screen bg-[#fffcf7] dark:bg-gray-950 text-gray-800 dark:text-gray-100 antialiased font-sans transition-colors duration-200">
      
      {/* Full Width Top Responsive Floating Navigation Hub */}
      <Navbar />

      {/* Main Core Full Width Interactive Area Showcase */}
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
      

      {/* Floating Action Trigger Hub (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3.5 items-center">
        
        {/* 1. Live WhatsApp Trigger Bubble */}
        <a 
          href="https://wa.me/911234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full flex items-center justify-center shadow-xl transition-all hover:scale-110 active:scale-95 group relative"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
          
          {/* Tooltip text showing on hover */}
          <span className="absolute right-16 bg-gray-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
            WhatsApp Us
          </span>
        </a>

        {/* 2. Chat Support Message Box Indicator */}
        <button 
          className="w-14 h-14 bg-[#50CD89] hover:bg-[#46b478] text-white rounded-full flex items-center justify-center shadow-xl transition-all hover:scale-110 active:scale-95 group relative"
          aria-label="Open Chat Messenger"
        >
          <MessageSquare className="w-6 h-6 fill-white text-[#50CD89]" />
          
          <span className="absolute right-16 bg-gray-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
            Live Support
          </span>
        </button>

        {/* 3. Telephone Call Trigger Dial Float */}
        <a 
          href="tel:+911234567890" 
          className="w-14 h-14 bg-[#f3a061] hover:bg-[#e28f52] text-white rounded-full flex items-center justify-center shadow-xl transition-all hover:scale-110 active:scale-95 group relative"
          aria-label="Direct Call Center"
        >
          <Phone className="w-5 h-5 fill-white text-[#f3a061]" />
          
          <span className="absolute right-16 bg-gray-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
            Call Hotline
          </span>
        </a>
      </div>

    </div>
  );
};

export default App;