const wallpapers = [
  { id: "eclipse-blade", title: "Eclipse Blade", category: "Anime", kind: "anime", tag: "ORIGINAL ACTION ANIME", colors: ["#07080f", "#171b31", "#574a78", "#fb4863"] },
  { id: "crimson-oath", title: "Crimson Oath", category: "Anime", kind: "anime", tag: "ORIGINAL ACTION ANIME", colors: ["#09080d", "#291321", "#84304b", "#ff735e"] },
  { id: "blue-hour-duel", title: "Blue Hour Duel", category: "Anime", kind: "anime", tag: "ORIGINAL ACTION ANIME", colors: ["#070b13", "#142a42", "#2872a0", "#d9e8ef"] },
  { id: "mosslight-parade", title: "The Mosslight Parade", category: "Cartoons", kind: "cartoonworld", tag: "ORIGINAL CARTOON WORLD", colors: ["#11151b", "#314b46", "#d8c8ad", "#b95449"] },
  { id: "last-light-meridian", title: "Last Light at Meridian", category: "Films", kind: "cinema", tag: "ORIGINAL FILM ART", colors: ["#101721", "#344d66", "#eee1c8", "#c44f45"] },
  { id: "pixelwild-summit", title: "Pixelwild Summit", category: "Gaming", kind: "pixelquest", tag: "ORIGINAL GAME WORLD", colors: ["#17130f", "#536343", "#dfcda9", "#a94e3d"] },
  { id: "last-signal", title: "The Last Signal", category: "Neon", kind: "portal", tag: "NEW DROP", colors: ["#080a0d", "#283039", "#6d8496", "#d8c8ad"] },
  { id: "blue-hour", title: "Blue Hour.exe", category: "Abstract", kind: "ribbon", tag: "TRENDING", colors: ["#09121a", "#25465d", "#688fa5", "#e0e5e3"] },
  { id: "mooncrash", title: "Mooncrash", category: "Space", kind: "moon", tag: "NEW", colors: ["#111315", "#48494b", "#bcb7aa", "#f0ede4"] },
  { id: "ultraviolet", title: "Redline Run", category: "Neon", kind: "grid", tag: "TRENDING", colors: ["#090a0c", "#492426", "#b74b43", "#e4d4bf"] },
  { id: "lucid-bloom", title: "Lucid Bloom", category: "Nature", kind: "bloom", tag: "AURA ORIGINAL", colors: ["#091712", "#294a39", "#79916b", "#e1d5bc"] },
  { id: "dust-devil", title: "Dust Devil", category: "Nature", kind: "dunes", tag: "NEW", colors: ["#1c1713", "#594838", "#a57e59", "#e3d0b1"] },
  { id: "orbit-404", title: "Orbit 404", category: "Space", kind: "orbit", tag: "AURA ORIGINAL", colors: ["#09131d", "#1d3b55", "#587f9d", "#d9c8a9"] },
  { id: "black-sun", title: "Black Sun Club", category: "Dark", kind: "eclipse", tag: "DARK MODE", colors: ["#08090a", "#343638", "#b9b9b3", "#e3ddcf"] },
  { id: "chrome-current", title: "Chrome Current", category: "Abstract", kind: "fluid", tag: "TRENDING", colors: ["#111315", "#45494d", "#9ba6ab", "#e7e7e2"] },
  { id: "ghost-frequency", title: "Ghost Frequency", category: "Neon", kind: "laser", tag: "NEW", colors: ["#100b0b", "#512b2b", "#b65349", "#e3d0b8"] },
  { id: "deep-space", title: "Somewhere, Saturn", category: "Space", kind: "planet", tag: "AURA ORIGINAL", colors: ["#0a0e14", "#253b50", "#67849a", "#d8c7a8"] },
  { id: "afterimage", title: "Afterimage 09", category: "Abstract", kind: "shards", tag: "AURA ORIGINAL", colors: ["#1a1511", "#634a3c", "#a66f52", "#dfc7a8"] }
];

const generatedCategories = ["Cartoons", "Anime", "Films", "Fantasy", "Gaming", "Abstract", "Space", "Nature"];
const generatedKinds = {
  Cartoons: ["cartoonworld"],
  Anime: ["anime"],
  Films: ["cinema"],
  Fantasy: ["portal", "moon", "planet", "bloom"],
  Gaming: ["gameworld", "pixelquest", "arcade"],
  Abstract: ["ribbon", "fluid", "shards"],
  Space: ["moon", "orbit", "planet"],
  Nature: ["bloom", "dunes"]
};
const generatedPalettes = [
  ["#090a0b", "#393a3b", "#b4b1a8", "#e8e1d2"],
  ["#09131d", "#1b3d5a", "#577d9c", "#d8e1e4"],
  ["#100b0a", "#512a27", "#b64d42", "#e2cfb7"],
  ["#091612", "#274838", "#748d68", "#ded5bc"],
  ["#17130f", "#594638", "#a47d59", "#e1cdae"]
];
const actionPalettes = [
  ["#07080f", "#141c32", "#3c5a79", "#fb4863"],
  ["#09080d", "#291321", "#84304b", "#ff735e"],
  ["#070b13", "#142a42", "#2872a0", "#d9e8ef"],
  ["#0b0a10", "#252c32", "#566b63", "#dfcfb4"]
];
const cartoonPalettes = [
  ["#11151b", "#314b46", "#d8c8ad", "#b95449"],
  ["#101721", "#344d66", "#eee1c8", "#c44f45"],
  ["#17130f", "#536343", "#dfcda9", "#a94e3d"],
  ["#111618", "#4b5c50", "#e7d8bc", "#c06a48"]
];
const titleFirstWords = ["Midnight", "Velvet", "Paper", "Hidden", "Golden", "Quiet", "Wild", "Electric", "Little", "Cosmic", "Moss", "Silver", "Strange", "Sunday", "Afterdark", "Soft", "Blue", "Amber", "Secret", "Lunar", "Roaming", "Fable", "Bronze", "North", "Olive", "Indigo", "Marble", "Cedar", "Bright", "Distant", "Noble", "Ember"];
const titleSecondWords = ["Orbit", "Daydream", "Voyager", "Sidekick", "Odyssey", "Garden", "Rebel", "Mirage", "Voyage", "Hero", "Signal", "Kingdom", "Comet", "Legend", "Spirit", "World", "Lantern", "Keeper", "Chronicle", "Pilot", "Monsoon", "Echo", "Frontier", "Fable", "Current", "Horizon", "Glyph", "Runner", "Citadel", "Grotto", "Oracle", "Beacon"];
const collectionWallpapers = Array.from({ length: 4982 }, (_, index) => {
  const categoryIndex = index % generatedCategories.length;
  const category = generatedCategories[categoryIndex];
  const choices = generatedKinds[category];
  const number = index + 1;
  const categorySequence = Math.floor(index / generatedCategories.length);
  const firstWord = titleFirstWords[(categorySequence * 7 + categoryIndex * 3) % titleFirstWords.length];
  const secondWord = titleSecondWords[(categorySequence * 11 + categoryIndex * 5) % titleSecondWords.length];
  return {
    id: `original-${String(number).padStart(4, "0")}`,
    title: `${firstWord} ${secondWord} · ${String(number).padStart(4, "0")}`,
    category,
    kind: choices[index % choices.length],
    tag: category === "Cartoons" ? "ORIGINAL CHARACTER" : category === "Anime" ? "ORIGINAL ANIME ART" : category === "Films" ? "CINEMATIC ORIGINAL" : "AURA ORIGINAL",
    colors: category === "Anime"
      ? actionPalettes[(index * 13 + Math.floor(index / 7)) % actionPalettes.length]
      : category === "Cartoons"
        ? cartoonPalettes[(index * 13 + Math.floor(index / 7)) % cartoonPalettes.length]
        : generatedPalettes[(index * 13 + Math.floor(index / 7)) % generatedPalettes.length]
  };
});
wallpapers.push(...collectionWallpapers);

