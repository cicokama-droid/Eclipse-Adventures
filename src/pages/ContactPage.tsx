import React from 'react';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { siteConfig } from '../config/siteConfig';

export const ContactPage: React.FC = () => {
  const whatsappUrl = siteConfig.buildWhatsAppUrl(
    'Hello Eclipse Adventures, I would like to request a quote for a custom safari or holiday.'
  );
  const mailtoUrl = siteConfig.buildMailtoUrl(
    'Travel Quote Request – Eclipse Adventures',
    'Hello Eclipse Adventures team, I would like to discuss a customized itinerary.'
  );

  return (
    <div>
      {/* Header */}
      <section className="bg-[#263B2D] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold tracking-wider text-[#F5A21B]">
            Plan Your Trip With Eclipse Adventures
          </p>
          <h1
            className="font-serif text-4xl sm:text-5xl font-bold"
            style={{ textWrap: 'balance' }}
          >
            Contact &amp; Travel Enquiries
          </h1>
          <p className="text-base text-[#F5F1E9]/85 max-w-2xl leading-relaxed">
            Share your preferred travel dates, destinations, and party size. Our Kenya-based travel
            specialists will respond with a tailored, obligation-free itinerary proposal.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 bg-[#F5F1E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Enquiry Form */}
          <div className="lg:col-span-8">
            <EnquiryForm />
          </div>

          {/* Right: Configurable Contact Details & Channels */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#263B2D] text-white rounded-2xl p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-2xl font-semibold">Direct Contact</h2>
              <p className="text-sm text-[#F5F1E9]/80 leading-relaxed">
                Prefer to message us directly? Reach our team through your configured WhatsApp or
                email channels, or use the enquiry form alongside.
              </p>

              <ul className="space-y-4 text-sm text-[#F5F1E9]/90">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#F5A21B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-white">Location</p>
                    <p className="text-xs text-[#F5F1E9]/75">
                      {siteConfig.contact.isAddressConfigured
                        ? siteConfig.contact.officeAddress
                        : `${siteConfig.baseCity} (Office street address configurable in siteConfig.ts / .env)`}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#F5A21B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-white">Office Hours</p>
                    <p className="text-xs text-[#F5F1E9]/75">{siteConfig.contact.officeHours}</p>
                  </div>
                </li>

                {siteConfig.contact.isPhoneConfigured && (
                  <li className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#F5A21B] shrink-0 mt-1" aria-hidden="true" />
                    <div className="space-y-1">
                      <p className="font-medium text-white">Telephone</p>
                      <div className="flex flex-col space-y-1">
                        {siteConfig.contact.phones.map((num: string) => (
                          <a
                            key={num}
                            href={`tel:${num.replace(/\s+/g, '')}`}
                            className="text-xs text-[#F5A21B] hover:underline tabular-nums"
                          >
                            {num}
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>
                )}

                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#F5A21B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-white">Email Contact</p>
                    {mailtoUrl ? (
                      <a href={mailtoUrl} className="text-xs text-[#F5A21B] hover:underline">
                        {siteConfig.contact.email}
                      </a>
                    ) : (
                      <p className="text-xs text-[#F5F1E9]/75">
                        Configure <code className="text-[#F5A21B]">VITE_CONTACT_EMAIL</code> to
                        display your direct email link.
                      </p>
                    )}
                  </div>
                </li>
              </ul>

              <div className="pt-2 space-y-2.5">
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#F5A21B] hover:bg-[#df9010] text-[#263B2D] text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                ) : (
                  <div className="p-3.5 rounded-xl bg-white/10 text-xs text-[#F5F1E9]/85 leading-relaxed">
                    <p className="font-semibold text-[#F5A21B] mb-1">WhatsApp Quick Link</p>
                    <p>
                      Set <code className="text-white">VITE_WHATSAPP_NUMBER</code> in your
                      environment variables to activate the live WhatsApp chat button.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Social & Marketing Directory Profiles */}
            <div className="bg-white rounded-2xl p-6 border border-[#263B2D]/12 space-y-3">
              <h3 className="font-serif text-lg font-semibold text-[#263B2D]">
                Social &amp; Travel Channels
              </h3>
              <p className="text-xs text-[#263B2D]/75">
                Connect with Eclipse Adventures across configured marketing channels:
              </p>
              <ul className="space-y-2 text-sm">
                {siteConfig.socialLinks.map((link) => (
                  <li key={link.id} className="flex items-center justify-between">
                    <span className="text-[#263B2D] font-medium">{link.label}</span>
                    {link.configured ? (
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#71300F] hover:underline"
                      >
                        <span>Visit</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-xs text-[#263B2D]/50">Configurable</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
