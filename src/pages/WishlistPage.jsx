import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';

export default function WishlistPage() {
  const { wishlist } = useShop();
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="pb-20">
      <section className="bg-[#352B24] py-16 text-center text-[#FFFDF5]">
        <div className="mx-auto max-w-3xl px-4">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
            Saved Pieces
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Your Wishlist
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        {wishlist.length === 0 ? (
          <div className="mx-auto max-w-2xl rounded-2xl border border-[#D4AF37]/25 bg-[#FFFDF5] p-14 text-center">
            <Heart className="mx-auto h-12 w-12 text-[#B76E79]/70" />
            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#352B24]">
              No saved pieces yet
            </h2>
            <p className="mt-2 text-sm text-[#6B5B50]">
              Tap the heart icon on any piece to save it to your personal wishlist.
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#352B24] px-7 py-3 text-sm font-semibold uppercase tracking-wider text-[#FFFDF5] transition hover:bg-[#D4AF37] hover:text-[#352B24]"
            >
              Explore Jewellery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {wishlist.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>
        )}
      </div>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
