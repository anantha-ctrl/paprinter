import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { BUSINESS, SECTIONS, sectionLink, whatsappLink } from '@/data/services';
import { scrollToSection } from '@/lib/seo';

/** How far below the top of the window a section must start to count as "current". */
const ACTIVE_OFFSET = 140;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>(SECTIONS[0].id);
  const location = useLocation();
  /**
   * Section picked from the mobile menu. Closing the menu cancels a smooth
   * scroll already under way, so we scroll again once it has finished closing.
   */
  const pendingSection = useRef<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      // Highlight the section currently in view.
      let current: string = SECTIONS[0].id;
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= ACTIVE_OFFSET) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = SECTIONS[SECTIONS.length - 1].id;
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.key]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow duration-300 ${
        scrolled || open ? 'border-navy-100 shadow-lg shadow-navy-950/10' : 'border-transparent'
      }`}
    >
      {/* Thin logo-colour stripe across the top */}
      <div
        className="h-1 w-full bg-gradient-to-r from-sky-600 via-brand-600 to-sun-400"
        aria-hidden="true"
      />
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        <Link to={sectionLink('home')} className="flex items-center gap-3" aria-label={`${BUSINESS.name} home`}>
          <img
            src="/images/logo.png"
            alt={`${BUSINESS.name} logo`}
            width={251}
            height={224}
            className="h-12 w-auto sm:h-14"
          />
          <span className="leading-tight">
            <span className="block font-display text-xl font-bold tracking-wide text-navy-900 sm:text-2xl">
              {BUSINESS.name}
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-600">
              Offset &amp; Digital Printing
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {SECTIONS.map((link) => (
            <Link
              key={link.id}
              to={sectionLink(link.id)}
              aria-current={active === link.id ? 'location' : undefined}
              className={`relative py-1 text-sm font-semibold uppercase tracking-[0.14em] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand-600 after:transition-transform ${
                active === link.id
                  ? 'text-brand-600 after:scale-x-100'
                  : 'text-navy-800 after:scale-x-0 hover:text-brand-600'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-brand-500 hover:shadow-md hover:shadow-brand-600/30"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Enquire
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full text-navy-900 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence
        onExitComplete={() => {
          const id = pendingSection.current;
          pendingSection.current = null;
          if (id) scrollToSection(id);
        }}
      >
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-navy-100 bg-white lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {SECTIONS.map((link) => (
                <Link
                  key={link.id}
                  to={sectionLink(link.id)}
                  onClick={() => {
                    pendingSection.current = link.id;
                    setOpen(false);
                  }}
                  aria-current={active === link.id ? 'location' : undefined}
                  className={`block rounded-lg px-4 py-3 text-sm font-semibold uppercase tracking-[0.14em] ${
                    active === link.id
                      ? 'bg-brand-50 text-brand-600'
                      : 'text-navy-800 hover:bg-navy-50 hover:text-brand-600'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold uppercase tracking-wider text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
