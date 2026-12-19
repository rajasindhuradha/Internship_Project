import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, ShieldCheck, Sparkles, Star, Gem } from 'lucide-react';
import { PRODUCTS, TESTIMONIALS } from '../data/products';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';

const COLLECTION_HIGHLIGHTS = [
  {
    name: 'Gold',
    subtitle: '22K & 18K Handcrafted',
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Diamond',
    subtitle: 'GIA Certified Brilliance',
    image:
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Bridal',
    subtitle: 'Royal Wedding Suites',
    image:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Traditional',
    subtitle: 'Heritage Temple Art',
    image:
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80',
  },
];

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#352B24] text-[#FFFDF5]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#352B24]/95 via-[#352B24]/75 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              <Sparkles className="h-3.5 w-3.5" />
              Aurelia &amp; Co. &bull; Est. 1988
            </span>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight tracking-tight text-[#FFFDF5] sm:text-6xl">
              Timeless Radiance, <br />
              <span className="italic text-[#D4AF37]">Crafted for Eternity</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FAF8F2]/85 sm:text-lg">
              Discover heirloom-grade 22K gold, GIA-certified diamonds, and regal bridal
              suites sculpted by master artisans.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#352B24] transition hover:bg-[#B8941F]"
              >
                Explore Collections
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full border border-[#FFFDF5]/40 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#FFFDF5] transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                View All Jewellery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shop Collections */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B76E79]">
              Curated Categories
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#352B24] sm:text-4xl">
              Shop by Collection
            </h2>
          </div>
          <Link
            to="/collections"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D4AF37] transition hover:text-[#B8941F]"
          >
            All Collections
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTION_HIGHLIGHTS.map((col) => (
            <Link
              key={col.name}
              to={`/products?category=${col.name}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#352B24]"
            >
              <img
                src={col.image}
                alt={col.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#352B24]/90 via-[#352B24]/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-[#FFFDF5]">
                <p className="text-xs uppercase tracking-widest text-[#D4AF37]">
                  {col.subtitle}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold">{col.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-[#FFFDF5] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B76E79]">
              Signature Creations
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#352B24] sm:text-4xl">
              Featured Jewellery
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Bridal Promotional Banner */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#352B24] text-[#FFFDF5]">
          <div className="grid items-center lg:grid-cols-2">
            <div className="p-8 sm:p-12 lg:p-16">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
                The Bridal Atelier
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-5xl">
                Bespoke Bridal Suites for Your Grand Day
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF8F2]/80 sm:text-base">
                From Polki chokers to platinum diamond tiaras, our bridal specialists
                curate ensembles that honor heritage while embracing modern grace.
              </p>
              <Link
                to="/products?category=Bridal"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3 text-sm font-semibold uppercase tracking-wider text-[#352B24] transition hover:bg-[#B8941F]"
              >
                Explore Bridal
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="aspect-[4/3] h-full w-full overflow-hidden lg:aspect-auto">
              <img
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80"
                alt="Bridal jewellery collection"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B76E79]">
              Just Unveiled
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#352B24] sm:text-4xl">
              New Arrivals
            </h2>
          </div>
          <Link
            to="/products"
            className="text-sm font-semibold text-[#D4AF37] hover:text-[#B8941F]"
          >
            View All &rarr;
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setSelectedProduct}
            />
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="bg-[#FFFDF5] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B76E79]">
                Client Favorites
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#352B24] sm:text-4xl">
                Best Sellers
              </h2>
            </div>
            <Link
              to="/products"
              className="text-sm font-semibold text-[#D4AF37] hover:text-[#B8941F]"
            >
              Shop All &rarr;
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B76E79]">
            The Aurelia Promise
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#352B24] sm:text-4xl">
            Why Choose Us
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#FFFDF5] p-7 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF37]/15 text-[#D4AF37]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-serif text-xl font-semibold text-[#352B24]">
              Certified Authenticity
            </h3>
            <p className="mt-2 text-sm text-[#6B5B50]">
              Every diamond is GIA-certified and all gold jewellery carries BIS hallmark
              purity assurance.
            </p>
          </div>

          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#FFFDF5] p-7 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF37]/15 text-[#D4AF37]">
              <Gem className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-serif text-xl font-semibold text-[#352B24]">
              Master Craftsmanship
            </h3>
            <p className="mt-2 text-sm text-[#6B5B50]">
              Hand-finished by third-generation artisans blending heritage techniques with
              modern precision.
            </p>
          </div>

          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#FFFDF5] p-7 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF37]/15 text-[#D4AF37]">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-serif text-xl font-semibold text-[#352B24]">
              Lifetime Care
            </h3>
            <p className="mt-2 text-sm text-[#6B5B50]">
              Complimentary ultrasonic cleaning, prong inspection, and heirloom polishing at
              our boutiques.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#FFFDF5] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B76E79]">
              Client Stories
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#352B24] sm:text-4xl">
              Cherished Moments
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/20 bg-[#FAF8F2] p-7"
              >
                <div>
                  <div className="flex gap-1 text-[#D4AF37]">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 font-serif text-lg italic leading-relaxed text-[#352B24]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-[#D4AF37]/15 pt-4">
                  <p className="text-sm font-semibold text-[#352B24]">{item.name}</p>
                  <p className="text-xs text-[#6B5B50]">{item.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
