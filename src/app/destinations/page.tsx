import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DestinationsHero } from "@/components/destinations/DestinationsHero";
import { DestinationsNav } from "@/components/destinations/DestinationsNav";
import { CategorySection } from "@/components/destinations/CategorySection";
import { SectionScrollUpButton } from "@/components/destinations/SectionScrollUpButton";

import { CULTURE_DESTINATIONS_DATA } from "@/data/cultureDestinations";

const cultureTaglines: Record<string, string> = {
  sigiriya: "Ancient Rock Fortress & Cultural Heritage",
  kandy: "Sacred City & Kandyan Heritage",
  galle: "Colonial Heritage & Historic Fort",
  anuradhapura: "Sacred City of Ancient Sri Lanka",
  polonnaruwa: "Ancient Kingdom & Medieval Heritage",
  jaffna: "Tamil Culture & Northern Heritage"
};

const CULTURE_DESTINATIONS = CULTURE_DESTINATIONS_DATA.map(dest => ({
  name: dest.name,
  subtitle: cultureTaglines[dest.slug] || dest.region,
  image: dest.heroImage,
  fullDetail: dest
}));

import type { DestinationDetail } from "@/data/cultureDestinations";

const createMockDetail = (name: string, image: string, category: string, description: string, attractionNameOverride?: string, attractionDescOverride?: string): DestinationDetail => ({
  slug: name.toLowerCase().replace(/\s+/g, '-'),
  name: name,
  region: category,
  heroImage: image,
  shortDescription: description,
  attractions: [
    {
      name: attractionNameOverride || name,
      shortDescription: attractionDescOverride || `Experience the breathtaking beauty and key highlights of ${name}, a premier destination for ${category.toLowerCase()} enthusiasts in Sri Lanka.`,
      image: image,
      location: name,
      tags: [category, "Featured"]
    }
  ]
});

const getWildlifeAttractionName = (name: string) => {
  if (name.includes("National Park")) return name;
  if (name === "Sinharaja") return "Sinharaja Forest Reserve";
  if (name === "Mirissa") return "Mirissa Ocean";
  return `${name} National Park`;
};

const getWildlifeAttractionDesc = (name: string) => {
  switch (name) {
    case "Yala National Park":
      return "Renowned for having one of the highest leopard densities in the world, Yala offers thrilling safari experiences through coastal scrub jungles, home to elephants, sloth bears, and crocodiles.";
    case "Udawalawe":
      return "Often compared to the African savannah, Udawalawe is the ultimate sanctuary for observing large, wild herds of Sri Lankan elephants roaming freely across vast grassy plains.";
    case "Minneriya":
      return "Famous for 'The Gathering'—the largest meeting of Asian elephants in the world. During the dry season, hundreds of elephants congregate around the ancient Minneriya reservoir.";
    case "Wilpattu":
      return "Sri Lanka's largest and oldest national park is characterized by unique natural lakes (villus). It's a peaceful, less-crowded wilderness perfect for spotting leopards and elusive sloth bears.";
    case "Sinharaja":
      return "A UNESCO World Heritage site and Sri Lanka's last viable area of primary tropical rainforest. It boasts incredibly high biodiversity, with rare endemic birds, reptiles, and ancient flora.";
    case "Mirissa":
      return "A globally recognized hotspot for marine life. Take a boat ride into the deep blue Indian Ocean to witness colossal blue whales and huge pods of playful spinner dolphins in their natural habitat.";
    default:
      return undefined;
  }
};

const getWildlifeLocation = (name: string) => {
  switch (name) {
    case "Yala National Park":
      return "Southeast Sri Lanka";
    case "Udawalawe":
      return "Sabaragamuwa & Uva Provinces";
    case "Minneriya":
      return "North Central Province";
    case "Wilpattu":
      return "Northwest Coast";
    case "Sinharaja":
      return "Southwest Sri Lanka";
    case "Mirissa":
      return "Southern Coast";
    default:
      return "Sri Lanka";
  }
};

