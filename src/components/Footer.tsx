import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS, whatsappLink, SERVICES, categoryLink, sectionLink } from '@/data/services';

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-cream/70">
      <div
        className="h-1 w-full bg-gradient-to-r from-sky-600 via-brand-600 to-sun-400"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to={sectionLink('home')} className="inline-flex items-center gap-3" aria-label={`${BUSINESS.name} home`}>
              <span className="rounded-xl bg-white p-1.5">
                <img
                  src="/images/logo.png"
                  alt={`${BUSINESS.name} logo`}
                  width={251}
                  height={224}
                  loading="lazy"
                  className="h-12 w-auto"
                />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-2xl font-bold text-cream">
                  {BUSINESS.name}
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] text-sun-400">
                  {BUSINESS.tagline}
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              Offset and digital printing in Erode — visiting cards, bill
              books, pamphlets, stickers, temple notices and more.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-400">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link to={categoryLink(s.name)} className="transition-colors hover:text-sun-300">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-400">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to={sectionLink('about')} className="transition-colors hover:text-sun-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to={sectionLink('products')} className="transition-colors hover:text-sun-300">
                  All Products
                </Link>
              </li>
              <li>
                <Link to={sectionLink('contact')} className="transition-colors hover:text-sun-300">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-sun-300"
                >
                  WhatsApp Enquiry
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-400">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sun-400" />
                <a href={BUSINESS.phoneHref} className="transition-colors hover:text-sun-300">
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sun-400" />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="break-all transition-colors hover:text-sun-300"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun-400" />
                <span>{BUSINESS.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-navy-800 pt-8 text-xs tracking-wide sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="text-cream/50">
            Offset &amp; Digital Printing · Erode
          </p>
          <p className="text-cream/70">
            Designed &amp; Developed by{" "}
            <a
              href="https://cloudhawk.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sun-300 transition-colors hover:text-white"
            >
              CloudHawk
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
