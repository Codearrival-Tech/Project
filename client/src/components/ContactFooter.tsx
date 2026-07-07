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
    { id: 1, title: 'Phone', value: '+91 44 0000 0000', href: 'tel:+914400000000', icon: <Phone className="h-5 w-5 text-[color:var(--primary)]" /> },
    { id: 2, title: 'WhatsApp', value: '+91 98765 43210', href: 'https://wa.me/919876543210', icon: <MessageSquare className="h-5 w-5 text-[color:var(--primary)]" /> },
    { id: 3, title: 'Email', value: 'hello@sgdpetpark.in', href: 'mailto:hello@sgdpetpark.in', icon: <Mail className="h-5 w-5 text-[color:var(--primary)]" /> },
    { id: 4, title: 'Working Hours', value: 'Mon–Sun, 9 AM – 8 PM', href: '#', icon: <Clock className="h-5 w-5 text-[color:var(--primary)]" /> }
  ];

  return (
    <footer className="w-full bg-[color:var(--text)] text-[color:var(--white)] transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-20 text-center sm:px-6 lg:px-8">
        <div className="mb-12 space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="h-0.5 w-4 bg-[color:var(--primary)]" />
            <span className="text-[11px] font-black uppercase tracking-[0.25em] text-[color:var(--primary)]">Contact</span>
            <span className="h-0.5 w-4 bg-[color:var(--primary)]" />
          </div>

          <h2 className="text-3xl font-black leading-tight tracking-tight text-[color:var(--white)] sm:text-4xl lg:text-5xl">
            We'd love to hear from you
          </h2>

          <p className="text-sm font-medium text-[color:var(--muted)] sm:text-base">
            Reach out any way that's easiest — we usually reply within minutes.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((card) => {
            const isLink = card.href !== '#';
            const CardTag = isLink ? 'a' : 'div';

            return (
              <CardTag
                key={card.id}
                href={isLink ? card.href : undefined}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`block rounded-[24px] border border-[color:var(--border)] bg-[color:var(--surface)] p-6 transition-all ${isLink ? 'hover:border-[color:var(--primary)] hover:bg-[color:var(--section)]' : ''}`}
              >
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--primary-soft)]">
                  {card.icon}
                </div>

                <h3 className="mb-1 text-base font-black tracking-tight text-[color:var(--text)]">{card.title}</h3>
                <p className="text-sm font-semibold tracking-wide text-[color:var(--text-light)]">{card.value}</p>
              </CardTag>
            );
          })}
        </div>

        <div className="mt-12 flex items-center justify-center gap-3">
          <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--border)] text-[color:var(--muted)] transition-colors hover:border-[color:var(--primary)] hover:text-[color:var(--primary)]">
            <MessageCircle className="h-4 w-4" />
          </a>
          <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--border)] text-[color:var(--muted)] transition-colors hover:border-[color:var(--primary)] hover:text-[color:var(--primary)]">
            <MessageSquare className="h-4 w-4" />
          </a>
          <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--border)] text-[color:var(--muted)] transition-colors hover:border-[color:var(--primary)] hover:text-[color:var(--primary)]">
            <MessageCircle className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-[1px] w-full bg-[color:var(--border)]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center rounded-xl bg-[color:var(--primary)] p-2 text-[color:var(--white)]">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1V5a2 2 0 00-2-2H6a2 2 0 00-2 2v2m16 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V9m16 0h-2M4 7l2 1M4 7v2m0 0h2m12 2a3 3 0 11-6 0M4 11h2" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-wide text-[color:var(--white)]">SGD Pet Park</span>
            </div>
            <p className="max-w-xs text-sm font-semibold leading-relaxed text-[color:var(--muted)]">
              Premium pet grooming and wellness in Kilpauk Garden, Chennai.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-black uppercase tracking-wide text-[color:var(--white)]">Services</h4>
            <ul className="space-y-2 text-sm font-semibold text-[color:var(--muted)]">
              <li><a href="#services" className="transition-colors hover:text-[color:var(--white)]">Bath & Blow Dry</a></li>
              <li><a href="#services" className="transition-colors hover:text-[color:var(--white)]">Hair Styling</a></li>
              <li><a href="#services" className="transition-colors hover:text-[color:var(--white)]">Spa Therapy</a></li>
              <li><a href="#pricing" className="transition-colors hover:text-[color:var(--white)]">Pricing</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-black uppercase tracking-wide text-[color:var(--white)]">Quick Links</h4>
            <ul className="space-y-2 text-sm font-semibold text-[color:var(--muted)]">
              <li><a href="#home" className="transition-colors hover:text-[color:var(--white)]">Home</a></li>
              <li><a href="#gallery" className="transition-colors hover:text-[color:var(--white)]">Gallery</a></li>
              <li><a href="#reviews" className="transition-colors hover:text-[color:var(--white)]">Reviews</a></li>
              <li><a href="#faq" className="transition-colors hover:text-[color:var(--white)]">FAQ</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-black uppercase tracking-wide text-[color:var(--white)]">Policies</h4>
            <ul className="space-y-2 text-sm font-semibold text-[color:var(--muted)]">
              <li><a href="#" className="transition-colors hover:text-[color:var(--white)]">Privacy Policy</a></li>
              <li><a href="#" className="transition-colors hover:text-[color:var(--white)]">Terms of Service</a></li>
              <li><a href="#" className="transition-colors hover:text-[color:var(--white)]">Cancellation Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[color:var(--border)] pt-8 text-xs font-bold tracking-wide text-[color:var(--muted)] sm:flex-row">
          <p>© 2026 SGD Pet Park. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Designed with care in Chennai <span className="text-sm text-[color:var(--success)]">🐾</span>
          </p>
        </div>
      </div>
    </footer>
  );
};