const botanicalGardensDetail: DestinationDetail = {
  slug: 'botanical-gardens',
  name: 'Botanical Gardens',
  region: 'Wildlife',
  heroImage: '/images/destinations/wild_botanical.jpg',
  shortDescription: 'Explore the spectacular botanical gardens of Sri Lanka, featuring thousands of exotic plant species, towering trees, and beautifully manicured landscapes dating back to the royal eras.',
  attractions: [
    {
      name: 'Peradeniya Royal Botanical Gardens',
      shortDescription: 'Renowned for its collection of orchids and the giant Javan fig tree, this expansive garden was once reserved exclusively for Kandyan royalty.',
      image: '/images/destinations/wild_peradeniya.jpg',
      location: 'Kandy',
      tags: ['Wildlife', 'Featured']
    },
    {
      name: 'Hakgala Botanical Garden',
      shortDescription: 'Situated in the cool climes of Nuwara Eliya, Hakgala is famous for its stunning rose garden, fernery, and rare high-altitude flora.',
      image: '/images/destinations/wild_hakgala.jpg',
      location: 'Nuwara Eliya',
      tags: ['Wildlife', 'Featured']
    }
  ]
};

const WILDLIFE_DESTINATIONS = [
  { name: "Yala National Park", subtitle: "Leopard Safari", image: "/images/destinations/wild_yala.jpg" },
  { name: "Udawalawe", subtitle: "Elephant Sanctuary", image: "/images/destinations/wild_udawalawe.jpg" },
  { name: "Minneriya", subtitle: "The Great Elephant Gathering", image: "/images/destinations/wild_minneriya.jpg" },
  { name: "Wilpattu", subtitle: "Land of Lakes", image: "/images/destinations/wild_wilpattu.jpg" },
  { name: "Sinharaja", subtitle: "Rainforest Trek", image: "/images/destinations/wild_sinharaja.jpg" },
  { name: "Mirissa", subtitle: "Whale Watching", image: "/images/destinations/wild_mirissa.jpg" }
].map(dest => ({
  ...dest,
  fullDetail: createMockDetail(
    dest.name, 
    dest.image, 
    getWildlifeLocation(dest.name), 
    "Embark on thrilling safaris through dense jungles and open plains to witness leopards, elephants, and exotic birds in their natural habitats.",
    getWildlifeAttractionName(dest.name),
    getWildlifeAttractionDesc(dest.name)
  )
}));

const mataleDetail: DestinationDetail = {
  slug: 'matale',
  name: 'Matale',
  region: 'Wildlife',
  heroImage: '/images/destinations/wild_matale.jpg',
  shortDescription: 'Nestled in the central hills, Matale is a verdant paradise famous for its misty mountains, cascading waterfalls, and aromatic spice gardens.',
  attractions: [
    {
      name: 'Riverston',
      shortDescription: 'A misty, breathtaking mountain peak in the Knuckles Mountain Range offering panoramic views and cool, refreshing winds.',
      image: '/images/destinations/wild_riverston.jpg',
      location: 'Matale',
      tags: ['Wildlife', 'Featured']
    },
    {
      name: 'Sembuwatte Lake',
      shortDescription: 'A beautiful man-made lake created from natural spring water, surrounded by lush tea gardens and pine forests.',
      image: '/images/destinations/wild_sembuwatte.jpg',
      location: 'Matale',
      tags: ['Wildlife', 'Featured']
    },
    {
      name: 'Spice Gardens',
      shortDescription: 'Explore the fragrant gardens where world-famous Ceylon spices like cinnamon, cardamom, and nutmeg are grown.',
      image: '/images/destinations/wild_spice_gardens.jpg',
      location: 'Matale',
      tags: ['Wildlife', 'Featured']
    },
    {
      name: 'Hunas Falls',
      shortDescription: 'A picturesque waterfall surrounded by beautiful gardens and tea estates, perfect for a tranquil nature escape.',
      image: '/images/destinations/wild_hunas_falls.jpg',
      location: 'Matale',
      tags: ['Wildlife', 'Featured']
    },
    {
      name: 'Sera Ella Falls',
      shortDescription: 'A stunning waterfall hidden in the Dumbara jungle, featuring a unique dry cave behind the water curtain.',
      image: '/images/destinations/wild_sera_ella.jpg',
      location: 'Matale',
      tags: ['Wildlife', 'Featured']
    },
    {
      name: 'Bambarakiri Ella Falls',
      shortDescription: 'A scenic, multi-tiered waterfall accessible via an old suspension bridge, nestled in the dense forest.',
      image: '/images/destinations/wild_bambarakiri.jpg',
      location: 'Matale',
      tags: ['Wildlife', 'Featured']
    }
  ]
};

