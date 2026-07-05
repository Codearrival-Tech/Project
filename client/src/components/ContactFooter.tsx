import React from 'react';
import { Phone, MessageSquare, Mail, Clock, MessageCircle } from 'lucide-react';

interface ContactCard {
  id: number;
  title: string;
  value: string;
  href: string;
  icon: React.ReactNode;
}

export const ContactFooter: React.FC = () => {
  const contactCards: ContactCard[] = [
    {
      id: 1,
      title: 'Phone',
      value: '+91 44 0000 0000',
      href: 'tel:+914400000000',
      icon: <Phone className="w-5 h-5 text-[#f3a061]" />
    },
    {
      id: 2,
      title: 'WhatsApp',
      value: '+91 98765 43210',
      href: 'https://wa.me/919876543210',
      icon: <MessageSquare className="w-5 h-5 text-[#f3a061]" />
    },
    {
      id: 3,
      title: 'Email',
      value: 'hello@sgdpetpark.in',
      href: 'mailto:hello@sgdpetpark.in',
      icon: <Mail className="w-5 h-5 text-[#f3a061]" />
    },
    {
      id: 4,
      title: 'Working Hours',
      value: 'Mon–Sun, 9 AM – 8 PM',
      href: '#',
      icon: <Clock className="w-5 h-5 text-[#f3a061]" />
    }
  ];

  return (
    <footer className="w-full bg-[#1e1e1e] text-white transition-colors duration-200">
      
      {/* --- UPPER SECTION: Contact Channels --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 text-center">
        
        {/* Title Group */}
        <div className="space-y-3 mb-12">
          <div className="flex items-center justify-center gap-2">
            <span className="w-4 h-0.5 bg-[#f3a061]" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-black text-[#f3a061]">
              Contact
            </span>
            <span className="w-4 h-0.5 bg-[#f3a061]" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            We'd love to hear from you
          </h2>
          
          <p className="text-gray-400 text-sm sm:text-base font-medium">
            Reach out any way that's easiest — we usually reply within minutes.
          </p>
        </div>

        {/* 4-Column Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto text-left">
          {contactCards.map((card) => {
            const IsLink = card.href !== '#';
            const CardTag = IsLink ? 'a' : 'div';
            
            return (
              <CardTag
                key={card.id}
                href={IsLink ? card.href : undefined}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`bg-[#2a2a2a] p-6 rounded-[24px] border border-gray-800/60 block transition-all ${
                  IsLink ? 'hover:bg-[#323232] hover:border-gray-700' : ''
                }`}
              >
                {/* Icon Container box */}
                <div className="w-10 h-10 rounded-xl bg-orange-50/5 flex items-center justify-center mb-5">
                  {card.icon}
                </div>
                
                <h3 className="text-base font-black text-white tracking-tight mb-1">
                  {card.title}
                </h3>
                <p className="text-sm font-semibold text-gray-400 tracking-wide">
                  {card.value}
                </p>
              </CardTag>
            );
          })}
        </div>

        {/* Rounded Social Media Icon Rings */}
        <div className="flex items-center justify-center gap-3 mt-12">
          <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:text-[#f3a061] hover:border-gray-700 transition-colors">
            <MessageCircle className="w-4 h-4" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:text-[#f3a061] hover:border-gray-700 transition-colors">
            <MessageSquare className="w-4 h-4" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:text-[#f3a061] hover:border-gray-700 transition-colors">
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>

      </div>

      {/* Line Splitter separator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full h-[1px] bg-gray-800/70" />
      </div>

      {/* --- LOWER SECTION: Multi-Column Sitemap Footer --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 items-start">
          
          {/* Column 1: Brand Info Block (Takes up 2 grid slots width) */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center gap-2">
              <div className="bg-[#f3a061] p-2 rounded-xl flex items-center justify-center text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1V5a2 2 0 00-2-2H6a2 2 0 00-2 2v2m16 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V9m16 0h-2M4 7l2 1M4 7v2m0 0h2m12 2a3 3 0 11-6 0M4 11h2" />
                </svg>
              </div>
              <span className="font-bold text-white text-xl tracking-wide">
                SGD Pet Park
              </span>
            </div>
            <p className="text-gray-400 text-sm max-w-xs font-semibold leading-relaxed">
              Premium pet grooming and wellness in Kilpauk Garden, Chennai.
            </p>
          </div>

          {/* Column 2: Services links mapping */}
          <div className="space-y-3">
            <h4 className="text-sm font-black text-white tracking-wide uppercase">Services</h4>
            <ul className="space-y-2 text-sm font-semibold text-gray-400">
              <li><a href="#services" className="hover:text-white transition-colors">Bath & Blow Dry</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Hair Styling</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Spa Therapy</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-black text-white tracking-wide uppercase">Quick Links</h4>
            <ul className="space-y-2 text-sm font-semibold text-gray-400">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Column 4: Legal & Policy documentation items */}
          <div className="space-y-3">
            <h4 className="text-sm font-black text-white tracking-wide uppercase">Policies</h4>
            <ul className="space-y-2 text-sm font-semibold text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cancellation Policy</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Horizontal Split Copyright line info section */}
        <div className="mt-16 pt-8 border-t border-gray-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-gray-500 tracking-wide">
          <p>© 2026 SGD Pet Park. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Designed with care in Chennai <span className="text-emerald-500 text-sm">🐾</span>
          </p>
        </div>

      </div>

    </footer>
  );
};