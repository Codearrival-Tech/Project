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
      avatarBg: 'bg-[#f3a061]'
    },
    {
      id: 2,
      author: 'Karthik M.',
      role: 'Pet parent to Simba',
      text: "Booked same-day for my cat's spa treatment, easy online form and quick confirmation. Salon is spotless and the staff clearly love animals.",
      initial: 'K',
      avatarBg: 'bg-[#6ecc8e]'
    },
    {
      id: 3,
      author: 'Sneha P.',
      role: 'Pet parent to Luna',
      text: "Best grooming experience in Kilpauk. Transparent pricing, no surprises, and my husky's coat has never looked better after the spa package.",
      initial: 'S',
      avatarBg: 'bg-[#f4be7a]'
    },
    {
      id: 4,
      author: 'Vijay K.',
      role: 'Pet parent to Rocky',
      text: 'Their tick and flea treatment worked wonders. Very professional team, and they kept me updated throughout. Highly recommend for anything pet care!',
      initial: 'V',
      avatarBg: 'bg-gray-800'
    }
  ];

  return (
    <section id="reviews" className="w-full bg-[#1e1e1e] py-20 text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header Content Structure --- */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="flex items-center justify-center gap-2">
            <span className="w-4 h-0.5 bg-[#f3a061]" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-black text-[#f3a061]">
              Testimonials
            </span>
            <span className="w-4 h-0.5 bg-[#f3a061]" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            Loved by pet parents across Chennai
          </h2>
          
          <p className="text-gray-400 text-base sm:text-lg font-normal">
            Real reviews from real families who trust us with their pets.
          </p>
        </div>

        {/* --- Cards Layout Container (With touch swipe horizontal scrolling for mobile) --- */}
        <div className="flex overflow-x-auto pb-8 gap-6 scrollbar-none snap-x snap-mandatory md:grid md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 md:overflow-x-visible md:pb-0">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="min-w-[290px] sm:min-w-[340px] md:min-w-0 bg-white text-gray-900 rounded-[32px] p-6 sm:p-8 flex flex-col justify-between shadow-xl snap-center transition-all duration-300 transform hover:-translate-y-1"
            >
              <div>
                {/* Star Ratings & Badge Row */}
                <div className="flex items-center justify-between gap-2 mb-6">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-gray-900 stroke-gray-900" />
                    ))}
                  </div>
                  
                  {/* Verified Badge */}
                  <span className="bg-emerald-50 text-emerald-600 font-bold text-[11px] px-2.5 py-1 rounded-full border border-emerald-100/50">
                    Verified • Google
                  </span>
                </div>

                {/* Main Testimonial Text */}
                <p className="text-gray-600 font-normal text-[15px] leading-relaxed mb-8">
                  "{review.text}"
                </p>
              </div>

              {/* Author Info Area */}
              <div className="flex items-center gap-3.5 pt-2">
                <div className={`${review.avatarBg} w-11 h-11 rounded-full flex items-center justify-center text-white text-sm font-black shadow-sm`}>
                  {review.initial}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-[15px] tracking-tight">
                    {review.author}
                  </h3>
                  <p className="text-xs text-gray-400 font-medium">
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