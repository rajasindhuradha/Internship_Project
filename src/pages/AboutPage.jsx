import { Award, Gem, HeartHandshake, Sparkles } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pb-16">
      {/* Header */}
      <section className="bg-[#352B24] py-20 text-center text-[#FFFDF5]">
        <div className="mx-auto max-w-3xl px-4">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
            Our Heritage
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            The Story of Aurelia &amp; Co.
          </h1>
          <p className="mt-4 text-base text-[#FAF8F2]/80">
            Since 1988, we have been dedicated to creating fine jewellery that celebrates
            life&rsquo;s most luminous milestones.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/25">
            <img
              src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=80"
              alt="Artisan goldsmith crafting jewellery"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B76E79]">
              Founded in 1988
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#352B24] sm:text-4xl">
              Where Heritage Meets Modern Poise
            </h2>
            <p className="leading-relaxed text-[#6B5B50]">
              What began as a family-run atelier in Mumbai&rsquo;s historic Kala Ghoda
              district has blossomed into a celebrated house of luxury jewellery. Every
              creation begins with hand-drawn sketches, ethically sourced gemstones, and
              hallmarked 22K and 18K gold.
            </p>
            <p className="leading-relaxed text-[#6B5B50]">
              Our master artisans preserve centuries-old techniques—from Jadau and temple
              granulation to precision micro-pavé—ensuring each piece carries both soul
              and enduring brilliance.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#FFFDF5] py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#FAF8F2] p-8">
            <Sparkles className="h-7 w-7 text-[#D4AF37]" />
            <h3 className="mt-4 font-serif text-2xl font-semibold text-[#352B24]">
              Our Vision
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#6B5B50]">
              To be the most trusted name in heirloom luxury—crafting jewellery that
              transcends trends and becomes a cherished part of your family&rsquo;s legacy.
            </p>
          </div>
          <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#FAF8F2] p-8">
            <HeartHandshake className="h-7 w-7 text-[#D4AF37]" />
            <h3 className="mt-4 font-serif text-2xl font-semibold text-[#352B24]">
              Our Mission
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#6B5B50]">
              To uphold uncompromising standards of purity, ethical sourcing, and
              bespoke craftsmanship while offering an intimate, personalized boutique
              experience.
            </p>
          </div>
        </div>
      </section>

      {/* Craftsmanship & Authenticity */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 space-y-5 lg:order-1">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B76E79]">
              Quality &amp; Authenticity
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#352B24] sm:text-4xl">
              Certified Purity in Every Detail
            </h2>
            <ul className="space-y-4 text-sm text-[#6B5B50]">
              <li className="flex items-start gap-3">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <span>
                  <strong className="text-[#352B24]">BIS Hallmarked Gold:</strong> Every
                  18K and 22K gold piece is independently assayed and hallmarked.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Gem className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <span>
                  <strong className="text-[#352B24]">GIA-Certified Diamonds:</strong>{' '}
                  Conflict-free diamonds graded for cut, clarity, color, and carat.
                </span>
              </li>
            </ul>
          </div>
          <div className="order-1 overflow-hidden rounded-2xl border border-[#D4AF37]/25 lg:order-2">
            <img
              src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=80"
              alt="Diamond ring craftsmanship"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
