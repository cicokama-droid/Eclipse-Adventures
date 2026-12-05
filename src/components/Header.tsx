import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useRouter } from '../lib/router';
import { BrandLogo } from './BrandLogo';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact Us', path: '/contact' },
];

export const Header: React.FC = () => {
  const { pathname, navigate } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    navigate(path);
  };

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/' || pathname === '';
    return pathname === path;
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#263B2D]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Uploaded Business Logo */}
        <a
          href="/"
          onClick={(e) => handleNav(e, '/')}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A21B] rounded-md shrink-0"
          aria-label="Eclipse Adventures Home"
        >
          <BrandLogo variant="dark" size="header" />
        </a>

        {/* Zone 2: Three-Page Navigation Links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => {
            const active = isActive(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNav(e, item.path)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A21B] rounded ${
                  active
                    ? 'text-[#71300F]'
                    : 'text-[#263B2D]/80 hover:text-[#263B2D]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#F5A21B] transition-transform duration-150 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#263B2D] bg-[#F5A21B] hover:bg-[#df9010] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263B2D]"
          >
            Plan Your Trip
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#263B2D] hover:bg-[#F5F1E9] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A21B]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#263B2D]/10 px-4 py-5 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navLinks.map((item) => {
              const active = isActive(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNav(e, item.path)}
                  className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#F5F1E9] text-[#71300F] font-semibold'
                      : 'text-[#263B2D] hover:bg-[#F5F1E9]/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#263B2D]/10">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('/contact');
                }}
                className="w-full py-3 px-4 text-center text-sm font-semibold text-[#263B2D] bg-[#F5A21B] hover:bg-[#df9010] rounded-lg transition-colors"
              >
                Plan Your Trip
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