const nuwaraEliyaDetail: DestinationDetail = {
  slug: 'nuwara-eliya',
  name: 'Nuwara Eliya',
  region: 'Wildlife',
  heroImage: '/images/destinations/wild_nuwaraeliya.jpg',
  shortDescription: 'Often called "Little England," Nuwara Eliya is a scenic hill station surrounded by rolling tea plantations, misty valleys, and breathtaking waterfalls.',
  attractions: [
    {
      name: 'Lake Gregory',
      shortDescription: 'A picturesque reservoir built in the colonial era, offering peaceful walks, boat rides, and scenic mountain backdrops.',
      image: '/images/destinations/wild_lake_gregory.jpg',
      location: 'Nuwara Eliya',
      tags: ['Wildlife', 'Featured']
    },
    {
      name: 'Bomburu Ella Waterfall',
      shortDescription: 'One of the widest and most majestic waterfalls in Sri Lanka, nestled within the beautiful Sita Eliya forest reserve.',
      image: '/images/destinations/wild_bomburu_ella.jpg',
      location: 'Nuwara Eliya',
      tags: ['Wildlife', 'Featured']
    },
    {
      name: 'Lover’s Leap Waterfall',
      shortDescription: 'A spectacular 30-meter high waterfall cascading down a sheer rock face, surrounded by local folklore and beautiful tea trails.',
      image: '/images/destinations/wild_lovers_leap.jpg',
      location: 'Nuwara Eliya',
      tags: ['Wildlife', 'Featured']
    },
    {
      name: 'Moon Plains',
      shortDescription: 'A vast, open plain offering 360-degree panoramic views of surrounding peaks, often dotted with wild elk and deer.',
      image: '/images/destinations/wild_moon_plains.jpg',
      location: 'Nuwara Eliya',
      tags: ['Wildlife', 'Featured']
    },
    {
      name: "Galway's Land National Park",
      shortDescription: 'A small but highly biodiverse national park right inside the city, famous for its rich birdlife and dense montane ecosystem.',
      image: '/images/destinations/wild_galways_land.jpg',
      location: 'Nuwara Eliya',
      tags: ['Wildlife', 'Featured']
    },
    {
      name: 'Single Tree Hill',
      shortDescription: 'A rewarding nature hike leading to a vantage point that offers arguably the best bird’s-eye view of Nuwara Eliya town.',
      image: '/images/destinations/wild_single_tree_hill.jpg',
      location: 'Nuwara Eliya',
      tags: ['Wildlife', 'Featured']
    }
  ]
};

WILDLIFE_DESTINATIONS.push(
  {
    name: "Botanical Gardens",
    subtitle: "Royal Flora & Exotic Plants",
    image: "/images/destinations/wild_botanical.jpg",
    fullDetail: botanicalGardensDetail
  },
  {
    name: "Matale",
    subtitle: "Hills & Waterfalls",
    image: "/images/destinations/wild_matale.jpg",
    fullDetail: mataleDetail
  },
  {
    name: "Nuwara Eliya",
    subtitle: "Misty Mountains",
    image: "/images/destinations/wild_nuwaraeliya.jpg",
    fullDetail: nuwaraEliyaDetail
  }
);

const getBeachAttractionDesc = (name: string) => {
  switch (name) {
    case "Unawatuna":
      return "A stunning crescent-shaped bay known for its calm, swimmable turquoise waters, vibrant beachside cafes, and a relaxed tropical atmosphere perfect for families and couples.";
    case "Arugam Bay":
      return "World-renowned as one of the best surfing destinations in Asia. Arugam Bay offers a laid-back, bohemian vibe, spectacular point breaks, and a thriving surf culture.";
    case "Mirissa Beach":
      return "Famous for its pristine golden sands, excellent whale watching tours, and the iconic Parrot Rock. Mirissa is the ultimate spot for spectacular sunsets and lively evening beach bars.";
    case "Bentota":
      return "The water sports capital of Sri Lanka. Bentota offers a unique landscape where a wide golden beach meets a calm river lagoon, perfect for jet-skiing, windsurfing, and luxury resort stays.";
    case "Trincomalee":
      return "Located on the untouched east coast, Trincomalee boasts some of the most spectacular, pristine white sand beaches in the country, including Nilaveli, along with excellent scuba diving spots.";
    case "Hikkaduwa":
      return "A vibrant coastal town famous for its lively beachfront nightlife, excellent surfing, and a shallow natural coral reef where you can often spot large wild sea turtles swimming close to shore.";
    default:
      return undefined;
  }
};

