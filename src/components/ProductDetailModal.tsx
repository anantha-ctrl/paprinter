import { useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ClipboardList, FileSearch, PackageCheck, Phone, X } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { BUSINESS, PRODUCTS, categoryLink, whatsappLink } from '@/data/services';
import type { Product } from '@/data/services';
import ProductVisual from '@/components/ProductVisual';
import { useProductLink } from '@/lib/productLink';

const STEPS = [
  { icon: ClipboardList, title: 'Share your requirement', text: 'Size, quantity, paper and your content or design.' },
  { icon: FileSearch, title: 'Approve the proof', text: 'We send a design proof for your approval before printing.' },
  { icon: PackageCheck, title: 'Collect your order', text: 'Printed, checked and ready on the agreed date.' },
];

/**
 * Product details shown as a popup over the one-page site.
 * Opened by `?product=<id>` in the URL, so a product can still be shared as a link.
 */
export default function ProductDetailModal() {
  const [searchParams, setSearchParams] = useSearchParams();
  const productLink = useProductLink();
  const id = searchParams.get('product');
  const product = id ? PRODUCTS.find((p) => p.id === id) : undefined;
  const scrollRef = useRef<HTMLDivElement>(null);

  const close = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('product');
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };

  // Unknown product id in the URL: just drop it.
  useEffect(() => {
    if (id && !product) close();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, product]);

  // Lock page scroll and close on Escape while open.
  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product]);

  // Moving to a related product: start at its top.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [id]);

  const related: Product[] = product
    ? PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category)
        .concat(PRODUCTS.filter((p) => p.category !== product.category))
        .slice(0, 4)
    : [];

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key="product-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-navy-950/70 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl bg-cream shadow-2xl sm:rounded-3xl"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-md transition-colors hover:bg-white hover:text-brand-600"
            >
              <X className="h-5 w-5" />
            </button>

            <div ref={scrollRef} className="overflow-y-auto p-5 sm:p-8">
              <div className="grid items-start gap-8 lg:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-navy-100 bg-navy-950 shadow-sm lg:sticky lg:top-0">
                  {/* key: reset the missing-photo fallback when moving between products */}
                  <ProductVisual key={product.id} product={product} size="large" eager />
                </div>

                <div>
                  <Link
                    to={categoryLink(product.category)}
                    className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-600 hover:underline"
                  >
                    {product.category}
                  </Link>
                  <h2
                    id="product-modal-title"
                    className="mt-2 pr-10 font-display text-3xl font-semibold text-navy-950 sm:text-4xl"
                  >
                    {product.name}
                  </h2>

                  <p className="mt-5 leading-relaxed text-navy-800">{product.description}</p>

                  <div className="mt-6 rounded-2xl border border-navy-100 bg-white p-6 shadow-sm">
                    {product.includes && (
                      <>
                        <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-navy-950">
                          What&apos;s Included ({product.includes.length})
                        </h3>
                        <ul className="mb-6 mt-3 flex flex-wrap gap-2 border-b border-navy-100 pb-6">
                          {product.includes.map((item) => (
                            <li
                              key={item}
                              className="rounded-full border border-navy-200 bg-cream px-3.5 py-1.5 text-xs font-medium text-navy-800"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-navy-950">
                      Options Available
                    </h3>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {product.options.map((opt) => (
                        <li key={opt} className="flex items-center gap-2 text-sm text-navy-800">
                          <Check className="h-4 w-4 shrink-0 text-brand-600" />
                          {opt}
                        </li>
                      ))}
                    </ul>

                    <h3 className="mt-6 border-t border-navy-100 pt-5 text-sm font-semibold uppercase tracking-[0.16em] text-navy-950">
                      How to Order
                    </h3>
                    <ol className="mt-3 space-y-3">
                      {STEPS.map((step) => (
                        <li key={step.title} className="flex items-start gap-3">
                          <step.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                          <div className="text-sm">
                            <p className="font-semibold text-navy-950">{step.title}</p>
                            <p className="text-navy-800/80">{step.text}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <p className="mt-5 rounded-xl bg-sun-100 px-5 py-4 text-sm leading-relaxed text-navy-900">
                    Prices depend on size, paper and quantity. Enquire for a quick
                    quotation and delivery time.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={whatsappLink(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#1fb959] hover:shadow-lg hover:shadow-[#25D366]/30"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      Enquire on WhatsApp
                    </a>
                    <a
                      href={BUSINESS.phoneHref}
                      className="flex items-center justify-center gap-2.5 rounded-full border border-navy-800 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-navy-800 transition-all hover:bg-navy-800 hover:text-cream"
                    >
                      <Phone className="h-4 w-4" />
                      Call Us
                    </a>
                  </div>
                </div>
              </div>

              {/* Related products */}
              <div className="mt-10 border-t border-navy-100 pt-8">
                <h3 className="font-display text-2xl font-semibold text-navy-950">You May Also Like</h3>
                <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {related.map((p) => (
                    <Link
                      key={p.id}
                      to={productLink(p.id)}
                      replace
                      preventScrollReset
                      className="group overflow-hidden rounded-xl border border-navy-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-navy-950">
                        <ProductVisual product={p} />
                      </div>
                      <p className="line-clamp-2 p-3 text-sm font-semibold leading-snug text-navy-950 group-hover:text-brand-600">
                        {p.name}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
