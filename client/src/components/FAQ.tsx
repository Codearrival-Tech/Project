import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  // Track the ID of the currently open accordion panel (null means all are collapsed)
  const [openId, setOpenId] = useState<number | null>(1); // Default first item open as seen in mockup

  const faqData: FAQItem[] = [
    {
      id: 1,
      question: 'How do I book an appointment?',
      answer: 'Use the booking form above, or call/WhatsApp us directly. You\'ll get an instant confirmation by SMS and email.'
    },
    {
      id: 2,
      question: 'What are your grooming prices?',
      answer: 'Our pricing varies depending on the package chosen (Basic, Standard, or Luxury Spa) and your pet\'s size. Please scroll up to our pricing table for exact onwards rates.'
    },
    {
      id: 3,
      question: 'Do I need to show vaccination records?',
      answer: 'Yes, for the safety of all pets in our studio, we require up-to-date vaccination records for rabies and basic core annual checkups prior to your grooming session.'
    },
    {
      id: 4,
      question: 'How do you keep pets safe during grooming?',
      answer: 'Our certified groomers are fully trained in gentle handling techniques and pet first aid. We sanitize every station meticulously between sessions and never leave pets unattended.'
    },
    {
      id: 5,
      question: 'What are your working hours?',
      answer: 'We are open every day from 9:00 AM to 7:30 PM. Same-day appointments are available if booked before 3:00 PM.'
    },
    {
      id: 6,
      question: 'What\'s your cancellation policy?',
      answer: 'We understand plans change! You can reschedule or cancel your appointment free of charge up to 4 hours before your scheduled slot via your confirmation text link.'
    }
  ];

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="w-full bg-[#fffcf7] dark:bg-gray-950 py-20 transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* --- Section Headers Ribbon Layout --- */}
        <div className="text-center space-y-3 mb-12">
          <div className="flex items-center justify-center gap-2">
            <span className="w-4 h-0.5 bg-[#f3a061]" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-black text-[#f3a061]">
              FAQ
            </span>
            <span className="w-4 h-0.5 bg-[#f3a061]" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 dark:text-white tracking-tight">
            Good to know
          </h2>
          
          <p className="text-gray-400 dark:text-gray-500 text-sm sm:text-base font-medium">
            Answers to the questions we hear most often.
          </p>
        </div>

        {/* --- Interactive Accordion Rows Grid Layout --- */}
        <div className="space-y-4">
          {faqData.map((item) => {
            const isOpen = openId === item.id;
            
            return (
              <div
                key={item.id}
                className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl sm:rounded-[24px] shadow-sm overflow-hidden transition-all duration-200"
              >
                {/* Trigger Row Head */}
                <button
                  type="button"
                  onClick={() => toggleFaq(item.id)}
                  className="w-full flex items-center justify-between px-6 py-5 sm:py-6 text-left focus:outline-none group"
                >
                  <span className="text-base sm:text-lg font-black text-gray-950 dark:text-white tracking-tight group-hover:text-[#f3a061] transition-colors">
                    {item.question}
                  </span>
                  
                  {/* Rotating Indicator Arrow */}
                  <div className="shrink-0 p-1 rounded-full bg-orange-50/50 dark:bg-gray-800 transition-colors">
                    <ChevronDown 
                      className={`w-4 h-4 text-[#f3a061] stroke-[2.5] transform transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`} 
                    />
                  </div>
                </button>

                {/* Collapsible content wrapper using conditional rendering with height micro-animations */}
                <div
                  className={`transition-all duration-200 ease-in-out ${
                    isOpen ? 'max-h-40 border-t border-gray-50 dark:border-gray-800/50' : 'max-h-0'
                  } overflow-hidden`}
                >
                  <div className="px-6 py-5 sm:py-6 text-sm sm:text-base text-gray-400 dark:text-gray-500 font-medium leading-relaxed">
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