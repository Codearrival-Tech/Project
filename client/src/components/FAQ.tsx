import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const faqData: FAQItem[] = [
    { id: 1, question: 'How do I book an appointment?', answer: 'Use the booking form above, or call/WhatsApp us directly. You\'ll get an instant confirmation by SMS and email.' },
    { id: 2, question: 'What are your grooming prices?', answer: 'Our pricing varies depending on the package chosen (Basic, Standard, or Luxury Spa) and your pet\'s size. Please scroll up to our pricing table for exact onwards rates.' },
    { id: 3, question: 'Do I need to show vaccination records?', answer: 'Yes, for the safety of all pets in our studio, we require up-to-date vaccination records for rabies and basic core annual checkups prior to your grooming session.' },
    { id: 4, question: 'How do you keep pets safe during grooming?', answer: 'Our certified groomers are fully trained in gentle handling techniques and pet first aid. We sanitize every station meticulously between sessions and never leave pets unattended.' },
    { id: 5, question: 'What are your working hours?', answer: 'We are open every day from 9:00 AM to 7:30 PM. Same-day appointments are available if booked before 3:00 PM.' },
    { id: 6, question: 'What\'s your cancellation policy?', answer: 'We understand plans change! You can reschedule or cancel your appointment free of charge up to 4 hours before your scheduled slot via your confirmation text link.' }
  ];

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="w-full bg-[color:var(--bg)] py-20 transition-colors duration-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-12 space-y-3 text-center">
          <div className="flex items-center justify-center gap-2">
            <span className="h-0.5 w-4 bg-[color:var(--primary)]" />
            <span className="text-[11px] font-black uppercase tracking-[0.25em] text-[color:var(--primary)]">FAQ</span>
            <span className="h-0.5 w-4 bg-[color:var(--primary)]" />
          </div>

          <h2 className="text-3xl font-black tracking-tight text-[color:var(--text)] sm:text-4xl lg:text-5xl">Good to know</h2>
          <p className="text-sm font-medium text-[color:var(--muted)] sm:text-base">Answers to the questions we hear most often.</p>
        </div>

        <div className="space-y-4">
          {faqData.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div key={item.id} className="theme-card-soft overflow-hidden rounded-2xl transition-all duration-200 sm:rounded-[24px]">
                <button
                  type="button"
                  onClick={() => toggleFaq(item.id)}
                  className="group flex w-full items-center justify-between px-6 py-5 text-left focus:outline-none sm:py-6"
                >
                  <span className="text-base font-black tracking-tight text-[color:var(--text)] transition-colors group-hover:text-[color:var(--primary)] sm:text-lg">
                    {item.question}
                  </span>

                  <div className="shrink-0 rounded-full bg-[color:var(--primary-soft)] p-1 transition-colors">
                    <ChevronDown className={`h-4 w-4 stroke-[2.5] text-[color:var(--primary)] transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
                  </div>
                </button>

                <div className={`overflow-hidden transition-all duration-200 ease-in-out ${isOpen ? 'max-h-40 border-t border-[color:var(--border)]' : 'max-h-0'}`}>
                  <div className="px-6 py-5 text-sm font-medium leading-relaxed text-[color:var(--muted)] sm:py-6 sm:text-base">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};