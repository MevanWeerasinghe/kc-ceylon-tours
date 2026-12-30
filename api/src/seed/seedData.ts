import bcrypt from "bcryptjs";
import { env } from "../config/env";
import { User } from "../models/User";
import { Tour } from "../models/Tour";
import { Destination } from "../models/Destination";
import { Activity } from "../models/Activity";
import { Testimonial } from "../models/Testimonial";
import { Inquiry } from "../models/Inquiry";
import { MediaAsset } from "../models/MediaAsset";
import { SiteContent } from "../models/SiteContent";

export async function ensureSeedData(): Promise<void> {
  // 1. Admin User
  const existingAdmin = await User.findOne({ email: env.adminEmail.toLowerCase() });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(env.adminPassword, 10);
    await User.create({
      name: "KC Concierge Admin",
      email: env.adminEmail.toLowerCase(),
      passwordHash,
      role: "admin",
    });
    console.log(`[SEED] Created admin account: ${env.adminEmail}`);
  }

  // 2. Site Content singleton
  const existingSite = await SiteContent.findOne({ key: "main" });
  if (!existingSite) {
    await SiteContent.create({
      key: "main",
      brandName: "KC Ceylon Tours",
      tagline: "Discover the Soul of Sri Lanka.",
      heroEyebrow: "BESPOKE SRI LANKAN JOURNEYS",
      heroHeadline: "Discover the Soul of Sri Lanka.",
      heroSubheadline:
        "Private chauffeur-guided expeditions, boutique heritage villas & curated wildlife encounters tailored to your rhythm.",
      heroDesktopVideo: "/media/videos/01-hero-discover-ceylon.mp4",
      heroMobileVideo: "/media/videos/03-mobile-ceylon-vertical-reel.mp4",
      heroPosterImage: "/media/photos/01-sigiriya-lion-rock-sunrise.jpg",
      aboutIntro:
        "KC Ceylon Tours is a premier Sri Lankan destination travel company dedicated to crafting deeply personal, seamless, and authentically rooted luxury journeys across our island home.",
      visionTitle: "We Craft Engaging Journeys",
      visionText:
        "Inspiring meaningful, lifelong connections with Sri Lanka's UNESCO heritage, mist-veiled tea estates, untamed wildlife parks, and legendary warmth.",
      missionTitle: "Experiences That Exceed Expectations",
      missionText:
        "Delivering meticulously curated private itineraries with handpicked boutique stays, luxury vehicles, specialist local guides, and effortless concierge precision.",
      strengthsTitle: "Expertise, Innovation & Personal Focus",
      strengthsText:
        "Leveraging deep island mastery, thoughtful itinerary design, transparent communication, and 24/7 private concierge care at every mile.",
      contactEmail: "concierge@kcceylontours.com",
      contactPhone: "+94 11 268 4490",
      whatsappNumber: "94771234567",
      officeAddress: "42 Horton Place, Colombo 07, Sri Lanka",
      featuredFilms: [
        {
          title: "Discover Ceylon — Island Odyssey",
          duration: "0:12 HD",
          location: "Sigiriya • Ella • Yala • Mirissa",
          videoUrl: "/media/videos/01-hero-discover-ceylon.mp4",
          posterUrl: "/media/photos/01-sigiriya-lion-rock-sunrise.jpg",
        },
        {
          title: "Wild Hearts & Royal Highlands",
          duration: "0:09 HD",
          location: "Minneriya • Kandy • Nuwara Eliya",
          videoUrl: "/media/videos/02-heritage-wildlife-reel.mp4",
          posterUrl: "/media/photos/06-minneriya-elephants-sunset.jpg",
        },
        {
          title: "Southern Shores & Golden Dusk",
          duration: "0:09 Vertical HD",
          location: "Sigiriya • Galle Fort • Mirissa",
          videoUrl: "/media/videos/03-mobile-ceylon-vertical-reel.mp4",
          posterUrl: "/media/photos/08-mirissa-luxury-coast.jpg",
        },
      ],
    });
  }

  // 3. Destinations (curated showcase matching Plan.jpeg regions)
  if ((await Destination.countDocuments()) === 0) {
    await Destination.insertMany([
      {
        name: "Sigiriya Lion Rock",
        slug: "sigiriya",
        region: "Cultural Triangle",
        shortTagline: "5th-century UNESCO sky citadel rising above emerald jungle mist.",
        description:
          "Ascend King Kashyapa's legendary rock fortress at dawn as mist drifts across ancient royal water gardens, mirror walls, and heavenly frescoes.",
        bestTimeToVisit: "January – April & July – September",
        heroImage: "/media/photos/01-sigiriya-lion-rock-sunrise.jpg",
        galleryImages: [
          "/media/photos/01-sigiriya-lion-rock-sunrise.jpg",
          "/media/photos/06-minneriya-elephants-sunset.jpg",
        ],
        videoUrl: "/media/videos/01-hero-discover-ceylon.mp4",
        highlights: ["Private Sunrise Climb", "UNESCO Water Gardens", "Pidurangala Sunset View"],
        mapCoords: { x: 118, y: 94 },
        featured: true,
        order: 1,
      },
      {
        name: "Ella & Nine Arch Bridge",
        slug: "ella",
        region: "Tea Highlands",
        shortTagline: "Iconic sapphire-blue highland rail, misty valleys & waterfall trails.",
        description:
          "Nestled high in Sri Lanka's emerald hill country, Ella blends dramatic mountain ridges, stone viaducts, boutique eco-lodges, and panoramic tea estates.",
        bestTimeToVisit: "December – May",
        heroImage: "/media/photos/02-ella-nine-arch-train.jpg",
        galleryImages: [
          "/media/photos/02-ella-nine-arch-train.jpg",
          "/media/photos/07-nuwara-eliya-tea-estate.jpg",
        ],
        videoUrl: "/media/videos/01-hero-discover-ceylon.mp4",
        highlights: ["First-Class Scenic Rail", "Nine Arch Sunrise Walk", "Little Adam's Peak"],
        mapCoords: { x: 134, y: 164 },
        featured: true,
        order: 2,
      },
      {
        name: "Yala National Park",
        slug: "yala",
        region: "Wildlife Parks",
        shortTagline: "World's highest density of wild leopards & luxury tented safari camps.",
        description:
          "Track elusive Sri Lankan leopards, sloth bears, and wild tuskers in bespoke 4×4 safari vehicles alongside specialist wildlife naturalists.",
        bestTimeToVisit: "February – July",
        heroImage: "/media/photos/03-yala-leopard-safari.jpg",
        galleryImages: [
          "/media/photos/03-yala-leopard-safari.jpg",
          "/media/photos/06-minneriya-elephants-sunset.jpg",
        ],
        videoUrl: "/media/videos/02-heritage-wildlife-reel.mp4",
        highlights: ["Private Leopard Tracking", "Luxury Tented Bush Camps", "Golden-Hour Sundowners"],
        mapCoords: { x: 148, y: 192 },
        featured: true,
        order: 3,
      },
      {
        name: "Galle Dutch Fort",
        slug: "galle-fort",
        region: "Southern Coast",
        shortTagline: "17th-century UNESCO coastal fortress, heritage mansions & sunset ramparts.",
        description:
          "Wander cobblestone lanes lined with colonial boutique villas, Sri Lankan gem ateliers, art galleries, and lantern-lit Indian Ocean terraces.",
        bestTimeToVisit: "November – April",
        heroImage: "/media/photos/04-galle-fort-twilight.jpg",
        galleryImages: [
          "/media/photos/04-galle-fort-twilight.jpg",
          "/media/photos/08-mirissa-luxury-coast.jpg",
        ],
        videoUrl: "/media/videos/03-mobile-ceylon-vertical-reel.mp4",
        highlights: ["Private Historian Walk", "Galle Lighthouse Dusk", "Colonial Boutique Villas"],
        mapCoords: { x: 98, y: 222 },
        featured: true,
        order: 4,
      },
      {
        name: "Sacred Kandy",
        slug: "kandy",
        region: "Cultural Triangle",
        shortTagline: "Last royal capital home to the Temple of the Sacred Tooth Relic.",
        description:
          "Experience serene twilight drum rituals reflected on Kandy Lake, royal botanical gardens, and timeless Kandyan architecture surrounded by misty hills.",
        bestTimeToVisit: "December – April & August (Esala Perahera)",
        heroImage: "/media/photos/05-kandy-sacred-temple.jpg",
        galleryImages: ["/media/photos/05-kandy-sacred-temple.jpg"],
        videoUrl: "/media/videos/02-heritage-wildlife-reel.mp4",
        highlights: ["Sri Dalada Maligawa Ceremony", "Peradeniya Royal Gardens", "Artisan Silk & Gems"],
        mapCoords: { x: 112, y: 142 },
        featured: true,
        order: 5,
      },
      {
        name: "Mirissa & Weligama Bay",
        slug: "mirissa",
        region: "Southern Coast",
        shortTagline: "Secluded oceanfront boutique villas, blue whale charters & Ayurveda spas.",
        description:
          "Unwind beside dark-slate infinity pools overlooking crescent golden bays, set sail on private blue-whale catamarans, and dine beneath leaning coconut palms.",
        bestTimeToVisit: "November – April",
        heroImage: "/media/photos/08-mirissa-luxury-coast.jpg",
        galleryImages: [
          "/media/photos/08-mirissa-luxury-coast.jpg",
          "/media/photos/04-galle-fort-twilight.jpg",
        ],
        videoUrl: "/media/videos/03-mobile-ceylon-vertical-reel.mp4",
        highlights: ["Private Whale Watching Yacht", "Oceanfront Villa Retreats", "Holistic Ayurveda"],
        mapCoords: { x: 114, y: 228 },
        featured: true,
        order: 6,
      },
      {
        name: "Nuwara Eliya Tea Estates",
        slug: "nuwara-eliya",
        region: "Tea Highlands",
        shortTagline: "Colonial planter bungalows perched amid rolling high-grown Ceylon tea hills.",
        description:
          "Awaken to crisp mountain air and golden mist from restored heritage tea planter estates, sampling rare single-origin silver tips with master tea tasters.",
        bestTimeToVisit: "January – May",
        heroImage: "/media/photos/07-nuwara-eliya-tea-estate.jpg",
        galleryImages: ["/media/photos/07-nuwara-eliya-tea-estate.jpg"],
        videoUrl: "/media/videos/02-heritage-wildlife-reel.mp4",
        highlights: ["Planter Bungalow Stays", "Private Tea Tasting", "Horton Plains World's End"],
        mapCoords: { x: 118, y: 162 },
        featured: true,
        order: 7,
      },
      {
        name: "Minneriya Sanctuary",
        slug: "minneriya",
        region: "Wildlife Parks",
        shortTagline: "Home of The Gathering — Asia's largest seasonal congregation of wild elephants.",
        description:
          "Watch hundreds of wild Sri Lankan elephants traverse shimmering golden lake shores at twilight with mountain silhouettes framing the horizon.",
        bestTimeToVisit: "June – October",
        heroImage: "/media/photos/06-minneriya-elephants-sunset.jpg",
        galleryImages: ["/media/photos/06-minneriya-elephants-sunset.jpg"],
        videoUrl: "/media/videos/02-heritage-wildlife-reel.mp4",
        highlights: ["The Great Elephant Gathering", "Private Sunset 4×4 Safari", "Birdwatching Lake Shores"],
        mapCoords: { x: 126, y: 98 },
        featured: true,
        order: 8,
      },
    ]);
  }

  // 4. Activities (Curated Sri Lankan Experiences)
  if ((await Activity.countDocuments()) === 0) {
    await Activity.insertMany([
      {
        title: "Minneriya Elephant Gathering Safari",
        slug: "minneriya-elephant-safari",
        category: "Wildlife",
        summary: "Private 4×4 sunset expedition alongside Asia's largest wild elephant congregation.",
        description:
          "Accompanied by an expert wildlife tracker, witness multi-generational elephant herds bathing and socializing along the golden shores of Minneriya Tank.",
        duration: "4 Hours (Sunset)",
        location: "Minneriya National Park",
        heroImage: "/media/photos/06-minneriya-elephants-sunset.jpg",
        videoUrl: "/media/videos/02-heritage-wildlife-reel.mp4",
        featured: true,
        order: 1,
      },
      {
        title: "Ceylon Tea Planter's Trail & Tasting",
        slug: "ceylon-tea-trails",
        category: "Highlands",
        summary: "Walk misty tea ridges and sample rare white & silver-tip brews on a colonial veranda.",
        description:
          "Join a resident tea planter through century-old estates in Nuwara Eliya, tour an artisanal factory, and enjoy high tea overlooking endless emerald slopes.",
        duration: "Half Day",
        location: "Nuwara Eliya & Hatton",
        heroImage: "/media/photos/07-nuwara-eliya-tea-estate.jpg",
        featured: true,
        order: 2,
      },
      {
        title: "First-Class Highland Rail Odyssey",
        slug: "scenic-highland-rail",
        category: "Highlands",
        summary: "Glide across Nine Arch Bridge through clouds, waterfalls, and terraced tea hills.",
        description:
          "Travel in reserved first-class panoramic carriages from Kandy or Nanu Oya to Ella while your private chauffeur seamlessly transfers your luggage ahead.",
        duration: "4 – 6 Hours",
        location: "Kandy → Ella",
        heroImage: "/media/photos/02-ella-nine-arch-train.jpg",
        videoUrl: "/media/videos/01-hero-discover-ceylon.mp4",
        featured: true,
        order: 3,
      },
      {
        title: "Private Yala Leopard Tracking",
        slug: "yala-leopard-tracking",
        category: "Wildlife",
        summary: "Dawn & dusk private jeep expeditions with bush champagne sundowners.",
        description:
          "Enter Yala's quietest zones at first light in custom luxury safari vehicles equipped with beanbags for photography, chilled refreshments, and expert spotters.",
        duration: "Full Day / Dual Drives",
        location: "Yala National Park",
        heroImage: "/media/photos/03-yala-leopard-safari.jpg",
        featured: true,
        order: 4,
      },
      {
        title: "Private Blue Whale Yacht & Ayurveda",
        slug: "mirissa-yacht-ayurveda",
        category: "Ocean & Wellness",
        summary: "Morning luxury catamaran voyage followed by signature Ceylon Ayurveda spa rituals.",
        description:
          "Sail into the deep blue Indian Ocean off Mirissa for ethical blue-whale encounters, then return to a candlelit seaside sanctuary for bespoke herbal therapies.",
        duration: "Full Day",
        location: "Mirissa & Southern Coast",
        heroImage: "/media/photos/08-mirissa-luxury-coast.jpg",
        videoUrl: "/media/videos/03-mobile-ceylon-vertical-reel.mp4",
        featured: true,
        order: 5,
      },
      {
        title: "Royal Kandy Twilight & Heritage Walk",
        slug: "kandy-royal-heritage",
        category: "Heritage",
        summary: "Experience the sacred evening ceremony at Sri Dalada Maligawa with a cultural scholar.",
        description:
          "Explore the Temple of the Sacred Tooth Relic as golden oil lamps reflect on Kandy Lake, accompanied by traditional Hewisi drummers and royal court stories.",
        duration: "3 Hours (Twilight)",
        location: "Kandy",
        heroImage: "/media/photos/05-kandy-sacred-temple.jpg",
        featured: true,
        order: 6,
      },
      {
        title: "Sigiriya Sunrise Archaeologist Ascent",
        slug: "sigiriya-sunrise-ascent",
        category: "Heritage",
        summary: "Beat the crowds with an early dawn private climb of the UNESCO Lion Rock.",
        description:
          "Unlock the hidden engineering of 5th-century hydraulic gardens, mirror-wall poetry, and panoramic summit ruins bathed in soft amber morning light.",
        duration: "Half Day (Dawn)",
        location: "Sigiriya",
        heroImage: "/media/photos/01-sigiriya-lion-rock-sunrise.jpg",
        featured: true,
        order: 7,
      },
      {
        title: "Galle Fort Sunset Ramparts & Gastronomy",
        slug: "galle-fort-gastronomy",
        category: "Culinary & Crafts",
        summary: "Curated colonial architecture walk ending with candlelit spice-route fine dining.",
        description:
          "Discover private heritage mansions, master spice blenders, and contemporary Sri Lankan coastal tasting menus overlooking the Galle Lighthouse.",
        duration: "Evening (4 Hours)",
        location: "Galle Fort",
        heroImage: "/media/photos/04-galle-fort-twilight.jpg",
        featured: true,
        order: 8,
      },
    ]);
  }

  // 5. Round Tours & Day Tours
  if ((await Tour.countDocuments()) === 0) {
    await Tour.insertMany([
      {
        title: "Royal Heritage & Ceylon Highlands",
        slug: "royal-heritage-ceylon-highlands",
        type: "round",
        tagline: "From 5th-century sky citadels to misty tea bungalows and colonial ramparts.",
        summary:
          "Ancient citadels, sacred Kandy, misty Ceylon tea hills, scenic first-class highland rail & candlelit southern heritage villas.",
        description:
          "Our flagship 10-day private expedition reveals the timeless soul of Sri Lanka. Travel seamlessly with your dedicated chauffeur-guide from the UNESCO wonders of Sigiriya and Kandy into emerald tea estates aboard the iconic blue mountain train, concluding beside the Indian Ocean in historic Galle Fort.",
        durationDays: 10,
        durationLabel: "10 Days / 9 Nights",
        startingPriceUsd: 2850,
        pricingMode: "starting_from",
        heroImage: "/media/photos/02-ella-nine-arch-train.jpg",
        heroVideo: "/media/videos/01-hero-discover-ceylon.mp4",
        galleryImages: [
          "/media/photos/02-ella-nine-arch-train.jpg",
          "/media/photos/05-kandy-sacred-temple.jpg",
          "/media/photos/01-sigiriya-lion-rock-sunrise.jpg",
          "/media/photos/07-nuwara-eliya-tea-estate.jpg",
          "/media/photos/04-galle-fort-twilight.jpg",
        ],
        highlights: [
          "Private Luxury SUV & Chauffeur-Guide",
          "Handpicked 5-Star Boutique Heritage Stays",
          "First-Class Scenic Rail to Ella",
          "Private Sunrise Sigiriya & Minneriya Safari",
        ],
        inclusions: [
          "VIP Airport Fast-Track & Private Transfers",
          "9 Nights Luxury Boutique & Heritage Accommodation",
          "Daily Breakfast & 4 Curated Signature Dinners",
          "All National Park Permits & Private 4×4 Safaris",
          "24/7 Dedicated Sri Lanka Personal Concierge",
        ],
        exclusions: ["International Airfare", "Personal Travel Insurance", "Optional Gratuities"],
        destinationSlugs: ["sigiriya", "kandy", "nuwara-eliya", "ella", "galle-fort"],
        activitySlugs: ["sigiriya-sunrise-ascent", "minneriya-elephant-safari", "scenic-highland-rail", "ceylon-tea-trails"],
        routeStops: ["Colombo", "Sigiriya", "Kandy", "Nuwara Eliya", "Ella", "Galle"],
        itinerary: [
          {
            dayNumber: 1,
            title: "Arrival & Negombo Coastal Sanctuary",
            location: "Colombo / Negombo",
            description:
              "VIP tarmac welcome and transfer to a serene colonial lagoon sanctuary. Recover with a gentle Ayurvedic welcome ritual and sunset seafood dinner.",
            highlights: ["VIP Airport Arrival", "Lagoon Villa Check-In"],
            imageUrl: "/media/photos/08-mirissa-luxury-coast.jpg",
          },
          {
            dayNumber: 2,
            title: "Sigiriya Lion Rock & Minneriya Elephant Safari",
            location: "Cultural Triangle",
            description:
              "Private dawn ascent of Sigiriya Lion Rock with a resident historian, followed by an afternoon private 4×4 safari witnessing wild elephants at Minneriya Lake.",
            highlights: ["Sunrise Sky Fortress", "Wild Elephant Gathering"],
            imageUrl: "/media/photos/01-sigiriya-lion-rock-sunrise.jpg",
          },
          {
            dayNumber: 3,
            title: "Sacred Kandy & Temple of the Tooth Ceremony",
            location: "Kandy",
            description:
              "Journey south via fragrant Matale spice estates to Kandy. Attend the luminous twilight offering at Sri Dalada Maligawa overlooking Kandy Lake.",
            highlights: ["Twilight Temple Ceremony", "Spice Estate Luncheon"],
            imageUrl: "/media/photos/05-kandy-sacred-temple.jpg",
          },
          {
            dayNumber: 4,
            title: "Ceylon Tea Trails & Planter's Bungalow Retreat",
            location: "Nuwara Eliya",
            description:
              "Ascend into misty emerald tea hills for a stay at a restored colonial tea bungalow with private silver-tip tea tasting on the veranda.",
            highlights: ["Planter Bungalow Stay", "Single-Origin Tea Tasting"],
            imageUrl: "/media/photos/07-nuwara-eliya-tea-estate.jpg",
          },
          {
            dayNumber: 5,
            title: "First-Class Blue Train Odyssey Across Nine Arch Bridge",
            location: "Ella",
            description:
              "Board the iconic highland rail in reserved first class as cloud forests, waterfalls, and Nine Arch Bridge unfold outside your panoramic window.",
            highlights: ["First-Class Scenic Rail", "Nine Arch Sunset Walk"],
            imageUrl: "/media/photos/02-ella-nine-arch-train.jpg",
          },
          {
            dayNumber: 6,
            title: "Galle Dutch Fort & Southern Coastal Villas",
            location: "Galle Fort & Mirissa",
            description:
              "Descend to the golden south coast for three nights of colonial heritage strolls, candlelit rampart dining, and secluded Indian Ocean bliss.",
            highlights: ["Galle Fort Ramparts", "Private Oceanfront Retreat"],
            imageUrl: "/media/photos/04-galle-fort-twilight.jpg",
          },
        ],
        featured: true,
        status: "published",
        order: 1,
      },
      {
        title: "Wild Ceylon Safari & Coast",
        slug: "wild-ceylon-safari-and-coast",
        type: "round",
        tagline: "Track elusive Yala leopards, wild elephant herds & unwind on secluded shores.",
        summary:
          "Private leopard tracking in Yala National Park, Minneriya elephant gatherings & secluded southern oceanfront luxury villas.",
        description:
          "Crafted for wildlife connoisseurs and photographers, this 8-day bespoke adventure pairs private luxury tented safari camps with Sri Lanka's most serene oceanfront sanctuaries.",
        durationDays: 8,
        durationLabel: "8 Days / 7 Nights",
        startingPriceUsd: 2490,
        pricingMode: "starting_from",
        heroImage: "/media/photos/03-yala-leopard-safari.jpg",
        heroVideo: "/media/videos/02-heritage-wildlife-reel.mp4",
        galleryImages: [
          "/media/photos/03-yala-leopard-safari.jpg",
          "/media/photos/06-minneriya-elephants-sunset.jpg",
          "/media/photos/08-mirissa-luxury-coast.jpg",
        ],
        highlights: [
          "4 Private 4×4 Game Drives with Naturalist",
          "Luxury Tented Bush Camp Stay in Yala",
          "Private Blue Whale Catamaran Charter",
          "Secluded Mirissa Infinity Pool Villa",
        ],
        inclusions: [
          "Private Chauffeur-Driven Luxury SUV",
          "All Wildlife Park Permits & Naturalist Fees",
          "Luxury Safari Lodge & Oceanfront Villa Stays",
          "Champagne Bush Sundowners",
        ],
        exclusions: ["International Flights", "Personal Insurance"],
        destinationSlugs: ["minneriya", "yala", "mirissa", "galle-fort"],
        activitySlugs: ["yala-leopard-tracking", "minneriya-elephant-safari", "mirissa-yacht-ayurveda"],
        routeStops: ["Colombo", "Minneriya", "Yala", "Mirissa", "Galle"],
        itinerary: [
          {
            dayNumber: 1,
            title: "Minneriya Lake & The Elephant Gathering",
            location: "Minneriya",
            description: "Private late-afternoon 4×4 safari along the golden waters of Minneriya Sanctuary.",
            highlights: ["Sunset Elephant Herds", "Boutique Jungle Lodge"],
            imageUrl: "/media/photos/06-minneriya-elephants-sunset.jpg",
          },
          {
            dayNumber: 2,
            title: "Yala Wilderness & Luxury Tented Camp",
            location: "Yala National Park",
            description: "Dawn and dusk leopard tracking expeditions followed by lantern-lit bush dining under the stars.",
            highlights: ["Leopard Tracking", "Starlit Bush Dinner"],
            imageUrl: "/media/photos/03-yala-leopard-safari.jpg",
          },
          {
            dayNumber: 3,
            title: "Mirissa Oceanfront Sanctuary & Whale Yacht",
            location: "Mirissa",
            description: "Set sail aboard a private catamaran in search of blue whales before unwinding beside your private slate infinity pool.",
            highlights: ["Private Whale Charter", "Ayurveda Sunset Spa"],
            imageUrl: "/media/photos/08-mirissa-luxury-coast.jpg",
          },
        ],
        featured: true,
        status: "published",
        order: 2,
      },
      {
        title: "Southern Heritage & Ocean Villas",
        slug: "southern-heritage-ocean-villas",
        type: "round",
        tagline: "Dutch-era ramparts, cinnamon plantations & candlelit boutique beach retreats.",
        summary:
          "17th-century Galle Dutch Fort ramparts, colonial heritage mansions, private oceanfront villas & sunset fine dining.",
        description:
          "An unhurried 6-day coastal indulgence celebrating southern Sri Lanka's architecture, cinnamon-scented estates, blue-whale waters, and warm tropical hospitality.",
        durationDays: 6,
        durationLabel: "6 Days / 5 Nights",
        startingPriceUsd: 1980,
        pricingMode: "starting_from",
        heroImage: "/media/photos/04-galle-fort-twilight.jpg",
        heroVideo: "/media/videos/03-mobile-ceylon-vertical-reel.mp4",
        galleryImages: [
          "/media/photos/04-galle-fort-twilight.jpg",
          "/media/photos/08-mirissa-luxury-coast.jpg",
        ],
        highlights: [
          "UNESCO Galle Fort Heritage Suite",
          "Private Cinnamon Estate Chef's Table",
          "Mirissa Oceanfront Villa Retreat",
          "Ayurvedic Coastal Wellness Rituals",
        ],
        inclusions: ["Private Luxury Transfers", "5 Nights Luxury Boutique Villas", "Private Historian Walk & Tasting Menu"],
        exclusions: ["International Flights"],
        destinationSlugs: ["galle-fort", "mirissa"],
        activitySlugs: ["galle-fort-gastronomy", "mirissa-yacht-ayurveda"],
        routeStops: ["Colombo", "Galle", "Mirissa"],
        itinerary: [
          {
            dayNumber: 1,
            title: "Galle Dutch Fort Twilight Arrival",
            location: "Galle Fort",
            description: "Check into an intimate 17th-century heritage mansion and enjoy sunset aperitifs overlooking the lighthouse.",
            highlights: ["Heritage Mansion Suite", "Rampart Sunset Walk"],
            imageUrl: "/media/photos/04-galle-fort-twilight.jpg",
          },
          {
            dayNumber: 2,
            title: "Mirissa Secluded Bay & Ayurveda Retreat",
            location: "Mirissa",
            description: "Move to a private beachfront infinity-pool villa with dedicated butler service and holistic spa therapies.",
            highlights: ["Private Beach Villa", "Candlelit Oceanfront Dining"],
            imageUrl: "/media/photos/08-mirissa-luxury-coast.jpg",
          },
        ],
        featured: true,
        status: "published",
        order: 3,
      },
      {
        title: "Sigiriya & Minneriya Private Day Escape",
        slug: "sigiriya-minneriya-day-escape",
        type: "day",
        tagline: "Experience two Cultural Triangle icons in one seamless private day.",
        summary:
          "Private dawn ascent of Sigiriya Lion Rock, curated Sri Lankan village luncheon & sunset Minneriya elephant safari.",
        description:
          "Designed for travelers with limited time who refuse to compromise on depth or comfort. Travel in a luxury air-conditioned vehicle with expert guide and skip-the-line timing.",
        durationDays: 1,
        durationLabel: "Full Day (12 Hours)",
        startingPriceUsd: 295,
        pricingMode: "starting_from",
        heroImage: "/media/photos/01-sigiriya-lion-rock-sunrise.jpg",
        heroVideo: "/media/videos/01-hero-discover-ceylon.mp4",
        galleryImages: [
          "/media/photos/01-sigiriya-lion-rock-sunrise.jpg",
          "/media/photos/06-minneriya-elephants-sunset.jpg",
        ],
        highlights: ["Private Luxury Vehicle", "UNESCO Sigiriya Guided Climb", "Private Minneriya 4×4 Safari"],
        inclusions: ["Private Transport", "All Entrance Permits", "Curated Lakefront Lunch"],
        exclusions: ["Personal Expenses"],
        destinationSlugs: ["sigiriya", "minneriya"],
        activitySlugs: ["sigiriya-sunrise-ascent", "minneriya-elephant-safari"],
        routeStops: ["Colombo", "Sigiriya", "Minneriya"],
        itinerary: [
          {
            dayNumber: 1,
            title: "Sigiriya Fortress & Sunset Elephant Safari",
            location: "Sigiriya & Minneriya",
            description: "Early luxury departure, guided climb of Lion Rock, gourmet rice-and-curry lunch, and golden-hour elephant tracking.",
            highlights: ["Lion Rock Summit", "Minneriya Sunset Safari"],
            imageUrl: "/media/photos/06-minneriya-elephants-sunset.jpg",
          },
        ],
        featured: false,
        status: "published",
        order: 4,
      },
      {
        title: "Galle Fort Heritage & Southern Coast Day Tour",
        slug: "galle-fort-southern-coast-day-tour",
        type: "day",
        tagline: "Colonial maritime heritage, cinnamon islands & coastal fine dining in a single day.",
        summary:
          "Private chauffeur drive along the southern highway to UNESCO Galle Fort, artisan ateliers & sunset lighthouse terrace dining.",
        description:
          "Immerse yourself in 400 years of Sri Lankan coastal history, artisanal craftsmanship, and Indian Ocean vistas with effortless round-trip luxury transfers from Colombo or Bentota.",
        durationDays: 1,
        durationLabel: "Full Day (10 Hours)",
        startingPriceUsd: 245,
        pricingMode: "starting_from",
        heroImage: "/media/photos/04-galle-fort-twilight.jpg",
        galleryImages: [
          "/media/photos/04-galle-fort-twilight.jpg",
          "/media/photos/08-mirissa-luxury-coast.jpg",
        ],
        highlights: ["Private Historian Walk", "Artisan Spice & Gem Tasting", "Oceanfront Sunset Aperitif"],
        inclusions: ["Luxury Chauffeur Transfers", "Private Walking Tour", "Boutique Fort Luncheon"],
        exclusions: ["Personal Purchases"],
        destinationSlugs: ["galle-fort", "mirissa"],
        activitySlugs: ["galle-fort-gastronomy"],
        routeStops: ["Colombo", "Galle"],
        itinerary: [
          {
            dayNumber: 1,
            title: "Galle Fort Discovery & Sunset Terrace",
            location: "Galle Fort",
            description: "Explore Dutch colonial mansions, ramparts, and boutique galleries before twilight cocktails facing the Indian Ocean.",
            highlights: ["Galle Lighthouse", "Candlelit Coastal Dining"],
            imageUrl: "/media/photos/04-galle-fort-twilight.jpg",
          },
        ],
        featured: false,
        status: "published",
        order: 5,
      },
      {
        title: "Sacred Kandy & Royal Tea Estates Day Tour",
        slug: "kandy-royal-tea-day-tour",
        type: "day",
        tagline: "Temple of the Sacred Tooth Relic, royal gardens & high-grown Ceylon tea.",
        summary:
          "Discover Sri Lanka's cultural capital, Peradeniya Royal Botanical Gardens & misty hillside tea estates in one elegant day.",
        description:
          "Step into Sri Lanka's last royal kingdom with private temple access, a guided stroll beneath century-old palms, and freshly brewed Ceylon tea in the cool hills.",
        durationDays: 1,
        durationLabel: "Full Day (11 Hours)",
        startingPriceUsd: 265,
        pricingMode: "starting_from",
        heroImage: "/media/photos/05-kandy-sacred-temple.jpg",
        galleryImages: [
          "/media/photos/05-kandy-sacred-temple.jpg",
          "/media/photos/07-nuwara-eliya-tea-estate.jpg",
        ],
        highlights: ["Temple of the Sacred Tooth", "Royal Botanical Gardens", "Artisanal Tea Tasting"],
        inclusions: ["Private Luxury Vehicle", "Expert Cultural Guide", "Tea Estate High Tea"],
        exclusions: ["Personal Expenses"],
        destinationSlugs: ["kandy", "nuwara-eliya"],
        activitySlugs: ["kandy-royal-heritage", "ceylon-tea-trails"],
        routeStops: ["Colombo", "Kandy"],
        itinerary: [
          {
            dayNumber: 1,
            title: "Kandy Cultural Heart & Tea Hills",
            location: "Kandy",
            description: "Visit the Royal Botanical Gardens, enjoy lakeside fine dining, and witness the serene Temple of the Tooth ceremony.",
            highlights: ["Sri Dalada Maligawa", "Kandy Lake Twilight"],
            imageUrl: "/media/photos/05-kandy-sacred-temple.jpg",
          },
        ],
        featured: false,
        status: "draft",
        order: 6,
      },
    ]);
  }

  // 6. Testimonials
  if ((await Testimonial.countDocuments()) === 0) {
    await Testimonial.insertMany([
      {
        guestName: "Eleanor & Marcus Vance",
        origin: "London, United Kingdom",
        tripTitle: "12-Day Royal Heritage & Highlands Tailor-Made Journey",
        rating: 5,
        quote:
          "KC Ceylon Tours transformed our honeymoon into pure magic — private sunrise access at Sigiriya, a golden-hour leopard sighting in Yala, and flawless concierge care from Colombo to Galle.",
        avatarUrl: "/media/photos/04-galle-fort-twilight.jpg",
        videoUrl: "/media/videos/01-hero-discover-ceylon.mp4",
        verified: true,
        featured: true,
      },
      {
        guestName: "Sophia Laurent",
        origin: "Geneva, Switzerland",
        tripTitle: "10-Day Wild Ceylon Safari & Ocean Villas",
        rating: 5,
        quote:
          "Every boutique tea bungalow and oceanfront villa felt handpicked just for us. Our chauffeur-guide knew hidden viewpoints and stories you could never find in any guidebook.",
        avatarUrl: "/media/photos/07-nuwara-eliya-tea-estate.jpg",
        videoUrl: "/media/videos/02-heritage-wildlife-reel.mp4",
        verified: true,
        featured: true,
      },
      {
        guestName: "David & Mei Chen",
        origin: "Singapore",
        tripTitle: "8-Day Family Wildlife & Highland Rail Odyssey",
        rating: 5,
        quote:
          "Traveling with our parents and children felt utterly effortless. From first-class train tickets across Nine Arch Bridge to the Minneriya elephant gathering, every detail ran like clockwork.",
        avatarUrl: "/media/photos/02-ella-nine-arch-train.jpg",
        verified: true,
        featured: true,
      },
    ]);
  }

  // 7. Sample Tailor-Made Inquiries (so CMS Inquiries Hub looks alive immediately)
  if ((await Inquiry.countDocuments()) === 0) {
    await Inquiry.insertMany([
      {
        kind: "tailor_made",
        fullName: "Eleanor & Marcus Vance",
        email: "eleanor.vance@example.co.uk",
        phone: "+44 7700 900123",
        country: "United Kingdom",
        travelDate: "2027-02-14",
        durationDays: 10,
        travelers: "Couple (2 Adults)",
        accommodationTier: "Ultra-Luxury Villas",
        experiences: ["Wildlife & Leopard Tracking", "Tea Highlands & Scenic Rail"],
        regions: ["Cultural Triangle", "Tea Highlands", "Wildlife Parks", "Southern Coast"],
        message: "Anniversary escape — would love private sunrise Sigiriya and a luxury tented camp in Yala.",
        status: "new",
      },
      {
        kind: "tailor_made",
        fullName: "Sophia Laurent",
        email: "s.laurent@example.ch",
        phone: "+41 79 555 0144",
        country: "Switzerland",
        travelDate: "2027-03-05",
        durationDays: 14,
        travelers: "Couple (2 Adults)",
        accommodationTier: "Boutique Heritage",
        experiences: ["Secluded Boutique Beaches", "Ancient Kingdoms & Elephants"],
        regions: ["Cultural Triangle", "Southern Coast"],
        message: "Looking for tranquil Ayurveda stays and private whale watching off Mirissa.",
        status: "quote_sent",
      },
      {
        kind: "tour_quote",
        fullName: "David Chen",
        email: "david.chen@example.sg",
        phone: "+65 9123 4567",
        country: "Singapore",
        travelDate: "2027-04-18",
        durationDays: 7,
        travelers: "Family (4 Adults)",
        accommodationTier: "Boutique Heritage",
        experiences: ["Tea Highlands & Scenic Rail"],
        regions: ["Tea Highlands", "Cultural Triangle"],
        tourSlug: "royal-heritage-ceylon-highlands",
        tourTitle: "Royal Heritage & Ceylon Highlands",
        message: "Can we customize the 10-day Royal Heritage tour into a relaxed 7-day version?",
        status: "reviewing",
      },
    ]);
  }

  // 8. Media Library Assets (our 8 generated photos + 3 HD MP4 videos!)
  if ((await MediaAsset.countDocuments()) === 0) {
    await MediaAsset.insertMany([
      {
        title: "Hero Film — Discover Ceylon (16:9 HD)",
        fileName: "01-hero-discover-ceylon.mp4",
        mediaType: "video",
        mimeType: "video/mp4",
        url: "/media/videos/01-hero-discover-ceylon.mp4",
        posterUrl: "/media/photos/01-sigiriya-lion-rock-sunrise.jpg",
        provider: "local",
        sizeBytes: 3292191,
        folder: "hero-reels",
        tags: ["hero", "desktop", "sigiriya", "ella", "yala"],
      },
      {
        title: "Heritage & Wildlife Showcase Reel (16:9 HD)",
        fileName: "02-heritage-wildlife-reel.mp4",
        mediaType: "video",
        mimeType: "video/mp4",
        url: "/media/videos/02-heritage-wildlife-reel.mp4",
        posterUrl: "/media/photos/06-minneriya-elephants-sunset.jpg",
        provider: "local",
        sizeBytes: 2135625,
        folder: "hero-reels",
        tags: ["wildlife", "kandy", "tea", "reel"],
      },
      {
        title: "Mobile Vertical Ceylon Reel (9:16 HD)",
        fileName: "03-mobile-ceylon-vertical-reel.mp4",
        mediaType: "video",
        mimeType: "video/mp4",
        url: "/media/videos/03-mobile-ceylon-vertical-reel.mp4",
        posterUrl: "/media/photos/08-mirissa-luxury-coast.jpg",
        provider: "local",
        sizeBytes: 1971495,
        folder: "hero-reels",
        tags: ["mobile", "vertical", "galle", "mirissa"],
      },
      {
        title: "Sigiriya Lion Rock Sunrise",
        fileName: "01-sigiriya-lion-rock-sunrise.jpg",
        mediaType: "image",
        mimeType: "image/jpeg",
        url: "/media/photos/01-sigiriya-lion-rock-sunrise.jpg",
        provider: "local",
        sizeBytes: 807593,
        folder: "destinations",
        tags: ["sigiriya", "heritage", "cultural-triangle"],
      },
      {
        title: "Ella Nine Arch Highland Train",
        fileName: "02-ella-nine-arch-train.jpg",
        mediaType: "image",
        mimeType: "image/jpeg",
        url: "/media/photos/02-ella-nine-arch-train.jpg",
        provider: "local",
        sizeBytes: 1101282,
        folder: "destinations",
        tags: ["ella", "highlands", "rail"],
      },
      {
        title: "Yala Wild Leopard at Golden Sunset",
        fileName: "03-yala-leopard-safari.jpg",
        mediaType: "image",
        mimeType: "image/jpeg",
        url: "/media/photos/03-yala-leopard-safari.jpg",
        provider: "local",
        sizeBytes: 893658,
        folder: "wildlife",
        tags: ["yala", "leopard", "safari"],
      },
      {
        title: "Galle Dutch Fort Coastal Twilight",
        fileName: "04-galle-fort-twilight.jpg",
        mediaType: "image",
        mimeType: "image/jpeg",
        url: "/media/photos/04-galle-fort-twilight.jpg",
        provider: "local",
        sizeBytes: 862017,
        folder: "destinations",
        tags: ["galle", "coast", "heritage"],
      },
      {
        title: "Kandy Temple of the Sacred Tooth Relic",
        fileName: "05-kandy-sacred-temple.jpg",
        mediaType: "image",
        mimeType: "image/jpeg",
        url: "/media/photos/05-kandy-sacred-temple.jpg",
        provider: "local",
        sizeBytes: 760848,
        folder: "destinations",
        tags: ["kandy", "culture", "temple"],
      },
      {
        title: "Minneriya Wild Elephant Gathering",
        fileName: "06-minneriya-elephants-sunset.jpg",
        mediaType: "image",
        mimeType: "image/jpeg",
        url: "/media/photos/06-minneriya-elephants-sunset.jpg",
        provider: "local",
        sizeBytes: 952930,
        folder: "wildlife",
        tags: ["minneriya", "elephants", "safari"],
      },
      {
        title: "Nuwara Eliya Planter's Tea Bungalow",
        fileName: "07-nuwara-eliya-tea-estate.jpg",
        mediaType: "image",
        mimeType: "image/jpeg",
        url: "/media/photos/07-nuwara-eliya-tea-estate.jpg",
        provider: "local",
        sizeBytes: 886528,
        folder: "boutique-stays",
        tags: ["tea", "nuwara-eliya", "highlands"],
      },
      {
        title: "Mirissa Secluded Oceanfront Luxury Villa",
        fileName: "08-mirissa-luxury-coast.jpg",
        mediaType: "image",
        mimeType: "image/jpeg",
        url: "/media/photos/08-mirissa-luxury-coast.jpg",
        provider: "local",
        sizeBytes: 892000,
        folder: "boutique-stays",
        tags: ["mirissa", "beach", "villa"],
      },
    ]);
  }
}
