import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function CartPage() {
  const { cart, cartTotal, updateQuantity, removeFromCart, clearCart } = useShop();

  return (
    <div className="pb-20">
      <section className="bg-[#352B24] py-16 text-center text-[#FFFDF5]">
        <div className="mx-auto max-w-3xl px-4">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
            Your Selection
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Shopping Cart
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
        {cart.length === 0 ? (
          <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#FFFDF5] p-14 text-center">
            <ShoppingBag className="mx-auto h-12 w-12 text-[#D4AF37]/70" />
            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#352B24]">
              Your cart is currently empty
            </h2>
            <p className="mt-2 text-sm text-[#6B5B50]">
              Explore our curated collections to add pieces to your cart.
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#352B24] px-7 py-3 text-sm font-semibold uppercase tracking-wider text-[#FFFDF5] transition hover:bg-[#D4AF37] hover:text-[#352B24]"
            >
              Browse Jewellery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Cart Items */}
            <div className="space-y-4 lg:col-span-2">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.selectedSize}`}
                  className="flex flex-col gap-4 rounded-2xl border border-[#D4AF37]/20 bg-[#FFFDF5] p-4 sm:flex-row sm:items-center"
                >
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="h-24 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <Link
                      to={`/product/${item.id}`}
                      className="font-serif text-xl font-semibold text-[#352B24] hover:text-[#D4AF37]"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-[#6B5B50]">
                      {item.category} &bull; Size: {item.selectedSize}
                    </p>
                    <p className="mt-1 font-serif text-lg font-bold text-[#D4AF37]">
                      ${(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center rounded-full border border-[#D4AF37]/30 bg-[#FAF8F2]">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => updateQuantity(item.id, item.selectedSize, -1)}
                        className="p-2 text-[#352B24] hover:text-[#D4AF37]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => updateQuantity(item.id, item.selectedSize, 1)}
                        className="p-2 text-[#352B24] hover:text-[#D4AF37]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeFromCart(item.id, item.selectedSize)}
                      className="rounded-full p-2 text-[#6B5B50] transition hover:bg-[#B76E79]/10 hover:text-[#B76E79]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-semibold uppercase tracking-wider text-[#B76E79] hover:underline"
              >
                Clear Cart
              </button>
            </div>

            {/* Summary */}
            <div className="h-fit rounded-2xl border border-[#D4AF37]/25 bg-[#FFFDF5] p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#352B24]">
                Summary
              </h2>
              <div className="mt-5 space-y-3 border-b border-[#D4AF37]/15 pb-4 text-sm">
                <div className="flex justify-between text-[#6B5B50]">
                  <span>Estimated Subtotal</span>
                  <span className="font-semibold text-[#352B24]">
                    ${cartTotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-[#6B5B50]">
                  <span>Boutique Packaging</span>
                  <span className="text-[#D4AF37]">Complimentary</span>
                </div>
              </div>
              <div className="mt-4 flex justify-between font-serif text-xl font-bold text-[#352B24]">
                <span>Total</span>
                <span className="text-[#D4AF37]">${cartTotal.toLocaleString()}</span>
              </div>
              <p className="mt-3 text-xs text-[#6B5B50]">
                Static showcase mode: saved locally in your browser.
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#352B24] px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#FFFDF5] transition hover:bg-[#D4AF37] hover:text-[#352B24]"
              >
                Book Boutique Viewing
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