const grid = document.querySelector("#wallpaper-grid");
const searchInput = document.querySelector("#wallpaper-search");
const downloadStatus = document.querySelector("#download-status");
const emptyState = document.querySelector("#empty-state");
const loadMoreButton = document.querySelector("#load-more");
const categoryButtons = [...document.querySelectorAll(".category-chip")];
const savedCount = document.querySelector("#saved-count");
const savedToggle = document.querySelector("#saved-toggle");
const pageSize = 24;
const categoryTotals = new Map();
for (const wallpaper of wallpapers) {
  categoryTotals.set(wallpaper.category, (categoryTotals.get(wallpaper.category) || 0) + 1);
}
categoryButtons.forEach((button) => {
  const category = button.dataset.category;
  const count = category === "All" ? wallpapers.length : categoryTotals.get(category) || 0;
  button.querySelector("[data-category-count]").textContent = count.toLocaleString();
});
let activeCategory = "All";
let showingSaved = false;
let visibleLimit = pageSize;
let saved = new Set();

try {
  const stored = JSON.parse(localStorage.getItem("aura-saved-wallpapers") || "[]");
  if (Array.isArray(stored)) {
    const knownIds = new Set(wallpapers.map((wallpaper) => wallpaper.id));
    saved = new Set(stored.filter((id) => knownIds.has(id)));
  }
} catch (error) {
  console.warn("Saved wallpapers could not be loaded.", error);
}

