import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { BUSINESS, SERVICES, PRODUCTS, categoryLink, sectionLink, whatsappLink } from '@/data/services';
import ServiceCard from '@/components/ServiceCard';
import Reveal from '@/components/Reveal';
import ProductsSection from '@/sections/ProductsSection';
import AboutSection from '@/sections/AboutSection';
import ContactSection from '@/sections/ContactSection';
import { usePageMeta } from '@/lib/seo';

export default function HomePage() {
  usePageMeta(
    'Offset & Digital Printing in Erode',
    `${BUSINESS.name} — visiting cards, pamphlets, brochures, bill books, letterheads, envelopes, stickers, temple festival notices and vibhuti covers. Enquire on WhatsApp today.`
  );

  return (
    <div>
      {/* Hero */}
      <section id="home" className="relative flex min-h-screen min-h-svh items-center overflow-hidden bg-navy-950">
        <div className="absolute inset-0 bg-hero-skyline" aria-hidden="true" />
        <svg className="absolute inset-0 h-full w-full opacity-[0.06]" aria-hidden="true">
          <defs>
            <pattern id="hero-pattern" width="56" height="56" patternUnits="userSpaceOnUse">
              <path d="M28 4 L52 28 L28 52 L4 28 Z" fill="none" stroke="#f0c000" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-pattern)" />
        </svg>
        <div
          className="absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-brand-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-40 -left-24 h-[420px] w-[420px] rounded-full bg-sky-600/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-8 pt-32 lg:gap-14 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xs font-semibold uppercase tracking-[0.35em] text-sun-400"
            >
              {BUSINESS.name} · Offset &amp; Digital Printers
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-5 font-display text-5xl font-semibold leading-[1.1] text-cream sm:text-6xl lg:text-7xl"
            >
              Quality Printing,
              <span className="block italic text-sun-300">Delivered on Time</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-cream/80"
            >
              Visiting cards, pamphlets, bill books, letterheads, stickers,
              temple festival notices and vibhuti covers — printed in Erode by
              an offset &amp; digital printing press.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                to={sectionLink('products')}
                className="group flex items-center gap-2 rounded-full bg-brand-600 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-600/30"
              >
                View Our Products
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-cream/40 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-cream transition-all hover:border-sun-400 hover:text-sun-300"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
            </motion.div>
          </div>

          {/* Services at a glance */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full min-w-0 max-w-md lg:max-w-lg"
          >
            <div className="grid grid-cols-2 gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl shadow-black/40 backdrop-blur sm:gap-4 sm:p-5">
              {SERVICES.map((s) => (
                <Link
                  key={s.id}
                  to={categoryLink(s.name)}
                  className="group flex items-center gap-3 rounded-2xl bg-navy-900/80 p-3 ring-1 ring-white/5 transition-all hover:bg-navy-800 hover:ring-sun-400/40 sm:p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sun-400/40 bg-navy-950">
                    <s.icon className="h-5 w-5 text-sun-400" strokeWidth={1.5} />
                  </span>
                  <span className="text-xs font-semibold leading-snug text-cream sm:text-sm">
                    {s.name}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-600">
                What We Print
              </p>
              <h2 className="gold-rule gold-rule-left mt-3 font-display text-4xl font-semibold text-navy-950 sm:text-5xl">
                Our Services
              </h2>
            </div>
            <Link
              to={sectionLink('products')}
              className="group flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-navy-800 transition-colors hover:text-brand-600"
            >
              View All {PRODUCTS.length} Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>
      <ProductsSection />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
