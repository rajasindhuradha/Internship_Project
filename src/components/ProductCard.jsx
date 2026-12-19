import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, ArrowRight, Heart, ShoppingBag, Check } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const [added, setAdded] = useState(false);
  const wishlisted = isInWishlist(product.id);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#FFFDF5] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:shadow-lg">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF8F2]">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[#FFFDF5]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#352B24] backdrop-blur-sm">
          {product.category}
        </span>
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute right-3 top-3 rounded-full p-2 backdrop-blur-sm transition ${
            wishlisted
              ? 'bg-[#B76E79] text-[#FFFDF5]'
              : 'bg-[#FFFDF5]/90 text-[#352B24] hover:bg-[#B76E79] hover:text-[#FFFDF5]'
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>
        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#352B24]/85 px-3.5 py-1.5 text-xs font-medium text-[#FFFDF5] opacity-0 backdrop-blur-sm transition-all duration-300 hover:bg-[#D4AF37] hover:text-[#352B24] group-hover:opacity-100"
          >
            <Eye className="h-3.5 w-3.5" />
            Quick View
          </button>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif text-xl font-semibold leading-snug text-[#352B24]">
              {product.name}
            </h3>
          </div>
          <p className="mt-1.5 line-clamp-2 text-sm text-[#6B5B50]">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#D4AF37]/15 pt-4">
          <span className="font-serif text-lg font-bold text-[#D4AF37]">
            ${product.price.toLocaleString()}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-1 rounded-full bg-[#352B24] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#FFFDF5] transition hover:bg-[#D4AF37] hover:text-[#352B24]"
            >
              {added ? <Check className="h-3.5 w-3.5" /> : <ShoppingBag className="h-3.5 w-3.5" />}
              {added ? 'Added' : 'Add'}
            </button>
            <Link
              to={`/product/${product.id}`}
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#352B24] transition-colors hover:text-[#B76E79]"
            >
              Details
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
