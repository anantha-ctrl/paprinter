import { useSearchParams } from 'react-router-dom';

/**
 * Returns a function building the link that opens a product's details popup,
 * keeping the current category filter in the URL.
 */
export function useProductLink() {
  const [searchParams] = useSearchParams();
  return (id: string) => {
    const next = new URLSearchParams(searchParams);
    next.set('product', id);
    return `?${next.toString()}`;
  };
}
