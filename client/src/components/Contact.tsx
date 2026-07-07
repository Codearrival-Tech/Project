import React from 'react';

export const Contact: React.FC = () => {
  const directionsUrl = 'https://maps.google.com/?q=12+Poonamallee+High+Road,+Kilpauk+Garden,+Chennai,+Tamil+Nadu+600010';

  return (
    <section id="contact" className="w-full bg-[color:var(--bg)] py-20 transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 w-full lg:order-1">
            <div className="theme-card-soft relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-[40px] border border-[color:var(--border)] p-6 shadow-sm sm:aspect-[16/11]">
              <div className="select-none text-6xl drop-shadow-sm sm:text-7xl">🧡</div>
              <div className="absolute bottom-6 left-0 w-full text-center">
                <span className="text-xs font-bold tracking-wide text-[color:var(--muted)]">Google Maps — Kilpauk Garden, Chennai</span>
              </div>
            </div>
          </div>

          <div className="order-1 space-y-6 lg:order-2">
            <div className="flex items-center gap-2">
              <span className="h-0.5 w-4 bg-[color:var(--primary)]" />
              <span className="text-[11px] font-black uppercase tracking-[0.25em] text-[color:var(--primary)]">Find Us</span>
            </div>

            <h2 className="text-3xl font-black tracking-tight text-[color:var(--text)] sm:text-4xl lg:text-5xl">
              Kilpauk Garden, Chennai
            </h2>

            <p className="max-w-md text-sm font-medium leading-relaxed text-[color:var(--muted)] sm:text-base">
              12 Poonamallee High Road, Kilpauk Garden, Chennai, Tamil Nadu 600010
            </p>

            <div className="my-2 h-[1px] w-full bg-[color:var(--border)]" />

            <div className="max-w-md space-y-4">
              <div className="flex items-center justify-between text-sm sm:text-base">
                <span className="font-bold text-[color:var(--text)]">Monday – Friday</span>
                <span className="font-semibold text-[color:var(--text-light)]">9:00 AM – 8:00 PM</span>
              </div>

              <div className="flex items-center justify-between text-sm sm:text-base">
                <span className="font-bold text-[color:var(--text)]">Saturday – Sunday</span>
                <span className="font-semibold text-[color:var(--text-light)]">9:00 AM – 9:00 PM</span>
              </div>
            </div>

            <div className="pt-4">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-button inline-block w-full px-8 py-3.5 text-center text-sm font-black tracking-wide sm:w-auto sm:text-base"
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