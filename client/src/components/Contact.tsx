import React from 'react';

export const Contact: React.FC = () => {
  // Safe Google Maps deep-link navigation destination string
  const directionsUrl = "https://maps.google.com/?q=12+Poonamallee+High+Road,+Kilpauk+Garden,+Chennai,+Tamil+Nadu+600010";

  return (
    <section id="contact" className="w-full bg-[#fffcf7] dark:bg-gray-950 py-20 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Interactive Map Placeholder/Frame */}
          <div className="w-full order-2 lg:order-1">
            <div className="w-full aspect-[4/3] sm:aspect-[16/11] bg-[#fee6d3] dark:bg-orange-950/20 rounded-[40px] relative flex flex-col items-center justify-center p-6 overflow-hidden shadow-sm border border-orange-100/30 dark:border-gray-800">
              
              {/* Center Map Heart Pin Icon Anchor */}
              <div className="text-6xl sm:text-7xl animate-pulse filter drop-shadow-sm transform select-none">
                🧡
              </div>

              {/* Sub-label Map Info Overlay Strip */}
              <div className="absolute bottom-6 left-0 w-full text-center">
                <span className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-wide">
                  Google Maps — Kilpauk Garden, Chennai
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Branch Meta Address Info & Operational Shifts Matrix */}
          <div className="space-y-6 order-1 lg:order-2">
            
            {/* Subsection Categorization Mini Ribbon Label */}
            <div className="flex items-center gap-2">
              <span className="w-4 h-0.5 bg-[#f3a061]" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-black text-[#f3a061]">
                Find Us
              </span>
            </div>

            {/* Core Address Area Title Head */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-gray-950 dark:text-white">
              Kilpauk Garden, Chennai
            </h2>

            {/* Explicit Micro Copy Segment */}
            <p className="text-gray-400 dark:text-gray-500 text-sm sm:text-base font-medium max-w-md leading-relaxed">
              12 Poonamallee High Road, Kilpauk Garden, Chennai, Tamil Nadu 600010
            </p>

            {/* Divider Splitting Row Lines */}
            <div className="w-full h-[1px] bg-gray-100 dark:bg-gray-800 my-2" />

            {/* Store Hours Listing Block */}
            <div className="space-y-4 max-w-md">
              <div className="flex items-center justify-between text-sm sm:text-base">
                <span className="font-bold text-gray-700 dark:text-gray-300">Monday – Friday</span>
                <span className="font-semibold text-gray-500 dark:text-gray-400">9:00 AM – 8:00 PM</span>
              </div>
              
              <div className="flex items-center justify-between text-sm sm:text-base">
                <span className="font-bold text-gray-700 dark:text-gray-300">Saturday – Sunday</span>
                <span className="font-semibold text-gray-500 dark:text-gray-400">9:00 AM – 9:00 PM</span>
              </div>
            </div>

            {/* Navigation Navigation Button Trigger */}
            <div className="pt-4">
              <a 
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full sm:w-auto text-center bg-[#f3a061] hover:bg-[#e28f52] text-white font-black py-3.5 px-8 rounded-2xl shadow-lg shadow-orange-100 dark:shadow-none transition-all transform active:scale-[0.98] text-sm sm:text-base tracking-wide"
              >
                Get Directions
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};