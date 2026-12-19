import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Gem, Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      setSubscribed(false);
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-[#D4AF37]/20 bg-[#352B24] text-[#FAF8F2]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/50 text-[#D4AF37]">
                <Gem className="h-4 w-4" />
              </span>
              <span className="font-serif text-2xl font-semibold tracking-wide text-[#FFFDF5]">
                Aurelia &amp; Co.
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#FAF8F2]/75">
              Crafting timeless heirlooms in 22K gold, ethically sourced diamonds, and
              heritage artistry since 1988.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#D4AF37]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F2]/80">
              <li>
                <Link to="/" className="transition hover:text-[#D4AF37]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-[#D4AF37]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/collections" className="transition hover:text-[#D4AF37]">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition hover:text-[#D4AF37]">
                  Product Gallery
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition hover:text-[#D4AF37]">
                  Lookbook Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-[#D4AF37]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#D4AF37]">
              Atelier &amp; Boutique
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF8F2]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>42 Heritage Lane, Kala Ghoda, Mumbai 400001</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>+91 22 4890 1234</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>concierge@aureliajewels.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#D4AF37]">
              Private Invitations
            </h3>
            <p className="mt-3 text-sm text-[#FAF8F2]/75">
              Receive previews of new bridal &amp; heritage collections.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mt-4 space-y-2.5" noValidate>
              <div className="flex overflow-hidden rounded-lg border border-[#D4AF37]/40 bg-[#FAF8F2]/10 focus-within:border-[#D4AF37]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address for newsletter"
                  className="w-full bg-transparent px-3.5 py-2.5 text-sm text-[#FFFDF5] placeholder-[#FAF8F2]/50 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#D4AF37] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#352B24] transition hover:bg-[#B8941F]"
                >
                  Join
                </button>
              </div>
              {error && <p className="text-xs text-[#B76E79]">{error}</p>}
              {subscribed && (
                <p className="flex items-center gap-1.5 text-xs text-[#D4AF37]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Thank you for joining our private list.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FAF8F2]/10 pt-8 text-xs text-[#FAF8F2]/60 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Aurelia &amp; Co. Fine Jewellery. All rights reserved.</p>
          <p>Static Showcase Edition &bull; Crafted with elegance</p>
        </div>
      </div>
    </footer>
  );
}
