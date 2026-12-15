// Starting league: the NWCAA's 36 founding schools with women's lacrosse, in the
// 2030 season after women's athletic departments formed their own association.
// Schools, colors and conferences are the commissioner's founding list (the
// NWCAA Dynasty hub's js/directory.js, Dec. 2026); realign in the offseason, or
// before the first game from each team page.
//
// Ratings: ATT (attack), MID (midfield and possession) and DEF (defense and
// goalkeeping), 40-99, stored internally as off / pit / def. Schools that were
// in AAU Lacrosse keep its women's ratings (the final 2026 USA Lacrosse Top 20,
// Northwestern 92). The other 19 are estimates of each program's usual level:
// Boston College 90, Denver 82, James Madison 80, Clemson 78, UConn 75,
// Louisville 72, Liberty 70, Colgate and Delaware 66, Villanova 64, Marquette 62,
// Cincinnati and San Diego State 60, Old Dominion and Long Island 58, Wagner 55,
// Delaware State 48; Florida State 45 and Minnesota Duluth 42 are new programs
// (neither has varsity women's lacrosse in real life; the owner's list).

import { DEFAULT_LOGOS } from './logo-import.js?v=20261214161911';
import { foundingChanges, playsHere } from './founding.js?v=20261214161911';
// For the tests: the same module instance the app uses.
export { setFounding } from './founding.js?v=20261214161911';

export const START_YEAR = 2030;

// The NWCAA's conferences. Pac-10, Big Ten and WAC logos are the ones the
// owner picked for the AAU apps (linked); the rest are drawn for this
// dynasty (img/conf/, tools/nwcaa_conf_logos.py).
export const CONF_LOGO_LINKS = {
  wac: 'https://content.sportslogos.net/logos/153/4669/full/western_athletic_conference_logo_primary_19922010.png',
  bigten: 'https://content.sportslogos.net/logos/153/4661/full/big_ten_conference_logo_primary_20115933.png',
  pac10: 'https://content.sportslogos.net/logos/153/4945/full/pacific-10_conference_logo_wordmark_1995_sportslogosnet-1134.png',
};
const L = f => CONF_LOGO_LINKS[f] || `img/conf/${f}.svg`;
export const CONFERENCES = {
  "Pac-10": { abbr: "PAC", color: "#00539F", altColor: "#FFB81C", logo: L('pac10') },
  "Big 12": { abbr: "B12", color: "#C8102E", altColor: "#FFFFFF", logo: L('big12') },
  "SEC": { abbr: "SEC", color: "#0B2240", altColor: "#C99700", logo: L('sec') },
  "Big Ten": { abbr: "B1G", color: "#0088CE", altColor: "#FFFFFF", logo: L('bigten') },
  "ACC": { abbr: "ACC", color: "#013CA6", altColor: "#FFFFFF", logo: L('acc') },
  "Big East": { abbr: "BE", color: "#C4003E", altColor: "#FFFFFF", logo: L('bigeast') },
  "Northeast Conference": { abbr: "NEC", color: "#2E7D32", altColor: "#FFFFFF", logo: L('nec') },
  "Conference-USA": { abbr: "CUSA", color: "#6B2C91", altColor: "#FFFFFF", logo: L('cusa') },
  "WAC": { abbr: "WAC", color: "#008080", altColor: "#FFFFFF", logo: L('wac') },
};

