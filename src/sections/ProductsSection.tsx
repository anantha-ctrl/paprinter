import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { PRODUCTS, CATEGORIES, whatsappLink } from '@/data/services';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';

export default function ProductsSection() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('category');
  const activeCategory = requested && CATEGORIES.includes(requested) ? requested : 'All';
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesQuery =
        q === '' ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const setCategory = (cat: string) => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <section id="products" className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-600">
            Browse &amp; Enquire
          </p>
          <h2 className="gold-rule mt-3 font-display text-4xl font-semibold text-navy-950 sm:text-5xl">
            Our Products
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-navy-800/80">
            Offset and digital printing for shops, businesses, temples and
            events. Enquire on WhatsApp for prices, paper options and delivery
            time.
          </p>
        </Reveal>

        {/* Search + filters */}
        <Reveal delay={0.1}>
          <div className="mt-12 rounded-2xl border border-navy-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-sm">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products (e.g. visiting card)…"
                  aria-label="Search products"
                  className="w-full rounded-full border border-navy-200 bg-cream/60 py-3 pl-11 pr-4 text-sm text-navy-950 outline-none transition-colors placeholder:text-navy-400 focus:border-brand-600"
                />
              </div>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#1fb959]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
            </div>

            <div className="mt-5 flex items-start gap-3">
              <SlidersHorizontal className="mt-2.5 h-4 w-4 shrink-0 text-brand-600" />
              <div className="flex flex-wrap gap-2">
                {['All', ...CATEGORIES].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    aria-pressed={activeCategory === cat}
                    className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                      activeCategory === cat
                        ? 'bg-navy-900 text-sun-400 shadow-md'
                        : 'bg-cream text-navy-700 hover:bg-navy-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Results */}
        <p className="mt-8 text-sm text-navy-700" role="status">
          Showing {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
          {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          {query.trim() ? ` matching “${query.trim()}”` : ''}
        </p>

        {filtered.length > 0 ? (
          <div className="mt-6 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-navy-200 bg-white py-20 text-center">
            <Search className="mx-auto h-10 w-10 text-navy-300" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-navy-900">
              No products found
            </h3>
            <p className="mt-2 text-sm text-navy-700">
              Try a different search or category. Need something else printed?
              Ask us on WhatsApp.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
