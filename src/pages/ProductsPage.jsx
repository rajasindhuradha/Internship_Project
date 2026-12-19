import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [activeCategory, setActiveCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && CATEGORIES.includes(paramCat)) {
      setActiveCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (activeCategory !== 'All') {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'new-arrivals') {
      list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    }

    return list;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <div className="pb-20">
      <section className="bg-[#352B24] py-16 text-center text-[#FFFDF5]">
        <div className="mx-auto max-w-3xl px-4">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
            Complete Catalogue
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Product Gallery
          </h1>
          <p className="mt-3 text-sm text-[#FAF8F2]/80 sm:text-base">
            Filter by collection, search by gemstone or style, and preview every detail.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {/* Controls */}
        <div className="flex flex-col gap-4 rounded-2xl border border-[#D4AF37]/20 bg-[#FFFDF5] p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative flex-1 lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B5B50]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search rings, 22K gold, diamond..."
              aria-label="Search jewellery products"
              className="w-full rounded-full border border-[#D4AF37]/30 bg-[#FAF8F2] py-2.5 pl-10 pr-4 text-sm text-[#352B24] placeholder-[#6B5B50]/70 focus:border-[#D4AF37] focus:outline-none"
            />
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="h-4 w-4 text-[#D4AF37]" />
            <label htmlFor="sort-select" className="text-xs font-semibold uppercase tracking-wider text-[#6B5B50]">
              Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-full border border-[#D4AF37]/30 bg-[#FAF8F2] px-4 py-2 text-sm text-[#352B24] focus:border-[#D4AF37] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="new-arrivals">New Arrivals</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                activeCategory === cat
                  ? 'bg-[#352B24] text-[#D4AF37]'
                  : 'border border-[#D4AF37]/25 bg-[#FFFDF5] text-[#352B24] hover:border-[#D4AF37]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <p className="mt-6 text-sm text-[#6B5B50]">
          Showing <span className="font-semibold text-[#352B24]">{filteredProducts.length}</span>{' '}
          {filteredProducts.length === 1 ? 'piece' : 'pieces'}
        </p>

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-[#D4AF37]/20 bg-[#FFFDF5] p-12 text-center">
            <p className="font-serif text-2xl text-[#352B24]">No matching pieces found</p>
            <p className="mt-2 text-sm text-[#6B5B50]">
              Try clearing your search or selecting another collection.
            </p>
          </div>
        )}
      </div>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