// [school, conference, abbr, mascot, color, altColor, OVR]
// OVR is split into three ratings a few points apart (see seedTeams).
const T = [
  ["Stanford", "Pac-10", "STAN", "Cardinal", "#8C1515", "#FFFFFF", 84],
  ["California", "Pac-10", "CAL", "Golden Bears", "#003262", "#FDB515", 55],
  ["USC", "Pac-10", "USC", "Trojans", "#990000", "#FFC72C", 63],
  ["Oregon", "Pac-10", "ORE", "Ducks", "#154733", "#FEE123", 58],
  ["Arizona State", "Pac-10", "ASU", "Sun Devils", "#8C1D40", "#FFC627", 58],
  ["Ohio State", "Big Ten", "OSU", "Buckeyes", "#BB0000", "#666666", 62],
  ["Michigan", "Big Ten", "MICH", "Wolverines", "#00274C", "#FFCB05", 82],
  ["Northwestern", "Big Ten", "NU", "Wildcats", "#4E2A84", "#FFFFFF", 92],
  ["Notre Dame", "Big Ten", "ND", "Fighting Irish", "#0C2340", "#C99700", 72],
  ["Penn State", "Big Ten", "PSU", "Nittany Lions", "#041E42", "#FFFFFF", 70],
  ["Maryland", "ACC", "MD", "Terrapins", "#E03A3E", "#FFD520", 90],
  ["Florida", "SEC", "FLA", "Gators", "#0021A5", "#FA4616", 74],
  ["Florida State", "ACC", "FSU", "Seminoles", "#782F40", "#CEB888", 45],
  ["Louisville", "ACC", "LOU", "Cardinals", "#AD0000", "#000000", 72],
  ["Clemson", "ACC", "CLEM", "Tigers", "#F56600", "#522D80", 78],
  ["North Carolina", "ACC", "UNC", "Tar Heels", "#7BAFD4", "#13294B", 91],
  ["Duke", "ACC", "DUKE", "Blue Devils", "#00539B", "#FFFFFF", 67],
  ["Virginia", "ACC", "UVA", "Cavaliers", "#232D4B", "#F84C1E", 67],
  ["Boston College", "Big East", "BC", "Eagles", "#98002E", "#BC9B6A", 90],
  ["UConn", "Big East", "CONN", "Huskies", "#000E2F", "#FFFFFF", 75],
  ["Villanova", "Big East", "NOVA", "Wildcats", "#00205B", "#13B5EA", 64],
  ["Marquette", "Big East", "MARQ", "Golden Eagles", "#003366", "#FFCC00", 62],
  ["Princeton", "Northeast Conference", "PRIN", "Tigers", "#E77500", "#000000", 67],
  ["Harvard", "Northeast Conference", "HARV", "Crimson", "#A51C30", "#FFFFFF", 61],
  ["Colgate", "Northeast Conference", "COLG", "Raiders", "#821019", "#FFFFFF", 66],
  ["Delaware", "Northeast Conference", "DEL", "Blue Hens", "#00539F", "#FFD200", 66],
  ["James Madison", "Conference-USA", "JMU", "Dukes", "#450084", "#CBB677", 80],
  ["Old Dominion", "Conference-USA", "ODU", "Monarchs", "#003057", "#7C878E", 58],
  ["Liberty", "Conference-USA", "LIB", "Flames", "#002D62", "#C41230", 70],
  ["Minnesota Duluth", "Conference-USA", "UMD", "Bulldogs", "#7A0019", "#FFCC33", 42],
  ["San Diego State", "WAC", "SDSU", "Aztecs", "#A6192E", "#000000", 60],
  ["Denver", "Conference-USA", "DEN", "Pioneers", "#8B2332", "#8B6F4B", 82],
  ["Long Island", "Northeast Conference", "LIU", "Sharks", "#69B3E7", "#FFC72C", 58],
  ["Delaware State", "Northeast Conference", "DSU", "Hornets", "#CC2131", "#3A9BD9", 48],
  ["Wagner", "Northeast Conference", "WAG", "Seahawks", "#00483A", "#B9BBBD", 55],
  ["Cincinnati", "Big East", "CINCY", "Bearcats", "#E00122", "#000000", 60],
];