const BEACH_DESTINATIONS = [
  { name: "Unawatuna", subtitle: "Tropical Paradise", image: "/images/destinations/beach_unawatuna.jpg" },
  { name: "Arugam Bay", subtitle: "Surfer's Haven", image: "/images/destinations/beach_arugambay.jpg" },
  { name: "Mirissa Beach", subtitle: "Golden Sands", image: "/images/destinations/beach_mirissa_beach.jpg" },
  { name: "Bentota", subtitle: "Luxury Resorts & Water Sports", image: "/images/destinations/beach_bentota.jpg" },
  { name: "Trincomalee", subtitle: "Pristine Eastern Coast", image: "/images/destinations/beach_trincomalee.jpg" },
  { name: "Hikkaduwa", subtitle: "Coral Reefs & Nightlife", image: "/images/destinations/beach_hikkaduwa.jpg" }
].map(dest => ({
  ...dest,
  fullDetail: createMockDetail(
    dest.name, 
    dest.image, 
    "Beaches", 
    "Relax on golden sands fringed with palm trees, swim in crystal-clear waters, and discover the vibrant marine life of the Indian Ocean.",
    undefined,
    getBeachAttractionDesc(dest.name)
  )
}));

const ellaDetail: DestinationDetail = {
  slug: 'ella',
  name: 'Ella',
  region: 'Adventure',
  heroImage: '/images/destinations/adventure_ella.jpg',
  shortDescription: 'A paradise for hikers and nature lovers, Ella is a small mountain town completely surrounded by the beautiful greens of tea estates, towering mountains, and breathtaking waterfalls.',
  attractions: [
    {
      name: 'Ella Odyssey Train Ride',
      shortDescription: 'Experience one of the most scenic train journeys in the world aboard the luxury Ella Odyssey. Traveling from Colombo and Kandy to Badulla, this iconic ride winds through misty mountains, endless tea plantations, and stops at breathtaking viewpoints before arriving in Ella.',
      image: '/images/destinations/adventure_ella_odyssey.jpg',
      location: 'Ella',
      tags: ['Adventure', 'Featured']
    },
    {
      name: 'Nine Arch Bridge',
      shortDescription: 'An iconic colonial-era railway bridge hidden deep in the jungle. A marvel of engineering built entirely of solid rocks, bricks, and cement without a single piece of steel.',
      image: '/images/destinations/adventure_nine_arch.jpg',
      location: 'Ella',
      tags: ['Adventure', 'Featured']
    },
    {
      name: 'Flying Ravana Zipline',
      shortDescription: 'Get your adrenaline pumping on Sri Lanka’s first mega dual zipline, flying high above the lush green estates and stunning Ella Gap.',
      image: '/images/destinations/adventure_flying_ravana.jpg',
      location: 'Ella',
      tags: ['Adventure', 'Featured']
    },
    {
      name: 'Ella Rock Hike',
      shortDescription: 'A challenging but incredibly rewarding hike that takes you through tea plantations and forests to a dramatic cliff edge offering panoramic views of the valley.',
      image: '/images/destinations/adventure_ella_rock.jpg',
      location: 'Ella',
      tags: ['Adventure', 'Featured']
    },
    {
      name: 'Little Adam’s Peak',
      shortDescription: 'A relatively easy and highly popular hike leading to a spectacular viewpoint perfectly aligning with the dramatic Ella Gap.',
      image: '/images/destinations/adventure_little_adams_peak.jpg',
      location: 'Ella',
      tags: ['Adventure', 'Featured']
    },
    {
      name: 'Diyaluma Falls',
      shortDescription: 'Sri Lanka’s second-highest waterfall. Hike to the very top to swim in stunning natural infinity pools situated right on the cliff edge.',
      image: '/images/destinations/adventure_diyaluma.jpg',
      location: 'Ella',
      tags: ['Adventure', 'Featured']
    },
    {
      name: 'Bambarakanda Waterfall',
      shortDescription: 'The tallest waterfall in Sri Lanka, cascading down a sheer 263-meter rock face surrounded by dense, unspoiled pine forests.',
      image: '/images/destinations/adventure_bambarakanda.jpg',
      location: 'Ella',
      tags: ['Adventure', 'Featured']
    },
    {
      name: 'Ravana Falls',
      shortDescription: 'A popular and easily accessible cascading waterfall right on the main road, deeply connected to the ancient Ramayana legend.',
      image: '/images/destinations/adventure_ravana_falls.jpg',
      location: 'Ella',
      tags: ['Adventure', 'Featured']
    },
    {
      name: 'Nil Diya Pokuna',
      shortDescription: 'An underground cave system holding a crystal-clear blue water pond. A thrilling, rugged subterranean adventure for the daring.',
      image: '/images/destinations/adventure_nil_diya.jpg',
      location: 'Ella',
      tags: ['Adventure', 'Featured']
    },
    {
      name: 'Lipton’s Seat',
      shortDescription: 'A breathtaking high-altitude viewpoint in nearby Haputale, where Sir Thomas Lipton used to survey his sprawling tea empire.',
      image: '/images/destinations/adventure_liptons_seat.jpg',
      location: 'Haputale',
      tags: ['Adventure', 'Featured']
    }
  ]
};

