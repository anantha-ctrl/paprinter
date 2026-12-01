import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_NAME = 'PA Printers';

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} | ${SITE_NAME}`;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
  }, [title, description]);
}

/**
 * Scrolls to the section named in the URL hash (e.g. /#contact) whenever a
 * link is followed — including clicking the same link twice.
 */
export function ScrollToHash() {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    if (id === 'home') {
      window.scrollTo({ top: 0 });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ block: 'start' });
  }, [hash, key]);

  return null;
}