// Home fields: [field, city]. Every one can be edited on the team page.
export const SITES = {
  "Stanford": ["Laird Q. Cagan Stadium", "Stanford, Calif."],
  "California": ["Witter Rugby Field", "Berkeley, Calif."],
  "USC": ["McAlister Field", "Los Angeles, Calif."],
  "Oregon": ["Pap\\u00e9 Field", "Eugene, Ore."],
  "Arizona State": ["Sun Devil Soccer Stadium", "Tempe, Ariz."],
  "Ohio State": ["Jesse Owens Memorial Stadium", "Columbus, Ohio"],
  "Michigan": ["U-M Lacrosse Stadium", "Ann Arbor, Mich."],
  "Northwestern": ["Martin Stadium", "Evanston, Ill."],
  "Notre Dame": ["Arlotta Stadium", "Notre Dame, Ind."],
  "Penn State": ["Panzer Stadium", "University Park, Pa."],
  "Maryland": ["Maryland Field Hockey & Lacrosse Complex", "College Park, Md."],
  "Florida": ["Donald R. Dizney Stadium", "Gainesville, Fla."],
  "Florida State": ["", "Tallahassee, Fla."],
  "Louisville": ["", "Louisville, Ky."],
  "Clemson": ["", "Clemson, S.C."],
  "North Carolina": ["Dorrance Field", "Chapel Hill, N.C."],
  "Duke": ["Koskinen Stadium", "Durham, N.C."],
  "Virginia": ["Kl\\u00f6ckner Stadium", "Charlottesville, Va."],
  "Boston College": ["Newton Campus Lacrosse Field", "Chestnut Hill, Mass."],
  "UConn": ["George J. Sherman Family Sports Complex", "Storrs, Conn."],
  "Villanova": ["Villanova Stadium", "Villanova, Pa."],
  "Marquette": ["Valley Fields", "Milwaukee, Wis."],
  "Princeton": ["Class of 1952 Stadium", "Princeton, N.J."],
  "Harvard": ["Jordan Field", "Cambridge, Mass."],
  "Colgate": ["Van Doren Field", "Hamilton, N.Y."],
  "Delaware": ["Rullo Stadium", "Newark, Del."],
  "James Madison": ["Sentara Park", "Harrisonburg, Va."],
  "Old Dominion": ["", "Norfolk, Va."],
  "Liberty": ["", "Lynchburg, Va."],
  "Minnesota Duluth": ["Malosky Stadium", "Duluth, Minn."],
  "San Diego State": ["", "San Diego, Calif."],
  "Denver": ["Peter Barton Lacrosse Stadium", "Denver, Colorado"],
  "Long Island": ["", "Long Island, New York"],
  "Delaware State": ["", "Dover, Delaware"],
  "Wagner": ["Hameline Field", "Staten Island, New York"],
  "Cincinnati": ["Gettler Stadium", "Cincinnati, Ohio"],
};

// Names the logo lists may know a school by.
export const LOGO_ALIASES = { 'UConn': 'Connecticut', 'Long Island': 'LIU', 'Hawaii': "Hawai'i" };

// Head coaches: AAU Lacrosse's women's list, and for the other schools each
// program's head coach as of 2025-26 where known (general knowledge).
// Not found, so the job starts open (hire on the Coaches page):
// Florida State, Colgate, Old Dominion, Liberty, Minnesota Duluth, San Diego State, Long Island, Delaware State, Wagner, Cincinnati. By 2030 some will have moved on; rename
// anyone on the Coaches page.
export const COACHES = {
  "Stanford": "Danielle Spencer",
  "California": "Jennifer Wong",
  "USC": "Sam Apuzzo",
  "Oregon": "Jess Drummond",
  "Arizona State": "Taryn VanThof",
  "Ohio State": "Amanda Moore",
  "Michigan": "Hannah Nielsen",
  "Northwestern": "Kelly Amonte Hiller",
  "Notre Dame": "Christine Halfpenny",
  "Penn State": "Kayla Treanor",
  "Maryland": "Cathy Reese",
  "Florida": "Amanda O'Leary",
  "Louisville": "Scott Teeter",
  "Clemson": "Allison Kwolek",
  "North Carolina": "Jenny Levy",
  "Duke": "Kerstin Kimel",
  "Virginia": "Sonia LaMonica",
  "Boston College": "Acacia Walker-Weinstein",
  "UConn": "Katie Woods",
  "Villanova": "Julie Young",
  "Marquette": "Meredith Black",
  "Princeton": "Jenn Cook",
  "Harvard": "Devon Wills",
  "Delaware": "Kateri Linville",
  "James Madison": "Shelley Klaes",
  "Denver": "Liza Kelly",
};

