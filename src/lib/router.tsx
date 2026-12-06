import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export interface EnquiryPrefill {
  destination?: string;
  experience?: string;
  tourTitle?: string;
}

interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string, prefill?: EnquiryPrefill) => void;
  enquiryPrefill: EnquiryPrefill;
  clearEnquiryPrefill: () => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

interface RouteSeo {
  title: string;
  description: string;
}

function getRouteSeo(pathname: string): RouteSeo {
  if (pathname === '/about') {
    return {
      title: 'About Us | Eclipse Adventures – Kenya Tour Operators',
      description:
        'Learn about Eclipse Adventures, our Kenya-based inbound and outbound travel specialists, mission, vision, core values, and personalized safari planning.',
    };
  }
  if (pathname === '/contact') {
    return {
      title: 'Contact Us & Plan Your Trip | Eclipse Adventures',
      description:
        'Request a free custom travel quote for Kenya safari tours, beach holidays, or outbound travel with Eclipse Adventures (+254714 433 600 / +254758 733 172 / +254745 815 450).',
    };
  }
  return {
    title: 'Eclipse Adventures – Kenya Safari Tours & African Travel',
    description:
      'Discover unforgettable Kenya safari tours, wildlife expeditions, Diani beach holidays, and tailored inbound and outbound travel with Eclipse Adventures.',
  };
}

function syncDocumentSeo(pathname: string) {
  const normalized = pathname === '/about' || pathname === '/contact' ? pathname : '/';
  const { title, description } = getRouteSeo(normalized);
  document.title = title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);

  const canonicalUrl = `${window.location.origin}${normalized}`;
  setMeta('meta[property="og:url"]', canonicalUrl);

  let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname || '/');
  const [search, setSearch] = useState<string>(() => window.location.search || '');
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill>({});

  useEffect(() => {
    syncDocumentSeo(pathname);
  }, [pathname]);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
      setSearch(window.location.search || '');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string, prefill?: EnquiryPrefill) => {
    if (prefill) {
      setEnquiryPrefill(prefill);
    }

    const [rawPath, hashPart] = to.split('#');
    const [nextPathname, nextSearch = ''] = (rawPath || '/').split('?');
    const normalizedPath = nextPathname.startsWith('/') ? nextPathname : `/${nextPathname}`;
    const fullUrl = `${normalizedPath}${nextSearch ? `?${nextSearch}` : ''}${hashPart ? `#${hashPart}` : ''}`;

    if (
      window.location.pathname + window.location.search !==
      normalizedPath + (nextSearch ? `?${nextSearch}` : '')
    ) {
      window.history.pushState({}, '', fullUrl);
    }
    setPathname(normalizedPath);
    setSearch(nextSearch ? `?${nextSearch}` : '');

    if (hashPart) {
      setTimeout(() => {
        const target = document.getElementById(hashPart);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const clearEnquiryPrefill = useCallback(() => {
    setEnquiryPrefill({});
  }, []);

  return (
    <RouterContext.Provider
      value={{ pathname, search, navigate, enquiryPrefill, clearEnquiryPrefill }}
    >
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