const getAdventureAttractionDesc = (name: string) => {
  switch (name) {
    case "Adam's Peak":
      return "Embark on a sacred night pilgrimage up thousands of steps to witness one of the most breathtaking sunrises in Sri Lanka from the summit of this holy mountain.";
    case "Kitulgala":
      return "The ultimate adrenaline rush. Navigate the rushing rapids of the Kelani River with thrilling white water rafting, canyoning, and jungle trekking.";
    case "Horton Plains":
      return "Hike through mist-covered grassy plateaus and cloud forests to reach 'World's End', a dramatic 4,000-foot sheer drop offering incredible panoramic views.";
    case "Knuckles":
      return "A rugged, untouched UNESCO World Heritage mountain range offering some of the most challenging and rewarding trekking trails through dense, biodiverse forests.";
    case "Pigeon Island":
      return "A marine national park where you can snorkel in crystal-clear waters alongside vibrant coral reefs, colorful tropical fish, and wild blacktip reef sharks.";
    case "Surfing":
      return "Catch world-class waves at Arugam Bay for thrilling point breaks, or head south to Weligama for perfect beginner-friendly sandy bottom surf spots.";
    case "Scuba Diving":
      return "Dive deep into the Indian Ocean to explore vibrant coral gardens, ancient underwater shipwrecks, and exotic marine life on both the east and west coasts.";
    case "Whale Watching":
      return "Head out into the deep blue ocean on an exciting boat safari to witness colossal Blue Whales, Sperm Whales, and massive pods of playful spinner dolphins.";
    default:
      return undefined;
  }
};

