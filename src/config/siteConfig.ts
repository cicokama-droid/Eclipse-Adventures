/**
 * Configurable Site & Marketing Settings for Eclipse Adventures.
 * Business contact defaults reflect the official number and email provided,
 * and can also be overridden via VITE_* environment variables.
 */

export interface SocialLinkConfig {
  id: 'instagram' | 'facebook' | 'tiktok' | 'tripadvisor' | 'google_business';
  label: string;
  url: string;
  configured: boolean;
}

const env =
  typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env
    : ({} as Record<string, string | undefined>);

const rawPhoneNumber = env.VITE_CONTACT_PHONE || '+254 721 994 748';
const rawWhatsappNumber = (env.VITE_WHATSAPP_NUMBER || rawPhoneNumber).replace(/[^\d]/g, '');
const rawContactEmail = env.VITE_CONTACT_EMAIL || 'info@eclipseadventures.co.ke';
const rawOfficeAddress = env.VITE_OFFICE_ADDRESS || '';

export const siteConfig = {
  companyName: 'Eclipse Adventures',
  slogan: "Life Is a Safari, Let's Conquer It Together.",
  country: 'Kenya',
  baseCity: 'Nairobi, Kenya',
  copyrightYear: new Date().getFullYear(),

  contact: {
    email: rawContactEmail,
    phone: rawPhoneNumber,
    whatsappNumber: rawWhatsappNumber,
    officeAddress: rawOfficeAddress,
    officeHours: env.VITE_OFFICE_HOURS || 'Monday – Saturday (East Africa Time, EAT)',
    isEmailConfigured: Boolean(rawContactEmail),
    isPhoneConfigured: Boolean(rawPhoneNumber),
    isWhatsappConfigured: Boolean(rawWhatsappNumber),
    isAddressConfigured: Boolean(rawOfficeAddress),
  },

  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      url: env.VITE_SOCIAL_INSTAGRAM || '',
      configured: Boolean(env.VITE_SOCIAL_INSTAGRAM),
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: env.VITE_SOCIAL_FACEBOOK || '',
      configured: Boolean(env.VITE_SOCIAL_FACEBOOK),
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      url: env.VITE_SOCIAL_TIKTOK || '',
      configured: Boolean(env.VITE_SOCIAL_TIKTOK),
    },
    {
      id: 'tripadvisor',
      label: 'Tripadvisor',
      url: env.VITE_SOCIAL_TRIPADVISOR || '',
      configured: Boolean(env.VITE_SOCIAL_TRIPADVISOR),
    },
    {
      id: 'google_business',
      label: 'Google Business Profile',
      url: env.VITE_SOCIAL_GOOGLE_BUSINESS || '',
      configured: Boolean(env.VITE_SOCIAL_GOOGLE_BUSINESS),
    },
  ] as SocialLinkConfig[],

  buildWhatsAppUrl(prefilledMessage: string): string | null {
    if (!rawWhatsappNumber) return null;
    return `https://wa.me/${rawWhatsappNumber}?text=${encodeURIComponent(prefilledMessage)}`;
  },

  buildMailtoUrl(subject: string, body: string): string | null {
    if (!rawContactEmail) return null;
    return `mailto:${rawContactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  },
};
