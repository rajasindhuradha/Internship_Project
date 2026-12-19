import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Gem, Heart, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/collections', label: 'Collections' },
  { to: '/products', label: 'Products' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount, wishlist } = useShop();

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/20 bg-[#FFFDF5]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#FAF8F2] text-[#D4AF37] transition-transform duration-300 group-hover:scale-105">
            <Gem className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="font-serif text-xl font-semibold tracking-wide text-[#352B24] sm:text-2xl">
              Aurelia &amp; Co.
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.25em] text-[#B76E79]">
              Fine Jewellery
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-[#D4AF37]'
                    : 'text-[#352B24]/80 hover:text-[#D4AF37]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#D4AF37]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative rounded-full border border-[#D4AF37]/30 p-2 text-[#352B24] transition hover:border-[#D4AF37] hover:text-[#B76E79]"
          >
            <Heart className="h-4 w-4" />
            {wishlist.length > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B76E79] px-1 text-[10px] font-bold text-[#FFFDF5]">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            aria-label="Shopping Cart"
            className="relative rounded-full border border-[#D4AF37]/30 p-2 text-[#352B24] transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[10px] font-bold text-[#352B24]">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-[#D4AF37]/30 p-2 text-[#352B24] transition hover:bg-[#FAF8F2] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav className="border-t border-[#D4AF37]/15 bg-[#FFFDF5] px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#D4AF37]/10 text-[#D4AF37]'
                        : 'text-[#352B24] hover:bg-[#FAF8F2]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
