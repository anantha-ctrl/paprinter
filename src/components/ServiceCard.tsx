import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Service } from '@/data/services';
import { PRODUCTS, categoryLink } from '@/data/services';

interface ServiceCardProps {
  service: Service;
  index?: number;
}

/** A service category tile that opens the products page filtered to it. */
export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const Icon = service.icon;
  const count = PRODUCTS.filter((p) => p.category === service.name).length;
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link
        to={categoryLink(service.name)}
        className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-400/50 hover:shadow-xl hover:shadow-navy-950/10"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-900 transition-colors group-hover:bg-brand-600">
          <Icon className="h-6 w-6 text-sun-400 transition-colors group-hover:text-white" strokeWidth={1.5} />
        </span>
        <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-600">
          {count} products
        </p>
        <h3 className="mt-1 font-display text-2xl font-semibold leading-snug text-navy-950">
          {service.name}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-800/80">{service.description}</p>
        <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-navy-800 transition-colors group-hover:text-brand-600">
          Browse
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </motion.div>
  );
}
