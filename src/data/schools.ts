// School data for this website (source: HM contact list).
import type { School, SchoolBase, SchoolExtra } from "../types/school";

// The school this website belongs to; SITE_ID is also its GitHub repo and domain name.
export const SITE_ID = "cmsoebirbal";
export const SITE_UDISE = "20011900801";

export const SCHOOL_LIST: SchoolBase[] = [
  { slNo: 25, udise: "20011900801", district: "Garhwa", block: "Sagma", name: "CM SoE GOVT UPG +2 HS BIRBAL", classFrom: 1, classTo: 12, hmName: "Dr. Pratiyush Dubey", hmPhone: "9431545940" },
];

const EXTRAS: Record<string, SchoolExtra> = {
  "20011900801": {
    established: 1957,
    totalTeachers: 32,
    pinCode: "822114",
    village: "Birbal",
    villageHi: "बीरबल",
    // Birbal village centre on Google Maps.
    coords: { lat: 24.2070318, lng: 83.418992 },
    bannerPhoto: "birbal/gate.jpg",
    infrastructure: {
      building: { photo: "birbal/building.jpg" },
      playground: { photo: "birbal/playground.jpg" },
      "hand-washing": { photo: "birbal/campus.jpg" },
    },
    photos: [
      { src: "birbal/building.jpg", caption: "Main school building" },
      { src: "birbal/gate.jpg", caption: "School main gate" },
      { src: "birbal/playground.jpg", caption: "School playground" },
      { src: "birbal/tree.jpg", caption: "Campus tree and classrooms" },
      { src: "birbal/campus.jpg", caption: "Campus path and drinking water point" },
    ],
    story: {
      location:
        "CM SoE Govt. UPG +2 HS Birbal is in Sagma block of Garhwa district, 5.2 km south of NH-39 (Bilaspur, near Wyndhamganj, UP) and 6 km from the block headquarters. The nearest railway station is Wyndhamganj (UP), just 6 km away; Banshidhar Nagar Untari (Jharkhand) station is 15 km away.",
      distances: [
        { place: "NH-39 (Bilaspur, near Wyndhamganj, UP)", distance: "5.2 km" },
        { place: "Sagma block headquarters", distance: "6 km" },
        { place: "Wyndhamganj Railway Station (UP), nearest", distance: "6 km" },
        { place: "Banshidhar Nagar Untari Railway Station (Jharkhand)", distance: "15 km" },
      ],
      history: [
        { year: "1957", text: "School founded with classes 1 to 5." },
        { year: "1970s", text: "Upgraded up to class 8." },
        { year: "2011", text: "High school recognition (2011–13 session); first class 9 students enrolled." },
        { year: "2017", text: "Recognised for 10+2 (Intermediate) classes." },
        { year: "2026", text: "Selected as a CM School of Excellence by Chief Minister Shri Hemant Soren." },
      ],
      objective:
        "The objective of the school is to provide students with better opportunities for quality education and to groom each one with discipline, moral values, sports and overall development.",
      commitment:
        "Our commitment is to ensure that every student excels in the field of education and brings pride and glory to the school, family and society.",
    },
    landmarks: [
      { name: "Shiv Mandir Birbal", type: "Temple", distance: "In Birbal village" },
      { name: "Makri", type: "Village (Birbal Gram Panchayat)", distance: "About 4 km north" },
      { name: "Sondiha and Shiv Mandir Sondiha", type: "Village / temple", distance: "About 3 km north-east" },
      { name: "Putur and Putur Dam", type: "Village / dam", distance: "About 2.5 km east" },
      { name: "Kalma", type: "Village", distance: "About 3 km south-east" },
      { name: "Sagma (block headquarters)", type: "Block office", distance: "About 6 km" },
      { name: "NH-39 at Bilaspur (near Wyndhamganj, UP)", type: "National highway", distance: "About 5.2 km north" },
      { name: "Wyndhamganj Railway Station (UP)", type: "Nearest railway station", distance: "About 6 km" },
      { name: "Banshidhar Nagar Untari Railway Station", type: "Railway station (Jharkhand)", distance: "About 15 km" },
      { name: "Uttar Pradesh border", type: "State border", distance: "About 4–5 km west" },
      { name: "Garhwa (district headquarters)", type: "Town", distance: "About 57 km" },
    ],
  },
};

export const SCHOOLS: School[] = SCHOOL_LIST.map((s) => ({ ...s, ...EXTRAS[s.udise] }));

const BY_UDISE = new Map(SCHOOLS.map((s) => [s.udise, s]));

export function getSchool(udise: string | undefined): School | undefined {
  return udise ? BY_UDISE.get(udise) : undefined;
}

export function classesLabel(s: School): string {
  return `Class ${s.classFrom} to ${s.classTo}`;
}

export function schoolLevel(s: School): string {
  return s.classTo >= 12 ? "Senior Secondary (up to Class 12)" : "Secondary (up to Class 10)";
}

export function schoolAddress(s: School): string {
  const parts = [s.village, `Block ${s.block}`, `District ${s.district}`, "Jharkhand"].filter(Boolean);
  return parts.join(", ") + (s.pinCode ? ` – ${s.pinCode}` : "");
}

export function schoolAddressHi(s: School): string {
  const parts = [s.village, `प्रखंड ${s.block}`, `ज़िला ${s.district}`, "झारखंड"].filter(Boolean);
  return parts.join(", ") + (s.pinCode ? ` – ${s.pinCode}` : "");
}

export function principalLabel(s: School): string {
  return s.hmName ?? "Headmaster";
}

export function displayPhone(phone: string): string {
  return `${phone.slice(0, 5)} ${phone.slice(5)}`;
}

export function mapQuery(s: School): string {
  return s.coords ? `${s.coords.lat},${s.coords.lng}` : `${s.name}, ${s.block}, ${s.district}, Jharkhand`;
}

export function mapEmbedUrl(s: School): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(mapQuery(s))}&z=${s.coords ? 15 : 13}&output=embed`;
}

export function mapLink(s: School): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery(s))}`;
}

export function imageUrl(file: string): string {
  return `${import.meta.env.BASE_URL}images/${file}`;
}
