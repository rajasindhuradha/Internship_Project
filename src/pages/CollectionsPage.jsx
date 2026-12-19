import { useState } from 'react';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';

const COLLECTION_SECTIONS = [
  {
    key: 'Gold',
    title: 'Gold Jewellery',
    description: 'Luminous 18K and 22K gold pieces sculpted for timeless warmth.',
  },
  {
    key: 'Silver',
    title: 'Silver Jewellery',
    description: 'Refined 925 sterling silver accented with natural moonstone and rhodium.',
  },
  {
    key: 'Diamond',
    title: 'Diamond Jewellery',
    description: 'GIA-certified solitaires, tennis bracelets, and architectural eternity bands.',
  },
  {
    key: 'Bridal',
    title: 'Bridal Jewellery',
    description: 'Regal Polki, Kundan, and platinum suites crafted for your wedding day.',
  },
  {
    key: 'Traditional',
    title: 'Traditional Jewellery',
    description: 'Sacred temple artistry, Jadau kangans, and heritage coin necklaces.',
  },
  {
    key: 'Contemporary',
    title: 'Contemporary Jewellery',
    description: 'Modern geometric silhouettes designed for effortless everyday luxury.',
  },
];

export default function CollectionsPage() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="pb-20">
      <section className="bg-[#352B24] py-16 text-center text-[#FFFDF5]">
        <div className="mx-auto max-w-3xl px-4">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
            Curated Houses
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Our Jewellery Collections
          </h1>
          <p className="mt-3 text-sm text-[#FAF8F2]/80 sm:text-base">
            Explore six distinct expressions of fine craftsmanship.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-4 pt-14 sm:px-6 lg:px-8">
        {COLLECTION_SECTIONS.map((section) => {
          const items = PRODUCTS.filter((p) => p.category === section.key);
          return (
            <section key={section.key} id={section.key.toLowerCase()}>
              <div className="border-b border-[#D4AF37]/25 pb-4">
                <h2 className="font-serif text-3xl font-semibold text-[#352B24]">
                  {section.title}
                </h2>
                <p className="mt-1 text-sm text-[#6B5B50]">{section.description}</p>
              </div>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setSelectedProduct}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