function artworkSvg(wallpaper, label = "") {
  const [base, mid, light, accent] = wallpaper.colors;
  const uid = wallpaper.id;
  const seedBase = [...uid].reduce((seed, character) => (seed * 31 + character.charCodeAt(0)) % 1000003, 17);
  const starField = Array.from({ length: 44 }, (_, index) => {
    const seed = (index * 7919 + seedBase * 313) % 9973;
    const x = (seed * 67 + index * 29) % 720;
    const y = 55 + ((seed * 37 + index * 71) % 950);
    const radius = index % 8 === 0 ? 2 : 1;
    return `<circle cx="${x}" cy="${y}" r="${radius}" fill="#f2eee4" opacity="${index % 3 === 0 ? ".75" : ".34"}"/>`;
  }).join("");
  const characterScenes = [
    `<circle cx="360" cy="505" r="220" fill="url(#glow)" opacity=".22"/><path d="M260 442 Q210 350 250 286 Q316 320 335 390 M385 390 Q408 315 480 285 Q511 357 460 443" fill="${accent}" stroke="${light}" stroke-width="8"/><path d="M224 595 Q205 420 355 390 Q522 391 500 594 L477 704 Q358 778 241 704Z" fill="url(#accent)" stroke="${light}" stroke-width="8"/><ellipse cx="310" cy="566" rx="19" ry="27" fill="${base}"/><ellipse cx="411" cy="566" rx="19" ry="27" fill="${base}"/><circle cx="316" cy="558" r="6" fill="${light}"/><circle cx="417" cy="558" r="6" fill="${light}"/><path d="M326 637 Q360 665 396 634" fill="none" stroke="${base}" stroke-width="9" stroke-linecap="round"/><path d="M255 705 Q208 758 186 812 M465 705 Q509 758 535 812" fill="none" stroke="${accent}" stroke-width="22" stroke-linecap="round"/><circle cx="358" cy="334" r="13" fill="${light}"/>`,
    `<circle cx="360" cy="500" r="225" fill="url(#glow)" opacity=".2"/><path d="M210 535 Q220 395 360 392 Q503 397 510 542 L468 680 Q360 740 250 680Z" fill="${mid}" stroke="${light}" stroke-width="8"/><rect x="235" y="445" width="250" height="180" rx="74" fill="url(#accent)" stroke="${light}" stroke-width="8"/><path d="M357 445 V382 Q360 344 398 344" fill="none" stroke="${light}" stroke-width="12"/><circle cx="410" cy="344" r="19" fill="${accent}"/><circle cx="310" cy="525" r="16" fill="${base}"/><circle cx="410" cy="525" r="16" fill="${base}"/><path d="M326 584 Q360 601 394 584" fill="none" stroke="${base}" stroke-width="9" stroke-linecap="round"/><path d="M250 670 L205 760 M470 670 L515 760" stroke="${accent}" stroke-width="24" stroke-linecap="round"/>`,
    `<circle cx="360" cy="510" r="230" fill="url(#glow)" opacity=".2"/><path d="M217 552 Q218 355 360 355 Q501 355 503 552 Q494 686 360 700 Q226 688 217 552Z" fill="url(#accent)" stroke="${light}" stroke-width="8"/><path d="M247 667 Q223 752 217 850 M310 692 Q293 786 295 875 M405 692 Q425 785 420 875 M475 667 Q501 760 506 845" fill="none" stroke="${accent}" stroke-width="19" stroke-linecap="round"/><circle cx="310" cy="525" r="16" fill="${base}"/><circle cx="410" cy="525" r="16" fill="${base}"/><path d="M329 580 Q360 598 391 580" fill="none" stroke="${base}" stroke-width="8" stroke-linecap="round"/><circle cx="287" cy="580" r="17" fill="${light}" opacity=".6"/><circle cx="432" cy="580" r="17" fill="${light}" opacity=".6"/>`,
    `<circle cx="360" cy="515" r="230" fill="url(#glow)" opacity=".18"/><circle cx="283" cy="491" r="90" fill="${accent}"/><circle cx="360" cy="445" r="103" fill="${accent}"/><circle cx="439" cy="491" r="91" fill="${accent}"/><path d="M236 520 Q360 419 486 520 L467 658 Q360 751 253 658Z" fill="url(#accent)" stroke="${light}" stroke-width="8"/><circle cx="318" cy="551" r="16" fill="${base}"/><circle cx="405" cy="551" r="16" fill="${base}"/><path d="M329 609 Q360 630 392 609" fill="none" stroke="${base}" stroke-width="9" stroke-linecap="round"/><path d="M265 680 L223 785 M453 680 L497 785" stroke="${light}" stroke-width="21" stroke-linecap="round"/>`
  ];
  const animeScenes = [
    `<circle cx="492" cy="315" r="225" fill="url(#glow)" opacity=".55"/><circle cx="492" cy="315" r="142" fill="${light}" opacity=".72"/><circle cx="548" cy="276" r="132" fill="${base}"/><path d="M0 780 L130 590 225 730 346 535 472 720 592 535 720 705 V1280 H0Z" fill="${mid}" opacity=".68"/><path d="M0 930 L156 760 248 856 358 724 487 880 620 720 720 820 V1280 H0Z" fill="${base}"/><path d="M206 1190 Q225 885 300 732 L323 614 362 682 402 585 432 697 478 630 487 772 Q544 889 558 1190Z" fill="${base}" stroke="${accent}" stroke-width="7"/><path d="M288 702 L274 552 326 600 346 469 376 584 431 516 423 686Z" fill="${base}" stroke="${accent}" stroke-width="6"/><path d="M313 640 L402 572 444 739 372 815Z" fill="${mid}" opacity=".86"/><path d="M112 950 L498 428" stroke="${accent}" stroke-width="34" opacity=".5"/><path d="M113 950 L498 428" stroke="${light}" stroke-width="7"/><path d="M85 966 L150 1014 M480 411 L525 447" stroke="${light}" stroke-width="16"/><path d="M335 639 L374 627" stroke="${light}" stroke-width="8" opacity=".9"/><path d="M90 515 L214 548 M520 520 L680 481 M24 656 L132 682 M548 650 L695 620" stroke="${light}" stroke-width="4" opacity=".35"/>`,
    `<circle cx="232" cy="350" r="194" fill="url(#glow)" opacity=".58"/><circle cx="232" cy="350" r="112" fill="${light}" opacity=".7"/><path d="M0 870 L120 680 232 790 350 625 490 810 590 680 720 820 V1280 H0Z" fill="${base}"/><path d="M124 1200 Q176 953 287 808 L353 744 395 809 465 816 Q538 950 570 1200Z" fill="${mid}" stroke="${accent}" stroke-width="8"/><path d="M286 846 Q258 710 327 592 L357 649 392 512 416 641 480 587 447 769 401 862Z" fill="${base}" stroke="${light}" stroke-width="5"/><path d="M331 690 L405 678" stroke="${accent}" stroke-width="12"/><path d="M214 1052 Q356 1112 507 1012" fill="none" stroke="${light}" stroke-width="9" opacity=".64"/><path d="M72 486 L230 510 M478 445 L695 390 M78 600 L176 618 M545 575 L692 554" stroke="${light}" stroke-width="5" opacity=".3"/><path d="M194 795 L517 440" stroke="${accent}" stroke-width="25" opacity=".48"/><path d="M195 795 L517 440" stroke="${light}" stroke-width="6"/>`
  ];
  const cinemaScenes = [
    `<circle cx="505" cy="300" r="232" fill="url(#glow)" opacity=".48"/><circle cx="505" cy="300" r="129" fill="${light}" opacity=".72"/><circle cx="565" cy="265" r="122" fill="${base}"/><path d="M0 763 L150 552 248 713 382 478 520 716 634 540 720 680 V1280 H0Z" fill="${mid}"/><path d="M0 914 L174 715 290 835 420 657 556 835 720 681 V1280 H0Z" fill="${base}"/><path d="M275 1055 Q283 912 340 845 L360 760 389 845 Q449 904 458 1055Z" fill="${base}" stroke="${accent}" stroke-width="5"/><path d="M235 1090 Q358 1044 494 1090 V1280 H235Z" fill="${base}"/><path d="M0 1120 Q210 1078 385 1140 T720 1095 V1280 H0Z" fill="${accent}" opacity=".3"/><path d="M80 310 L265 552 M632 256 L478 557 M70 472 L195 622 M676 420 L567 590" stroke="${light}" stroke-width="5" opacity=".3"/>`,
    `<circle cx="366" cy="365" r="252" fill="url(#glow)" opacity=".52"/><path d="M0 780 Q156 634 306 772 T720 695 V1280 H0Z" fill="${mid}"/><path d="M0 904 Q170 785 334 908 T720 806 V1280 H0Z" fill="${base}"/><path d="M65 890 L182 770 290 884 404 722 512 858 630 710 720 788 V1280 H65Z" fill="${accent}" opacity=".34"/><path d="M285 1075 Q295 928 360 858 Q423 934 435 1075Z" fill="${base}" stroke="${light}" stroke-width="6"/><path d="M246 1095 H474 V1170 H246Z" fill="${accent}" opacity=".72"/><circle cx="366" cy="704" r="24" fill="${light}" opacity=".8"/><path d="M66 286 L241 508 M648 250 L490 496 M56 470 L174 620 M675 420 L552 582" stroke="${light}" stroke-width="4" opacity=".35"/>`
  ];
  const scenes = {
    cartoonworld: `<circle cx="520" cy="320" r="128" fill="${light}" opacity=".72"/><circle cx="568" cy="282" r="116" fill="${base}"/><path d="M0 690 Q155 590 310 692 T720 646 V1280 H0Z" fill="${mid}"/><path d="M0 845 Q170 720 345 850 T720 790 V1280 H0Z" fill="${accent}" opacity=".8"/><path d="M0 986 Q160 885 350 1000 T720 935 V1280 H0Z" fill="${base}"/><path d="M108 704 Q132 576 194 689 M180 690 Q216 554 252 670 M514 690 Q555 560 590 682" fill="none" stroke="${light}" stroke-width="16" stroke-linecap="round"/><ellipse cx="361" cy="1000" rx="74" ry="28" fill="${base}"/><path d="M304 1001 Q315 891 359 877 Q414 894 420 1000Z" fill="${light}" stroke="${base}" stroke-width="9"/><path d="M322 916 L303 856 348 888 361 836 380 887 416 858 398 925Z" fill="${accent}" stroke="${base}" stroke-width="7"/><circle cx="345" cy="930" r="6" fill="${base}"/><circle cx="378" cy="930" r="6" fill="${base}"/><path d="M346 955 Q360 967 377 955" fill="none" stroke="${base}" stroke-width="5" stroke-linecap="round"/><path d="M300 968 L265 999 M415 970 L453 940" stroke="${light}" stroke-width="12" stroke-linecap="round"/>`,
    gameworld: `<circle cx="502" cy="300" r="220" fill="url(#glow)" opacity=".55"/><path d="M0 815 L105 710 196 794 313 609 410 760 526 585 720 804 V1280 H0Z" fill="${mid}"/><path d="M0 920 L126 805 218 882 333 716 447 859 564 690 720 844 V1280 H0Z" fill="${base}"/><path d="M256 775 A112 112 0 0 1 480 775" fill="none" stroke="${light}" stroke-width="13"/><path d="M282 776 A86 86 0 0 1 454 776" fill="none" stroke="${accent}" stroke-width="7"/><path d="M0 1018 L165 982 280 1010 395 965 558 1012 720 968 V1280 H0Z" fill="${accent}" opacity=".38"/><path d="M309 1110 L349 1015 385 1110 425 1160 H270Z" fill="${light}"/><path d="M318 1090 L346 1045 366 1088" fill="none" stroke="${base}" stroke-width="7"/><path d="M70 886 L108 848 146 886 108 924Z M570 881 L604 847 638 881 604 915Z" fill="${light}"/><path d="M109 848 V924 M70 886 H146 M604 847 V915 M570 881 H638" stroke="${accent}" stroke-width="5"/>`,
    pixelquest: `<path d="M0 700 H160 V640 H240 V560 H320 V640 H400 V520 H480 V580 H560 V680 H720 V1280 H0Z" fill="${mid}"/><path d="M0 850 H80 V790 H160 V730 H240 V790 H320 V670 H400 V730 H480 V650 H560 V770 H640 V710 H720 V1280 H0Z" fill="${base}"/><path d="M0 985 H120 V925 H200 V865 H280 V925 H360 V805 H440 V865 H520 V785 H600 V905 H720 V1280 H0Z" fill="${accent}" opacity=".65"/><path d="M312 1070 H392 V990 H432 V1190 H272 V1110 H312Z" fill="${light}"/><rect x="320" y="1030" width="32" height="32" fill="${base}"/><rect x="368" y="1030" width="32" height="32" fill="${base}"/><rect x="80" y="560" width="32" height="32" fill="${light}"/><rect x="176" y="448" width="32" height="32" fill="${accent}"/><rect x="560" y="500" width="32" height="32" fill="${light}"/><rect x="624" y="412" width="32" height="32" fill="${accent}"/><path d="M48 1160 H672" stroke="${light}" stroke-width="8" opacity=".6"/>`,
    arcade: `<path d="M0 0 H720 V1280 H0Z" fill="${base}"/><path d="M78 805 L240 430 H480 L642 805Z" fill="${mid}" stroke="${accent}" stroke-width="8"/><path d="M170 805 L280 485 H440 L550 805Z" fill="${base}" stroke="${light}" stroke-width="5"/><path d="M0 930 L360 710 720 930 M0 1040 L360 790 720 1040 M0 1150 L360 870 720 1150" fill="none" stroke="${accent}" stroke-width="5" opacity=".72"/><path d="M180 930 V1280 M300 850 V1280 M420 850 V1280 M540 930 V1280" stroke="${light}" stroke-width="4" opacity=".5"/><circle cx="360" cy="400" r="110" fill="url(#glow)"/><path d="M330 450 L360 370 390 450Z" fill="${light}"/><path d="M348 435 V490" stroke="${accent}" stroke-width="8"/><circle cx="360" cy="512" r="12" fill="${accent}"/><path d="M270 525 H450" stroke="${light}" stroke-width="4" opacity=".7"/>`,
    portal: `<circle cx="380" cy="490" r="220" fill="url(#glow)" opacity=".55"/><circle cx="380" cy="485" r="185" fill="none" stroke="url(#accent)" stroke-width="8"/><circle cx="380" cy="485" r="144" fill="none" stroke="${accent}" stroke-width="2" opacity=".8"/><circle cx="380" cy="485" r="96" fill="${base}"/><path d="M0 755 Q210 665 385 745 T720 730 V1100 H0Z" fill="${mid}" opacity=".72"/><path d="M0 850 Q200 770 360 865 T720 810 V1120 H0Z" fill="${base}"/>`,
    ribbon: `<path d="M-70 360 C120 40 310 80 265 360 S400 735 795 470" fill="none" stroke="url(#accent)" stroke-width="96" stroke-linecap="round"/><path d="M-90 505 C95 190 265 220 260 490 S460 910 790 670" fill="none" stroke="${light}" stroke-width="3" opacity=".7"/><path d="M-30 590 C120 400 225 390 315 580 S490 810 760 640" fill="none" stroke="${accent}" stroke-width="2" opacity=".65"/><circle cx="520" cy="395" r="240" fill="url(#glow)" opacity=".18"/>`,
    moon: `<circle cx="385" cy="430" r="190" fill="url(#glow)" opacity=".3"/><circle cx="385" cy="430" r="142" fill="${light}"/><circle cx="443" cy="381" r="130" fill="${base}"/><circle cx="350" cy="407" r="8" fill="${accent}" opacity=".85"/><path d="M0 780 L170 610 280 725 426 560 720 820 V1160 H0Z" fill="${mid}"/><path d="M0 880 L190 760 340 845 535 665 720 805 V1160 H0Z" fill="${base}"/>`,
    grid: `<path d="M-100 910 L360 465 820 910" fill="none" stroke="${light}" stroke-width="3" opacity=".9"/><path d="M-100 950 L360 505 820 950 M-100 990 L360 545 820 990 M-100 1030 L360 585 820 1030 M-100 1070 L360 625 820 1070" fill="none" stroke="${accent}" stroke-width="2" opacity=".8"/><path d="M360 465 V1170 M250 570 V1170 M140 675 V1170 M470 570 V1170 M580 675 V1170 M690 780 V1170" stroke="${light}" stroke-width="2" opacity=".48"/><circle cx="360" cy="450" r="90" fill="url(#glow)" opacity=".7"/>`,
    bloom: `<circle cx="360" cy="480" r="190" fill="url(#glow)" opacity=".18"/><g transform="translate(360 480)" fill="url(#accent)"><ellipse cy="-105" rx="61" ry="130"/><ellipse cy="-105" rx="61" ry="130" transform="rotate(45)"/><ellipse cy="-105" rx="61" ry="130" transform="rotate(90)"/><ellipse cy="-105" rx="61" ry="130" transform="rotate(135)"/></g><circle cx="360" cy="480" r="56" fill="${light}"/><path d="M360 540 C350 730 390 870 355 1100" stroke="${accent}" stroke-width="13" fill="none"/><path d="M355 780 C250 660 185 705 185 770 C240 840 305 830 355 780 M360 900 C460 780 535 805 540 875 C495 945 425 950 360 900" fill="${mid}" stroke="${light}" stroke-width="3"/>`,
    dunes: `<circle cx="525" cy="350" r="108" fill="${light}"/><path d="M-40 735 Q130 505 320 690 T760 650 V1160 H-40Z" fill="${mid}"/><path d="M-40 850 Q150 635 385 805 T760 735 V1160 H-40Z" fill="${light}" opacity=".88"/><path d="M-40 960 Q155 765 375 905 T760 840 V1160 H-40Z" fill="${accent}"/><path d="M-40 1015 Q145 855 375 980 T760 935 V1160 H-40Z" fill="${base}"/>`,
    orbit: `<circle cx="360" cy="480" r="215" fill="url(#glow)" opacity=".48"/><circle cx="360" cy="480" r="90" fill="${light}"/><ellipse cx="360" cy="480" rx="265" ry="110" fill="none" stroke="${accent}" stroke-width="8" transform="rotate(-23 360 480)"/><ellipse cx="360" cy="480" rx="320" ry="135" fill="none" stroke="${light}" stroke-width="2" opacity=".62" transform="rotate(30 360 480)"/><circle cx="130" cy="610" r="12" fill="${accent}"/><circle cx="560" cy="355" r="9" fill="${light}"/>`,
    eclipse: `<circle cx="360" cy="470" r="216" fill="url(#glow)" opacity=".38"/><circle cx="360" cy="470" r="150" fill="${light}"/><circle cx="440" cy="440" r="145" fill="${base}"/><circle cx="360" cy="470" r="215" fill="none" stroke="${accent}" stroke-width="2" opacity=".8"/><path d="M0 820 H720 V1160 H0Z" fill="${mid}"/><path d="M0 900 Q180 850 360 900 T720 890 V1160 H0Z" fill="${base}"/>`,
    fluid: `<path d="M-60 285 C120 175 175 320 310 270 S465 115 610 230 760 390 820 330 V780 C650 875 600 730 455 805 S240 980 110 825 -20 720 -60 790Z" fill="url(#accent)"/><path d="M-50 455 C100 340 190 475 300 425 S490 280 620 400 740 535 790 480" fill="none" stroke="${light}" stroke-width="7" opacity=".82"/><circle cx="545" cy="575" r="135" fill="url(#glow)" opacity=".33"/>`,
    laser: `<path d="M80 980 C110 680 230 510 360 220 C485 505 610 720 640 980" fill="none" stroke="url(#accent)" stroke-width="24" opacity=".85"/><path d="M140 980 C190 695 275 520 360 345 C445 520 530 695 580 980" fill="none" stroke="${light}" stroke-width="3"/><ellipse cx="360" cy="980" rx="290" ry="54" fill="${accent}" opacity=".34"/><circle cx="360" cy="330" r="170" fill="url(#glow)" opacity=".25"/>`,
    planet: `<circle cx="360" cy="465" r="220" fill="url(#glow)" opacity=".35"/><circle cx="360" cy="465" r="155" fill="url(#accent)"/><path d="M208 438 Q355 390 510 448 M220 520 Q360 570 500 515" fill="none" stroke="${light}" stroke-width="9" opacity=".42"/><ellipse cx="360" cy="490" rx="270" ry="66" fill="none" stroke="${accent}" stroke-width="18" transform="rotate(-16 360 490)"/><ellipse cx="360" cy="490" rx="270" ry="66" fill="none" stroke="${light}" stroke-width="2" transform="rotate(-16 360 490)"/>`,
    shards: `<path d="M90 760 L230 260 350 700 455 170 615 760 520 1080 190 1050Z" fill="url(#accent)"/><path d="M90 760 L350 700 230 260Z" fill="${light}" opacity=".62"/><path d="M350 700 L455 170 615 760Z" fill="${accent}" opacity=".85"/><path d="M90 760 L190 1050 350 700 520 1080 615 760Z" fill="${mid}" opacity=".9"/><path d="M230 260 L455 170 350 700Z" fill="${light}" opacity=".27"/>`,
    character: characterScenes[seedBase % characterScenes.length],
    anime: animeScenes[seedBase % animeScenes.length],
    cinema: cinemaScenes[seedBase % cinemaScenes.length]
  };
  const offsetX = (seedBase % 31) - 15;
  const offsetY = ((seedBase >> 2) % 35) - 17;
  const rotation = (seedBase % 9) - 4;
  const actionBackdrop = wallpaper.kind === "anime"
    ? `<circle cx="505" cy="370" r="248" fill="url(#glow)" opacity=".34"/><circle cx="505" cy="370" r="174" fill="none" stroke="${accent}" stroke-width="3" opacity=".58"/><path d="M0 690 L210 460 M-25 810 L280 470 M480 370 L760 70 M520 510 L760 295 M0 555 L150 405" stroke="${light}" stroke-width="5" opacity=".19"/><path d="M0 1010 L105 864 190 940 286 804 385 930 500 780 720 922 V1280 H0Z" fill="${base}" opacity=".8"/><path d="M0 1090 L110 968 198 1030 315 900 412 1020 532 885 720 1010 V1280 H0Z" fill="${mid}" opacity=".68"/>`
    : "";
  const actionOverlay = wallpaper.kind === "anime"
    ? `<g fill="none" stroke-linecap="round"><path d="M95 800 L575 285" stroke="${accent}" stroke-width="42" opacity=".28"/><path d="M100 790 L570 285" stroke="${light}" stroke-width="8" opacity=".92"/><path d="M145 1030 L285 875 355 938 462 775 M415 330 L510 250 552 290 635 190" stroke="${accent}" stroke-width="9" opacity=".8"/><path d="M70 470 L220 510 M525 690 L688 650 M90 600 L175 620 M555 825 L678 790" stroke="${light}" stroke-width="4" opacity=".46"/></g><circle cx="285" cy="590" r="8" fill="${light}"/><circle cx="310" cy="565" r="4" fill="${accent}"/><circle cx="530" cy="385" r="6" fill="${light}"/>`
    : "";
  const variationMotes = Array.from({ length: 7 }, (_, index) => {
    const x = (seedBase * (index + 13) + index * 149) % 680 + 20;
    const y = (seedBase * (index + 5) + index * 211) % 1160 + 40;
    return `<circle cx="${x}" cy="${y}" r="${index % 2 + 2}" fill="${index % 2 ? accent : light}" opacity=".38"/>`;
  }).join("");
  const title = label ? `<text x="44" y="1080" fill="#ffffff" opacity=".78" font-family="monospace" font-size="18" letter-spacing="3">${label}</text>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 720 1280"><defs><linearGradient id="bg" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${base}"/><stop offset="1" stop-color="${mid}"/></linearGradient><radialGradient id="glow"><stop stop-color="${light}"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient><linearGradient id="accent" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${accent}"/></linearGradient><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000"/></linearGradient></defs><rect width="720" height="1280" fill="url(#bg)"/>${actionBackdrop}${starField}<g transform="translate(${offsetX} ${offsetY}) rotate(${rotation} 360 640)">${scenes[wallpaper.kind]}</g>${actionOverlay}${variationMotes}<rect width="720" height="1280" fill="url(#shade)" opacity=".13"/>${title}</svg>`;
}

