import React from 'react';
import { ArrowRight, Globe2, MapPinned, ShieldCheck, Compass } from 'lucide-react';
import { AMBOSELI_IMAGE, HERO_IMAGE } from '../data/travelData';
import { siteConfig } from '../config/siteConfig';
import { useRouter } from '../lib/router';
import { VisualMedia } from '../components/VisualMedia';

const coreValues = [
  {
    title: 'Authentic Local Knowledge',
    description:
      'Every journey is shaped by firsthand understanding of Kenya’s national parks, conservancies, seasonal rhythms, and coastal communities.',
  },
  {
    title: 'Respectful & Responsible Travel',
    description:
      'We prioritize wildlife conservation etiquette, respectful cultural exchanges, and partnerships with local lodges and guides.',
  },
  {
    title: 'Transparent Proposals',
    description:
      'We communicate itinerary routes, inclusions, exclusions, and realistic travel times clearly before you confirm any plans.',
  },
  {
    title: 'Personal Care From Enquiry to Return',
    description:
      'From initial quote design to airport meet-and-greet and onward connections, travellers receive dedicated human support.',
  },
];

export const AboutPage: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#263B2D] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold tracking-wider text-[#F5A21B]">
              About Eclipse Adventures
            </p>
            <h1
              className="font-serif text-4xl sm:text-5xl font-bold leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Rooted in Kenya. Connected to the World.
            </h1>
            <p className="text-base sm:text-lg text-[#F5F1E9]/85 leading-relaxed max-w-2xl">
              Eclipse Adventures is a Kenyan tour and travel company connecting international and
              regional guests with unforgettable African safaris, coastal escapes, and thoughtfully
              planned outbound journeys.
            </p>
            <p className="font-serif italic text-lg text-[#F5A21B]">"{siteConfig.slogan}"</p>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/15">
              <VisualMedia
                media={{
                  type: 'photo',
                  src: AMBOSELI_IMAGE,
                  alt: 'Elephants traversing Amboseli plains with Mount Kilimanjaro behind',
                }}
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-[#F5F1E9] space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#71300F]">Our Mission</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#263B2D]">
              Crafting Meaningful, Stress-Free Journeys
            </h2>
            <p className="text-sm sm:text-base text-[#263B2D]/80 leading-relaxed">
              To deliver welcoming, well-organized, and deeply memorable safari and holiday
              experiences across Kenya and beyond—tailored to each traveller’s curiosity, pace, and
              comfort while supporting responsible tourism.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#F5F1E9] space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#71300F]">Our Vision</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#263B2D]">
              A Trusted Gateway to African Discovery
            </h2>
            <p className="text-sm sm:text-base text-[#263B2D]/80 leading-relaxed">
              To stand as a preferred Kenyan travel partner recognized by international visitors and
              local travellers alike for integrity, personal attention, and extraordinary journeys
              that celebrate Africa’s landscapes and hospitality.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-20 bg-[#F5F1E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#71300F]">What Guides Us</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#263B2D]">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => (
              <div
                key={val.title}
                className="bg-white rounded-2xl p-6 border border-[#263B2D]/10 space-y-3"
              >
                <span className="font-serif text-xl font-semibold text-[#F5A21B] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="font-serif text-lg font-semibold text-[#263B2D]">{val.title}</h3>
                <p className="text-sm text-[#263B2D]/75 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach & Inbound / Outbound Tourism */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5">
            <div className="h-full min-h-[300px] rounded-2xl overflow-hidden border border-[#263B2D]/10">
              <VisualMedia
                media={{
                  type: 'photo',
                  src: HERO_IMAGE,
                  alt: 'Safari Land Cruiser tracking wildlife across Maasai Mara savannah',
                }}
                className="w-full h-full min-h-[300px]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8 flex flex-col justify-center">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#71300F]">
                Our Approach to Travel
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#263B2D]">
                Inbound Safaris &amp; Outbound Travel Planning
              </h2>
              <p className="text-base text-[#263B2D]/80 leading-relaxed">
                Great travel balances anticipation with ease. We listen first—understanding when you
                plan to travel, who is joining you, and what matters most—before assembling a clear,
                customizable itinerary.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl border border-[#263B2D]/12 space-y-2.5">
                <MapPinned className="w-5 h-5 text-[#71300F]" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-[#263B2D]">
                  Inbound Kenya &amp; East Africa
                </h3>
                <p className="text-sm text-[#263B2D]/75 leading-relaxed">
                  Private and small-group wildlife safaris across Maasai Mara, Amboseli, Lake
                  Nakuru, and Tsavo, mountain treks on Mount Kenya, and Diani coastal holidays for
                  international guests.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-[#263B2D]/12 space-y-2.5">
                <Globe2 className="w-5 h-5 text-[#71300F]" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-[#263B2D]">
                  Outbound Holidays &amp; Tours
                </h3>
                <p className="text-sm text-[#263B2D]/75 leading-relaxed">
                  Tailored regional and international holiday planning for Kenya-based individuals,
                  families, and groups—handling itinerary design, accommodation coordination, and
                  travel guidance.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('/#packages')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#263B2D] hover:bg-[#1b2b20] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#F5A21B]" aria-hidden="true" />
                <span>Browse Sample Safaris</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F5A21B] hover:bg-[#df9010] text-[#263B2D] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Speak With Our Team</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Assurance Bar */}
      <section className="py-12 bg-[#263B2D] text-[#F5F1E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[#F5A21B] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-serif text-xl font-semibold text-white">
                Enquiry-First Custom Quotations
              </h3>
              <p className="text-sm text-[#F5F1E9]/80">
                Every itinerary proposal is built fresh around your dates and preferences—no hidden
                assumptions or generic off-the-shelf pricing.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="px-5 py-2.5 rounded-lg bg-[#F5A21B] hover:bg-[#df9010] text-[#263B2D] text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get a Free Travel Quote
          </button>
        </div>
      </section>
    </div>
  );
};
