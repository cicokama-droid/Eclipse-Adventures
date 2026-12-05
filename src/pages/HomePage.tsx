import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Info,
  MapPin,
  MessageSquareQuote,
  MinusCircle,
  Sparkles,
  X,
} from 'lucide-react';
import {
  customerTestimonials,
  DestinationItem,
  destinations,
  ExperienceCategory,
  GalleryItem,
  galleryItems,
  HERO_IMAGE,
  SafariPackage,
  safariPackages,
  SAFARI_CAMP_IMAGE,
  travelExperiences,
} from '../data/travelData';
import { siteConfig } from '../config/siteConfig';
import { useRouter } from '../lib/router';
import { VisualMedia } from '../components/VisualMedia';

const whyChooseUsItems = [
  {
    number: '01',
    title: 'Personalized Travel Experiences',
    description:
      'Every itinerary is shaped around your pace, group composition, and travel interests—never forced into a rigid template.',
  },
  {
    number: '02',
    title: 'Professional Travel Planning',
    description:
      'Clear route logistics, realistic transit times, and transparent proposals covering park routing, accommodation tiers, and transfers.',
  },
  {
    number: '03',
    title: 'Memorable African Adventures',
    description:
      'From sunrise savannah drives to lantern-lit bush dinners and turquoise coastal reefs, we focus on moments that stay with you.',
  },
  {
    number: '04',
    title: 'Knowledge of Kenyan Destinations',
    description:
      'Rooted in Kenya, our specialists advise firsthand on seasonal wildlife movements, conservancies, highland trails, and coastal retreats.',
  },
  {
    number: '05',
    title: 'Inbound & Outbound Travel Services',
    description:
      'Beyond welcoming international visitors to Kenya and East Africa, we coordinate curated outbound holidays for travellers departing from Kenya.',
  },
];

const packageFilterCategories: ('All' | ExperienceCategory)[] = [
  'All',
  'Wildlife Safaris',
  'Beach Holidays',
  'Mountain Adventures',
  'Luxury Getaways',
  'Family Holidays',
];

