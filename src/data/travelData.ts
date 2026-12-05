export type ExperienceCategory =
  | 'Wildlife Safaris'
  | 'Beach Holidays'
  | 'Mountain Adventures'
  | 'Cultural Experiences'
  | 'Luxury Getaways'
  | 'Family Holidays'
  | 'Outbound Travel';

export type SceneArtId = 'nakuru' | 'tsavo' | 'cultural' | 'family' | 'outbound';

export interface MediaVisual {
  type: 'photo' | 'art';
  src?: string;
  artId?: SceneArtId;
  alt: string;
}

export interface DestinationItem {
  id: string;
  slug: string;
  name: string;
  region: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  attractions: string[];
  bestTimeToVisit: string;
  media: MediaVisual;
}

export interface TravelExperienceItem {
  id: string;
  slug: string;
  title: ExperienceCategory;
  subtitle: string;
  description: string;
  idealFor: string;
  highlights: string[];
  media: MediaVisual;
}

export interface ItineraryDay {
  day: string;
  title: string;
  description: string;
}

export interface SafariPackage {
  slug: string;
  title: string;
  destination: string;
  destinationSlug: string;
  category: ExperienceCategory;
  duration: string;
  shortDescription: string;
  overview: string;
  highlights: string[];
  suggestedItinerary: ItineraryDay[];
  included: string[];
  excluded: string[];
  importantInfo: string[];
  media: MediaVisual;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: 'Savannah & Wildlife' | 'Coast & Diani' | 'Mountains & Highlands' | 'Safari Camps';
  media: MediaVisual;
}

