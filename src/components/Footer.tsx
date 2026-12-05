import React from 'react';
import { Mail, MapPin, MessageCircle, Phone, Clock, ExternalLink } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useRouter } from '../lib/router';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const { navigate } = useRouter();

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  const whatsappUrl = siteConfig.buildWhatsAppUrl(
    'Hello Eclipse Adventures, I would like to enquire about planning an African safari.'
  );
  const mailtoUrl = siteConfig.buildMailtoUrl(
    'Safari Travel Enquiry – Eclipse Adventures',
    'Hello Eclipse Adventures team, I would like to request travel information.'
  );

  return (
    <footer className="bg-[#263B2D] text-[#F5F1E9] border-t border-[#F5A21B]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand & Introduction */}
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A21B] rounded-xl"
            >
              <BrandLogo variant="light" size="footer" />
            </a>
            <p className="text-sm text-[#F5F1E9]/85 leading-relaxed">
              Kenya-based tour and travel specialists crafting bespoke inbound African safaris,
              Indian Ocean escapes, and tailored outbound journeys.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Contact Us', path: '/contact' },
                { label: 'Popular Destinations', path: '/#destinations' },
                { label: 'Sample Safari Packages', path: '/#packages' },
                { label: 'Photo Gallery', path: '/#gallery' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => handleNav(e, link.path)}
                    className="text-[#F5F1E9]/80 hover:text-[#F5A21B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Travel Experiences */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white mb-4">
              Travel Experiences
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                'Wildlife Safaris',
                'Beach Holidays',
                'Mountain Adventures',
                'Cultural Experiences',
                'Luxury Getaways',
                'Family Holidays',
              ].map((exp) => (
                <li key={exp}>
                  <a
                    href="/#experiences"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/contact', { experience: exp });
                    }}
                    className="text-[#F5F1E9]/80 hover:text-[#F5A21B] transition-colors"
                  >
                    {exp}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="space-y-4">
            <h3 className="font-serif text-base font-semibold text-white">Connect With Us</h3>
            <ul className="space-y-3 text-sm text-[#F5F1E9]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F5A21B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {siteConfig.contact.isAddressConfigured
                    ? siteConfig.contact.officeAddress
                    : siteConfig.baseCity}
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#F5A21B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.contact.officeHours}</span>
              </li>

              {siteConfig.contact.isPhoneConfigured && (
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#F5A21B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col space-y-1">
                    {siteConfig.contact.phones.map((num: string) => (
                      <a
                        key={num}
                        href={`tel:${num.replace(/\s+/g, '')}`}
                        className="hover:text-[#F5A21B] transition-colors tabular-nums"
                      >
                        {num}
                      </a>
                    ))}
                  </div>
                </li>
              )}

              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F5A21B] shrink-0" aria-hidden="true" />
                {mailtoUrl ? (
                  <a href={mailtoUrl} className="hover:text-[#F5A21B] transition-colors">
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="text-left hover:text-[#F5A21B] transition-colors underline underline-offset-4 cursor-pointer"
                  >
                    Send an online travel enquiry
                  </button>
                )}
              </li>
            </ul>

            {/* WhatsApp & Social Links */}
            <div className="pt-2 space-y-3">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F5A21B] text-[#263B2D] text-xs font-semibold hover:bg-[#df9010] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              )}

              <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-xs">
                {siteConfig.socialLinks.map((social) =>
                  social.configured ? (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#F5F1E9]/80 hover:text-[#F5A21B] transition-colors"
                    >
                      <span>{social.label}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      key={social.id}
                      className="text-[#F5F1E9]/50"
                      title={`${social.label} URL can be configured in src/config/siteConfig.ts`}
                    >
                      {social.label}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#F5F1E9]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5F1E9]/70">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.companyName}. All rights reserved.
          </p>
          <p>Kenya Inbound &amp; Outbound Travel Specialists · Enquiries &amp; Custom Quotes</p>
        </div>
      </div>
    </footer>
  );
};