export const HomePage: React.FC = () => {
  const { navigate } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ExperienceCategory>('All');
  const [selectedTour, setSelectedTour] = useState<SafariPackage | null>(null);
  const [selectedDestination, setSelectedDestination] = useState<DestinationItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPackages =
    selectedCategory === 'All'
      ? safariPackages
      : safariPackages.filter((pkg) => pkg.category === selectedCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedTour(null);
        setSelectedDestination(null);
        setLightboxIndex(null);
      }
      if (lightboxIndex !== null) {
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % galleryItems.length));
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null ? galleryItems[lightboxIndex] : null;

  const getPrefillDestination = (destinationText: string) => {
    if (destinationText.includes('Maasai Mara')) return 'Maasai Mara';
    if (destinationText.includes('Amboseli')) return 'Amboseli National Park';
    if (destinationText.includes('Diani')) return 'Diani Beach';
    if (destinationText.includes('Mount Kenya')) return 'Mount Kenya';
    return 'Custom Multi-Destination Kenya Circuit';
  };

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative min-h-[86vh] flex items-center bg-[#263B2D] text-white overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="Open-top 4x4 safari Land Cruiser in Maasai Mara savannah with elephants and acacia tree at sunrise"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#16231a]/90 via-[#16231a]/65 to-[#16231a]/30"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
          <div className="max-w-2xl space-y-6">
            <p className="text-sm font-medium tracking-wide text-[#F5A21B]">
              Eclipse Adventures · Kenya Inbound &amp; Outbound Travel
            </p>
            <h1
              className="font-serif font-bold text-white leading-[1.1] tracking-tight"
              style={{ fontSize: 'clamp(2.35rem, 4.5vw, 4rem)', textWrap: 'balance' }}
            >
              Discover the Wild Beauty of Africa.
            </h1>
            <p className="text-base sm:text-lg text-[#F5F1E9]/90 leading-relaxed max-w-xl">
              Experience unforgettable African safaris, breathtaking destinations and extraordinary
              journeys with Eclipse Adventures.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('/#packages')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#F5A21B] hover:bg-[#df9010] text-[#263B2D] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Our Safaris</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/75 bg-black/20 hover:bg-white hover:text-[#263B2D] text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Plan Your Trip</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* A. INTRODUCTION */}
      <section id="intro" className="scroll-mt-20 py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#71300F]">
                Welcome to Eclipse Adventures
              </p>
              <h2
                className="font-serif text-3xl sm:text-4xl font-semibold text-[#263B2D] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Crafted in Kenya for Explorers Around the World
              </h2>
              <p className="text-base text-[#263B2D]/80 leading-relaxed">
                Eclipse Adventures is a Kenya-based tour and travel company dedicated to inbound
                African safaris and outbound international travel planning. Whether welcoming global
                visitors to Kenya’s savannahs, highlands, and Indian Ocean coastline or arranging
                tailored overseas getaways, we design journeys grounded in local insight and
                attentive care.
              </p>
              <p className="font-serif italic text-lg text-[#71300F]">
                "{siteConfig.slogan}"
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#263B2D] hover:text-[#71300F] transition-colors cursor-pointer"
                >
                  <span>Read About Our Story &amp; Approach</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] rounded-2xl overflow-hidden border border-[#263B2D]/10">
                <VisualMedia
                  media={{
                    type: 'photo',
                    src: SAFARI_CAMP_IMAGE,
                    alt: 'Warm lantern-lit safari tented camp dining terrace overlooking Kenyan plains at dusk',
                  }}
                  className="w-full h-full min-h-[320px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. OUR TRAVEL EXPERIENCES */}
      <section id="experiences" className="scroll-mt-20 py-16 sm:py-24 bg-[#F5F1E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold tracking-wider text-[#71300F]">
                Curated Ways to Travel
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#263B2D]">
                Our Travel Experiences
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#263B2D] hover:text-[#71300F] transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>Customize Your Experience</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {travelExperiences.map((exp) => (
              <article
                key={exp.id}
                onClick={() => navigate('/contact', { experience: exp.title })}
                className="group bg-white rounded-2xl overflow-hidden border border-[#263B2D]/10 hover:border-[#F5A21B] transition-colors duration-200 cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <VisualMedia
                    media={exp.media}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between space-y-3">
                  <div className="space-y-2">
                    <p className="text-xs text-[#71300F] font-medium">{exp.subtitle}</p>
                    <h3 className="font-serif text-xl font-semibold text-[#263B2D]">
                      {exp.title}
                    </h3>
                    <p className="text-sm text-[#263B2D]/75 leading-relaxed">{exp.description}</p>
                  </div>
                  <div className="pt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#263B2D] group-hover:text-[#71300F]">
                    <span>Enquire About {exp.title}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* C. POPULAR DESTINATIONS */}
      <section id="destinations" className="scroll-mt-20 py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold tracking-wider text-[#71300F]">
                Iconic Regions of Kenya
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#263B2D]">
                Popular Destinations
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {destinations.map((dest) => (
              <article
                key={dest.id}
                className="group rounded-2xl overflow-hidden border border-[#263B2D]/12 bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden">
                    <VisualMedia
                      media={dest.media}
                      className="w-full h-full"
                      imgClassName="group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <p className="text-xs text-[#263B2D]/60 font-medium">{dest.region}</p>
                    <h3 className="font-serif text-2xl font-semibold text-[#263B2D]">
                      {dest.name}
                    </h3>
                    <p className="text-sm text-[#263B2D]/80 leading-relaxed">
                      {dest.shortDescription}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => setSelectedDestination(dest)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#71300F] hover:text-[#263B2D] transition-colors cursor-pointer"
                  >
                    <span>Explore Destination</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* D. WHY CHOOSE US */}
      <section className="py-16 sm:py-24 bg-[#263B2D] text-[#F5F1E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#F5A21B]">
              Why Travel With Eclipse Adventures
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl font-semibold text-white"
              style={{ textWrap: 'balance' }}
            >
              Thoughtful Planning Meets Authentic Kenyan Hospitality
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUsItems.map((item) => (
              <div
                key={item.number}
                className="p-6 rounded-2xl border border-[#F5F1E9]/15 bg-[#1e3024] space-y-3"
              >
                <span className="font-serif text-2xl font-semibold text-[#F5A21B] tabular-nums block">
                  {item.number}.
                </span>
                <h3 className="font-serif text-xl font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-[#F5F1E9]/80 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. FEATURED SAFARI PACKAGES (Editable Sample Itineraries + Modal Inspection) */}
      <section id="packages" className="scroll-mt-20 py-16 sm:py-24 bg-[#F5F1E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold tracking-wider text-[#71300F]">
                Editable Sample Itineraries
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#263B2D]">
                Featured Safari Packages
              </h2>
              <p className="text-sm text-[#263B2D]/75">
                All packages below are editable sample routes. Request a tailored quote for current
                seasonal availability, preferred lodges, and custom durations.
              </p>
            </div>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter sample safari packages"
            className="flex flex-wrap items-center gap-2"
          >
            {packageFilterCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#263B2D] text-white'
                      : 'bg-white text-[#263B2D] border border-[#263B2D]/15 hover:border-[#F5A21B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredPackages.map((pkg) => (
              <article
                key={pkg.slug}
                className="bg-white rounded-2xl overflow-hidden border border-[#263B2D]/12 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden">
                    <VisualMedia media={pkg.media} className="w-full h-full" />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#71300F] font-medium">
                      <span>{pkg.destination}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pkg.duration}</span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#263B2D]">{pkg.title}</h3>
                    <p className="text-sm text-[#263B2D]/80 leading-relaxed">
                      {pkg.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedTour(pkg)}
                    className="flex-1 px-4 py-2.5 rounded-lg border border-[#263B2D]/25 text-[#263B2D] hover:bg-[#F5F1E9] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap text-center"
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/contact', {
                        destination: getPrefillDestination(pkg.destination),
                        experience: pkg.category,
                        tourTitle: pkg.title,
                      })
                    }
                    className="flex-1 px-4 py-2.5 rounded-lg bg-[#F5A21B] hover:bg-[#df9010] text-[#263B2D] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap text-center"
                  >
                    Enquire Now
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* F. PHOTO GALLERY */}
      <section id="gallery" className="scroll-mt-20 py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#71300F]">
              Through the Safari Lens
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#263B2D]">
              Moments Across Kenya
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {galleryItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A21B] cursor-pointer"
              >
                <VisualMedia
                  media={item.media}
                  className="w-full h-full"
                  imgClassName="group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16231a]/85 via-transparent to-transparent flex flex-col justify-end p-5">
                  <span className="text-xs text-[#F5A21B] font-medium">{item.location}</span>
                  <span className="font-serif text-lg font-semibold text-white">{item.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* G. TESTIMONIALS (Genuine Client Reviews Slot — zero fabricated quotes) */}
      <section className="py-16 sm:py-24 bg-[#F5F1E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#71300F]">
              Guest Stories &amp; Reviews
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#263B2D]">
              Traveller Reflections
            </h2>
          </div>

          {customerTestimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {customerTestimonials.map((review) => (
                <blockquote
                  key={review.id}
                  className="bg-white rounded-2xl p-6 border border-[#263B2D]/10 flex flex-col justify-between space-y-4"
                >
                  <p className="text-sm text-[#263B2D]/85 leading-relaxed">"{review.quote}"</p>
                  <footer className="text-xs text-[#263B2D]/65 space-y-0.5">
                    <p className="font-semibold text-[#263B2D]">{review.guestName}</p>
                    <p>
                      {review.originCountry} · {review.journeyTitle} · {review.travelMonthYear}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 sm:p-10 border border-[#263B2D]/10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-2.5">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#71300F]">
                  <MessageSquareQuote className="w-4 h-4" aria-hidden="true" />
                  <span>Verified Traveller Stories</span>
                </div>
                <p className="text-base text-[#263B2D]/85 leading-relaxed">
                  We publish only authentic feedback shared directly by guests who have travelled
                  with Eclipse Adventures. Have you recently returned from a safari or outbound
                  holiday with us, or would you like to discuss past trip itineraries with our team?
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#263B2D] hover:bg-[#1b2b20] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Compass className="w-4 h-4 text-[#F5A21B]" aria-hidden="true" />
                  <span>Connect With Our Specialists</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* H. FINAL CALL TO ACTION */}
      <section className="py-20 sm:py-24 bg-[#71300F] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2
            className="font-serif text-3xl sm:text-5xl font-bold text-white"
            style={{ textWrap: 'balance' }}
          >
            Your African Adventure Starts Here.
          </h2>
          <p className="text-base sm:text-lg text-[#F5F1E9]/90 max-w-xl mx-auto">
            Let us help you create unforgettable memories.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#F5A21B] hover:bg-[#df9010] text-[#263B2D] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Get a Free Travel Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Destination Detail Modal */}
      {selectedDestination && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedDestination.name}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedDestination(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden border border-[#263B2D]/15 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedDestination(null)}
              aria-label="Close destination details"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-lg bg-black/60 text-white hover:bg-black/80 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/9] w-full">
              <VisualMedia media={selectedDestination.media} className="w-full h-full" />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#71300F]">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{selectedDestination.region}</span>
                </div>
                <h3 className="font-serif text-3xl font-semibold text-[#263B2D]">
                  {selectedDestination.name}
                </h3>
                <p className="font-serif italic text-sm text-[#71300F]">
                  {selectedDestination.tagline}
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#263B2D]/80 leading-relaxed">
                {selectedDestination.fullDescription}
              </p>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold tracking-wider text-[#263B2D] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5A21B]" aria-hidden="true" />
                  <span>Key Attractions</span>
                </h4>
                <ul className="space-y-1.5 text-sm text-[#263B2D]/80 list-disc pl-5">
                  {selectedDestination.attractions.map((attr) => (
                    <li key={attr}>{attr}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-[#F5F1E9] space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#71300F]">
                  <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Best Time to Visit</span>
                </div>
                <p className="text-xs sm:text-sm text-[#263B2D]/80 leading-relaxed">
                  {selectedDestination.bestTimeToVisit}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedDestination(null)}
                  className="px-4 py-2.5 rounded-lg border border-[#263B2D]/20 text-[#263B2D] text-sm font-semibold hover:bg-[#F5F1E9] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const destName = selectedDestination.name;
                    setSelectedDestination(null);
                    navigate('/contact', { destination: destName });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F5A21B] hover:bg-[#df9010] text-[#263B2D] text-sm font-semibold cursor-pointer"
                >
                  <span>Plan a Visit to {selectedDestination.name}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sample Safari Package Detail Modal */}
      {selectedTour && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedTour.title}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedTour(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden border border-[#263B2D]/15 my-8 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedTour(null)}
              aria-label="Close sample itinerary"
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-lg bg-black/60 text-white hover:bg-black/80 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="overflow-y-auto">
              <div className="aspect-[16/8] w-full">
                <VisualMedia media={selectedTour.media} className="w-full h-full" />
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#71300F] font-medium">
                    <span>{selectedTour.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedTour.destination}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedTour.duration}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#263B2D]">
                    {selectedTour.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#263B2D]/80 leading-relaxed">
                    {selectedTour.overview}
                  </p>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-[#F5F1E9] text-xs sm:text-sm text-[#263B2D]/85">
                  <Info className="w-4 h-4 text-[#71300F] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    <strong>Editable Sample Template:</strong> Routes, durations, and inclusions are
                    fully customizable. Final quotes are tailored to your travel dates and lodge
                    preferences.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-serif text-lg font-semibold text-[#263B2D]">
                    Suggested Sample Itinerary
                  </h4>
                  <div className="space-y-3">
                    {selectedTour.suggestedItinerary.map((day) => (
                      <div
                        key={day.day}
                        className="p-4 rounded-xl border border-[#263B2D]/12 space-y-1"
                      >
                        <p className="text-xs font-semibold text-[#71300F]">{day.day}</p>
                        <p className="font-serif text-base font-semibold text-[#263B2D]">
                          {day.title}
                        </p>
                        <p className="text-xs sm:text-sm text-[#263B2D]/80">{day.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="p-4 rounded-xl border border-[#263B2D]/12 space-y-2">
                    <h4 className="font-serif text-base font-semibold text-[#263B2D]">
                      Sample Inclusions
                    </h4>
                    <ul className="space-y-1.5 text-xs text-[#263B2D]/80">
                      {selectedTour.included.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className="w-3.5 h-3.5 text-[#263B2D] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-4 rounded-xl border border-[#263B2D]/12 space-y-2">
                    <h4 className="font-serif text-base font-semibold text-[#263B2D]">
                      Sample Exclusions
                    </h4>
                    <ul className="space-y-1.5 text-xs text-[#263B2D]/80">
                      {selectedTour.excluded.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <MinusCircle
                            className="w-3.5 h-3.5 text-[#71300F] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#263B2D]/10">
                  <button
                    type="button"
                    onClick={() => setSelectedTour(null)}
                    className="px-4 py-2.5 rounded-lg border border-[#263B2D]/20 text-[#263B2D] text-sm font-semibold hover:bg-[#F5F1E9] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const tour = selectedTour;
                      setSelectedTour(null);
                      navigate('/contact', {
                        destination: getPrefillDestination(tour.destination),
                        experience: tour.category,
                        tourTitle: tour.title,
                      });
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F5A21B] hover:bg-[#df9010] text-[#263B2D] text-sm font-semibold cursor-pointer"
                  >
                    <span>Enquire About This Safari</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal for Homepage Gallery */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#263B2D] rounded-2xl overflow-hidden border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-lg bg-black/60 text-white hover:bg-black/80 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex - 1 + galleryItems.length) % galleryItems.length)
              }
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-lg bg-black/60 text-white hover:bg-black/80 flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % galleryItems.length)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-lg bg-black/60 text-white hover:bg-black/80 flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] w-full">
              <VisualMedia media={activeLightboxItem.media} className="w-full h-full" />
            </div>
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white">
              <div>
                <h3 className="font-serif text-xl font-semibold">{activeLightboxItem.title}</h3>
                <p className="text-xs text-[#F5A21B]">
                  {activeLightboxItem.location} · {activeLightboxItem.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(null);
                  navigate('/contact');
                }}
                className="px-4 py-2 rounded-lg bg-[#F5A21B] text-[#263B2D] text-xs font-semibold hover:bg-[#df9010] transition-colors cursor-pointer self-start sm:self-auto"
              >
                Plan a Similar Trip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
