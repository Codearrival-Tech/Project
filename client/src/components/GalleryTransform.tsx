import React, { useState } from 'react';

type FilterCategory = 'All' | 'Dogs' | 'Cats' | 'Spa' | 'Salon';

interface BentoCard {
  id: number;
  category: Exclude<FilterCategory, 'All'>;
  cardClass: string;
  circleClass: string;
  aspectClass: string;
}

export const GalleryTransform: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');

  const galleryItems: BentoCard[] = [
    { id: 1, category: 'Dogs', cardClass: 'theme-gallery-dogs', circleClass: 'theme-gallery-circle-dogs', aspectClass: 'aspect-[4/3]' },
    { id: 2, category: 'Salon', cardClass: 'theme-gallery-salon', circleClass: 'theme-gallery-circle-salon', aspectClass: 'aspect-square' },
    { id: 3, category: 'Spa', cardClass: 'theme-gallery-spa', circleClass: 'theme-gallery-circle-spa', aspectClass: 'aspect-[4/3]' },
    { id: 4, category: 'Dogs', cardClass: 'theme-gallery-dogs', circleClass: 'theme-gallery-circle-dogs', aspectClass: 'aspect-square' },
    { id: 5, category: 'Cats', cardClass: 'theme-gallery-cats', circleClass: 'theme-gallery-circle-cats', aspectClass: 'aspect-[4/5]' },
    { id: 6, category: 'Cats', cardClass: 'theme-gallery-cats', circleClass: 'theme-gallery-circle-cats', aspectClass: 'aspect-square' },
    { id: 7, category: 'Spa', cardClass: 'theme-gallery-spa', circleClass: 'theme-gallery-circle-spa', aspectClass: 'aspect-[4/3]' },
    { id: 8, category: 'Dogs', cardClass: 'theme-gallery-dogs', circleClass: 'theme-gallery-circle-dogs', aspectClass: 'aspect-square' },
    { id: 9, category: 'Salon', cardClass: 'theme-gallery-salon', circleClass: 'theme-gallery-circle-salon', aspectClass: 'aspect-[4/3]' },
    { id: 10, category: 'Salon', cardClass: 'theme-gallery-salon', circleClass: 'theme-gallery-circle-salon', aspectClass: 'aspect-[4/5]' },
    { id: 11, category: 'Spa', cardClass: 'theme-gallery-spa', circleClass: 'theme-gallery-circle-spa', aspectClass: 'aspect-[4/3]' },
    { id: 12, category: 'Dogs', cardClass: 'theme-gallery-dogs', circleClass: 'theme-gallery-circle-dogs', aspectClass: 'aspect-[4/3]' }
  ];

  const categories: FilterCategory[] = ['All', 'Dogs', 'Cats', 'Spa', 'Salon'];

  const filteredItems = activeFilter === 'All' ? galleryItems : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <section id="gallery" className="w-full bg-[color:var(--bg)] py-16 transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl space-y-3 text-center">
          <div className="inline-flex items-center gap-2">
            <span className="h-0.5 w-4 bg-[color:var(--primary)]" />
            <span className="text-[11px] font-black uppercase tracking-[0.25em] text-[color:var(--primary)]">Transformations</span>
            <span className="h-0.5 w-4 bg-[color:var(--primary)]" />
          </div>

          <h2 className="text-3xl font-black tracking-tight text-[color:var(--text)] sm:text-4xl lg:text-5xl">Before & after</h2>
          <p className="mx-auto max-w-md text-sm font-medium text-[color:var(--muted)] sm:text-base">
            A glimpse of the happy, fluffy results our groomers deliver every day.
          </p>
        </div>

        <div className="mb-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`rounded-full px-5 py-2 text-sm font-bold tracking-wide transition-all ${
                activeFilter === category
                  ? 'bg-[color:var(--text)] text-[color:var(--white)] shadow-sm'
                  : 'border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-light)] hover:bg-[color:var(--section)]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-4 [column-fill:_balance]">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`break-inside-avoid relative flex w-full items-center justify-center overflow-hidden rounded-[32px] p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-md ${item.cardClass} ${item.aspectClass}`}
            >
              <div className={`aspect-square w-[54%] rounded-full opacity-90 shadow-inner transition-transform duration-300 hover:scale-105 ${item.circleClass}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};