function imageData(svg) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

let downloadStatusTimer;
function showDownloadStatus(message, isError = false) {
  downloadStatus.textContent = message;
  downloadStatus.dataset.state = isError ? "error" : "success";
  downloadStatus.hidden = false;
  window.clearTimeout(downloadStatusTimer);
  downloadStatusTimer = window.setTimeout(() => {
    downloadStatus.hidden = true;
  }, 5000);
}

async function downloadSvgAsPng(svg, filename) {
  const dimensions = svg.match(/<svg\b[^>]*\bwidth="(\d+)"[^>]*\bheight="(\d+)"/);
  if (!dimensions) throw new Error("The wallpaper dimensions could not be read.");

  const sourceWidth = Number(dimensions[1]);
  const sourceHeight = Number(dimensions[2]);
  const scale = Math.min(3, 4096 / sourceWidth, 4096 / sourceHeight);
  const width = Math.max(1, Math.round(sourceWidth * scale));
  const height = Math.max(1, Math.round(sourceHeight * scale));
  const sourceUrl = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
  let canvas;

  try {
    const image = new Image();
    const imageLoaded = new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error("The wallpaper artwork could not be rendered."));
    });
    image.src = sourceUrl;
    await imageLoaded;

    canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("This browser could not create an image canvas.");
    context.imageSmoothingQuality = "high";
    context.drawImage(image, 0, 0, width, height);

    const png = await new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error("The high-resolution PNG could not be encoded."));
      }, "image/png");
    });
    const pngUrl = URL.createObjectURL(png);
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(pngUrl), 30000);
    return { width, height };
  } finally {
    URL.revokeObjectURL(sourceUrl);
    if (canvas) {
      canvas.width = 0;
      canvas.height = 0;
    }
  }
}

