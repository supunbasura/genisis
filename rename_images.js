const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "src/data/cultureDestinations.ts");
let content = fs.readFileSync(filePath, "utf8");

// Define rename mappings based on the new convention
const heroMappings = {
  "/images/destinations/sigiriya.jpg": "/images/destinations/culture_sigiriya.jpg",
  "/images/destinations/kandy.jpg": "/images/destinations/culture_kandy.jpg",
  "/images/destinations/galle.jpg": "/images/destinations/culture_galle.jpg",
  "/images/destinations/anuradhapura.jpg": "/images/destinations/culture_anuradhapura.jpg",
  "/images/destinations/polonnaruwa.jpg": "/images/destinations/culture_polonnaruwa.jpg",
  "/images/destinations/jaffna.jpg": "/images/destinations/culture_jaffna.jpg"
};

const attractionMappings = {
  // Sigiriya
  "/images/destinations/attractions/pidurangala.jpg": "/images/destinations/attractions/sigiriya_pidurangala.jpg",
  "/images/destinations/attractions/dambulla.jpg": "/images/destinations/attractions/sigiriya_dambulla.jpg",
  "/images/destinations/attractions/nalanda_gedige.jpg": "/images/destinations/attractions/sigiriya_nalanda_gedige.jpg",
  "/images/destinations/attractions/aluvihare.jpg": "/images/destinations/attractions/sigiriya_aluvihare.jpg",
  "/images/destinations/attractions/muthumari_amman.jpg": "/images/destinations/attractions/sigiriya_muthumari_amman.jpg",
  // Kandy
  "/images/destinations/attractions/tooth_relic.jpg": "/images/destinations/attractions/kandy_tooth_relic.jpg",
  "/images/destinations/attractions/perahera.jpg": "/images/destinations/attractions/kandy_perahera.jpg",
  "/images/destinations/attractions/embekke.jpg": "/images/destinations/attractions/kandy_embekke.jpg",
  "/images/destinations/attractions/lankatilaka_kandy.jpg": "/images/destinations/attractions/kandy_lankatilaka.jpg",
  "/images/destinations/attractions/gadaladeniya.jpg": "/images/destinations/attractions/kandy_gadaladeniya.jpg",
  "/images/destinations/attractions/ambuluwawa.jpg": "/images/destinations/attractions/kandy_ambuluwawa.jpg",
  // Galle
  "/images/destinations/attractions/groote_kerk.jpg": "/images/destinations/attractions/galle_groote_kerk.jpg",
  "/images/destinations/attractions/dutch_hospital.jpg": "/images/destinations/attractions/galle_dutch_hospital.jpg",
  "/images/destinations/attractions/maritime_museum.jpg": "/images/destinations/attractions/galle_maritime_museum.jpg",
  "/images/destinations/attractions/folk_museum.jpg": "/images/destinations/attractions/galle_folk_museum.jpg",
  // Anuradhapura
  "/images/destinations/attractions/sri_maha_bodhi.jpg": "/images/destinations/attractions/anuradhapura_sri_maha_bodhi.jpg",
  "/images/destinations/attractions/ruwanwelisaya.jpg": "/images/destinations/attractions/anuradhapura_ruwanwelisaya.jpg",
  "/images/destinations/attractions/jetavanaramaya.jpg": "/images/destinations/attractions/anuradhapura_jetavanaramaya.jpg",
  "/images/destinations/attractions/abhayagiri.jpg": "/images/destinations/attractions/anuradhapura_abhayagiri.jpg",
  "/images/destinations/attractions/isurumuniya.jpg": "/images/destinations/attractions/anuradhapura_isurumuniya.jpg",
  "/images/destinations/attractions/samadhi_buddha.jpg": "/images/destinations/attractions/anuradhapura_samadhi_buddha.jpg",
  "/images/destinations/attractions/kuttam_pokuna.jpg": "/images/destinations/attractions/anuradhapura_kuttam_pokuna.jpg",
  "/images/destinations/attractions/lovamahapaya.jpg": "/images/destinations/attractions/anuradhapura_lovamahapaya.jpg",
  "/images/destinations/attractions/mihintale.jpg": "/images/destinations/attractions/anuradhapura_mihintale.jpg",
  // Polonnaruwa
  "/images/destinations/attractions/gal_vihara.jpg": "/images/destinations/attractions/polonnaruwa_gal_vihara.jpg",
  "/images/destinations/attractions/quadrangle.jpg": "/images/destinations/attractions/polonnaruwa_quadrangle.jpg",
  "/images/destinations/attractions/vatadage.jpg": "/images/destinations/attractions/polonnaruwa_vatadage.jpg",
  "/images/destinations/attractions/lankatilaka_pol.jpg": "/images/destinations/attractions/polonnaruwa_lankatilaka.jpg",
  "/images/destinations/attractions/rankoth_vehera.jpg": "/images/destinations/attractions/polonnaruwa_rankoth_vehera.jpg",
  "/images/destinations/attractions/parakrama_samudra.jpg": "/images/destinations/attractions/polonnaruwa_parakrama_samudra.jpg",
  // Jaffna
  "/images/destinations/attractions/nallur.jpg": "/images/destinations/attractions/jaffna_nallur.jpg",
  "/images/destinations/attractions/nagadeepa.jpg": "/images/destinations/attractions/jaffna_nagadeepa.jpg",
  "/images/destinations/attractions/nagapooshani.jpg": "/images/destinations/attractions/jaffna_nagapooshani.jpg",
  "/images/destinations/attractions/kadurugoda.jpg": "/images/destinations/attractions/jaffna_kadurugoda.jpg",
  "/images/destinations/attractions/keerimalai.jpg": "/images/destinations/attractions/jaffna_keerimalai.jpg",
  "/images/destinations/attractions/dambakola_patuna.jpg": "/images/destinations/attractions/jaffna_dambakola_patuna.jpg"
};

const allMappings = { ...heroMappings, ...attractionMappings };

let count = 0;
for (const [oldPath, newPath] of Object.entries(allMappings)) {
  // 1. Update the code file
  if (content.includes(oldPath)) {
    content = content.replace(oldPath, newPath);
    count++;
  }
  
  // 2. Rename the physical file if it exists
  const fullOldPath = path.join(__dirname, "public", oldPath);
  const fullNewPath = path.join(__dirname, "public", newPath);
  
  if (fs.existsSync(fullOldPath)) {
    fs.renameSync(fullOldPath, fullNewPath);
    console.log(`Renamed physical file: ${oldPath} -> ${newPath}`);
  }
}

fs.writeFileSync(filePath, content, "utf8");
console.log(`Updated ${count} image references in cultureDestinations.ts.`);

