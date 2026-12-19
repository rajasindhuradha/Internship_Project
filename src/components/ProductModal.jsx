import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, Sparkles } from 'lucide-react';

export default function ProductModal({ product, onClose }) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [product]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#352B24]/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#D4AF37]/30 bg-[#FFFDF5] shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 rounded-full bg-[#FFFDF5]/90 p-2 text-[#352B24] shadow transition hover:bg-[#D4AF37] hover:text-[#FFFDF5]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image Gallery Preview */}
        <div className="flex flex-col gap-3 bg-[#FAF8F2] p-5">
          <div className="aspect-square overflow-hidden rounded-xl border border-[#D4AF37]/20">
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`h-16 w-16 overflow-hidden rounded-lg border-2 transition ${
                    activeImage === idx
                      ? 'border-[#D4AF37]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#B8941F]">
              <Sparkles className="h-3 w-3" />
              {product.category} &bull; {product.type}
            </span>
            <h2
              id="modal-product-title"
              className="mt-3 font-serif text-2xl font-semibold text-[#352B24] sm:text-3xl"
            >
              {product.name}
            </h2>
            <p className="mt-2 font-serif text-2xl font-bold text-[#D4AF37]">
              ${product.price.toLocaleString()}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#6B5B50]">
              {product.description}
            </p>

            <dl className="mt-6 space-y-2 border-t border-[#D4AF37]/15 pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#6B5B50]">Material</dt>
                <dd className="font-medium text-[#352B24]">{product.material}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#6B5B50]">Weight</dt>
                <dd className="font-medium text-[#352B24]">{product.weight}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#6B5B50]">Available Sizes</dt>
                <dd className="font-medium text-[#352B24]">{product.sizes.join(', ')}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8">
            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#352B24] px-6 py-3 text-sm font-semibold text-[#FFFDF5] transition hover:bg-[#D4AF37] hover:text-[#352B24]"
            >
              View Full Details
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