export interface CustomerTestimonial {
  id: string;
  guestName: string;
  originCountry: string;
  journeyTitle: string;
  travelMonthYear: string;
  quote: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_maasai_mara_1796466506731.jpg';
export const AMBOSELI_IMAGE = '/src/assets/images/dest_amboseli_kilimanjaro_1796466506242.jpg';
export const DIANI_IMAGE = '/src/assets/images/dest_diani_beach_1796466506959.jpg';
export const LEOPARD_IMAGE = '/src/assets/images/exp_wildlife_leopard_1796466508490.jpg';
export const MOUNT_KENYA_IMAGE = '/src/assets/images/exp_mount_kenya_1796466507944.jpg';
export const SAFARI_CAMP_IMAGE = '/src/assets/images/exp_safari_camp_1796466508652.jpg';

export const travelExperiences: TravelExperienceItem[] = [
  {
    id: 'wildlife-safaris',
    slug: 'wildlife-safaris',
    title: 'Wildlife Safaris',
    subtitle: 'Private 4x4 Game Drives & Big Five Encounters',
    description:
      'Traverse Kenya’s celebrated reserves with knowledgeable local driver-guides in custom pop-top safari vehicles designed for clear wildlife viewing and photography.',
    idealFor: 'First-time safari travellers, wildlife photographers, and nature enthusiasts',
    highlights: [
      'Private or small-group game drives timed for early morning and late afternoon wildlife activity',
      'Flexible pacing across Maasai Mara, Amboseli, Lake Nakuru, and Tsavo ecosystems',
      'Optional hot-air balloon flights and guided bush walks where reserve rules permit',
    ],
    media: {
      type: 'photo',
      src: LEOPARD_IMAGE,
      alt: 'African leopard resting on a weathered acacia branch in golden late-afternoon light in Kenya',
    },
  },
  {
    id: 'beach-holidays',
    slug: 'beach-holidays',
    title: 'Beach Holidays',
    subtitle: 'Indian Ocean Escapes Along Kenya’s Coastline',
    description:
      'Unwind on powdery white coral sands in Diani, Watamu, or Lamu after an inland safari, or plan a dedicated coastal retreat with reef excursions and dhow sailing.',
    idealFor: 'Post-safari relaxation, honeymooners, and coastal sun seekers',
    highlights: [
      'Seamless flight connections from safari airstrips straight to the Kenyan coast',
      'Snorkelling, coral reef marine park visits, and traditional sunset dhow cruises',
      'Curated beachfront boutique hotels, villas, and Swahili-inspired coastal retreats',
    ],
    media: {
      type: 'photo',
      src: DIANI_IMAGE,
      alt: 'Diani Beach white sands, turquoise Indian Ocean water, and a traditional dhow sailboat in Kenya',
    },
  },
  {
    id: 'mountain-adventures',
    slug: 'mountain-adventures',
    title: 'Mountain Adventures',
    subtitle: 'Highland Treks & Alpine Summits',
    description:
      'Step above the savannah into crisp alpine air on guided Mount Kenya treks, Aberdare ridges, or East African highland routes supported by experienced mountain crews.',
    idealFor: 'Active hikers, trekkers, and outdoor adventure travellers',
    highlights: [
      'Acclimatization-focused itineraries via Sirimon, Chogoria, or Naro Moru trails',
      'Guided ascents to Point Lenana with porters, cooks, and mountain safety planning',
      'Scenic highland extensions through bamboo forests, moorlands, and glacial tarns',
    ],
    media: {
      type: 'photo',
      src: MOUNT_KENYA_IMAGE,
      alt: 'Jagged alpine spires of Mount Kenya illuminated by golden dawn light above misty valleys',
    },
  },
  {
    id: 'cultural-experiences',
    slug: 'cultural-experiences',
    title: 'Cultural Experiences',
    subtitle: 'Respectful Heritage & Community Encounters',
    description:
      'Connect authentically with Kenya’s diverse living traditions—from Maasai and Samburu pastoralist communities to centuries-old Swahili coastal towns.',
    idealFor: 'Culturally curious travellers seeking meaningful local exchange',
    highlights: [
      'Community-hosted visits guided with respect for local traditions and fair benefit',
      'Historic stone-town heritage walks, spice markets, and artisanal craft workshops',
      'Storytelling evenings around the camp fire celebrating Kenyan hospitality',
    ],
    media: {
      type: 'art',
      artId: 'cultural',
      alt: 'Editorial savannah sunset and traditional Kenyan geometric heritage motif artwork',
    },
  },
  {
    id: 'luxury-getaways',
    slug: 'luxury-getaways',
    title: 'Luxury Getaways',
    subtitle: 'Intimate Tented Camps & Tailored Comfort',
    description:
      'Experience the wilderness without sacrificing serenity—handpicked boutique camps, private conservancies, fly-in transfers, and attentive personal service.',
    idealFor: 'Couples, milestone celebrations, and discerning travellers',
    highlights: [
      'Secluded eco-camps in private conservancies with uncrowded wildlife sightings',
      'Bush breakfasts, lantern-lit savannah dinners, and sundowners overlooking the plains',
      'Light-aircraft transfers minimizing road transit time between parks and the coast',
    ],
    media: {
      type: 'photo',
      src: SAFARI_CAMP_IMAGE,
      alt: 'Lantern-lit luxury safari tented camp dining deck overlooking the Kenyan savannah at dusk',
    },
  },
  {
    id: 'family-holidays',
    slug: 'family-holidays',
    title: 'Family Holidays',
    subtitle: 'Multi-Generational Safaris & Coastal Fun',
    description:
      'Thoughtfully paced itineraries designed for parents, children, and grandparents—balancing engaging wildlife discovery with comfortable travel times and family suites.',
    idealFor: 'Families with children and multi-generational travel groups',
    highlights: [
      'Private safari vehicles allowing flexible game-drive lengths for younger travellers',
      'Family cottages, interconnecting rooms, and kid-friendly bush learning activities',
      'Easy bush-and-beach combinations pairing gentle wildlife parks with Diani sands',
    ],
    media: {
      type: 'art',
      artId: 'family',
      alt: 'Warm golden savannah plains with elephant silhouettes representing family safaris in Kenya',
    },
  },
];

export const destinations: DestinationItem[] = [
  {
    id: 'maasai-mara',
    slug: 'maasai-mara',
    name: 'Maasai Mara',
    region: 'South-West Kenya',
    tagline: 'Endless Savannah Plains & Iconic Big Cat Territory',
    shortDescription:
      'Kenya’s premier wildlife reserve, celebrated for sweeping golden grasslands, dense predator populations, and the seasonal Great Migration river crossings.',
    fullDescription:
      'Maasai Mara National Reserve and its bordering community conservancies form one of Africa’s most rewarding wildlife ecosystems. Rolling acacia-dotted plains sustain lions, leopards, cheetahs, elephants, giraffes, and vast herds of plains game year-round, with dramatic seasonal drama along the Mara River.',
    attractions: [
      'Year-round Big Five wildlife viewing across open savannah',
      'Seasonal wildebeest and zebra migration crossings (July–October, nature-dependent)',
      'Sunrise hot-air balloon safaris and Mara River hippo pools',
      'Neighbouring private conservancies offering night drives and walking safaris',
    ],
    bestTimeToVisit:
      'Editable seasonal guide: Dry months (late June to October and January to February) typically offer clear grass visibility and pleasant conditions; green months (March to May and November) bring lush landscapes, migratory birds, and quieter sightings.',
    media: {
      type: 'photo',
      src: HERO_IMAGE,
      alt: 'Open-top 4x4 safari Land Cruiser in Maasai Mara overlooking elephants and a flat-topped acacia tree at sunrise',
    },
  },
  {
    id: 'amboseli-national-park',
    slug: 'amboseli-national-park',
    name: 'Amboseli National Park',
    region: 'Southern Kenya',
    tagline: 'Free-Ranging Elephants Beneath Mount Kilimanjaro',
    shortDescription:
      'Renowned for large elephant herds silhouetted against the snow-capped summit of Mount Kilimanjaro across open marshes and dust plains.',
    fullDescription:
      'Set in southern Kenya near the Tanzanian border, Amboseli pairs expansive seasonal wetlands with arid lakebeds fed by underground meltwater from Mount Kilimanjaro. Clear early mornings reveal Africa’s highest peak towering above elephant families, buffalo, and prolific birdlife.',
    attractions: [
      'Close-range viewing of long-studied elephant herds',
      'Observation Hill panoramic views across the swamps and Kilimanjaro massif',
      'Diverse habitats supporting cheetahs, lions, giraffes, and over 400 bird species',
      'Authentic Maasai cultural visits in surrounding community ranches',
    ],
    bestTimeToVisit:
      'Editable seasonal guide: June to October and January to February generally bring drier tracks and crisp morning mountain views, though wildlife remains resident throughout the year.',
    media: {
      type: 'photo',
      src: AMBOSELI_IMAGE,
      alt: 'Family herd of African elephants walking through Amboseli National Park beneath snow-capped Mount Kilimanjaro',
    },
  },
  {
    id: 'lake-nakuru',
    slug: 'lake-nakuru',
    name: 'Lake Nakuru',
    region: 'Great Rift Valley, Kenya',
    tagline: 'Rift Valley Birdlife & White Rhino Sanctuary',
    shortDescription:
      'A scenic Great Rift Valley alkaline lake surrounded by yellow-barked fever trees, rocky escarpments, and protected black and white rhino habitats.',
    fullDescription:
      'Just a few hours northwest of Nairobi, Lake Nakuru National Park blends dramatic Rift Valley topography with rich wildlife diversity. Its acacia woodlands shelter Rothschild’s giraffes, leopards, lions, and thriving rhino populations, while the lake shores attract pelicans, cormorants, and flamingos depending on water levels.',
    attractions: [
      'Protected sanctuary for both black and southern white rhinoceros',
      'Baboon Cliff and Out of Africa viewpoints overlooking the Rift Valley',
      'Makalia Falls, euphorbia forests, and yellow-barked acacia groves',
      'Rich waterfowl and raptor diversity along the alkaline shoreline',
    ],
    bestTimeToVisit:
      'Editable seasonal guide: Accessible year-round thanks to well-maintained park roads; drier months between June–March offer easy game drives, while wetter months turn the escarpments emerald green.',
    media: {
      type: 'art',
      artId: 'nakuru',
      alt: 'Editorial Rift Valley Lake Nakuru shoreline illustration with fever acacia trees and flamingos',
    },
  },
  {
    id: 'tsavo-national-parks',
    slug: 'tsavo-national-parks',
    name: 'Tsavo National Parks',
    region: 'South-East Kenya',
    tagline: 'Red-Earth Wilderness & Volcanic Landscapes',
    shortDescription:
      'Kenya’s largest combined wilderness—Tsavo East and Tsavo West—famous for red-dusted elephants, Mzima Springs, and vast untamed horizons.',
    fullDescription:
      'Splitting gracefully between the Nairobi–Mombasa corridor, Tsavo East’s sweeping semi-arid plains and the Yatta Plateau contrast dramatically with Tsavo West’s volcanic cones, Shetani lava flows, and crystal-clear Mzima Springs. Tsavo bridges inland safaris effortlessly with the Kenyan coast.',
    attractions: [
      'Iconic dust-bathed red elephants of Tsavo East and Galana River',
      'Underwater hippo and fish viewing chamber at Mzima Springs',
      'Shetani Lava Flows, Chaimu Crater, and Ngulia Rhino Sanctuary',
      'Convenient rail and road access linking Nairobi and Mombasa/Diani',
    ],
    bestTimeToVisit:
      'Editable seasonal guide: June to October and January to February bring concentrated wildlife around rivers and waterholes; green-season visits reward travellers with dramatic skies and blooming baobabs.',
    media: {
      type: 'art',
      artId: 'tsavo',
      alt: 'Editorial Tsavo wilderness illustration featuring baobab trees and red-earth savannah horizon',
    },
  },
  {
    id: 'diani-beach',
    slug: 'diani-beach',
    name: 'Diani Beach',
    region: 'South Coast, Kenya',
    tagline: 'Turquoise Indian Ocean & Coral Reef Serenity',
    shortDescription:
      'Powder-soft white beaches lined with swaying palms and coral reefs, ideal for post-safari coastal recovery and ocean adventures.',
    fullDescription:
      'Stretching along Kenya’s southern Indian Ocean coast, Diani Beach pairs calm turquoise lagoons protected by an offshore coral barrier with lush coastal forests home to colobus monkeys. Whether sailing aboard a traditional dhow to Kisite-Mpunguti Marine Park or relaxing beneath beachfront palms, Diani completes any Kenyan journey.',
    attractions: [
      'Coral reef snorkelling and diving excursions to Kisite-Mpunguti Marine Park',
      'Traditional Swahili dhow sailing, kitesurfing, and paddleboarding',
      'Shimba Hills National Reserve day trips for coastal rainforest wildlife',
      'Colobus Conservation forest walks and fresh coastal Swahili dining',
    ],
    bestTimeToVisit:
      'Editable seasonal guide: Warm tropical temperatures year-round; December to March and July to October are especially favoured for bright sunshine and calm ocean visibility.',
    media: {
      type: 'photo',
      src: DIANI_IMAGE,
      alt: 'White sandy shore and turquoise lagoon at Diani Beach Kenya with palm trees and wooden dhow boat',
    },
  },
  {
    id: 'mount-kenya',
    slug: 'mount-kenya',
    name: 'Mount Kenya',
    region: 'Central Highlands, Kenya',
    tagline: 'Equatorial Glaciers & Afro-Alpine Wilderness',
    shortDescription:
      'Africa’s second-highest massif rising above emerald rainforests, bamboo belts, and volcanic valleys dotted with giant lobelias.',
    fullDescription:
      'A UNESCO-listed highland sanctuary straddling the equator, Mount Kenya rewards trekkers and nature lovers with extraordinary ecological diversity. Ascend through montane forest and heather moorland toward Point Lenana, or explore lower-altitude lodges and wildlife conservancies nestled on the mountain’s scenic foothills.',
    attractions: [
      'Guided summit treks to Point Lenana (4,985m) along Sirimon and Chogoria routes',
      'Unique Afro-alpine flora including giant groundsels and lobelias',
      'Scenic glacial tarns, Gorges Valley, and Nithi Falls waterfalls',
      'Foothill wildlife sanctuaries in neighbouring Laikipia and Nanyuki',
    ],
    bestTimeToVisit:
      'Editable seasonal guide: January to February and July to October generally offer the clearest mountain skies and driest trekking trails.',
    media: {
      type: 'photo',
      src: MOUNT_KENYA_IMAGE,
      alt: 'Mount Kenya dramatic volcanic peaks at sunrise surrounded by mist and alpine moorland flora',
    },
  },
];

export const safariPackages: SafariPackage[] = [
  {
    slug: 'maasai-mara-signature-safari',
    title: 'Maasai Mara Signature Savannah Safari',
    destination: 'Maasai Mara',
    destinationSlug: 'maasai-mara',
    category: 'Wildlife Safaris',
    duration: '4 Days / 3 Nights (Editable Sample)',
    featured: true,
    shortDescription:
      'An immersive road or fly-in sample itinerary focused on Maasai Mara’s open plains, big cat territories, and sunset savannah drives.',
    overview:
      'Designed as a flexible starting template for international and regional travellers, this Maasai Mara sample itinerary maximizes time in prime wildlife corridors without rushing. Every element—from road or scheduled light-aircraft transfers to tented camp tier—is adapted around your travel dates and group size.',
    highlights: [
      'Morning and late-afternoon private 4x4 game drives across the Mara reserve',
      'Full-day excursion option toward the Mara River with picnic lunch',
      'Optional sunrise hot-air balloon flight or Maasai community visit on request',
      'Choice of road transfer via Great Rift Valley or scheduled Wilson Airport flight',
    ],
    suggestedItinerary: [
      {
        day: 'Day 1',
        title: 'Nairobi to Maasai Mara & Afternoon Game Drive',
        description:
          'Sample flow: Depart Nairobi by private 4x4 vehicle (via the Rift Valley viewpoint) or morning flight. Settle into your chosen camp before heading out for a late-afternoon introductory game drive.',
      },
      {
        day: 'Day 2',
        title: 'Full Day Exploring the Mara Savannah',
        description:
          'Sample flow: Early sunrise departure seeking lions, cheetahs, leopards, and elephants across rolling grasslands, with optional full-day picnic near the Mara River.',
      },
      {
        day: 'Day 3',
        title: 'Dawn Wildlife Tracking & Optional Experiences',
        description:
          'Sample flow: Morning wildlife circuit with optional hot-air balloon safari or afternoon cultural visit arranged in consultation with your guide.',
      },
      {
        day: 'Day 4',
        title: 'Morning Transit & Return to Nairobi',
        description:
          'Sample flow: Leisurely breakfast and optional short en-route game viewing before returning to Nairobi by road or air for your onward connection.',
      },
    ],
    included: [
      'Editable template item: Private 4x4 safari vehicle with English-speaking driver-guide',
      'Editable template item: Accommodation and meal plan per final confirmed quote',
      'Editable template item: Reserve conservation/park entry fees specified in your final proposal',
      'Editable template item: Drinking water during game drives',
    ],
    excluded: [
      'International flights, travel insurance, and Kenyan entry visas/eTA',
      'Optional excursions (e.g., hot-air ballooning) unless selected in final quote',
      'Personal expenses, gratuities, and beverages not specified in lodge meal plan',
    ],
    importantInfo: [
      'Sample itinerary only: All routes, lodges, durations, and inclusions are fully customizable and confirmed only in your written travel proposal.',
      'Pricing and seasonal availability vary by travel month, camp selection, and group size—request a tailored quote for current rates.',
      'Soft-sided luggage is recommended if selecting domestic light-aircraft flights.',
    ],
    media: {
      type: 'photo',
      src: HERO_IMAGE,
      alt: 'Safari 4x4 vehicle in Maasai Mara savannah with elephants and golden sunlight',
    },
  },
  {
    slug: 'amboseli-kilimanjaro-elephants',
    title: 'Amboseli Elephants & Kilimanjaro Vista Trail',
    destination: 'Amboseli National Park',
    destinationSlug: 'amboseli-national-park',
    category: 'Wildlife Safaris',
    duration: '3 Days / 2 Nights (Editable Sample)',
    featured: true,
    shortDescription:
      'A classic southern Kenya wildlife escape pairing Amboseli’s iconic elephant herds with crisp sunrise views of Mount Kilimanjaro.',
    overview:
      'Ideal as a standalone short safari from Nairobi or as the opening chapter of a longer Kenya circuit continuing into Tsavo and the Indian Ocean coast. This sample route balances gentle transit times with golden-hour wildlife photography.',
    highlights: [
      'Early morning game drives timed for clear Kilimanjaro summit vistas',
      'Scenic marshland circuits around Observation Hill and Enkongo Narok swamp',
      'Seamless onward connection option to Tsavo West or Mombasa SGR rail',
    ],
    suggestedItinerary: [
      {
        day: 'Day 1',
        title: 'Nairobi to Amboseli National Park',
        description:
          'Sample flow: Morning road departure south across the Athi-Kapiti plains, arriving for lunch before an afternoon game drive beneath the foothills of Kilimanjaro.',
      },
      {
        day: 'Day 2',
        title: 'Wetland Elephant Herds & Observation Hill',
        description:
          'Sample flow: Sunrise wildlife drive tracking elephants, buffalo, and predators, followed by mid-day rest at camp and evening savannah circuit.',
      },
      {
        day: 'Day 3',
        title: 'Final Sunrise Drive & Return or Coast Extension',
        description:
          'Sample flow: Early morning game viewing before returning to Nairobi or connecting onward toward Tsavo and Diani Beach.',
      },
    ],
    included: [
      'Editable template item: Private safari transport and experienced Kenyan guide',
      'Editable template item: Lodge or tented camp stay as confirmed in quote',
      'Editable template item: Park entry arrangements outlined in final itinerary',
    ],
    excluded: [
      'International airfare, visas/eTA, and personal medical/travel insurance',
      'Optional Maasai village visit fees unless requested in proposal',
      'Drinks, laundry, and personal gratuities',
    ],
    importantInfo: [
      'Cloud cover over Mount Kilimanjaro changes throughout the day; early mornings typically offer the clearest views.',
      'This is an editable sample package—duration can be extended to combine with Tsavo West or Lake Naivasha.',
    ],
    media: {
      type: 'photo',
      src: AMBOSELI_IMAGE,
      alt: 'Elephant herd walking across Amboseli plains beneath Mount Kilimanjaro',
    },
  },
  {
    slug: 'bush-to-diani-coast-escape',
    title: 'Bush-to-Beach: Savannah & Diani Coast Escape',
    destination: 'Tsavo & Diani Beach',
    destinationSlug: 'diani-beach',
    category: 'Beach Holidays',
    duration: '7 Days / 6 Nights (Editable Sample)',
    featured: true,
    shortDescription:
      'Combine red-earth wildlife encounters in Tsavo or Maasai Mara with sunlit days along the white coral sands of Diani Beach.',
    overview:
      'One of Kenya’s most beloved travel combinations pairs thrilling morning wildlife drives with restorative afternoons by the turquoise Indian Ocean. Travel smoothly between bush and coast via scheduled flights or the scenic Madaraka Express rail.',
    highlights: [
      'Balanced split between inland big-game viewing and Indian Ocean coastline',
      'Optional Kisite-Mpunguti Marine Park dhow cruise and coral snorkelling',
      'Flexible accommodation pairings from intimate coastal villas to beachfront resorts',
    ],
    suggestedItinerary: [
      {
        day: 'Days 1–3',
        title: 'Inland Safari Immersion (Tsavo or Mara)',
        description:
          'Sample flow: Three nights exploring inland wildlife habitats with guided game drives and savannah sunsets.',
      },
      {
        day: 'Day 4',
        title: 'Transfer from Bush to Diani Beach',
        description:
          'Sample flow: Seamless air or rail-and-road transfer to Kenya’s South Coast, checking into your beachfront retreat by afternoon.',
      },
      {
        day: 'Days 5–6',
        title: 'Indian Ocean Leisure & Marine Excursions',
        description:
          'Sample flow: Unhurried beach days with optional coral reef snorkelling, dhow sailing, or coastal forest walks.',
      },
      {
        day: 'Day 7',
        title: 'Ukunda or Mombasa Departure Connection',
        description:
          'Sample flow: Coastal breakfast and private transfer to Ukunda Airstrip or Mombasa airport for your onward flight.',
      },
    ],
    included: [
      'Editable template item: Inland safari vehicle, guide, and coastal transfers',
      'Editable template item: Selected bush camp and beachfront hotel stays per final quote',
      'Editable template item: Domestic rail or flight segments when selected in itinerary',
    ],
    excluded: [
      'International airfare, entry documentation, and comprehensive travel insurance',
      'Optional ocean sports, scuba diving, or marine park day trips unless added',
      'Personal purchases and gratuities',
    ],
    importantInfo: [
      'Editable sample package: Can be tailored for 5 to 14+ nights depending on preferred pace and international flight schedule.',
      'Marine excursions depend on ocean tide and weather conditions.',
    ],
    media: {
      type: 'photo',
      src: DIANI_IMAGE,
      alt: 'Diani Beach white sand and turquoise Indian Ocean with dhow sailboat',
    },
  },
  {
    slug: 'mount-kenya-highland-expedition',
    title: 'Mount Kenya Sirimon–Chogoria Highland Trek',
    destination: 'Mount Kenya',
    destinationSlug: 'mount-kenya',
    category: 'Mountain Adventures',
    duration: '5 Days / 4 Nights (Editable Sample)',
    featured: true,
    shortDescription:
      'Traverse Mount Kenya’s scenic northern approaches through bamboo forests and glacial valleys toward Point Lenana.',
    overview:
      'Crafted for trekkers seeking dramatic highland scenery without technical rock climbing, this editable Mount Kenya sample itinerary ascends via the gradual Sirimon trail and descends through the breathtaking Gorges Valley on the Chogoria side.',
    highlights: [
      'Acclimatization-conscious pacing across montane forest and Afro-alpine zones',
      'Dedicated mountain guide, camp crew, and freshly prepared highland meals',
      'Sunrise views from Point Lenana overlooking central Kenya’s peaks and tarns',
    ],
    suggestedItinerary: [
      {
        day: 'Day 1',
        title: 'Nanyuki Arrival & Old Moses Camp Ascent',
        description:
          'Sample flow: Morning drive to Sirimon Gate followed by a gentle forest walk up to Old Moses Camp for acclimatization.',
      },
      {
        day: 'Day 2',
        title: 'Mackinder’s Valley to Shipton’s Camp',
        description:
          'Sample flow: Trek across sweeping moorlands dotted with giant lobelias into the dramatic upper valley beneath the main peaks.',
      },
      {
        day: 'Day 3',
        title: 'Pre-Dawn Point Lenana Summit & Mintos Tarn',
        description:
          'Sample flow: Early alpine start to reach Point Lenana for sunrise, descending past crystal tarns to Mintos or Hall Tarns.',
      },
      {
        day: 'Day 4',
        title: 'Gorges Valley & Chogoria Descent',
        description:
          'Sample flow: Walk past Vivienne Falls and dramatic cliff overlooks down toward the forest edge camp.',
      },
      {
        day: 'Day 5',
        title: 'Return to Nairobi or Laikipia Extension',
        description:
          'Sample flow: Morning exit from Chogoria Gate and comfortable transfer back to Nairobi or onto a nearby wildlife conservancy.',
      },
    ],
    included: [
      'Editable template item: Certified mountain guide, porters, and expedition cook',
      'Editable template item: Mountain huts or expedition tents and trek meals as quoted',
      'Editable template item: Mount Kenya National Park trekking permits in final proposal',
    ],
    excluded: [
      'Personal trekking boots, cold-weather sleeping bags, and technical layers (rental options adviseable on request)',
      'Mandatory high-altitude travel/evacuation insurance',
      'Gratuities for mountain support crew',
    ],
    importantInfo: [
      'Sample trekking outline: Extra acclimatization days can be added to improve summit comfort and safety.',
      'Participants should consult a physician regarding high-altitude preparation prior to travel.',
    ],
    media: {
      type: 'photo',
      src: MOUNT_KENYA_IMAGE,
      alt: 'Snow-dusted peaks of Mount Kenya rising above misty alpine valleys at sunrise',
    },
  },
  {
    slug: 'great-rift-lakes-savannah-trail',
    title: 'Great Rift Lakes & Savannah Luxury Circuit',
    destination: 'Lake Nakuru & Maasai Mara',
    destinationSlug: 'lake-nakuru',
    category: 'Luxury Getaways',
    duration: '6 Days / 5 Nights (Editable Sample)',
    shortDescription:
      'Pair Rift Valley rhino and birdlife sanctuaries at Lake Nakuru with secluded tented camp hospitality in the Maasai Mara.',
    overview:
      'An elegant northern-to-southern Rift Valley circuit designed for travellers who appreciate unhurried boutique lodges, scenic escarpment panoramas, and rich wildlife variety from rhinos to big cats.',
    highlights: [
      'Black and white rhino tracking in Lake Nakuru National Park',
      'Lantern-lit bush dining and private conservancy drives in Maasai Mara',
      'Curated boutique camp selection tailored to your comfort preferences',
    ],
    suggestedItinerary: [
      {
        day: 'Days 1–2',
        title: 'Lake Nakuru National Park & Rift Escarpment',
        description:
          'Sample flow: Morning transit from Nairobi into the Great Rift Valley for two nights exploring Lake Nakuru’s acacia woodlands, viewpoints, and shoreline.',
      },
      {
        day: 'Days 3–5',
        title: 'Maasai Mara Boutique Tented Camp Stay',
        description:
          'Sample flow: Continue into the Mara ecosystem for unhurried dawn and dusk game drives, sundowners, and relaxing camp hospitality.',
      },
      {
        day: 'Day 6',
        title: 'Fly or Drive Back to Nairobi',
        description:
          'Sample flow: Morning leisure before returning to Nairobi for international departure or coastal extension.',
      },
    ],
    included: [
      'Editable template item: Private luxury 4x4 Land Cruiser and dedicated guide',
      'Editable template item: Boutique lodge and tented camp stays per confirmed quote',
      'Editable template item: Park and conservancy entry arrangements specified in quote',
    ],
    excluded: [
      'International flights, visas/eTA, and personal travel insurance',
      'Premium imported spirits, spa treatments, or hot-air balloon upgrades unless listed',
      'Personal expenses and crew gratuities',
    ],
    importantInfo: [
      'Sample luxury itinerary: Can be upgraded to a full fly-in schedule using scheduled bush airstrips.',
      'All lodge selections are confirmed based on your preferred travel dates.',
    ],
    media: {
      type: 'photo',
      src: SAFARI_CAMP_IMAGE,
      alt: 'Luxury lantern-lit safari tented camp terrace overlooking savannah at twilight',
    },
  },
  {
    slug: 'bespoke-family-kenya-discovery',
    title: 'Bespoke Family Wildlife & Coastal Discovery',
    destination: 'Amboseli, Tsavo & Diani Beach',
    destinationSlug: 'tsavo-national-parks',
    category: 'Family Holidays',
    duration: '8 Days / 7 Nights (Editable Sample)',
    shortDescription:
      'A gentle-paced family journey combining close elephant encounters, cultural storytelling, and sheltered Indian Ocean beaches.',
    overview:
      'Built around family rhythms rather than rigid schedules, this editable sample package avoids long exhausting drives by linking Nairobi, Amboseli, Tsavo, and the Diani coastline—giving children and grandparents space to rest, learn, and explore together.',
    highlights: [
      'Private vehicle flexibility allowing shorter morning drives and midday pool time',
      'Child-engaging wildlife checklists, ranger talks, and Mzima Springs viewing',
      'Family cottages or interconnecting rooms arranged by preference',
    ],
    suggestedItinerary: [
      {
        day: 'Days 1–2',
        title: 'Amboseli Elephants & Kilimanjaro Mornings',
        description:
          'Sample flow: Easy drive from Nairobi to Amboseli with relaxed afternoon wildlife viewing and family-friendly lodge stays.',
      },
      {
        day: 'Days 3–4',
        title: 'Tsavo West Springs & Volcanic Trails',
        description:
          'Sample flow: Short scenic transfer to Tsavo West to visit Mzima Springs’ underwater hippo viewing chamber and volcanic landscapes.',
      },
      {
        day: 'Days 5–7',
        title: 'Diani Beach Family Coastal Retreat',
        description:
          'Sample flow: Board the scenic train or private transfer to the South Coast for reef snorkelling, sandcastle mornings, and warm ocean swims.',
      },
      {
        day: 'Day 8',
        title: 'Return Flight to Nairobi',
        description:
          'Sample flow: Short domestic flight from Ukunda back to Nairobi to connect comfortably with international departures.',
      },
    ],
    included: [
      'Editable template item: Private family safari vehicle with dedicated guide',
      'Editable template item: Family-configured lodge/resort rooms per final quote',
      'Editable template item: Domestic transfers specified in confirmed itinerary',
    ],
    excluded: [
      'International flights, entry documentation, and family travel insurance',
      'Optional babysitting, water sports equipment rentals, or extra park excursions',
      'Personal purchases and gratuities',
    ],
    importantInfo: [
      'Sample family itinerary: Child age policies, room configurations, and lodge minimums are verified individually when preparing your quote.',
      'Outbound multi-country extensions (e.g., Zanzibar, Tanzania, or international family getaways) can also be planned by Eclipse Adventures.',
    ],
    media: {
      type: 'photo',
      src: LEOPARD_IMAGE,
      alt: 'Wild leopard resting on an acacia branch during a family safari in Kenya',
    },
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-mara-sunrise',
    title: 'Golden Hour Safari Track',
    location: 'Maasai Mara National Reserve',
    category: 'Savannah & Wildlife',
    media: {
      type: 'photo',
      src: HERO_IMAGE,
      alt: 'Open-top safari vehicle facing elephants and an acacia tree at sunrise in Maasai Mara',
    },
  },
  {
    id: 'gal-amboseli-kilimanjaro',
    title: 'Elephants Beneath Kilimanjaro',
    location: 'Amboseli National Park',
    category: 'Savannah & Wildlife',
    media: {
      type: 'photo',
      src: AMBOSELI_IMAGE,
      alt: 'Herd of African elephants crossing Amboseli plains with Mount Kilimanjaro behind',
    },
  },
  {
    id: 'gal-leopard-acacia',
    title: 'Afternoon Watch in the Acacia',
    location: 'Kenyan Savannah Reserve',
    category: 'Savannah & Wildlife',
    media: {
      type: 'photo',
      src: LEOPARD_IMAGE,
      alt: 'Leopard resting on a textured acacia tree branch in late afternoon sun',
    },
  },
  {
    id: 'gal-diani-shore',
    title: 'Coral Sands & Swahili Dhow',
    location: 'Diani Beach, South Coast',
    category: 'Coast & Diani',
    media: {
      type: 'photo',
      src: DIANI_IMAGE,
      alt: 'Turquoise Indian Ocean waters and white coral sand beach at Diani with dhow boat',
    },
  },
  {
    id: 'gal-mount-kenya',
    title: 'Alpine Dawn Above the Moorland',
    location: 'Mount Kenya National Park',
    category: 'Mountains & Highlands',
    media: {
      type: 'photo',
      src: MOUNT_KENYA_IMAGE,
      alt: 'Snow-dusted jagged peaks of Mount Kenya glowing at sunrise above alpine moorland',
    },
  },
  {
    id: 'gal-safari-camp',
    title: 'Lanterns Over the Savannah',
    location: 'Kenyan Bush Camp',
    category: 'Safari Camps',
    media: {
      type: 'photo',
      src: SAFARI_CAMP_IMAGE,
      alt: 'Lantern-lit luxury tented camp dining terrace overlooking savannah dusk',
    },
  },
];

/**
 * Testimonials array is intentionally empty by default so no fabricated
 * customer names, ratings, or quotes are displayed. Genuine verified
 * client reviews can be added directly here.
 */
export const customerTestimonials: CustomerTestimonial[] = [];
