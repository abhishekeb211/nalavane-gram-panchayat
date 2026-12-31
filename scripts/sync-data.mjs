import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dataDir = path.join(root, "DATA");
const outDir = path.join(root, "src", "data", "live");
const mediaDir = path.join(root, "public", "media");

const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(dataDir, rel), "utf8"));
const writeJson = (name, obj) => {
  const dest = path.join(outDir, name);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, JSON.stringify(obj, null, 2) + "\n", "utf8");
  console.log("SYNC  src/data/live/" + name);
};

fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(mediaDir, { recursive: true });

// 1. Copy ONLY the 18 approved/attributed images to public/media/
//    Excludes: punediary map, questionnaire crop, and raw press-clippings/ with ads.
const mediaCopies = [
  ["images/photos/khandoba-nalawane.jpg", "photos/khandoba-nalawane.jpg"],
  ["images/photos/junnar-city.jpg", "photos/junnar-city.jpg"],
  ["images/photos/junnar-tehsil.png", "photos/junnar-tehsil.png"],
  ["images/photos/office-boards-sarpanch-gramsevak.jpeg", "photos/office-boards-sarpanch-gramsevak.jpeg"],
  ["images/press-photos-cropped/morshet-tank.jpg", "press/morshet-tank.jpg"],
  ["images/press-photos-cropped/palasthika-tank.jpg", "press/palasthika-tank.jpg"],
  ["images/press-photos-cropped/drip-irrigation.jpg", "press/drip-irrigation.jpg"],
  ["images/press-photos-cropped/champashashthi-kirtan.jpg", "press/champashashthi-kirtan.jpg"],
  ["images/video-stills/jalyukta-nalavane_x8NpiIChmvg/glimpse_02_149s.jpg", "video/jalyukta-tank.jpg"],
  ["images/video-stills/jalyukta-nalavane_x8NpiIChmvg/thumbnail-planting.webp", "video/jalyukta-planting.webp"],
  ["images/video-stills/lokmat-sarpanch_ihWR7TjF5JQ/thumbnail-stage.webp", "video/lokmat-stage.webp"],
  ["images/video-stills/lokmat-sarpanch_ihWR7TjF5JQ/glimpse_01_0s.jpg", "video/lokmat-01.jpg"],
  ["images/video-stills/lokmat-sarpanch_ihWR7TjF5JQ/glimpse_02_8s.jpg", "video/lokmat-02.jpg"],
  ["images/video-stills/lokmat-sarpanch_ihWR7TjF5JQ/glimpse_03_16s.jpg", "video/lokmat-03.jpg"],
  ["images/video-stills/lokmat-sarpanch_ihWR7TjF5JQ/glimpse_04_24s.jpg", "video/lokmat-04.jpg"],
  ["images/video-stills/lokmat-sarpanch_ihWR7TjF5JQ/glimpse_05_32s.jpg", "video/lokmat-05.jpg"],
  ["images/video-stills/lokmat-sarpanch_ihWR7TjF5JQ/glimpse_06_40s.jpg", "video/lokmat-06.jpg"],
  ["images/video-stills/lokmat-sarpanch_ihWR7TjF5JQ/glimpse_07_48s.jpg", "video/lokmat-07.jpg"],
];