function renderWallpapers() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = wallpapers.filter((wallpaper) => {
    const matchesCategory = activeCategory === "All" || wallpaper.category === activeCategory;
    const matchesSearch = `${wallpaper.title} ${wallpaper.category} ${wallpaper.tag}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch && (!showingSaved || saved.has(wallpaper.id));
  });

  const visible = filtered.slice(0, visibleLimit);
  grid.innerHTML = visible.map((wallpaper) => {
    const isSaved = saved.has(wallpaper.id);
    return `<article class="wallpaper-card">
      <div class="wallpaper-image-wrap">
        <img class="wallpaper-image" src="${imageData(artworkSvg(wallpaper))}" alt="Original ${wallpaper.category.toLowerCase()} wallpaper, ${wallpaper.title}" loading="lazy">
        <span class="wallpaper-tag">${wallpaper.tag}</span>
        <button class="favorite-button${isSaved ? " is-saved" : ""}" type="button" data-favorite="${wallpaper.id}" aria-label="${isSaved ? "Remove" : "Save"} ${wallpaper.title}" aria-pressed="${isSaved}">${isSaved ? "♥" : "♡"}</button>
        <button class="download-button" type="button" data-download="${wallpaper.id}" aria-label="Download high-resolution PNG: ${wallpaper.title}" title="Download high-resolution PNG">↓</button>
      </div>
      <div class="wallpaper-meta"><h3 class="wallpaper-title">${wallpaper.title}</h3><span class="wallpaper-category">${wallpaper.category}</span></div>
    </article>`;
  }).join("");
  emptyState.hidden = filtered.length !== 0;
  loadMoreButton.hidden = visible.length >= filtered.length;
  loadMoreButton.innerHTML = `Load ${Math.min(pageSize, filtered.length - visible.length)} more wallpapers <span aria-hidden="true">↓</span>`;
  document.querySelector("#gallery-title").textContent = showingSaved ? "Your saved drops." : activeCategory === "All" ? "The latest drops." : `${activeCategory} frequency.`;
  document.querySelector("#catalog-count").textContent = filtered.length.toLocaleString();
}

function updateSavedCount() {
  savedCount.textContent = String(saved.size);
  savedToggle.setAttribute("aria-pressed", String(showingSaved));
  savedToggle.classList.toggle("active", showingSaved);
  try {
    localStorage.setItem("aura-saved-wallpapers", JSON.stringify([...saved]));
  } catch (error) {
    console.warn("Saved wallpapers could not be stored.", error);
  }
}

grid.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-favorite]");
  if (button) {
    const id = button.dataset.favorite;
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    updateSavedCount();
    renderWallpapers();
    return;
  }
  const downloadButton = event.target.closest("[data-download]");
  if (!downloadButton) return;
  const wallpaper = wallpapers.find((item) => item.id === downloadButton.dataset.download);
  if (!wallpaper) return;
  showDownloadStatus(`Preparing a high-resolution PNG for ${wallpaper.title}…`);
  try {
    const size = await downloadSvgAsPng(artworkSvg(wallpaper, wallpaper.title.toUpperCase()), `aura-${wallpaper.id}.png`);
    showDownloadStatus(`Downloaded ${wallpaper.title} as a ${size.width} × ${size.height} PNG.`);
  } catch (error) {
    console.error("Wallpaper PNG download failed.", error);
    showDownloadStatus(`Could not download ${wallpaper.title}. Try again in a modern browser.`, true);
  }
});

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    showingSaved = false;
    visibleLimit = pageSize;
    savedToggle.setAttribute("aria-pressed", "false");
    categoryButtons.forEach((category) => category.classList.toggle("selected", category === button));
    renderWallpapers();
  });
});

document.querySelectorAll("[data-trend-category]").forEach((button) => {
  button.addEventListener("click", () => {
    const categoryButton = categoryButtons.find((category) => category.dataset.category === button.dataset.trendCategory);
    if (categoryButton) {
      categoryButton.click();
      document.querySelector("#wallpapers").scrollIntoView({ behavior: "smooth" });
    }
  });
});

searchInput.addEventListener("input", () => {
  visibleLimit = pageSize;
  renderWallpapers();
});
loadMoreButton.addEventListener("click", () => {
  visibleLimit += pageSize;
  renderWallpapers();
});
savedToggle.addEventListener("click", () => {
  showingSaved = !showingSaved;
  visibleLimit = pageSize;
  if (showingSaved) {
    activeCategory = "All";
    categoryButtons.forEach((category) => category.classList.toggle("selected", category.dataset.category === "All"));
  }
  updateSavedCount();
  renderWallpapers();
  document.querySelector("#wallpapers").scrollIntoView({ behavior: "smooth" });
});

const featuredWallpaper = wallpapers[0];
document.querySelector("#hero-art-inner").innerHTML = `<img src="${imageData(artworkSvg(featuredWallpaper))}" alt="Original wallpaper art: ${featuredWallpaper.title}">`;
document.querySelector("#hero-art-title").textContent = featuredWallpaper.title;

const studioDialog = document.querySelector("#studio-dialog");
document.querySelectorAll("[data-open-studio]").forEach((button) => {
  button.addEventListener("click", () => studioDialog.showModal());
});
document.querySelector("#close-studio").addEventListener("click", () => studioDialog.close());
studioDialog.addEventListener("click", (event) => {
  if (event.target === studioDialog) studioDialog.close();
});

const palettes = {
  stone: ["#090a0b", "#393a3b", "#b4b1a8", "#e8e1d2"],
  blue: ["#09131d", "#1b3d5a", "#577d9c", "#d8e1e4"],
  red: ["#100b0a", "#512a27", "#b64d42", "#e2cfb7"],
  green: ["#091612", "#274838", "#748d68", "#ded5bc"],
  brown: ["#17130f", "#594638", "#a47d59", "#e1cdae"]
};
let latestSvg = "";
const conceptDirections = {
  cartoon: { name: "original cartoon", style: "original animated adventure scene, expressive silhouettes, layered storybook scenery and playful hand-drawn details", kind: "cartoon" },
  anime: { name: "anime adventure", style: "original dark-anime action poster, lone hero silhouette, kinetic light trails, dramatic shadows and rain-slick atmosphere", kind: "anime" },
  cinema: { name: "cinematic movie", style: "original theatrical key art, expansive scene, strong silhouette, dramatic practical lighting and subtle film-grain texture", kind: "cinema" },
  scifi: { name: "science fiction", style: "original science-fiction concept art, speculative technology, atmospheric scale and cinematic space", kind: "scifi" },
  fantasy: { name: "fantasy quest", style: "original fantasy-world illustration, mythical atmosphere, detailed environment and magical light", kind: "fantasy" },
  superhero: { name: "original hero", style: "original heroic character silhouette, bold graphic shapes, energetic pose and dramatic lighting", kind: "superhero" },
  gaming: { name: "game world", style: "original video-game world art, explorable terrain, distinctive landmarks, pixel or arcade-inspired details and a small original hero silhouette", kind: "gaming" },
  nature: { name: "nature story", style: "cinematic nature illustration, striking organic forms, rich depth and natural light", kind: "nature" },
  custom: { name: "custom style", style: "distinctive original art direction guided by the scene description", kind: "custom" }
};

function escapeXml(value) {
  return value.replace(/[<>&'"]/g, (character) => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;"
  })[character]);
}

function makePreview(colors, ratio, mood, scene, concept) {
  const [width, height] = ratio.split(":").map(Number);
  const svgWidth = 1200;
  const svgHeight = Math.round(svgWidth * height / width);
  const portrait = height > width;
  const centerX = portrait ? 600 : 820;
  const centerY = Math.round(svgHeight * (portrait ? .38 : .42));
  const radius = Math.min(svgWidth, svgHeight) * .19;
  const scale = radius / 150;
  const stars = Array.from({ length: 64 }, (_, index) => {
    const x = (index * 197 + 61) % svgWidth;
    const y = 30 + ((index * 113 + 27) % Math.max(100, Math.round(svgHeight * .67)));
    return `<circle cx="${x}" cy="${y}" r="${index % 5 === 0 ? 2.4 : 1.3}" fill="#fff" opacity="${index % 3 === 0 ? ".82" : ".45"}"/>`;
  }).join("");
  const conceptArt = {
    cartoon: `<path d="M${centerX - 95 * scale} ${centerY + 45 * scale} Q${centerX - 115 * scale} ${centerY - 100 * scale} ${centerX} ${centerY - 105 * scale} Q${centerX + 116 * scale} ${centerY - 100 * scale} ${centerX + 95 * scale} ${centerY + 45 * scale} Q${centerX} ${centerY + 145 * scale} ${centerX - 95 * scale} ${centerY + 45 * scale}Z" fill="url(#hill)" stroke="${colors[3]}" stroke-width="8"/><circle cx="${centerX - 35 * scale}" cy="${centerY - 12 * scale}" r="${11 * scale}" fill="${colors[0]}"/><circle cx="${centerX + 35 * scale}" cy="${centerY - 12 * scale}" r="${11 * scale}" fill="${colors[0]}"/><path d="M${centerX - 24 * scale} ${centerY + 28 * scale} Q${centerX} ${centerY + 48 * scale} ${centerX + 24 * scale} ${centerY + 28 * scale}" fill="none" stroke="${colors[0]}" stroke-width="7" stroke-linecap="round"/>`,
    anime: `<path d="M${centerX - 105 * scale} ${centerY + 20 * scale} L${centerX - 125 * scale} ${centerY - 125 * scale} L${centerX - 42 * scale} ${centerY - 68 * scale} L${centerX - 10 * scale} ${centerY - 165 * scale} L${centerX + 34 * scale} ${centerY - 78 * scale} L${centerX + 126 * scale} ${centerY - 132 * scale} L${centerX + 95 * scale} ${centerY + 18 * scale} Q${centerX} ${centerY + 112 * scale} ${centerX - 105 * scale} ${centerY + 20 * scale}Z" fill="${colors[2]}" stroke="${colors[3]}" stroke-width="7"/><path d="M${centerX - 60 * scale} ${centerY - 3 * scale} Q${centerX - 34 * scale} ${centerY - 27 * scale} ${centerX - 10 * scale} ${centerY - 2 * scale} M${centerX + 10 * scale} ${centerY - 2 * scale} Q${centerX + 34 * scale} ${centerY - 27 * scale} ${centerX + 60 * scale} ${centerY - 3 * scale}" fill="none" stroke="${colors[3]}" stroke-width="9"/>`,
    cinema: `<rect x="${centerX - 210 * scale}" y="${centerY - 135 * scale}" width="${420 * scale}" height="${270 * scale}" rx="7" fill="${colors[0]}" stroke="${colors[3]}" stroke-width="8"/><path d="M${centerX - 180 * scale} ${centerY + 98 * scale} L${centerX - 62 * scale} ${centerY - 28 * scale} L${centerX + 12 * scale} ${centerY + 47 * scale} L${centerX + 86 * scale} ${centerY - 49 * scale} L${centerX + 182 * scale} ${centerY + 98 * scale}Z" fill="url(#hill)"/><circle cx="${centerX + 85 * scale}" cy="${centerY - 72 * scale}" r="${35 * scale}" fill="${colors[3]}"/><path d="M${centerX - 210 * scale} ${centerY - 135 * scale} H${centerX + 210 * scale} L${centerX + 178 * scale} ${centerY - 195 * scale} H${centerX - 178 * scale}Z" fill="${colors[2]}"/>`,
    scifi: `<circle cx="${centerX}" cy="${centerY}" r="${130 * scale}" fill="url(#hill)"/><ellipse cx="${centerX}" cy="${centerY}" rx="${235 * scale}" ry="${62 * scale}" fill="none" stroke="${colors[3]}" stroke-width="10" transform="rotate(-18 ${centerX} ${centerY})"/><circle cx="${centerX - 168 * scale}" cy="${centerY + 130 * scale}" r="${13 * scale}" fill="${colors[3]}"/>`,
    fantasy: `<circle cx="${centerX}" cy="${centerY}" r="${195 * scale}" fill="url(#halo)"/><path d="M${centerX - 128 * scale} ${centerY + 178 * scale} V${centerY - 25 * scale} A${128 * scale} ${128 * scale} 0 0 1 ${centerX + 128 * scale} ${centerY - 25 * scale} V${centerY + 178 * scale}" fill="none" stroke="url(#hill)" stroke-width="24"/><path d="M${centerX - 65 * scale} ${centerY + 178 * scale} V${centerY + 14 * scale} A${65 * scale} ${65 * scale} 0 0 1 ${centerX + 65 * scale} ${centerY + 14 * scale}" fill="none" stroke="${colors[3]}" stroke-width="6"/>`,
    superhero: `<path d="M${centerX - 110 * scale} ${centerY + 8 * scale} L${centerX - 210 * scale} ${centerY + 183 * scale} L${centerX} ${centerY + 123 * scale} L${centerX + 210 * scale} ${centerY + 183 * scale} L${centerX + 110 * scale} ${centerY + 8 * scale}Z" fill="${colors[2]}" opacity=".78"/><circle cx="${centerX}" cy="${centerY - 80 * scale}" r="${50 * scale}" fill="${colors[3]}"/><path d="M${centerX - 72 * scale} ${centerY + 65 * scale} L${centerX - 40 * scale} ${centerY - 18 * scale} H${centerX + 40 * scale} L${centerX + 72 * scale} ${centerY + 65 * scale} L${centerX} ${centerY + 114 * scale}Z" fill="url(#hill)"/>`,
    gaming: `<path d="M${centerX - 225 * scale} ${centerY + 220 * scale} L${centerX} ${centerY - 115 * scale} L${centerX + 225 * scale} ${centerY + 220 * scale} M${centerX - 160 * scale} ${centerY + 220 * scale} L${centerX} ${centerY - 8 * scale} L${centerX + 160 * scale} ${centerY + 220 * scale} M${centerX - 92 * scale} ${centerY + 220 * scale} L${centerX} ${centerY + 96 * scale} L${centerX + 92 * scale} ${centerY + 220 * scale}" fill="none" stroke="${colors[3]}" stroke-width="5"/><circle cx="${centerX}" cy="${centerY - 115 * scale}" r="${18 * scale}" fill="${colors[2]}"/>`,
    nature: `<path d="M${centerX} ${centerY + 190 * scale} Q${centerX - 12 * scale} ${centerY + 10 * scale} ${centerX + 14 * scale} ${centerY - 175 * scale}" fill="none" stroke="${colors[3]}" stroke-width="12"/><path d="M${centerX + 4 * scale} ${centerY + 55 * scale} Q${centerX - 174 * scale} ${centerY - 15 * scale} ${centerX - 135 * scale} ${centerY - 105 * scale} Q${centerX - 33 * scale} ${centerY - 99 * scale} ${centerX + 4 * scale} ${centerY + 55 * scale}Z M${centerX + 3 * scale} ${centerY - 35 * scale} Q${centerX + 160 * scale} ${centerY - 200 * scale} ${centerX + 166 * scale} ${centerY - 82 * scale} Q${centerX + 109 * scale} ${centerY + 5 * scale} ${centerX + 3 * scale} ${centerY - 35 * scale}Z" fill="url(#hill)"/>`,
    custom: `<path d="M${centerX - 230 * scale} ${centerY} C${centerX - 160 * scale} ${centerY - 210 * scale} ${centerX - 45 * scale} ${centerY + 210 * scale} ${centerX + 28 * scale} ${centerY} S${centerX + 180 * scale} ${centerY - 210 * scale} ${centerX + 230 * scale} ${centerY}" fill="none" stroke="url(#hill)" stroke-width="34" stroke-linecap="round"/><circle cx="${centerX}" cy="${centerY}" r="${75 * scale}" fill="url(#halo)"/>`
  }[concept.kind];
  const sceneLabel = escapeXml(scene.slice(0, 40).toUpperCase());
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${svgWidth}" height="${svgHeight}" viewBox="0 0 1200 ${svgHeight}"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient><linearGradient id="hill" x2="1" y2="1"><stop stop-color="${colors[2]}"/><stop offset="1" stop-color="${colors[3]}"/></linearGradient><radialGradient id="halo"><stop stop-color="${colors[3]}" stop-opacity=".85"/><stop offset="1" stop-color="${colors[3]}" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="${svgHeight}" fill="url(#sky)"/>${stars}<circle cx="${centerX}" cy="${centerY}" r="${radius * 1.85}" fill="url(#halo)" opacity=".55"/>${conceptArt}<path d="M0 ${svgHeight * .74} Q${svgWidth * .25} ${svgHeight * .61} ${svgWidth * .48} ${svgHeight * .75} T1200 ${svgHeight * .72} V${svgHeight} H0Z" fill="${colors[2]}" opacity=".68"/><path d="M0 ${svgHeight * .86} Q${svgWidth * .35} ${svgHeight * .72} 660 ${svgHeight * .88} T1200 ${svgHeight * .82} V${svgHeight} H0Z" fill="${colors[0]}"/><text x="48" y="${svgHeight - 60}" fill="#fff" opacity=".83" font-family="monospace" font-size="20" letter-spacing="3">${sceneLabel} · ${mood.toUpperCase()}</text></svg>`;
}

document.querySelector("#studio-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const scene = document.querySelector("#scene-input").value.trim();
  if (!scene) return;
  const concept = conceptDirections[document.querySelector("#concept-select").value];
  const mood = document.querySelector("#mood-select").value;
  const paletteName = document.querySelector("#palette-select").value;
  const ratio = document.querySelector("#ratio-select").value;
  const refined = `${scene}. ${concept.style}. ${mood.toLowerCase()} atmosphere, bold ${document.querySelector("#palette-select").selectedOptions[0].text.toLowerCase()} palette, artful composition, cinematic light, high detail. Create original characters and settings only; do not use existing franchise characters, names, logos, or scenes. Wallpaper, ${ratio} aspect ratio.`;
  latestSvg = makePreview(palettes[paletteName], ratio, mood, scene, concept);
  const preview = document.querySelector("#result-preview");
  preview.style.aspectRatio = ratio.replace(":", " / ");
  preview.innerHTML = `<img alt="Locally generated ${mood.toLowerCase()} wallpaper preview" src="${imageData(latestSvg)}">`;
  document.querySelector("#refined-prompt").textContent = refined;
  document.querySelector("#studio-result").hidden = false;
});

document.querySelector("#download-wallpaper").addEventListener("click", async () => {
  if (!latestSvg) return;
  showDownloadStatus("Preparing your high-resolution wallpaper PNG…");
  try {
    const size = await downloadSvgAsPng(latestSvg, "aura-custom-wallpaper.png");
    showDownloadStatus(`Downloaded your custom wallpaper as a ${size.width} × ${size.height} PNG.`);
  } catch (error) {
    console.error("Custom wallpaper PNG download failed.", error);
    showDownloadStatus("Could not download your custom wallpaper. Try again in a modern browser.", true);
  }
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
    searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

updateSavedCount();
renderWallpapers();