const oceanAdventuresDetail: DestinationDetail = {
  slug: 'ocean-adventures',
  name: 'Ocean Adventures',
  region: 'Adventure',
  heroImage: '/images/destinations/adventure_ocean.jpg',
  shortDescription: 'Dive into the warm, tropical waters of the Indian Ocean. From catching world-class waves to swimming with majestic marine life, Sri Lanka’s coastline offers ultimate aquatic thrills.',
  attractions: [
    {
      name: 'Surfing at Arugam Bay',
      shortDescription: 'Catch world-class waves at Arugam Bay for thrilling point breaks, or head south to Weligama for perfect beginner-friendly sandy bottom surf spots.',
      image: '/images/destinations/adventure_surfing.jpg',
      location: 'East & South Coast',
      tags: ['Adventure', 'Featured']
    },
    {
      name: 'Scuba Diving',
      shortDescription: 'Dive deep into the Indian Ocean to explore vibrant coral gardens, ancient underwater shipwrecks, and exotic marine life in Trincomalee and Hikkaduwa.',
      image: '/images/destinations/adventure_scuba.jpg',
      location: 'Trincomalee & Hikkaduwa',
      tags: ['Adventure', 'Featured']
    },
    {
      name: 'Deep Sea Whale Watching',
      shortDescription: 'Head out into the deep blue ocean on an exciting boat safari from Mirissa or Trincomalee to witness colossal Blue Whales and massive pods of spinner dolphins.',
      image: '/images/destinations/adventure_whale_watching.jpg',
      location: 'Mirissa & Trincomalee',
      tags: ['Adventure', 'Featured']
    },
    {
      name: 'Snorkeling at Pigeon Island',
      shortDescription: 'A marine national park where you can snorkel in crystal-clear waters alongside vibrant, untouched coral reefs, colorful tropical fish, and wild blacktip reef sharks.',
      image: '/images/destinations/adventure_pigeon_island.jpg',
      location: 'Trincomalee',
      tags: ['Adventure', 'Featured']
    }
  ]
};

const ADVENTURE_DESTINATIONS = [
  { name: "Adam's Peak", subtitle: "Sacred Mountain Pilgrimage", image: "/images/destinations/adventure_adamspeak.jpg" },
  { name: "Kitulgala", subtitle: "White Water Rafting", image: "/images/destinations/adventure_kitulgala.jpg" },
  { name: "Horton Plains", subtitle: "World's End Drop", image: "/images/destinations/adventure_horton.jpg" },
  { name: "Knuckles", subtitle: "Rugged Mountain Trekking", image: "/images/destinations/adventure_knuckles.jpg" }
].map(dest => ({
  ...dest,
  fullDetail: createMockDetail(
    dest.name, 
    dest.image, 
    "Adventure", 
    "Hike through misty mountains, raft down rushing rivers, and surf world-class waves for an adrenaline-pumping tropical escape.",
    undefined,
    getAdventureAttractionDesc(dest.name)
  )
}));

ADVENTURE_DESTINATIONS.unshift(
  {
    name: "Ella",
    subtitle: "Mountain Vistas",
    image: "/images/destinations/adventure_ella.jpg",
    fullDetail: ellaDetail
  },
  {
    name: "Ocean Adventures",
    subtitle: "Water Sports & Safaris",
    image: "/images/destinations/adventure_ocean.jpg",
    fullDetail: oceanAdventuresDetail
  }
);

export default function DestinationsPage() {
  return (
    <>
      <Header />
      <main className="w-full bg-background flex flex-col flex-1">
        <DestinationsHero />
        <DestinationsNav />
        
        <CategorySection 
          id="culture"
          eyebrow="Ancient Echoes"
          title="Culture & Heritage"
          description="Step back in time through majestic ruins, sacred temples, and ancient kingdoms that tell the rich, 2500-year-old story of Ceylon."
          destinations={CULTURE_DESTINATIONS}
          bgColorClass="bg-[#EFEBE9]"
        />

        <CategorySection 
          id="wildlife"
          eyebrow="Untamed Beauty"
          title="Wildlife & Nature"
          description="Embark on thrilling safaris through dense jungles and open plains to witness leopards, elephants, and exotic birds in their natural habitats."
          destinations={WILDLIFE_DESTINATIONS}
          bgColorClass="bg-[#E8F5E9]"
        />

        <CategorySection 
          id="beaches"
          eyebrow="Sun-Drenched Coasts"
          title="Beaches & Coasts"
          description="Relax on golden sands fringed with palm trees, swim in crystal-clear waters, and discover the vibrant marine life of the Indian Ocean."
          destinations={BEACH_DESTINATIONS}
          bgColorClass="bg-[#E1F5FE]"
        />

        <CategorySection 
          id="adventure"
          eyebrow="Thrill Seekers"
          title="Adventure"
          description="Hike through misty mountains, raft down rushing rivers, and surf world-class waves for an adrenaline-pumping tropical escape."
          destinations={ADVENTURE_DESTINATIONS}
          bgColorClass="bg-[#FBE9E7]"
        />

        <SectionScrollUpButton />
      </main>
      <Footer />
    </>
  );
}
