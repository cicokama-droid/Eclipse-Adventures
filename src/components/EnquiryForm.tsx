import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Send, MessageCircle, Mail } from 'lucide-react';
import { destinations, travelExperiences } from '../data/travelData';
import { siteConfig } from '../config/siteConfig';
import { useRouter } from '../lib/router';

interface EnquiryFormState {
  fullName: string;
  email: string;
  country: string;
  phone: string;
  destination: string;
  travelDate: string;
  travellers: string;
  experienceType: string;
  message: string;
}

interface FieldErrors {
  fullName?: string;
  email?: string;
  country?: string;
  phone?: string;
  travellers?: string;
}

export const EnquiryForm: React.FC = () => {
  const { enquiryPrefill, clearEnquiryPrefill } = useRouter();

  const [form, setForm] = useState<EnquiryFormState>({
    fullName: '',
    email: '',
    country: '',
    phone: '',
    destination: 'Maasai Mara',
    travelDate: '',
    travellers: '2',
    experienceType: 'Wildlife Safaris',
    message: '',
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState<string>('');

  useEffect(() => {
    if (enquiryPrefill.destination || enquiryPrefill.experience || enquiryPrefill.tourTitle) {
      setForm((prev) => ({
        ...prev,
        destination: enquiryPrefill.destination || prev.destination,
        experienceType: enquiryPrefill.experience || prev.experienceType,
        message: enquiryPrefill.tourTitle
          ? `I would like to request a custom travel quote based on the sample itinerary: ${enquiryPrefill.tourTitle}.`
          : prev.message,
      }));
      clearEnquiryPrefill();
    }
  }, [enquiryPrefill, clearEnquiryPrefill]);

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.country.trim()) {
      nextErrors.country = 'Please enter your country of residence.';
    }
    if (form.phone.trim() && !/^[+\d\s()-]{6,22}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number or leave this field blank.';
    }
    const count = Number(form.travellers);
    if (!form.travellers || Number.isNaN(count) || count < 1 || count > 50) {
      nextErrors.travellers = 'Please specify between 1 and 50 travellers.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus('submitting');
    setServerMessage('');

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus('error');
        setServerMessage(data?.error || 'Unable to submit your enquiry right now. Please try again.');
        return;
      }

      setStatus('success');
      setServerMessage(
        data?.message ||
          'Thank you. Your travel enquiry has been received by our team and is not a confirmed booking until we respond with a tailored proposal.'
      );
    } catch {
      setStatus('error');
      setServerMessage(
        'A network error occurred while submitting your enquiry. Please check your connection and try again.'
      );
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const summaryMessage = `Hello Eclipse Adventures, I am interested in ${form.experienceType} (${form.destination}) for ${form.travellers || '2'} traveller(s)${form.travelDate ? ` around ${form.travelDate}` : ''}.`;
  const whatsappUrl = siteConfig.buildWhatsAppUrl(summaryMessage);
  const mailtoUrl = siteConfig.buildMailtoUrl(
    `Travel Enquiry: ${form.destination} (${form.experienceType})`,
    `${summaryMessage}\n\nName: ${form.fullName || 'Guest'}\nCountry: ${form.country || '-'}\nNotes: ${form.message || '-'}`
  );

  if (status === 'success') {
    return (
      <div
        role="status"
        className="bg-white border border-[#263B2D]/15 rounded-2xl p-8 sm:p-10 space-y-5"
      >
        <div className="inline-flex items-center gap-2 text-[#263B2D] font-semibold text-sm">
          <CheckCircle2 className="w-5 h-5 text-[#263B2D]" aria-hidden="true" />
          <span>Enquiry Received</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#263B2D]">
          Asante, {form.fullName}. Your Safari Request Is With Us.
        </h3>
        <p className="text-[#263B2D]/80 leading-relaxed">{serverMessage}</p>
        <div className="p-4 rounded-xl bg-[#F5F1E9] text-sm text-[#263B2D]/85 space-y-1">
          <p className="font-medium text-[#263B2D]">Submitted Summary</p>
          <p>
            Destination: {form.destination} · Experience: {form.experienceType} · Travellers:{' '}
            {form.travellers}
            {form.travelDate ? ` · Preferred Date: ${form.travelDate}` : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setForm((prev) => ({ ...prev, message: '' }));
          }}
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#263B2D] text-white text-sm font-medium hover:bg-[#1b2b20] transition-colors cursor-pointer"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#263B2D]/12 rounded-2xl p-6 sm:p-8 lg:p-10 space-y-6"
    >
      <div className="space-y-1.5">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#263B2D]">
          Request a Tailored Travel Quote
        </h2>
        <p className="text-sm text-[#263B2D]/75">
          This is a bespoke enquiry form (not a payment or instant booking system). Share your
          travel preferences and our specialists will prepare a personalized itinerary proposal.
        </p>
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-xl bg-[#71300F]/10 border border-[#71300F]/25 text-[#71300F] text-sm"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-[#263B2D] mb-1.5">
            Full Name <span className="text-[#71300F]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className={`w-full px-3.5 py-2.5 rounded-lg border bg-white text-[#263B2D] text-sm focus:outline-none focus:ring-2 focus:ring-[#F5A21B] ${
              errors.fullName ? 'border-[#71300F]' : 'border-[#263B2D]/20'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-[#71300F] font-medium">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[#263B2D] mb-1.5">
            Email Address <span className="text-[#71300F]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className={`w-full px-3.5 py-2.5 rounded-lg border bg-white text-[#263B2D] text-sm focus:outline-none focus:ring-2 focus:ring-[#F5A21B] ${
              errors.email ? 'border-[#71300F]' : 'border-[#263B2D]/20'
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#71300F] font-medium">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="country" className="block text-sm font-medium text-[#263B2D] mb-1.5">
            Country of Residence <span className="text-[#71300F]">*</span>
          </label>
          <input
            id="country"
            name="country"
            type="text"
            required
            value={form.country}
            onChange={handleChange}
            placeholder="e.g., United Kingdom, Kenya, United States"
            className={`w-full px-3.5 py-2.5 rounded-lg border bg-white text-[#263B2D] text-sm focus:outline-none focus:ring-2 focus:ring-[#F5A21B] ${
              errors.country ? 'border-[#71300F]' : 'border-[#263B2D]/20'
            }`}
          />
          {errors.country && (
            <p className="mt-1 text-xs text-[#71300F] font-medium">{errors.country}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-[#263B2D] mb-1.5">
            Phone / WhatsApp Number (Optional)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="Include country code"
            className={`w-full px-3.5 py-2.5 rounded-lg border bg-white text-[#263B2D] text-sm focus:outline-none focus:ring-2 focus:ring-[#F5A21B] ${
              errors.phone ? 'border-[#71300F]' : 'border-[#263B2D]/20'
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#71300F] font-medium">{errors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="destination" className="block text-sm font-medium text-[#263B2D] mb-1.5">
            Destination of Interest
          </label>
          <select
            id="destination"
            name="destination"
            value={form.destination}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#263B2D]/20 bg-white text-[#263B2D] text-sm focus:outline-none focus:ring-2 focus:ring-[#F5A21B]"
          >
            {destinations.map((d) => (
              <option key={d.id} value={d.name}>
                {d.name}
              </option>
            ))}
            <option value="Custom Multi-Destination Kenya Circuit">
              Custom Multi-Destination Kenya Circuit
            </option>
            <option value="Outbound International Holiday">Outbound International Holiday</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="experienceType"
            className="block text-sm font-medium text-[#263B2D] mb-1.5"
          >
            Type of Experience
          </label>
          <select
            id="experienceType"
            name="experienceType"
            value={form.experienceType}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#263B2D]/20 bg-white text-[#263B2D] text-sm focus:outline-none focus:ring-2 focus:ring-[#F5A21B]"
          >
            {travelExperiences.map((exp) => (
              <option key={exp.id} value={exp.title}>
                {exp.title}
              </option>
            ))}
            <option value="Outbound Travel Planning">Outbound Travel Planning</option>
          </select>
        </div>

        <div>
          <label htmlFor="travelDate" className="block text-sm font-medium text-[#263B2D] mb-1.5">
            Preferred Travel Date
          </label>
          <input
            id="travelDate"
            name="travelDate"
            type="date"
            value={form.travelDate}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#263B2D]/20 bg-white text-[#263B2D] text-sm focus:outline-none focus:ring-2 focus:ring-[#F5A21B]"
          />
        </div>

        <div>
          <label htmlFor="travellers" className="block text-sm font-medium text-[#263B2D] mb-1.5">
            Number of Travellers
          </label>
          <input
            id="travellers"
            name="travellers"
            type="number"
            min={1}
            max={50}
            value={form.travellers}
            onChange={handleChange}
            className={`w-full px-3.5 py-2.5 rounded-lg border bg-white text-[#263B2D] text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F5A21B] ${
              errors.travellers ? 'border-[#71300F]' : 'border-[#263B2D]/20'
            }`}
          />
          {errors.travellers && (
            <p className="mt-1 text-xs text-[#71300F] font-medium">{errors.travellers}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-[#263B2D] mb-1.5">
          Additional Message &amp; Preferences
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your preferred accommodation style, duration, children travelling, or special interests..."
          className="w-full px-3.5 py-2.5 rounded-lg border border-[#263B2D]/20 bg-white text-[#263B2D] text-sm focus:outline-none focus:ring-2 focus:ring-[#F5A21B]"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#F5A21B] hover:bg-[#df9010] disabled:opacity-60 text-[#263B2D] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{status === 'submitting' ? 'Sending Enquiry...' : 'Submit Travel Enquiry'}</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#263B2D]/25 text-[#263B2D] hover:bg-[#F5F1E9] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#263B2D]" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          )}
          {mailtoUrl && (
            <a
              href={mailtoUrl}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#263B2D]/25 text-[#263B2D] hover:bg-[#F5F1E9] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-[#263B2D]" aria-hidden="true" />
              <span>Email Directly</span>
            </a>
          )}
        </div>
      </div>
    </form>
  );
};
