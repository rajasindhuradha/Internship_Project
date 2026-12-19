import { useState } from 'react';
import { Clock, Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="pb-20">
      <section className="bg-[#352B24] py-16 text-center text-[#FFFDF5]">
        <div className="mx-auto max-w-3xl px-4">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
            Private Appointments
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-3 text-sm text-[#FAF8F2]/80 sm:text-base">
            Visit our flagship boutique or send us an inquiry for bespoke consultations.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Contact Info + Static Map */}
          <div className="space-y-8">
            <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#FFFDF5] p-8">
              <h2 className="font-serif text-2xl font-semibold text-[#352B24]">
                Flagship Boutique
              </h2>
              <ul className="mt-6 space-y-5 text-sm text-[#6B5B50]">
                <li className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                  <div>
                    <p className="font-semibold text-[#352B24]">Store Address</p>
                    <p>42 Heritage Lane, Kala Ghoda, Fort, Mumbai 400001</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                  <div>
                    <p className="font-semibold text-[#352B24]">Telephone</p>
                    <p>+91 22 4890 1234</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                  <div>
                    <p className="font-semibold text-[#352B24]">Email</p>
                    <p>concierge@aureliajewels.com</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                  <div>
                    <p className="font-semibold text-[#352B24]">Business Hours</p>
                    <p>Monday &ndash; Saturday: 10:30 AM &ndash; 8:00 PM</p>
                    <p>Sunday: By Private Appointment</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Static Google Maps-style Location Section (No API) */}
            <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#EFECE3] p-8">
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    'linear-gradient(#D4AF37 1px, transparent 1px), linear-gradient(90deg, #D4AF37 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }}
              />
              <div className="relative flex flex-col items-center justify-center py-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#352B24] text-[#D4AF37] shadow-lg">
                  <MapPin className="h-7 w-7" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[#352B24]">
                  Aurelia &amp; Co. Atelier
                </h3>
                <p className="mt-1 text-xs text-[#6B5B50]">
                  42 Heritage Lane, Kala Ghoda &bull; Mumbai
                </p>
                <span className="mt-4 rounded-full border border-[#D4AF37]/40 bg-[#FFFDF5] px-4 py-1 text-xs font-medium text-[#352B24]">
                  18.9281&deg; N, 72.8321&deg; E
                </span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#FFFDF5] p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#352B24]">
              Send an Inquiry
            </h2>
            <p className="mt-1 text-sm text-[#6B5B50]">
              Our jewellery specialists will respond within one business day.
            </p>

            {submitted && (
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 p-4 text-sm text-[#352B24]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <div>
                  <p className="font-semibold">Thank you for reaching out!</p>
                  <p className="text-xs text-[#6B5B50]">
                    Your inquiry has been received. Our concierge team will contact you
                    shortly.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#352B24]"
                >
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ananya Sharma"
                  className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#FAF8F2] px-4 py-3 text-sm text-[#352B24] focus:border-[#D4AF37] focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-[#B76E79]">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#352B24]"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#FAF8F2] px-4 py-3 text-sm text-[#352B24] focus:border-[#D4AF37] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#B76E79]">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#352B24]"
                >
                  Phone (Optional)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#FAF8F2] px-4 py-3 text-sm text-[#352B24] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#352B24]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about the piece or collection you are interested in..."
                  className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#FAF8F2] px-4 py-3 text-sm text-[#352B24] focus:border-[#D4AF37] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#B76E79]">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#352B24] px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#FFFDF5] transition hover:bg-[#D4AF37] hover:text-[#352B24]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
