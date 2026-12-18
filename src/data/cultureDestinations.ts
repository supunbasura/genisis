export interface Attraction {
  name: string;
  location?: string;
  shortDescription: string;
  image: string;
  tags: string[];
}

export interface DestinationDetail {
  slug: string;
  name: string;
  region: string;
  shortDescription: string;
  heroImage: string;
  attractions: Attraction[];
}

export const CULTURE_DESTINATIONS_DATA: DestinationDetail[] = [
  {
    slug: "sigiriya",
    name: "Sigiriya",
    region: "Matale District",
    heroImage: "/images/destinations/culture_sigiriya.jpg",
    shortDescription: "Sigiriya is one of Sri Lanka's most extraordinary cultural destinations, centered around the ancient rock fortress known as Lion Rock. Its dramatic rock, royal gardens, frescoes and sophisticated ancient engineering make it one of the island's most iconic heritage experiences.",
    attractions: [
      {
        name: "Sigiriya Rock Fortress",
        location: "In Sigiriya",
        shortDescription: "An ancient rock fortress and palace ruin. Renowned for its Lion's Rock, royal water gardens, boulder gardens, ancient frescoes, Mirror Wall, and sophisticated ancient urban planning.",
        image: "/images/destinations/attractions/sigiriya_rock.jpg",
        tags: ["Ancient City", "Archaeological", "UNESCO"]
      },
      {
        name: "Pidurangala Rock",
        location: "Near Sigiriya",
        shortDescription: "A massive rock formation situated a few kilometers north of Sigiriya, offering a rich historical and cultural connection, along with panoramic views of the Lion Rock.",
        image: "/images/destinations/attractions/sigiriya_pidurangala.jpg",
        tags: ["Cultural", "Scenic"]
      },
      {
        name: "Dambulla Cave Temple",
        location: "Matale District Heritage Circuit",
        shortDescription: "A UNESCO World Heritage Site featuring five magnificent cave shrines, ancient Buddhist murals, and statues dating back to antiquity.",
        image: "/images/destinations/attractions/sigiriya_dambulla.jpg",
        tags: ["Temple", "Religious", "UNESCO"]
      },
      {
        name: "Nalanda Gedige",
        location: "Matale District",
        shortDescription: "A major ancient stone temple and architectural monument known for its unique blend of Hindu and Buddhist architectural styles.",
        image: "/images/destinations/attractions/sigiriya_nalanda_gedige.jpg",
        tags: ["Temple", "Archaeological"]
      },
      {
        name: "Aluvihare Rock Temple",
        location: "Matale District",
        shortDescription: "A historic cave temple of immense importance in Sri Lankan Buddhist and literary heritage, where the Pali Canon was first written down.",
        image: "/images/destinations/attractions/sigiriya_aluvihare.jpg",
        tags: ["Temple", "Religious", "Cultural"]
      },
      {
        name: "Sri Muthumari Amman Kovil",
        location: "Matale",
        shortDescription: "An important and visually stunning Hindu cultural and religious heritage attraction featuring a towering, colorful gopuram.",
        image: "/images/destinations/attractions/sigiriya_muthumari_amman.jpg",
        tags: ["Temple", "Religious", "Cultural"]
      }
    ]
  },
  {
    slug: "kandy",
    name: "Kandy",
    region: "Kandy District",
    heroImage: "/images/destinations/culture_kandy.jpg",
    shortDescription: "Kandy, Sri Lanka's historic hill capital, is a center of Buddhist heritage, Kandyan culture, traditional arts and royal history. The city is home to the Temple of the Sacred Tooth Relic and the famous Kandy Esala Perahera.",
    attractions: [
      {
        name: "Temple of the Sacred Tooth Relic",
        location: "Kandy City",
        shortDescription: "The Sri Dalada Maligawa is a historic royal complex and major Buddhist pilgrimage site housing the Sacred Tooth Relic of the Buddha, renowned for its daily rituals and traditional architecture.",
        image: "/images/destinations/attractions/kandy_tooth_relic.jpg",
        tags: ["Temple", "Religious", "UNESCO"]
      },
      {
        name: "Kandy Esala Perahera",
        location: "Kandy City",
        shortDescription: "An extraordinary annual cultural procession held in July/August to pay homage to the Sacred Tooth Relic, featuring traditional dancers, drummers, and decorated elephants.",
        image: "/images/destinations/attractions/kandy_perahera.jpg",
        tags: ["Cultural", "Religious"]
      },
      {
        name: "Embekke Devalaya",
        location: "Kandy Region",
        shortDescription: "A historic temple famous for its intricate traditional wood carvings and exquisite Kandyan architectural heritage.",
        image: "/images/destinations/attractions/kandy_embekke.jpg",
        tags: ["Temple", "Archaeological"]
      },
      {
        name: "Lankatilaka Vihara",
        location: "Kandy Region",
        shortDescription: "A magnificent historic temple known for its unique Kandyan-era architecture, beautiful paintings, and deep Buddhist heritage.",
        image: "/images/destinations/attractions/kandy_lankatilaka.jpg",
        tags: ["Temple", "Religious"]
      },
      {
        name: "Gadaladeniya Vihara",
        location: "Kandy Region",
        shortDescription: "An important historic stone temple built in the 14th century, heavily influenced by South Indian architectural styles.",
        image: "/images/destinations/attractions/kandy_gadaladeniya.jpg",
        tags: ["Temple", "Cultural"]
      },
      {
        name: "Kandy National Museum",
        location: "Kandy City",
        shortDescription: "Houses an extensive collection of Kandyan-era historical objects, royal heritage items, and significant cultural artifacts.",
        image: "/images/destinations/attractions/kandy_museum.jpg",
        tags: ["Museum", "Cultural"]
      },
      {
        name: "Ambuluwawa",
        location: "Gampola / Kandy District",
        shortDescription: "A distinctive biodiversity complex and multi-religious center featuring a unique spiral tower set against a stunning mountain landscape.",
        image: "/images/destinations/attractions/kandy_ambuluwawa.jpg",
        tags: ["Cultural", "Scenic"]
      }
    ]
  },
  {
    slug: "galle",
    name: "Galle",
    region: "Galle District",
    heroImage: "/images/destinations/culture_galle.jpg",
    shortDescription: "Galle combines Sri Lanka's colonial history, coastal trading heritage and distinctive architecture. At its heart is the historic Galle Fort, where European fortifications meet South Asian architecture.",
    attractions: [
      {
        name: "Galle Fort",
        location: "Galle City",
        shortDescription: "A UNESCO World Heritage Site featuring colonial streets, imposing bastions, Dutch and Portuguese architecture, and a rich historic trading heritage overlooking the ocean.",
        image: "/images/destinations/attractions/galle_fort.jpg",
        tags: ["Colonial", "Cultural", "UNESCO"]
      },
      {
        name: "Galle Lighthouse",
        location: "Inside Galle Fort",
        shortDescription: "An iconic operational lighthouse built within the fort walls, serving as a picturesque symbol of Galle's maritime history.",
        image: "/images/destinations/attractions/galle_lighthouse.jpg",
        tags: ["Colonial", "Cultural"]
      },
      {
        name: "Dutch Reformed Church",
        location: "Inside Galle Fort",
        shortDescription: "Also known as Groote Kerk, this historic church is a prime example of colonial Dutch architecture in Sri Lanka.",
        image: "/images/destinations/attractions/galle_groote_kerk.jpg",
        tags: ["Colonial", "Religious"]
      },
      {
        name: "Old Dutch Hospital",
        location: "Inside Galle Fort",
        shortDescription: "One of the oldest buildings in the fort area, beautifully restored to reflect its colonial heritage while now housing modern boutiques and dining.",
        image: "/images/destinations/attractions/galle_dutch_hospital.jpg",
        tags: ["Colonial", "Cultural"]
      },
      {
        name: "Galle National Museum",
        location: "Inside Galle Fort",
        shortDescription: "A cultural institution showcasing collections that highlight southern Sri Lankan heritage and the colonial history of the region.",
        image: "/images/destinations/attractions/galle_museum.jpg",
        tags: ["Museum", "Cultural"]
      },
      {
        name: "Galle Clock Tower",
        location: "Inside Galle Fort",
        shortDescription: "A prominent stone monument built in the late 19th century overlooking the central moon bastion.",
        image: "/images/destinations/attractions/galle_clock_tower.jpg",
        tags: ["Colonial", "Cultural"]
      },
      {
        name: "Martin Wickramasinghe Folk Museum",
        location: "Near Galle / Koggala",
        shortDescription: "A nearby cultural museum dedicated to southern folk heritage, literature, and traditional Sri Lankan village life.",
        image: "/images/destinations/attractions/galle_folk_museum.jpg",
        tags: ["Museum", "Cultural"]
      }
    ]
  },
  {
    slug: "anuradhapura",
    name: "Anuradhapura",
    region: "Anuradhapura District",
    heroImage: "/images/destinations/culture_anuradhapura.jpg",
    shortDescription: "Anuradhapura was one of ancient Sri Lanka's greatest capitals and remains one of the island's most sacred destinations. Its enormous stupas, monasteries, ancient reservoirs and sacred sites reveal the scale and sophistication of Sri Lanka's ancient civilization.",
    attractions: [
      {
        name: "Sri Maha Bodhi",
        location: "In Anuradhapura",
        shortDescription: "A highly sacred Bodhi tree grown from a branch of the tree under which the Buddha attained enlightenment. A centerpiece of ancient religious heritage and Buddhist pilgrimage.",
        image: "/images/destinations/attractions/anuradhapura_sri_maha_bodhi.jpg",
        tags: ["Temple", "Religious", "Ancient City"]
      },
      {
        name: "Ruwanwelisaya",
        location: "In Anuradhapura",
        shortDescription: "A magnificent ancient hemispherical stupa, revered as one of the world's tallest ancient monuments and a marvel of early engineering.",
        image: "/images/destinations/attractions/anuradhapura_ruwanwelisaya.jpg",
        tags: ["Temple", "Religious", "Ancient City"]
      },
      {
        name: "Jetavanaramaya",
        location: "In Anuradhapura",
        shortDescription: "Once the third tallest structure in the ancient world, this colossal brick stupa stands as a testament to the sophistication of ancient Sinhalese engineering.",
        image: "/images/destinations/attractions/anuradhapura_jetavanaramaya.jpg",
        tags: ["Temple", "Archaeological"]
      },
      {
        name: "Abhayagiri Monastery",
        location: "In Anuradhapura",
        shortDescription: "A major ancient monastery complex and stupa that was once one of the most powerful Buddhist institutions in the world.",
        image: "/images/destinations/attractions/anuradhapura_abhayagiri.jpg",
        tags: ["Temple", "Archaeological"]
      },
      {
        name: "Isurumuniya Temple",
        location: "In Anuradhapura",
        shortDescription: "A famous rock temple renowned for its exquisite stone carvings, particularly the 'Isurumuniya Lovers'.",
        image: "/images/destinations/attractions/anuradhapura_isurumuniya.jpg",
        tags: ["Temple", "Cultural"]
      },
      {
        name: "Samadhi Buddha Statue",
        location: "In Anuradhapura",
        shortDescription: "An exceptionally well-preserved 4th-century statue depicting the Buddha in deep meditation, renowned for its masterful artistry.",
        image: "/images/destinations/attractions/anuradhapura_samadhi_buddha.jpg",
        tags: ["Cultural", "Archaeological"]
      },
      {
        name: "Kuttam Pokuna",
        location: "In Anuradhapura",
        shortDescription: "The 'Twin Ponds' are a remarkable example of advanced ancient hydrology, architecture, and artistic design.",
        image: "/images/destinations/attractions/anuradhapura_kuttam_pokuna.jpg",
        tags: ["Archaeological", "Ancient City"]
      },
      {
        name: "Lovamahapaya",
        location: "In Anuradhapura",
        shortDescription: "The Brazen Palace ruins, originally a massive nine-story building, famous for its forest of ancient stone pillars.",
        image: "/images/destinations/attractions/anuradhapura_lovamahapaya.jpg",
        tags: ["Archaeological", "Ancient City"]
      },
      {
        name: "Mihintale",
        location: "Anuradhapura Region",
        shortDescription: "A sacred mountain destination celebrated as the cradle of Buddhism in Sri Lanka, featuring ancient monastery ruins and religious heritage.",
        image: "/images/destinations/attractions/anuradhapura_mihintale.jpg",
        tags: ["Temple", "Religious"]
      }
    ]
  },
  {
    slug: "polonnaruwa",
    name: "Polonnaruwa",
    region: "Polonnaruwa District",
    heroImage: "/images/destinations/culture_polonnaruwa.jpg",
    shortDescription: "Polonnaruwa reveals the grandeur of medieval Sri Lanka through monumental temples, royal ruins, stone sculpture and sophisticated ancient engineering. The ancient city was one of Sri Lanka's major medieval capitals.",
    attractions: [
      {
        name: "Gal Vihara",
        location: "In Polonnaruwa",
        shortDescription: "A breathtaking rock temple featuring four iconic Buddha images carved directly into the granite, showcasing the peak of medieval Sinhalese craftsmanship.",
        image: "/images/destinations/attractions/polonnaruwa_gal_vihara.jpg",
        tags: ["Temple", "Archaeological", "UNESCO"]
      },
      {
        name: "Sacred Quadrangle",
        location: "In Polonnaruwa",
        shortDescription: "The Dalada Maluwa is a compact group of fascinating ancient ruins, including temples and shrines that once housed the Sacred Tooth Relic.",
        image: "/images/destinations/attractions/polonnaruwa_quadrangle.jpg",
        tags: ["Temple", "Ancient City"]
      },
      {
        name: "Vatadage",
        location: "In Polonnaruwa",
        shortDescription: "An exceptionally preserved circular relic house within the Quadrangle, renowned for its ornate stone carvings and moonstones.",
        image: "/images/destinations/attractions/polonnaruwa_vatadage.jpg",
        tags: ["Archaeological", "Ancient City"]
      },
      {
        name: "Lankatilaka Image House",
        location: "In Polonnaruwa",
        shortDescription: "A towering brick structure housing a massive, headless Buddha statue, representing incredible medieval architectural ambition.",
        image: "/images/destinations/attractions/polonnaruwa_lankatilaka.jpg",
        tags: ["Temple", "Archaeological"]
      },
      {
        name: "Rankoth Vehera",
        location: "In Polonnaruwa",
        shortDescription: "The largest stupa in Polonnaruwa, built in the traditional Anuradhapura style, dominating the ancient city's skyline.",
        image: "/images/destinations/attractions/polonnaruwa_rankoth_vehera.jpg",
        tags: ["Temple", "Ancient City"]
      },
      {
        name: "Royal Palace",
        location: "In Polonnaruwa",
        shortDescription: "The ruins of King Parakramabahu's majestic seven-story palace, offering a glimpse into medieval royal grandeur.",
        image: "/images/destinations/attractions/polonnaruwa_palace.jpg",
        tags: ["Archaeological", "Ancient City"]
      },
      {
        name: "Parakrama Samudra",
        location: "In Polonnaruwa",
        shortDescription: "An immense, shallow ancient reservoir showcasing the sophisticated hydraulic engineering and cultural heritage of the era.",
        image: "/images/destinations/attractions/polonnaruwa_parakrama_samudra.jpg",
        tags: ["Cultural", "Ancient City"]
      },
      {
        name: "Polonnaruwa Archaeological Museum",
        location: "In Polonnaruwa",
        shortDescription: "Provides deep historical context and exhibits artifacts uncovered from the medieval capital.",
        image: "/images/destinations/attractions/polonnaruwa_museum.jpg",
        tags: ["Museum", "Cultural"]
      }
    ]
  },
  {
    slug: "jaffna",
    name: "Jaffna",
    region: "Jaffna Peninsula",
    heroImage: "/images/destinations/culture_jaffna.jpg",
    shortDescription: "Jaffna offers a distinctive cultural experience shaped by Tamil heritage, Hindu traditions, colonial history and the unique character of the northern peninsula.",
    attractions: [
      {
        name: "Nallur Kandaswamy Kovil",
        location: "In Jaffna",
        shortDescription: "A magnificent Hindu temple dedicated to Lord Murugan. A major religious landmark defined by its vibrant Tamil cultural heritage and distinctive gopuram architecture.",
        image: "/images/destinations/attractions/jaffna_nallur.jpg",
        tags: ["Temple", "Religious", "Cultural"]
      },
      {
        name: "Jaffna Fort",
        location: "In Jaffna",
        shortDescription: "A massive coastal fortress with Portuguese origins and Dutch expansion, standing as a testament to the region's colonial military heritage.",
        image: "/images/destinations/attractions/jaffna_fort.jpg",
        tags: ["Colonial", "Cultural"]
      },
      {
        name: "Jaffna Public Library",
        location: "In Jaffna",
        shortDescription: "An important cultural landmark and a symbol of northern intellectual heritage and resilience.",
        image: "/images/destinations/attractions/jaffna_library.jpg",
        tags: ["Cultural", "Colonial"]
      },
      {
        name: "Nagadeepa Rajamaha Viharaya",
        location: "Nainativu Island",
        shortDescription: "A highly sacred Buddhist site located on Nainativu Island, accessible by boat, celebrated in ancient religious heritage.",
        image: "/images/destinations/attractions/jaffna_nagadeepa.jpg",
        tags: ["Temple", "Religious"]
      },
      {
        name: "Nagapooshani Amman Temple",
        location: "Nainativu Island",
        shortDescription: "A major, vividly colorful Hindu cultural and religious attraction situated alongside the Buddhist sites on Nainativu Island.",
        image: "/images/destinations/attractions/jaffna_nagapooshani.jpg",
        tags: ["Temple", "Religious", "Cultural"]
      },
      {
        name: "Kadurugoda Viharaya",
        location: "Jaffna Peninsula",
        shortDescription: "Also known as Kandarodai, a unique archaeological Buddhist heritage site featuring dozens of small, clustered stupas.",
        image: "/images/destinations/attractions/jaffna_kadurugoda.jpg",
        tags: ["Archaeological", "Religious"]
      },
      {
        name: "Keerimalai Naguleswaram Temple",
        location: "Jaffna Peninsula",
        shortDescription: "A significant and ancient Hindu religious heritage site known for its sacred mineral water springs.",
        image: "/images/destinations/attractions/jaffna_keerimalai.jpg",
        tags: ["Temple", "Religious"]
      },
      {
        name: "Dambakola Patuna",
        location: "Jaffna Peninsula",
        shortDescription: "A historic northern Buddhist site marking the ancient port where the sacred Bodhi tree sapling first arrived in Sri Lanka.",
        image: "/images/destinations/attractions/jaffna_dambakola_patuna.jpg",
        tags: ["Religious", "Cultural"]
      }
    ]
  }
];