function hashName(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h; }

export function makeTeam({ school, conference, abbr, mascot = '', coach = '', coachId = null, color = '#555555', altColor = '#dddddd', off = 65, pit = 65, def = 65, stadium, city, men = false }) {
  const known = (men && MEN_SITES[school]) || SITES[school] || [];
  return {
    school, conference, abbr: abbr || school.replace(/[^A-Za-z ]/g, '').split(/\s+/).map(w => w[0]).join('').slice(0, 4).toUpperCase(),
    mascot, coach, coachId, color, altColor, off, pit, def, base: { off, pit, def }, logoOverride: null,
    stadium: stadium || known[0] || '', city: city || known[1] || '',
  };
}

// Gives a team its home field from SITES if it has none yet (older saves).
export function fillSite(t) {
  if (t.stadium !== undefined && t.city !== undefined) return;
  const known = SITES[t.school] || [];
  t.stadium ??= known[0] || '';
  t.city ??= known[1] || '';
}

// OVR → ATT / MID / DEF: each team leans a little one way (a high-scoring
// attack, a team that wins faceoffs and ground balls, a stingy defense and
// goalie), keeping the same OVR.
export function splitOvr(school, ovr) {
  const h = hashName(school);
  const a = (h % 7) - 3, b = ((h >>> 4) % 5) - 2;
  const off = ovr + a, pit = ovr + b, def = Math.round(ovr - (0.4 * a + 0.3 * b) / 0.3);
  const c = x => Math.max(40, Math.min(99, x));
  return { off: c(off), pit: c(pit), def: c(def) };
}

// One league: every NWCAA sport is a women's sport. `side` stays 'women' so
// the code matches the AAU apps.
export const SIDES = {
  women: { label: "Women's", name: 'NWCAA Lacrosse' },
  men: { label: "Women's", name: 'NWCAA Lacrosse' },
};
export const sideOf = () => 'women';

// A school the commissioner adds on NWCAA Dynasty's Membership page starts
// at this rating in each category.
export const NEW_SCHOOL_RATING = 60;

// The starting teams: T, with the commissioner's founding-list changes from
// NWCAA Dynasty on top (js/founding.js): schools moved, restyled, added
// (at NEW_SCHOOL_RATING) or taken out (no conference, or not playing this
// sport).
export function seedTeams() {
  const teams = {};
  for (const [school, conference, abbr, mascot, color, altColor, ovr] of T) {
    teams[school] = makeTeam({ school, conference, abbr, mascot, coach: COACHES[school] || '', color, altColor, ...splitOvr(school, ovr) });
    // The AAU Dynasty's logos win over the automatic logo lists.
    teams[school].logoOverride = DEFAULT_LOGOS[school] || null;
  }
  for (const [school, x] of Object.entries(foundingChanges().schools)) {
    if (!playsHere(x)) { delete teams[school]; continue; }
    const t = teams[school] ||= makeTeam({ school, conference: x.conference, coach: '', off: NEW_SCHOOL_RATING, pit: NEW_SCHOOL_RATING, def: NEW_SCHOOL_RATING });
    t.conference = x.conference;
    for (const k of ['abbr', 'mascot', 'color', 'altColor']) if (x[k]) t[k] = x[k];
    if (x.city && !SITES[school]) t.city = x.city;
    if (x.logo) t.logoOverride = x.logo;
    else t.logoOverride ??= DEFAULT_LOGOS[school] || null;
  }
  return teams;
}
// The conferences: data.js's, with the founding list's new or restyled ones.
export function conferencesFor() {
  const out = JSON.parse(JSON.stringify(CONFERENCES));
  for (const [c, x] of Object.entries(foundingChanges().conferences)) out[c] = { ...(out[c] || {}), abbr: x.abbr || out[c]?.abbr || c.slice(0, 4).toUpperCase(), color: x.color || out[c]?.color || '#5b2a86', altColor: x.altColor || out[c]?.altColor || '#ffffff', ...(x.logo ? { logo: x.logo } : {}) };
  return out;
}
