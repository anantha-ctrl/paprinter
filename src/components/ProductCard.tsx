import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import ProductVisual from '@/components/ProductVisual';
import type { Product } from '@/data/services';
import { categoryLink, whatsappLink } from '@/data/services';
import { useProductLink } from '@/lib/productLink';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const productLink = useProductLink();
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-navy-950/10"
    >
      <Link
        to={productLink(product.id)}
        preventScrollReset
        aria-label={`View details of ${product.name}`}
        className="relative block aspect-[4/3] overflow-hidden bg-navy-950"
      >
        <ProductVisual product={product} />
        <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-navy-950/85 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-cream backdrop-blur transition-transform duration-300 group-hover:translate-y-0">
          <Eye className="h-4 w-4" /> View Details
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <Link
          to={categoryLink(product.category)}
          title={product.category}
          className="truncate text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-600 hover:underline"
        >
          {product.category}
        </Link>
        {/* Fixed heights (2-line title, 3-line description) keep every card in a row aligned. */}
        <h3 className="mt-2.5 line-clamp-2 min-h-[2.75em] font-display text-xl font-semibold leading-snug text-navy-950">
          <Link
            to={productLink(product.id)}
            preventScrollReset
            title={product.name}
            className="transition-colors hover:text-brand-600"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 min-h-[4.875em] text-sm leading-relaxed text-navy-800/80">
          {product.description}
        </p>

        <div className="mt-5 flex flex-1 items-end gap-3">
          <a
            href={whatsappLink(product)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#1fb959] hover:shadow-md hover:shadow-[#25D366]/30"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            Enquire
          </a>
          <Link
            to={productLink(product.id)}
            preventScrollReset
            className="flex items-center justify-center rounded-full border border-navy-800 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-navy-800 transition-all hover:bg-navy-800 hover:text-cream"
          >
            Details
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