for (const [srcRel, dstRel] of mediaCopies) {
  const src = path.join(dataDir, srcRel);
  const dst = path.join(mediaDir, dstRel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}
console.log(`COPY  ${mediaCopies.length} approved images -> public/media/`);

// Read verified DATA archive JSONs
const vp = readJson("records/curated/village-profile.json");
const vb = readJson("records/curated/village-brief.json");
const fac = readJson("records/curated/facilities.json");
const places = readJson("records/curated/neighbouring-places.json");
const ss = readJson("records/curated/services-and-schemes.json");
const wt = readJson("records/curated/water-story-and-tourism.json");
const rnw = readJson("records/curated/regional-news-and-works.json");
const ic = readJson("records/curated/image-credits.json");
const grSources = readJson("records/sources/village-brief-and-gr_2026-12-25.json");
const grRaw = grSources.find((x) => x.id === "gr-musampa-2026-399-annexure");

// village.json
writeJson("village.json", {
  updatedAt: "2026-12-31",
  name: vp.name,
  place: vp.place,
  established: {
    iso: "1956-03-24",
    display: { mr: "२४ मार्च १९५६", en: "24 March 1956" },
    source: { mr: "कार्यालयीन फलक (इतिहास)", en: "Office painted board (history)" },
  },
  summary: vp.summary,
  office: {
    ...vp.office,
    coordinates: { lat: 19.1926, lng: 74.1954 },
    phone: "",
    officeHours: { mr: "", en: "" },
  },
  officialPortals: vp.officialPortals,
  codes: [
    { label: { mr: "ग्रामपंचायत LGD कोड", en: "Gram Panchayat LGD Code" }, value: "185977" },
    { label: { mr: "गाव LGD / जनगणना कोड", en: "Village LGD / Census Code" }, value: "555390" },
    { label: { mr: "तालुका / ब्लॉक (जुन्नर)", en: "Taluka / Block (Junnar)" }, value: "4187" },
    { label: { mr: "समर्थ पंचायत BPID", en: "Samarth Panchayat BPID" }, value: "4872" },
    { label: { mr: "पुणे जिल्हा (DPID)", en: "Pune District (DPID)" }, value: "521 (446)" },
    { label: { mr: "प्राथमिक पिन कोड", en: "Primary PIN Code" }, value: "412410" },
    { label: { mr: "विधानसभा मतदारसंघ", en: "Assembly Constituency" }, value: "195" },
    { label: { mr: "लोकसभा मतदारसंघ", en: "Lok Sabha Constituency" }, value: "Shirur" },
  ],
  censusSnapshot: [
    { id: "pop", valueMr: "१,७५५", valueEn: "1,755", label: { mr: "एकूण लोकसंख्या", en: "Total Population" }, note: { mr: "पुरुष ८४८ · महिला ९०७", en: "Male 848 · Female 907" } },
    { id: "hh", valueMr: "४२६", valueEn: "426", label: { mr: "कुटुंबे", en: "Households" }, note: { mr: "सरासरी ४.१ सदस्य/कुटुंब", en: "Avg. 4.1 per household" } },
    { id: "ratio", valueMr: "१,०७०", valueEn: "1,070", label: { mr: "लिंग गुणोत्तर", en: "Sex Ratio" }, note: { mr: "तालुका ९७५ · जिल्हा ९३३", en: "Taluka 975 · District 933" } },
    { id: "area", valueMr: "२,०६८ हे.", valueEn: "2,068 ha", label: { mr: "एकूण क्षेत्र", en: "Total Area" }, note: { mr: "पेरणी १,२९१ · वन ४९८ हे.", en: "Sown 1,291 · Forest 498 ha" } },
  ],
  briefSnapshot: [
    { id: "nonres", valueMr: "४,०००", valueEn: "4,000", label: { mr: "परगावी नळवणेकर", en: "Non-Resident Villagers" }, note: { mr: "निवासी १,७५५ पेक्षा वेगळी नोंद", en: "Separate from 1,755 resident count" } },
    { id: "hh-brief", valueMr: "४०८ / ४५०", valueEn: "408 / 450", label: { mr: "कुटुंबे (पत्रक)", en: "Households (Brief)" }, note: { mr: "पायाभूत ४०८ · १ एप्रिल २०२५: ४५०", en: "Baseline 408 · 1 Apr 2025: 450" } },
    { id: "hamlets", valueMr: "१८", valueEn: "18", label: { mr: "वाड्या व वस्त्या", en: "Hamlets & Vastis" }, note: { mr: "APL ३२७ · BPL ८१ (४०८)", en: "APL 327 · BPL 81 (408)" } },
    { id: "area-brief", valueMr: "१,७९३.७३ हे.", valueEn: "1,793.73 ha", label: { mr: "एकूण क्षेत्र (पत्रक)", en: "Total Area (Brief)" }, note: { mr: "बागायती ४५० · जिरायती ८६७.६६ हे.", en: "Irrigated 450 · Rainfed 867.66 ha" } },
  ],
  demographics: {
    total: 1755,
    male: 848,
    female: 907,
    sexRatio: 1070,
    talukaSexRatio: 975,
    districtSexRatio: 933,
    children0to6: 184,
    sc: 123,
    scPct: 7.01,
    st: 401,
    stPct: 22.85,
    literacyPct: 76.77,
    maleLiteracyPct: 88.46,
    femaleLiteracyPct: 65.97,
    workers: 991,
    workersPct: 56.5,
    nonResidentEstimate: 4000,
    modelEstimate2026: "2,019–2,020",
  },
  landUse: [
    { id: "sown", ha: 1291.34, pct: 62.4, label: { mr: "निव्वळ पेरणी क्षेत्र", en: "Net sown farmland" } },
    { id: "forest", ha: 497.94, pct: 24.1, label: { mr: "वन क्षेत्र (जुन्नर वनविभाग)", en: "Forest (Junnar division)" } },
    { id: "nonAgri", ha: 272.66, pct: 13.2, label: { mr: "बिगरशेती क्षेत्र", en: "Non-agricultural land" } },
    { id: "waste", ha: 6.06, pct: 0.3, label: { mr: "लागवडीयोग्य पडीक", en: "Culturable waste" } },
  ],
  profileSections: vp.profileSections.filter((s) => !["mgnrega", "gpdp"].includes(s.id)),
  brief: vb,
  conflicts: [
    { metric: { mr: "कुटुंब संख्या", en: "Households" }, official: { mr: "४२६ (जनगणना २०११)", en: "426 (Census 2011)" }, brief: { mr: "४०८ (पायाभूत) आणि ४५० (१ एप्रिल २०२५)", en: "408 (baseline) and 450 (1 April 2025)" } },
    { metric: { mr: "लोकसंख्या", en: "Population" }, official: { mr: "१,७५५ (जनगणना २०११) · अंदाज ~२,०२०", en: "1,755 (Census 2011) · est. ~2,020" }, brief: { mr: "१,७५५ निवासी + ४,००० परगावी", en: "1,755 resident + 4,000 non-resident" } },
    { metric: { mr: "भौगोलिक क्षेत्र", en: "Total Area" }, official: { mr: "२,०६८ हेक्टर (निर्देशिका)", en: "2,068 ha (Directory)" }, brief: { mr: "१,७९३.७३ हेक्टर (गाव पत्रक)", en: "1,793.73 ha (Village brief)" } },
    { metric: { mr: "अंतर (जुन्नर / पुणे)", en: "Distance (Junnar / Pune)" }, official: { mr: "~६१ कि.मी. / १०५ कि.मी.", en: "~61 km / 105 km" }, brief: { mr: "७२ कि.मी. / १२५ कि.मी.", en: "72 km / 125 km" } },
    { metric: { mr: "प्राथमिक शाळा", en: "Primary Schools" }, official: { mr: "२ शासकीय प्राथमिक (निर्देशिका)", en: "2 govt primary (Directory)" }, brief: { mr: "पान २: ७ खोल्या; पान ५: ३ शाळा", en: "Page 2: 7 rooms; Page 5: 3 schools" } },
    { metric: { mr: "आरोग्य केंद्र", en: "Health Centre" }, official: { mr: "गावात PHC नाही (>१० कि.मी.)", en: "No PHC in village (>10 km)" }, brief: { mr: "पान ५ नमुना: 'आहे'", en: "Page-5 form: 'Yes'" } },
    { metric: { mr: "दुग्ध डेअरी / संस्था", en: "Milk Dairy / Society" }, official: { mr: "— (स्वतंत्र नोंद नाही)", en: "— (no directory entry)" }, brief: { mr: "पान २: १ डेअरी; पान ५: 'नाही'", en: "Page 2: 1 dairy; Page 5: 'No'" } },
    { metric: { mr: "पाझर तलाव", en: "Percolation Tanks" }, official: { mr: "२ (पुढारी: मोरशेत, पळसठिका)", en: "2 (Pudhari: Morshet, Palasthika)" }, brief: { mr: "३ (सुरकुलवाडीसह); पान ५: २", en: "3 (incl. Surkulwadi); Page 5: 2" } },
    { metric: { mr: "मोरशेत अतिरिक्त साठा", en: "Morshet Added Storage" }, official: { mr: "मथळा: ९९ कोटी लि.; वाक्य: ७ + ४ कोटी लि.", en: "Lead: 99 crore L; body: 7 + 4 crore L" }, brief: { mr: "१००% लिकेज काढले; ३०–४०% साठा राहतो", en: "100% leakage repaired; 30–40% stays" } },
  ],
  hamlets18: [
    { mr: "गावठाण", en: "Gaothan" },
    { mr: "नवलेवाडी (३ कि.मी.)", en: "Navlewadi (3 km)" },
    { mr: "सुरकुलवाडी (४ कि.मी.)", en: "Surkulwadi (4 km)" },
    { mr: "निमदरावस्ती", en: "Nimdara vasti" },
    { mr: "मोरशेतवस्ती", en: "Morshet vasti" },
    { mr: "लालवाडी", en: "Lalwadi" },
    { mr: "पैसावस्ती", en: "Paisawasti" },
    { mr: "पाईनवस्ती", en: "Painwasti" },
    { mr: "वडमाळ वाखारीवस्ती", en: "Wadmal Wakhari vasti" },
    { mr: "तुकाईवस्ती", en: "Tukaiwasti" },
    { mr: "देशमुखवस्ती", en: "Deshmukh vasti" },
    { mr: "हाडकी हाडवळावस्ती", en: "Hadki Hadwala vasti" },
    { mr: "बेडकीवस्ती", en: "Bedki vasti" },
    { mr: "माळवस्ती", en: "Malwasti" },
    { mr: "कान्होबा माळवस्ती", en: "Kanoba Mal vasti" },
    { mr: "मोलदरावस्ती", en: "Moldara vasti" },
    { mr: "जमदाडीवस्ती", en: "Jamdadivasti" },
    { mr: "गुंडवस्ती", en: "Gundwasti" },
  ],
  householdBaseline: {
    total: 408,
    apl: 327,
    bpl: 81,
    zones: [
      { place: { mr: "गावठाण", en: "Gaothan" }, households: 183 },
      { place: { mr: "नवलेवाडी", en: "Navlewadi" }, households: 54 },
      { place: { mr: "सुरकुलवाडी", en: "Surkulwadi" }, households: 51 },
      { place: { mr: "मोलदरा", en: "Moldara" }, households: 37 },
      { place: { mr: "लालवाडी, निमदरा", en: "Lalwadi, Nimdara" }, households: 31 },
      { place: { mr: "हाडकी हडवळा", en: "Hadki Hadwala" }, households: 26 },
      { place: { mr: "कान्होबा माळ", en: "Kanoba Mal" }, households: 11 },
      { place: { mr: "माळवस्ती", en: "Malwasti" }, households: 8 },
      { place: { mr: "बेडकी वस्ती", en: "Bedki vasti" }, households: 7 },
    ],
  },
  neighbouringPlaces: places,
});

// facilities.json
writeJson("facilities.json", {
  updatedAt: "2026-12-31",
  items: fac.map((f) => ({
    id: f.id,
    name: f.name,
    category: {
      mr: f.category,
      en: {
        शिक्षण: "Education",
        आरोग्य: "Health",
        टपाल: "Postal",
        वित्त: "Banking",
        व्यापार: "Commerce",
        सहकार: "Cooperative",
        पाणी: "Water",
      }[f.category] ?? f.category,
    },
    landmark: f.landmark,
    source: f.source,
    detail: f.detail,
    updatedAt: f.updatedAt,
  })),
});

// panchayat.json (EXCLUDES record-2023 resignation report)
writeJson("panchayat.json", {
  updatedAt: "2026-12-31",
  established: { mr: "२४ मार्च १९५६", en: "24 March 1956" },
  currentOfficials: [],
  wardMembers: [],
  staff: [],
  committees: [
    { id: "health-nutrition-water", name: { mr: "ग्राम आरोग्य, पोषण, पाणी पुरवठा व स्वच्छता समिती", en: "Village Health, Nutrition, Water Supply & Sanitation Committee" }, status: "pending", note: { mr: "GR 1.9 नुसार अनिवार्य समिती (कलम ४९). सदस्य यादी कार्यालयाकडून येणे बाकी.", en: "Statutory committee under GR item 1.9 (Section 49). Member roster pending." } },
    { id: "child-rights", name: { mr: "बाल हक्क संरक्षण समिती", en: "Child Rights Protection Committee" }, status: "pending", note: { mr: "GR 1.9 नुसार अनिवार्य समिती. सदस्य यादी कार्यालयाकडून येणे बाकी.", en: "Statutory committee under GR item 1.9. Member roster pending." } },
    { id: "biodiversity", name: { mr: "जैव विविधता समिती", en: "Biodiversity Committee" }, status: "pending", note: { mr: "GR 1.9 नुसार अनिवार्य समिती. सदस्य यादी कार्यालयाकडून येणे बाकी.", en: "Statutory committee under GR item 1.9. Member roster pending." } },
    { id: "disaster-management", name: { mr: "आपत्ती व्यवस्थापन समिती", en: "Disaster Management Committee" }, status: "pending", note: { mr: "GR 1.9 नुसार अनिवार्य समिती. सदस्य यादी कार्यालयाकडून येणे बाकी.", en: "Statutory committee under GR item 1.9. Member roster pending." } },
  ],
  datedPressRecords: vp.datedOfficeBearerRecords.filter((r) => r.id !== "record-2023"),
  officeBoards: {
    ...vp.paintedOfficeBoards,
    image: "/media/photos/office-boards-sarpanch-gramsevak.jpeg",
  },
  verificationChecklist: vp.officeVerificationChecklist,
});

// services.json
const iconMap = {
  "birth-certificate": { icon: "baby", applyLinks: ["portal", "crs"] },
  "death-certificate": { icon: "file-text", applyLinks: ["portal", "crs"] },
  "marriage-registration": { icon: "heart-handshake", applyLinks: ["portal"] },
  "namuna-8": { icon: "home", applyLinks: ["portal"] },
  "no-dues": { icon: "receipt-indian-rupee", applyLinks: [] },
  niradhar: { icon: "shield-check", applyLinks: [] },
  bpl: { icon: "users", applyLinks: [] },
  "local-certificates": { icon: "scroll-text", applyLinks: [] },
  schemes: { icon: "sprout", applyLinks: [] },
  other: { icon: "grid", applyLinks: [] },
};
writeJson("services.json", {
  updatedAt: "2026-12-31",
  items: ss.citizenServices.map((s) => ({
    ...s,
    icon: iconMap[s.id]?.icon ?? "file-text",
    applyLinks: iconMap[s.id]?.applyLinks ?? [],
  })),
  portalAndRevenueNotes: ss.portalAndRevenueNotes,
});

// schemes.json
const groupIds = ["housing", "agriculture", "women-education", "village-brief"];
writeJson("schemes.json", {
  updatedAt: "2026-12-31",
  intro: ss.governmentSchemes.intro,
  groups: ss.governmentSchemes.groups.map((g, idx) => ({
    id: groupIds[idx] ?? `group-${idx}`,
    title: g.title,
    items: g.items,
  })),
  beneficiaries: [],
  samruddhaAbhiyan: {
    ...ss.mukhyamantriSamruddhaAbhiyan2026_27,
    totalMarks: grRaw?.transcription?.totalMarks ?? "100",
    populationBandNote: {
      mr: "GR मधील लोकसंख्या गट: ०–२,००० · २,००१–५,००० · ५,००० पेक्षा जास्त. नळवणे (जनगणना २०११: १,७५५) पहिल्या गटात येऊ शकते; अंतिम वर्गवारी विभाग निश्चित करतो.",
      en: "GR population bands: 0–2,000 · 2,001–5,000 · above 5,000. Nalavane (Census 2011: 1,755) corresponds to the first band; final classification is set by the department.",
    },
    pillars: [
      { id: "p1", serial: 1, marks: 15.5, title: { mr: "सुशासन युक्त पंचायत", en: "Good Governance Panchayat" } },
      { id: "p2", serial: 2, marks: 10.5, title: { mr: "सक्षम पंचायत (स्वनिधी व लोकवर्गणी)", en: "Capable Panchayat (OSR & Contributions)" } },
      { id: "p3", serial: 3, marks: 22.5, title: { mr: "जल समृद्ध, स्वच्छ व हरितगाव", en: "Water-Rich, Clean & Green Village" } },
      { id: "p4", serial: 4, marks: 6, title: { mr: "विकसित भारत रोजगार आजीविका हमी व अभिसरण", en: "VB G RAM G & Scheme Convergence" } },
      { id: "p5", serial: 5, marks: 15, title: { mr: "गावपातळीवरील संस्था सक्षमीकरण", en: "Village Institution Strengthening" } },
      { id: "p6", serial: 6, marks: 20, title: { mr: "उपजीविका विकास व सामाजिक न्याय", en: "Livelihood & Social Justice" } },
      { id: "p7", serial: 7, marks: 5.5, title: { mr: "लोकसहभाग, श्रमदान व प्रसिद्धी", en: "Public Participation, Shramdan & Publicity" } },
      { id: "p8", serial: 8, marks: 5, title: { mr: "नाविन्यपूर्ण व विशेष उपक्रम", en: "Innovative & Special Initiatives" } },
    ],
  },
});

// works.json
writeJson("works.json", {
  updatedAt: "2026-12-31",
  items: rnw.publicTenderWorks.map((w) => ({
    ...w,
    sourceLabel: { mr: "पुणे जिल्हा परिषद सार्वजनिक निविदा", en: "Pune Zilla Parishad public tender" },
  })),
  mgnregaNote: vp.profileSections.find((s) => s.id === "mgnrega"),
  gpdpNote: vp.profileSections.find((s) => s.id === "gpdp"),
  briefWorksNote: vb.worksNamedInBrief,
  briefHighlights: [
    { id: "wells-2014-15", status: "brief", title: { mr: "६ विहिरींची कामे पूर्ण (२०१४–१५)", en: "6 well works completed (2014–15)" }, source: { mr: "गाव माहिती पत्रक (मनरेगा)", en: "Village brief (MGNREGA)" } },
    { id: "wells-2015-16", status: "brief", title: { mr: "२ विहिरींची कामे मंजूर (२०१५–१६)", en: "2 well works sanctioned (2015–16)" }, source: { mr: "गाव माहिती पत्रक (मनरेगा)", en: "Village brief (MGNREGA)" } },
    { id: "nala-deepening", status: "brief", title: { mr: "मातीनाला बांध खोलीकरण: ०७ पूर्ण", en: "Earthen nala-bund deepening: 7 completed" }, source: { mr: "गाव माहिती पत्रक (जलयुक्त शिवार)", en: "Village brief (Jalyukt Shivar)" } },
    { id: "nala-proposed", status: "planned", title: { mr: "प्रस्तावित: १३ मातीनाला बांध व १ सिमेंट नाला बांध", en: "Proposed: 13 earthen nala bunds & 1 cement nala bund" }, source: { mr: "गाव माहिती पत्रक (नोंद)", en: "Village brief (note)" } },
  ],
});

// finance.json
writeJson("finance.json", {
  updatedAt: "2026-12-31",
  monthlyAccounts: [],
  grants: [],
  welfareAllocations: [
    { id: "divyang", pct: 5, title: { mr: "दिव्यांग कल्याण तरतूद", en: "Divyang (PwD) Welfare Allocation" }, rule: { mr: "GR 1.12 नुसार किमान ५% तरतूद व १००% खर्च अपेक्षित.", en: "Minimum 5% allocation & 100% utilisation expected under GR item 1.12." }, amount: "" },
    { id: "women-child", pct: 10, title: { mr: "महिला व बाल कल्याण तरतूद", en: "Women & Child Welfare Allocation" }, rule: { mr: "GR 1.12 नुसार किमान १०% तरतूद व १००% खर्च अपेक्षित.", en: "Minimum 10% allocation & 100% utilisation expected under GR item 1.12." }, amount: "" },
    { id: "backward-class", pct: 15, title: { mr: "मागासवर्गीय कल्याण तरतूद", en: "Backward Class Welfare Allocation" }, rule: { mr: "GR 1.12 नुसार किमान १५% तरतूद व १००% खर्च अपेक्षित.", en: "Minimum 15% allocation & 100% utilisation expected under GR item 1.12." }, amount: "" },
  ],
  taxInfo: {
    sources: { mr: "घरपट्टी आणि पाणीपट्टी (गाव माहिती पत्रक)", en: "House tax and water tax (Village brief)" },
    onlineQrStatus: "pending",
    note: { mr: "GR 2.1 नुसार ऑनलाइन / QR कोडद्वारे कर वसुली सुविधा ग्रामपंचायतीकडून अद्ययावत होणे बाकी आहे.", en: "Online / QR-code tax payment under GR item 2.1 is pending setup from the Gram Panchayat." },
  },
  eGramSwarajUrl: vp.officialPortals.eGramSwaraj,
});

// notices.json (STRICTLY excludes news-resignation-2023)
writeJson("notices.json", {
  updatedAt: "2026-12-31",
  urgentAlert: null,
  officialNotices: [],
  gramSabhas: [],
  regionalPress: rnw.regionalNews.filter((n) => n.id !== "news-resignation-2023"),
});

// rti.json
writeJson("rti.json", {
  updatedAt: "2026-12-31",
  pio: null,
  firstAppellate: null,
  actInfo: {
    mr: "माहिती अधिकार अधिनियम, २००५ अंतर्गत कोणताही नागरिक ग्रामपंचायतीकडे लेखी अर्ज करून सार्वजनिक माहिती मागवू शकतो.",
    en: "Under the Right to Information Act, 2005, any citizen may submit a written request to the Gram Panchayat seeking public information.",
  },
  feeNote: {
    mr: "अधिकृत शुल्क दरपत्रक ग्रामपंचायत कार्यालयाकडून प्रसिद्ध होणे बाकी आहे.",
    en: "The official fee schedule is awaiting publication by the Gram Panchayat office.",
  },
  disclosures: [
    { id: "org", section: "4(1)(b)(i)", title: { mr: "संस्थेची माहिती, कार्ये व कर्तव्ये", en: "Organisation, functions & duties" }, status: "published", href: "/gaav" },
    { id: "officers", section: "4(1)(b)(ii)", title: { mr: "अधिकारी व कर्मचाऱ्यांचे अधिकार व कर्तव्ये", en: "Powers & duties of officers & staff" }, status: "pending", href: "/karbhar#panchayat" },
    { id: "norms", section: "4(1)(b)(iv)", title: { mr: "नागरिकांची सनद व सेवा निकष", en: "Citizen's Charter & service norms" }, status: "published", href: "/seva?tab=charter" },
    { id: "docs", section: "4(1)(b)(vi)", title: { mr: "ग्रामपंचायतीकडील दस्तऐवज (नमुना १ ते ३३)", en: "Categories of documents held (Namuna 1–33)" }, status: "pending", href: "/karbhar#transparency" },
    { id: "committees", section: "4(1)(b)(viii)", title: { mr: "ग्राम विकास समित्या व बैठका", en: "Gram Vikas Committees & meetings" }, status: "partial", href: "/karbhar#panchayat" },
    { id: "directory", section: "4(1)(b)(ix)", title: { mr: "पदाधिकारी व कर्मचारी निर्देशिका", en: "Directory of officials & employees" }, status: "pending", href: "/karbhar#panchayat" },
    { id: "budget", section: "4(1)(b)(xi)", title: { mr: "अर्थसंकल्प, जमा-खर्च व अनुदान", en: "Budget, receipts, expenditure & grants" }, status: "pending", href: "/karbhar#finance" },
    { id: "subsidy", section: "4(1)(b)(xii)", title: { mr: "योजना व लाभार्थी याद्या", en: "Subsidy schemes & beneficiary lists" }, status: "partial", href: "/seva?tab=schemes" },
    { id: "works", section: "4(1)(b)(xiii)", title: { mr: "हाती घेतलेली व पूर्ण झालेली कामे", en: "Ongoing & completed public works" }, status: "partial", href: "/karbhar#works" },
    { id: "pio", section: "4(1)(b)(xvi)", title: { mr: "जनमाहिती अधिकारी व अपील अधिकारी", en: "Public Information & Appellate Officers" }, status: "pending", href: "/karbhar#rti" },
  ],
});

// transparency.json — Numeric serials 1..9 (formatted per locale, zero Devanagari leak on /en!)
writeJson("transparency.json", {
  updatedAt: "2026-12-31",
  grReference: {
    number: "मुसपंअ-2026/प्र.क्र.399",
    date: "2026-10-11",
    item: "1.4",
    campaignEnds: "2027-03-31",
  },
  items: [
    { id: "general-info", serial: 1, title: { mr: "सर्वसाधारण माहिती", en: "General Information" }, status: "published", lastUpdated: "2026-12-31", href: "/gaav", note: { mr: "जनगणना २०११, ओळख क्रमांक, भूगोल व गाव माहिती पत्रक प्रसिद्ध.", en: "Census 2011, official codes, geography & village brief published." } },
    { id: "services", serial: 2, title: { mr: "सेवा-सुविधा", en: "Services & Facilities" }, status: "published", lastUpdated: "2026-12-31", href: "/seva", note: { mr: "सर्व दाखले, कागदपत्रे, सुविधा आणि पोर्टल दुवे प्रसिद्ध.", en: "All citizen certificates, required documents, facilities & portal links live." } },
    { id: "accounts", serial: 3, title: { mr: "जमा व खर्च", en: "Receipts & Expenditure" }, status: "pending", lastUpdated: null, href: "/karbhar#finance", note: { mr: "मासिक जमा-खर्च आणि वार्षिक लेखाजोखा कार्यालयाकडून येणे बाकी.", en: "Monthly receipts/expenditure and annual accounts pending from office." } },
    { id: "grants", serial: 4, title: { mr: "प्राप्त अनुदान", en: "Grants Received" }, status: "pending", lastUpdated: null, href: "/karbhar#finance", note: { mr: "१५ वा वित्त आयोग, GPDP व राज्य अनुदानाची यादी येणे बाकी.", en: "15th Finance Commission, GPDP & state grants list pending." } },
    { id: "ongoing-works", serial: 5, title: { mr: "हाती घेतलेली कामे", en: "Ongoing Works" }, status: "partial", lastUpdated: "2026-12-31", href: "/karbhar#works", note: { mr: "जिल्हा परिषद निविदा नोंद (साई मंदिर रस्ता) उपलब्ध.", en: "One ZP tender record (Sai temple road) listed; full list pending." } },
    { id: "completed-works", serial: 6, title: { mr: "पूर्ण झालेली कामे", en: "Completed Works" }, status: "partial", lastUpdated: "2026-12-31", href: "/karbhar#works", note: { mr: "गाव माहिती पत्रकातील नोंदी (विहिरी, मातीनाला बांध) दाखवल्या आहेत.", en: "Village brief notes (wells, earthen nala bunds) shown." } },
    { id: "schemes-beneficiaries", serial: 7, title: { mr: "योजना व लाभार्थी माहिती", en: "Schemes & Beneficiaries" }, status: "partial", lastUpdated: "2026-12-31", href: "/seva?tab=schemes", note: { mr: "योजनांची माहिती प्रसिद्ध. मंजूर लाभार्थी याद्या येणे बाकी.", en: "Scheme guidance live. Approved beneficiary lists pending." } },
    { id: "rti-disclosures", serial: 8, title: { mr: "माहिती अधिकार प्रकटीकरण", en: "RTI Act Disclosures" }, status: "partial", lastUpdated: "2026-12-31", href: "/karbhar#rti", note: { mr: "अर्ज मार्गदर्शन व कलम ४(१)(ब) तक्ता प्रसिद्ध. PIO नाव येणे बाकी.", en: "RTI guide & Sec 4(1)(b) map live. PIO name pending." } },
    { id: "citizen-charter", serial: 9, title: { mr: "नागरिकांची सनद", en: "Citizen's Charter" }, status: "published", lastUpdated: "2026-12-31", href: "/seva?tab=charter", note: { mr: "महाराष्ट्र लोकसेवा हक्क अधिनियम, २०१५ राज्य सेवा सनद प्रसिद्ध.", en: "Maharashtra RTS Act 2015 state service charter published." } },
  ],
});

// water-story.json
const waterMediaMap = {
  "press-morshet": "/media/press/morshet-tank.jpg",
  "press-palasthika": "/media/press/palasthika-tank.jpg",
  "press-drip": "/media/press/drip-irrigation.jpg",
  "film-jalyukta": "/media/video/jalyukta-tank.jpg",
  "film-lokmat": "/media/video/lokmat-stage.webp",
};
writeJson("water-story.json", {
  updatedAt: "2026-12-31",
  pressNote: wt.notes.pressNote,
  steps: [
    { id: "plateau", title: { mr: "कोरडे पठार", en: "Dry Plateau" }, body: { mr: "आणे पठार दुष्काळी भागात गणले जाते. पावसाळ्यानंतर पिण्याच्या व शेतीच्या पाण्याची मोठी अडचण होती.", en: "The Ane plateau is described as drought-prone, facing acute drinking and irrigation water stress after monsoon." } },
    { id: "rain", title: { mr: "पाऊस आणि जलसंवर्धन गरज", en: "Rainfall & Runoff Capture" }, body: { mr: "पावसाचे पाणी उतारावरून वाहून न जाता गावातच अडवणे व जिरवणे ही ग्रामस्थांची प्रमुख गरज होती.", en: "Capturing and recharging monsoon runoff on the plateau instead of letting it drain away was the core goal." } },
    { id: "collection", title: { mr: "CCT चर व बंधारे", en: "CCT Trenches & Bunds" }, body: { mr: "२०१८/१९ मध्ये मोरशेत तलावाच्या वरच्या बाजूस CCT चर, तसेच ३५ मातीबंधारे व १७ सिमेंट/दगडी बंधारे यांची नोंद आहे.", en: "2018/19 CCT trenches above Morshet tank, 35 earthen bunds, and 17 cement/stone bunds are recorded." } },
    { id: "tank", title: { mr: "तीन पाझर तलाव", en: "Three Percolation Tanks" }, body: { mr: "मोरशेत (खोलीकरण व १००% लिकेज दुरुस्ती), पळसठिका आणि सुरकुलवाडी पाझर तलाव हे गावाचे मुख्य जलसाठे आहेत.", en: "Morshet (deepened & leakage-repaired), Palasthika, and Surkulwadi percolation tanks form the main storage." } },
    { id: "groundwater", title: { mr: "भूजल पुनर्भरण", en: "Groundwater Recharge" }, body: { mr: "मोरशेतमध्ये बाराही महिने ३०–४०% पाणीसाठा राहतो व पळसठिका/सुरकुलवाडीत मार्च अखेरपर्यंत पाणी टिकते.", en: "Morshet retains 30–40% water year-round; Palasthika and Surkulwadi hold water through March." } },
    { id: "benefit", title: { mr: "शेती व सूक्ष्म सिंचन", en: "Farming & Micro-Irrigation" }, body: { mr: "लुपिन फाउंडेशन व व्हर्लपूल CSR सहकार्याने ३३ शेतकऱ्यांना ठिबक व तुषार संच मिळाल्याची पुण्यनगरीची बातमी आहे.", en: "Punyanagari reports 33 farmers received drip/sprinkler sets via Lupin Foundation & Whirlpool CSR." } },
  ],
  tanks: [
    { id: "morshet", name: { mr: "मोरशेत पाझर तलाव", en: "Morshet Percolation Tank" }, activeMonths: 12, badge: { mr: "बाराही महिने पाणी (३०–४०% शिल्लक)", en: "12 months water (30–40% left)" }, detail: { mr: "पुढारी (२८ जून २०२६): मथळा — सुमारे ९९ कोटी लिटर अतिरिक्त जलसाठा; पुढील वाक्य — ७ + ४ कोटी लिटर. सुमारे ८.५ एकर, सरासरी ८ फूट खोलीकरण, सांडवा २ फूट उंच, ~३,९०० हायवा माती/गाळ. गाव पत्रक: १००% लिकेज काढले, वरच्या बाजूस २०१८/१९ CCT.", en: "Pudhari (28 Jun 2026): Lead — ~99 crore L added storage; body sentence — 7 + 4 crore L. ~8.5 acres, avg. 8 ft deepening, waste weir raised 2 ft, ~3,900 hayva soil/silt. Brief: 100% leakage repaired, 2018/19 CCT above." } },
    { id: "palasthika", name: { mr: "पळसठिका पाझर तलाव", en: "Palasthika Percolation Tank" }, activeMonths: 10, badge: { mr: "मार्च अखेरपर्यंत पाणीसाठा", en: "Holds water through March" }, detail: { mr: "पुढारी (२८ जून २०२६): सुमारे ६.५ एकर, सरासरी ५ फूट खोलीकरण, ~२.२५ कोटी लिटर अतिरिक्त साठा, ~१,९०० ट्रक गाळ/माती. लुपिन फाउंडेशन CSR व लोकसहभाग.", en: "Pudhari (28 Jun 2026): ~6.5 acres, avg. 5 ft deepening, ~2.25 crore L added, ~1,900 trucks silt/soil. Lupin Foundation CSR & villager participation." } },
    { id: "surkulwadi", name: { mr: "सुरकुलवाडी पाझर तलाव", en: "Surkulwadi Percolation Tank" }, activeMonths: 10, badge: { mr: "मार्च अखेरपर्यंत पाणीसाठा", en: "Holds water through March" }, detail: { mr: "पुरवलेल्या गाव माहिती पत्रकात तिसरा पाझर तलाव म्हणून नोंद. मार्च अखेरपर्यंत पाणीसाठा टिकतो.", en: "Listed as the third percolation tank in the village brief, retaining water through March." } },
  ],
  structures: [
    { value: 35, label: { mr: "मातीबंधारे", en: "Earthen bunds" }, source: { mr: "गाव माहिती पत्रक", en: "Village brief" } },
    { value: 17, label: { mr: "सिमेंट व दगडी बंधारे", en: "Cement & stone bunds" }, source: { mr: "गाव माहिती पत्रक", en: "Village brief" } },
    { value: 71, label: { mr: "शेततळी", en: "Farm ponds" }, source: { mr: "पान ५ नमुना", en: "Page-5 form" } },
    { value: 33, label: { mr: "ठिबक व तुषार संच", en: "Drip & sprinkler sets" }, source: { mr: "पुण्यनगरी बातमी", en: "Punyanagari report" } },
  ],
  handpumpsSummary: {
    total: 11,
    closed: 7,
    working: 4,
    workingPlaces: { mr: "देशमुखवस्ती, मोलदरा, नवलेवाडी, गावठाण", en: "Deshmukh vasti, Moldara, Navlewadi, Gaothan" },
  },
  hamletWaterZones: [
    { id: "gaothan", place: { mr: "गावठाण", en: "Gaothan" }, households: 183, status: "ok", summary: { mr: "जिल्हा परिषद नळपाणी योजना कार्यरत (७ वाड्यांना पुरवठा); हातपंप चालू.", en: "ZP piped scheme working (serving 7 bastis); handpump working." } },
    { id: "lalwadi-nimdara", place: { mr: "लालवाडी, निमदरा", en: "Lalwadi, Nimdara" }, households: 31, status: "ok", summary: { mr: "पान ६ वर लालवाडीत पाणी आहे असे नमूद (हातपंप, खाजगी विहीर).", en: "Page 6 notes water available at Lalwadi (handpump & private well)." } },
    { id: "navlewadi", place: { mr: "नवलेवाडी", en: "Navlewadi" }, households: 54, status: "partial", summary: { mr: "फेब्रुवारीपासून टंचाई. नवीन HDP लाईन झाली; अंतर्गत लाईन व नळ कनेक्शन बाकी.", en: "Shortage from Feb. New HDPE line laid; internal pipeline & tap connections missing." } },
    { id: "surkulwadi", place: { mr: "सुरकुलवाडी", en: "Surkulwadi" }, households: 51, status: "partial", summary: { mr: "मार्चपासून टंचाई; जुनी योजना विस्कळीत. नवीन HDP लाईन झाली; नळ कनेक्शन बाकी.", en: "Shortage from Mar; old scheme disrupted. New HDPE line laid; tap connections missing." } },
    { id: "moldara", place: { mr: "मोलदरा", en: "Moldara" }, households: 37, status: "partial", summary: { mr: "हातपंप चालू; नवीन HDP लाईन झाली, पण टाकी, अंतर्गत लाईन व नळ कनेक्शन बाकी.", en: "Handpump working; new HDPE line laid, but tank, internal line & taps missing." } },
    { id: "hadki-hadwala", place: { mr: "हाडकी हडवळा", en: "Hadki Hadwala" }, households: 26, status: "partial", summary: { mr: "नवीन HDP लाईन झाली, पण टाकी, अंतर्गत लाईन व नळ कनेक्शन बाकी.", en: "New HDPE line laid, but tank, internal line & taps missing." } },
    { id: "kanoba-mal", place: { mr: "कान्होबा माळ", en: "Kanoba Mal" }, households: 11, status: "partial", summary: { mr: "नवीन HDP लाईन झाली, पण टाकी, अंतर्गत लाईन व नळ कनेक्शन बाकी.", en: "New HDPE line laid, but tank, internal line & taps missing." } },
    { id: "malwasti", place: { mr: "माळवस्ती", en: "Malwasti" }, households: 8, status: "none", summary: { mr: "गावापासून >२ कि.मी. दूर; कोणतीही पाईपलाईन नाही. खाजगी सिंचन विहिरींवर अवलंबून.", en: ">2 km from village; no pipeline. Relies on private irrigation wells." } },
    { id: "bedki-wasti", place: { mr: "बेडकी वस्ती", en: "Bedki vasti" }, households: 7, status: "none", summary: { mr: "गावापासून >२ कि.मी. दूर; कोणतीही पाईपलाईन नाही. खाजगी सिंचन विहिरींवर अवलंबून.", en: ">2 km from village; no pipeline. Relies on private irrigation wells." } },
  ],
  acuteScarcityHamlets: [
    { place: { mr: "गुंडवस्ती", en: "Gundwasti" }, note: { mr: "पाण्याची पातळी खोल, पाणी नाही. टँकर प्रस्ताव तयार (पान ६).", en: "Water table fallen, no water. Tanker proposal prepared (page 6)." } },
    { place: { mr: "वडमाळ", en: "Wadmal" }, note: { mr: "पाण्याची पातळी खोल, पाणी नाही (पान ६).", en: "Water table fallen, no water (page 6)." } },
    { place: { mr: "उबाळेवस्ती", en: "Ubale vasti" }, note: { mr: "पाण्याची पातळी खोल, पाणी नाही (पान ६).", en: "Water table fallen, no water (page 6)." } },
  ],
  mahajalNote: {
    mr: "महाजल योजनेअंतर्गत विहीर व टाकीपर्यंत पाईपलाईन पूर्ण. तिसऱ्या हप्त्याची मागणी केली आहे; गावठाण, गुंडवस्ती व देशमुखवस्ती येथे लाईन टाकणे बाकी आहे (गाव पत्रक, पान ७).",
    en: "Under Mahajal scheme, pipeline to well & tank is done. Third instalment requested; laying lines at Gaothan, Gundwasti & Deshmukh vasti is pending (brief, page 7).",
  },
  cards: wt.waterStoryCards.map((c) => ({ ...c, image: waterMediaMap[c.id] ?? null })),
});

// tourism.json
writeJson("tourism.json", {
  updatedAt: "2026-12-31",
  outsideNote: wt.notes.outsideVillageNote,
  inNalavane: wt.tourism.inNalavane.map((e) => ({
    ...e,
    image:
      e.id === "khanderay"
        ? "/media/photos/khandoba-nalawane.jpg"
        : e.id === "temple-event"
          ? "/media/press/champashashthi-kirtan.jpg"
          : e.id === "water-story"
            ? "/media/video/jalyukta-tank.jpg"
            : null,
  })),
  nearbyJunnar: wt.tourism.nearbyJunnarRegion,
  junnarImages: [
    { src: "/media/photos/junnar-city.jpg", alt: { mr: "जुन्नर शहराचे हवाई दृश्य", en: "Aerial view of Junnar town" } },
    { src: "/media/photos/junnar-tehsil.png", alt: { mr: "पुणे जिल्ह्यातील जुन्नर तालुक्याचा नकाशा", en: "Map of Junnar taluka in Pune district" } },
  ],
  localFlora: [
    { title: { mr: "प्रसिद्ध फळे व बागायती", en: "Famous Fruits & Horticulture" }, body: { mr: "द्राक्षे, सीताफळ आणि आंबा ही जुन्नर-आळे फाटा पट्ट्यातील प्रमुख बागायती पिके आहेत.", en: "Grapes, custard apple (Sitaphal), and mangoes thrive across the Junnar–Ale Phata belt." } },
    { title: { mr: "स्थानिक वृक्षसंपदा", en: "Native Trees" }, body: { mr: "वड, पिंपळ, कडुलिंब, जांभूळ, साग, मोह, ऐन आणि धावडा हे वृक्ष परिसर व मंदिर सभोवती आढळतात.", en: "Banyan, Peepal, Neem, Jambhul, Teak, Mahua, Ain, and Dhawda surround village boundaries and temples." } },
    { title: { mr: "कारवी व पावसाळी रानफुले", en: "Karvi & Monsoon Wildflowers" }, body: { mr: "सह्याद्रीच्या पठारावर दर ८ वर्षांनी फुलणारी कारवी आणि पावसाळ्यात उमलणारी रानफुले पर्यटकांना आकर्षित करतात.", en: "Karvi (Strobilanthes callosa, blooming every 8 years) and ephemeral monsoon wildflowers carpet nearby plateaus." } },
  ],
});

// gallery.json
writeJson("gallery.json", {
  updatedAt: "2026-12-31",
  items: [
    ...ic.referencePhotosWikimedia.map((p) => ({
      id: p.id,
      category: "village-reference",
      src: `/media/photos/${path.basename(p.file)}`,
      width: p.width,
      height: p.height,
      title: p.caption,
      alt: p.alt,
      caption: p.note,
      credit: `${p.photographer} · ${p.licence}`,
      sourceUrl: p.sourceUrl,
    })),
    {
      id: ic.officeBoardsPhoto.id,
      category: "village-reference",
      src: "/media/photos/office-boards-sarpanch-gramsevak.jpeg",
      width: ic.officeBoardsPhoto.width,
      height: ic.officeBoardsPhoto.height,
      title: { mr: "ग्रामपंचायत ऐतिहासिक फलक", en: "Historical GP Office Boards" },
      alt: ic.officeBoardsPhoto.alt,
      caption: { mr: "स्थापना २४ मार्च १९५६. सरपंच फलक २०१० पर्यंत व ग्रामसेवक फलक ३० डिसेंबर २००५ पर्यंत.", en: "Established 24 March 1956. Sarpanch board to 2010 and Gram Sevak board to 30 December 2005." },
      credit: "Nalavane GP Office Photograph",
      sourceUrl: "",
    },
    ...ic.croppedPressPhotos.map((p) => {
      const fMap = {
        "press-photo-morshet": "/media/press/morshet-tank.jpg",
        "press-photo-palasthika": "/media/press/palasthika-tank.jpg",
        "press-photo-drip": "/media/press/drip-irrigation.jpg",
        "press-photo-champashashthi": "/media/press/champashashthi-kirtan.jpg",
      };
      const tMap = {
        "press-photo-morshet": { mr: "मोरशेत पाझर तलाव खोलीकरण", en: "Morshet Tank Deepening" },
        "press-photo-palasthika": { mr: "पळसठिका पाझर तलाव गाळ उपसा", en: "Palasthika Tank Desilting" },
        "press-photo-drip": { mr: "ठिबक सिंचन संच वाटप", en: "Drip Irrigation Distribution" },
        "press-photo-champashashthi": { mr: "चंपाषष्ठी कीर्तन कार्यक्रम", en: "Champashashthi Kirtan Programme" },
      };
      return {
        id: p.id,
        category: "press",
        src: fMap[p.id],
        width: p.width,
        height: p.height,
        title: tMap[p.id],
        alt: p.alt,
        caption: p.caption,
        credit: p.id.includes("morshet") || p.id.includes("palasthika") ? "Pudhari (28 Jun 2026)" : "Punyanagari (2026)",
        sourceUrl: "",
      };
    }),
    { id: "video-jalyukta-tank", category: "video", src: "/media/video/jalyukta-tank.jpg", width: 1920, height: 1080, title: { mr: "पावसाळी तलाव व हिरव्या टेकड्या", en: "Monsoon Tank & Green Hills" }, alt: { mr: "पावसाळी धुक्यातील तलाव आणि हिरव्या टेकड्या", en: "Misty monsoon percolation tank surrounded by green hills" }, caption: { mr: "जलयुक्त नळवणे चित्रपट (२०१७). श्रेय: ग्रामपंचायत नळवणे · SB Production Pvt. Ltd.", en: "Frame from Jalyukta Nalavane film (2017). Credit: Gram Panchayat Nalavane · SB Production Pvt. Ltd." }, credit: "SB Production Pvt. Ltd. (2017)", sourceUrl: "https://www.youtube.com/watch?v=x8NpiIChmvg" },
    { id: "video-jalyukta-planting", category: "video", src: "/media/video/jalyukta-planting.webp", width: 1280, height: 720, title: { mr: "शाळकरी मुलींचे वृक्षारोपण", en: "Schoolgirls Planting a Sapling" }, alt: { mr: "निळ्या गणवेशातील पाच विद्यार्थिनी रोप लावत आहेत", en: "Five schoolgirls in blue uniforms planting a sapling" }, caption: { mr: "जलयुक्त नळवणे चित्रपट (२०१७) थंबनेल.", en: "Jalyukta Nalavane film (2017) thumbnail." }, credit: "SB Production Pvt. Ltd. (2017)", sourceUrl: "https://www.youtube.com/watch?v=x8NpiIChmvg" },
    { id: "video-lokmat-stage", category: "video", src: "/media/video/lokmat-stage.webp", width: 1280, height: 720, title: { mr: "लोकमत सरपंच पुरस्कार मंच", en: "Lokmat Sarpanch Award Stage" }, alt: { mr: "लोकमत सरपंच पुरस्कार सोहळ्याचा मंच", en: "Lokmat Sarpanch award ceremony stage" }, caption: { mr: "लोकमत सरपंच ऑफ द इयर चित्रपट (१७ जानेवारी २०१८) थंबनेल.", en: "Thumbnail from Lokmat Sarpanch of the Year film (17 January 2018)." }, credit: "YouTube — Tushar Deshmukh (2018)", sourceUrl: "https://www.youtube.com/watch?v=ihWR7TjF5JQ" },
    { id: "video-lokmat-03", category: "video", src: "/media/video/lokmat-03.jpg", width: 1920, height: 1080, title: { mr: "प्रमाणपत्र प्रदान सोहळा", en: "Certificate Presentation" }, alt: { mr: "लोकमत सरपंच मंचावर प्रमाणपत्र प्रदान", en: "Certificate presentation on the Lokmat Sarpanch stage" }, caption: { mr: "लोकमत सरपंच ऑफ द इयर चित्रपट (१७ जानेवारी २०१८) दृश्य.", en: "Frame from Lokmat Sarpanch of the Year film (17 January 2018)." }, credit: "YouTube — Tushar Deshmukh (2018)", sourceUrl: "https://www.youtube.com/watch?v=ihWR7TjF5JQ" },
    { id: "video-lokmat-06", category: "video", src: "/media/video/lokmat-06.jpg", width: 1920, height: 1080, title: { mr: "सन्मान सोहळा (शाल व प्रमाणपत्र)", en: "Felicitation (Shawl & Certificate)" }, alt: { mr: "लोकमत सरपंच मंचावर शाल व प्रमाणपत्र सन्मान", en: "Felicitation with orange shawl and certificate on stage" }, caption: { mr: "लोकमत सरपंच ऑफ द इयर चित्रपट (१७ जानेवारी २०१८) दृश्य.", en: "Frame from Lokmat Sarpanch of the Year film (17 January 2018)." }, credit: "YouTube — Tushar Deshmukh (2018)", sourceUrl: "https://www.youtube.com/watch?v=ihWR7TjF5JQ" },
  ],
});
