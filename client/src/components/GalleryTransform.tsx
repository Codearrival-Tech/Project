import React, { useState } from 'react';

type FilterCategory = 'All' | 'Dogs' | 'Cats' | 'Spa' | 'Salon';

interface BentoCard {
  id: number;
  category: Exclude<FilterCategory, 'All'>;
  cardBg: string;
  circleBg: string;
  aspectClass: string; // Controls individual card heights for the staggered shape
}

export const GalleryTransform: React.FC = () => {
  // 1. Active Category Filter State
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');

  // 2. Exact Shape Layout Mapping (Ordered Column-by-Column for Masonry Flow)
  const galleryItems: BentoCard[] = [
    // Column 1 Shapes
    { id: 1, category: 'Dogs',  cardBg: 'bg-[#fee4c9] dark:bg-amber-950/20', circleBg: 'bg-[#fb9e57]', aspectClass: 'aspect-[4/3]' },
    { id: 2, category: 'Salon', cardBg: 'bg-[#f4ebd9] dark:bg-yellow-950/20', circleBg: 'bg-[#dfceb3]', aspectClass: 'aspect-square' },
    { id: 3, category: 'Spa',   cardBg: 'bg-[#e5f8ed] dark:bg-emerald-950/20', circleBg: 'bg-[#73ca94]', aspectClass: 'aspect-[4/3]' },

    // Column 2 Shapes
    { id: 4, category: 'Dogs',  cardBg: 'bg-[#fbece0] dark:bg-orange-950/20', circleBg: 'bg-[#fcb880]', aspectClass: 'aspect-square' },
    { id: 5, category: 'Cats',  cardBg: 'bg-[#fff5ee] dark:bg-orange-950/10', circleBg: 'bg-[#fca265]', aspectClass: 'aspect-[4/5]' }, // Tall center-left
    { id: 6, category: 'Cats',  cardBg: 'bg-[#fbece0] dark:bg-orange-950/20', circleBg: 'bg-[#fcb880]', aspectClass: 'aspect-square' },

    // Column 3 Shapes
    { id: 7, category: 'Spa',   cardBg: 'bg-[#e5f8ed] dark:bg-emerald-950/20', circleBg: 'bg-[#73ca94]', aspectClass: 'aspect-[4/3]' },
    { id: 8, category: 'Dogs',  cardBg: 'bg-[#fee4c9] dark:bg-amber-950/20', circleBg: 'bg-[#fba262]', aspectClass: 'aspect-square' },
    { id: 9, category: 'Salon', cardBg: 'bg-[#f4ebd9] dark:bg-yellow-950/20', circleBg: 'bg-[#dfceb3]', aspectClass: 'aspect-[4/3]' },

    // Column 4 Shapes
    { id: 10, category: 'Salon', cardBg: 'bg-[#f4ebd9] dark:bg-yellow-950/20', circleBg: 'bg-[#dfceb3]', aspectClass: 'aspect-[4/5]' }, // Tall right
    { id: 11, category: 'Spa',   cardBg: 'bg-[#e5f8ed] dark:bg-emerald-950/20', circleBg: 'bg-[#73ca94]', aspectClass: 'aspect-[4/3]' },
    { id: 12, category: 'Dogs',  cardBg: 'bg-[#fee4c9] dark:bg-amber-950/20', circleBg: 'bg-[#fb9e57]', aspectClass: 'aspect-[4/3]' },
  ];

  const categories: FilterCategory[] = ['All', 'Dogs', 'Cats', 'Spa', 'Salon'];

  // 3. Category Filter Logic
  const filteredItems = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="w-full bg-[#fffcf7] dark:bg-gray-950 py-16 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header Section --- */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-2">
            <span className="w-4 h-0.5 bg-[#f3a061]" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-black text-[#f3a061]">
              Transformations
            </span>
            <span className="w-4 h-0.5 bg-[#f3a061]" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 dark:text-white tracking-tight">
            Before & after
          </h2>
          
          <p className="text-gray-400 dark:text-gray-500 text-sm sm:text-base font-medium max-w-md mx-auto">
            A glimpse of the happy, fluffy results our groomers deliver every day.
          </p>
        </div>

        {/* --- Filter Navigation Tabs --- */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2 rounded-full font-bold text-sm tracking-wide transition-all ${
                activeFilter === category
                  ? 'bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 shadow-sm'
                  : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-100 dark:border-gray-800 hover:bg-gray-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* --- Exact Shape Masonry Bento Grid Layout --- */}
        <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6 [column-fill:_balance]">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`break-inside-avoid w-full ${item.cardBg} ${item.aspectClass} rounded-[32px] relative flex items-center justify-center overflow-hidden transition-all duration-300 transform hover:scale-[1.02] hover:shadow-md p-6 animate-in fade-in-40 zoom-in-95 duration-200`}
            >
              {/* Perfectly Proportioned Centered Circle */}
              <div 
                className={`${item.circleBg} w-[54%] aspect-square rounded-full shadow-inner opacity-90 transition-transform duration-300 hover:scale-105`} 
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};