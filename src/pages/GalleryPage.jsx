import { useState } from 'react';

const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Maharani Bridal Polki Suite',
    category: 'Bridal',
    image:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    title: '22K Sovereign Gold Collar',
    category: 'Gold & Diamond',
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    title: 'Celeste Solitaire Brilliance',
    category: 'Gold & Diamond',
    image:
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    title: 'Temple Lakshmi Heritage Haram',
    category: 'Traditional',
    image:
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 5,
    title: 'Solstice Sculpted Gold Bangles',
    category: 'Gold & Diamond',
    image:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 6,
    title: 'Royal Filigree Drop Earrings',
    category: 'Bridal',
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 7,
    title: 'Nova Baguette Eternity Stack',
    category: 'Gold & Diamond',
    image:
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 8,
    title: 'Artisanal Hammered Gold Cuff',
    category: 'Traditional',
    image:
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80',
  },
];

const FILTERS = ['All', 'Bridal', 'Gold & Diamond', 'Traditional'];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <div className="pb-20">
      <section className="bg-[#352B24] py-16 text-center text-[#FFFDF5]">
        <div className="mx-auto max-w-3xl px-4">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
            Visual Lookbook
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Jewellery Gallery
          </h1>
          <p className="mt-3 text-sm text-[#FAF8F2]/80 sm:text-base">
            A curated showcase of bridal ensembles, heritage gold, and radiant diamonds.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-2.5">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                activeFilter === filter
                  ? 'bg-[#352B24] text-[#D4AF37]'
                  : 'border border-[#D4AF37]/25 bg-[#FFFDF5] text-[#352B24] hover:border-[#D4AF37]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#352B24]"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#352B24]/90 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 translate-y-2 p-5 text-[#FFFDF5] transition-transform duration-300 group-hover:translate-y-0">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#D4AF37]">
                  {item.category}
                </span>
                <h3 className="mt-1 font-serif text-xl font-semibold">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
