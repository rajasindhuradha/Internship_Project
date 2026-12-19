import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck, Sparkles, ShoppingBag, Heart, Check } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [added, setAdded] = useState(false);
  const { addToCart, toggleWishlist, isInWishlist } = useShop();

  useEffect(() => {
    setActiveImage(0);
    if (product && product.sizes.length > 0) {
      setSelectedSize(product.sizes[0]);
    }
    window.scrollTo(0, 0);
  }, [id, product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#352B24]">
          Piece Not Found
        </h1>
        <p className="mt-3 text-sm text-[#6B5B50]">
          The jewellery piece you are looking for may have been moved or retired.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#352B24] px-6 py-3 text-sm font-semibold text-[#FFFDF5]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="pb-20">
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#6B5B50] transition hover:text-[#D4AF37]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Product Gallery
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#FFFDF5]">
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`h-20 w-20 overflow-hidden rounded-xl border-2 transition ${
                      activeImage === idx
                        ? 'border-[#D4AF37]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#D4AF37]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#B8941F]">
              <Sparkles className="h-3.5 w-3.5" />
              {product.category} Collection &bull; {product.type}
            </span>

            <h1 className="mt-4 font-serif text-3xl font-semibold text-[#352B24] sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-3 font-serif text-3xl font-bold text-[#D4AF37]">
              ${product.price.toLocaleString()}
            </p>

            <p className="mt-5 leading-relaxed text-[#6B5B50]">{product.description}</p>

            {/* Specifications */}
            <div className="mt-8 rounded-2xl border border-[#D4AF37]/20 bg-[#FFFDF5] p-6">
              <h2 className="font-serif text-lg font-semibold text-[#352B24]">
                Specifications
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between border-b border-[#D4AF37]/10 pb-2">
                  <dt className="text-[#6B5B50]">Jewellery Type</dt>
                  <dd className="font-medium text-[#352B24]">{product.type}</dd>
                </div>
                <div className="flex justify-between border-b border-[#D4AF37]/10 pb-2">
                  <dt className="text-[#6B5B50]">Material</dt>
                  <dd className="font-medium text-[#352B24]">{product.material}</dd>
                </div>
                <div className="flex justify-between border-b border-[#D4AF37]/10 pb-2">
                  <dt className="text-[#6B5B50]">Approximate Weight</dt>
                  <dd className="font-medium text-[#352B24]">{product.weight}</dd>
                </div>
              </dl>

              {/* Available Sizes */}
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6B5B50]">
                  Available Sizes
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition ${
                        selectedSize === size
                          ? 'border-[#352B24] bg-[#352B24] text-[#D4AF37]'
                          : 'border-[#D4AF37]/30 bg-[#FAF8F2] text-[#352B24] hover:border-[#D4AF37]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  addToCart(product, selectedSize);
                  setAdded(true);
                  setTimeout(() => setAdded(false), 1500);
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#352B24] px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#FFFDF5] transition hover:bg-[#D4AF37] hover:text-[#352B24]"
              >
                {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
                {added ? 'Added to Cart' : 'Add to Cart'}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3.5 text-sm font-semibold transition ${
                  isInWishlist(product.id)
                    ? 'border-[#B76E79] bg-[#B76E79] text-[#FFFDF5]'
                    : 'border-[#D4AF37]/40 bg-[#FFFDF5] text-[#352B24] hover:border-[#B76E79] hover:text-[#B76E79]'
                }`}
              >
                <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                {isInWishlist(product.id) ? 'Saved' : 'Wishlist'}
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-6 text-xs text-[#6B5B50]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
                BIS Hallmarked &amp; GIA Certified
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#D4AF37]" />
                Complimentary Boutique Viewing
              </span>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 border-t border-[#D4AF37]/20 pt-14">
            <h2 className="font-serif text-3xl font-semibold text-[#352B24]">
              Related {product.category} Pieces
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
