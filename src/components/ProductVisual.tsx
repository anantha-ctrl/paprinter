import { useState } from 'react';
import type { Product } from '@/data/services';

interface ProductVisualProps {
  product: Product;
  /** "card" for product cards, "large" for the detail page. */
  size?: 'card' | 'large';
  eager?: boolean;
}

/** Photo formats tried in order for public/images/printing/<id>.<ext>. */
const EXTENSIONS = ['jpg', 'png', 'webp'];

/**
 * Shows the product photo (public/images/printing/<id>.jpg, .png or .webp).
 * If no photo loads, falls back to the category icon on a navy panel.
 * Fills its (relative, sized) parent.
 */
export default function ProductVisual({ product, size = 'card', eager = false }: ProductVisualProps) {
  const [attempt, setAttempt] = useState(0);
  const Icon = product.icon;
  const large = size === 'large';

  if (attempt < EXTENSIONS.length) {
    const src = product.image.replace(/\.jpg$/, `.${EXTENSIONS[attempt]}`);
    return (
      <img
        key={src}
        src={src}
        alt={product.name}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setAttempt((a) => a + 1)}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    );
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-navy-800 to-navy-950">
      <div
        className={`absolute rounded-full bg-brand-500/25 blur-3xl ${large ? '-right-16 -top-16 h-72 w-72' : '-right-10 -top-10 h-40 w-40'}`}
        aria-hidden="true"
      />
      <div
        className={`absolute rounded-full bg-sun-400/15 blur-3xl ${large ? '-bottom-20 -left-16 h-64 w-64' : '-bottom-12 -left-8 h-36 w-36'}`}
        aria-hidden="true"
      />
      <span
        className={`relative flex items-center justify-center rounded-full border border-sun-400/40 bg-navy-950/60 transition-transform duration-500 group-hover:scale-110 ${large ? 'h-44 w-44' : 'h-24 w-24'}`}
      >
        <Icon
          className={`text-sun-400 ${large ? 'h-20 w-20' : 'h-11 w-11'}`}
          strokeWidth={large ? 1 : 1.25}
          aria-hidden="true"
        />
      </span>
    </div>
  );
}
