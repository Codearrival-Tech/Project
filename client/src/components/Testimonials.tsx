import React from 'react';
import { Star } from 'lucide-react';

interface ReviewItem {
  id: number;
  author: string;
  role: string;
  text: string;
  initial: string;
  avatarBg: string;
}

export const Testimonials: React.FC = () => {
  const reviews: ReviewItem[] = [
    {
      id: 1,
      author: 'Ananya R.',
      role: 'Pet parent to Bruno',
      text: 'SGD Pet Park has been amazing with my Golden Retriever, Bruno. The groomers are gentle and patient — he actually looks forward to his visits now.',
      initial: 'A',
      avatarBg: 'bg-[color:var(--primary)]'
    },
    {
      id: 2,
      author: 'Karthik M.',
      role: 'Pet parent to Simba',
      text: "Booked same-day for my cat's spa treatment, easy online form and quick confirmation. Salon is spotless and the staff clearly love animals.",
      initial: 'K',
      avatarBg: 'bg-[color:var(--success)]'
    },
    {
      id: 3,
      author: 'Sneha P.',
      role: 'Pet parent to Luna',
      text: "Best grooming experience in Kilpauk. Transparent pricing, no surprises, and my husky's coat has never looked better after the spa package.",
      initial: 'S',
      avatarBg: 'bg-[color:var(--warning)]'
    },
    {
      id: 4,
      author: 'Vijay K.',
      role: 'Pet parent to Rocky',
      text: 'Their tick and flea treatment worked wonders. Very professional team, and they kept me updated throughout. Highly recommend for anything pet care!',
      initial: 'V',
      avatarBg: 'bg-[color:var(--text)]'
    }
  ];

  return (
    <section id="reviews" className="w-full bg-[color:var(--review-section-bg)] py-20 text-[color:var(--review-section-text)] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header Content Structure --- */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="flex items-center justify-center gap-2">
            <span className="w-4 h-0.5 bg-[color:var(--primary)]" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-black text-[color:var(--primary)]">
              Testimonials
            </span>
            <span className="w-4 h-0.5 bg-[color:var(--primary)]" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[color:var(--review-section-text)] leading-tight">
            Loved by pet parents across Chennai
          </h2>
          
          <p className="text-[color:var(--review-card-muted)] text-base sm:text-lg font-normal">
            Real reviews from real families who trust us with their pets.
          </p>
        </div>

        {/* --- Cards Layout Container (With touch swipe horizontal scrolling for mobile) --- */}
        <div className="flex overflow-x-auto pb-8 gap-6 scrollbar-none snap-x snap-mandatory md:grid md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 md:overflow-x-visible md:pb-0">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="min-w-[290px] sm:min-w-[340px] md:min-w-0 rounded-[32px] bg-[color:var(--review-card-bg)] p-6 sm:p-8 flex flex-col justify-between text-[color:var(--review-card-text)] shadow-xl snap-center transition-all duration-300 transform hover:-translate-y-1"
            >
              <div>
                {/* Star Ratings & Badge Row */}
                <div className="flex items-center justify-between gap-2 mb-6">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[color:var(--review-card-text)] stroke-[color:var(--review-card-text)]" />
                    ))}
                  </div>
                  
                  {/* Verified Badge */}
                  <span className="rounded-full border border-[color:var(--border)] bg-[color:var(--review-badge-bg)] px-2.5 py-1 text-[11px] font-bold text-[color:var(--review-badge-text)]">
                    Verified • Google
                  </span>
                </div>

                {/* Main Testimonial Text */}
                <p className="mb-8 text-[15px] font-normal leading-relaxed text-[color:var(--review-card-muted)]">
                  "{review.text}"
                </p>
              </div>

              {/* Author Info Area */}
              <div className="flex items-center gap-3.5 pt-2">
                <div className={`${review.avatarBg} flex h-11 w-11 items-center justify-center rounded-full text-sm font-black text-[color:var(--white)] shadow-sm`}>
                  {review.initial}
                </div>
                <div>
                  <h3 className="text-[15px] font-bold tracking-tight text-[color:var(--review-card-text)]">
                    {review.author}
                  </h3>
                  <p className="text-xs font-medium text-[color:var(--review-card-muted)]">
                    {review.role}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};