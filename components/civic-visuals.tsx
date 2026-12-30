import { localeHref } from "@/lib/site";
import type { Locale } from "@/lib/types";

const MONTHS_MR = ["जून", "जुलै", "ऑग", "सप्टें", "ऑक्टो", "नोव्हें", "डिसें", "जाने", "फेब्रु", "मार्च", "एप्रि", "मे"];
const MONTHS_EN = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"];

export function PercolationTankAtlas({
  locale,
  compact = false,
}: {
  locale: Locale;
  compact?: boolean;
}) {
  const en = locale === "en";
  const months = en ? MONTHS_EN : MONTHS_MR;
  const tanks = [
    {
      id: "morshet",
      name: en ? "Morshet Percolation Tank" : "मोरशेत पाझर तलाव",
      activeMonths: 12,
      badge: en ? "12 months water (30–40% left)" : "बाराही महिने पाणी (३०–४०% शिल्लक)",
      detail: en
        ? "Village brief: 100% leakage repaired; CCT trenches above tank (2018/19). Pudhari (28 Jun 2026): ~8.5 acres, ~8 ft deepening, waste weir raised 2 ft."
        : "गाव माहिती नोंद: १००% लिकेज काढले; वरील बाजूस २०१८/१९ मध्ये CCT चर. पुढारी (२८ जून २०२६): ~८.५ एकर, ~८ फूट खोलीकरण, सांडवा २ फूट उंच.",
      href: "/village/story#press-morshet",
    },
    {
      id: "palasthika",
      name: en ? "Palasthika Percolation Tank" : "पळसठिका पाझर तलाव",
      activeMonths: 10,
      badge: en ? "Holds water through March" : "मार्च अखेरपर्यंत पाणीसाठा",
      detail: en
        ? "Village brief: storage lasts through March. Pudhari (28 Jun 2026): ~5 ft deepening, ~1,900 trucks silt removed, ~2.25 crore L added."
        : "गाव माहिती नोंद: मार्च अखेरपर्यंत पाणीसाठा. पुढारी (२८ जून २०२६): ~५ फूट खोलीकरण, ~१,९०० ट्रक गाळ, ~२.२५ कोटी लिटर अतिरिक्त साठा.",
      href: "/village/story#press-palasthika",
    },
    {
      id: "surkulwadi",
      name: en ? "Surkulwadi Percolation Tank" : "सुरकुलवाडी पाझर तलाव",
      activeMonths: 10,
      badge: en ? "Holds water through March" : "मार्च अखेरपर्यंत पाणीसाठा",
      detail: en
        ? "Named in the supplied village brief alongside Morshet and Palasthika with water retention through the end of March."
        : "पुरवलेल्या गाव माहिती नोंदीत मोरशेत व पळसठिकासोबत तिसरा पाझर तलाव; मार्च अखेरपर्यंत पाणीसाठा टिकतो.",
      href: "/village/story#brief-tanks",
    },
  ];

  const structures = en
    ? [
        { value: "35", label: "Earthen bunds", sub: "Village brief" },
        { value: "17", label: "Cement & stone bunds", sub: "Village brief" },
        { value: "71", label: "Farm ponds", sub: "Page-5 form" },
        { value: "33", label: "Drip & sprinkler sets", sub: "Punya Nagari report" },
      ]
    : [
        { value: "३५", label: "मातीबंधारे", sub: "गाव माहिती नोंद" },
        { value: "१७", label: "सिमेंट व दगडी बंधारे", sub: "गाव माहिती नोंद" },
        { value: "७१", label: "शेततळी", sub: "पान ५ छायाचित्रित नमुना" },
        { value: "३३", label: "ठिबक व तुषार संच", sub: "पुण्यनगरी बातमी" },
      ];

  return (
    <div className={compact ? "atlas-box atlas-compact" : "atlas-box"}>
      <div className="atlas-header">
        <div>
          <p className="atlas-kicker">
            {en ? "Watershed & seasonal retention chart" : "पाणलोट व हंगामी पाणीसाठा तक्ता"}
          </p>
          <h3 className="atlas-title">
            {en ? "Three named percolation tanks (Monsoon → Summer)" : "तीन नोंदवलेले पाझर तलाव (पावसाळा → उन्हाळा)"}
          </h3>
        </div>
        <span className="atlas-legend-inline">
          <span className="legend-dot is-wet" aria-hidden="true" />
          {en ? "Water retained" : "पाणीसाठा कालावधी"}
          <span className="legend-dot is-dry" aria-hidden="true" />
          {en ? "Dry / receding" : "कोरडा / घटता काळ"}
        </span>
      </div>

      <ul className="tank-matrix">
        {tanks.map((tank) => (
          <li key={tank.id} className="tank-row">
            <div className="tank-row-top">
              <a className="tank-name" href={localeHref(locale, tank.href)}>
                {tank.name}
              </a>
              <span className="tank-badge">{tank.badge}</span>
            </div>
            <div
              className="month-track"
              role="img"
              aria-label={`${tank.name}: ${tank.badge}`}
            >
              {months.map((m, idx) => {
                const wet = idx < tank.activeMonths;
                return (
                  <span
                    key={m}
                    className={wet ? "month-cell is-wet" : "month-cell is-dry"}
                  >
                    <small>{m}</small>
                  </span>
                );
              })}
            </div>
            {!compact ? <p className="tank-detail">{tank.detail}</p> : null}
          </li>
        ))}
      </ul>

      <ul className="structure-pills" aria-label={en ? "Recorded water structures" : "नोंदवलेली जलसंधारण रचना"}>
        {structures.map((item) => (
          <li key={item.label} className="structure-pill">
            <strong>{item.value}</strong>
            <span>{item.label}</span>
            <small>{item.sub}</small>
          </li>
        ))}
      </ul>

      <p className="atlas-footnote">
        {en
          ? "Sources: Supplied village brief (गावाची संक्षिप्त माहिती – नळवणे) and Pudhari / Punya Nagari press reports (2026). Visual summary of those records, not a Gram Panchayat resolution."
          : "स्रोत: पुरवलेली गाव माहिती (गावाची संक्षिप्त माहिती – नळवणे) आणि पुढारी / पुण्यनगरी बातम्या (२०२६). हा त्या नोंदींचा दृश्य आराखडा आहे, ग्रामपंचायत ठराव नाही."}
      </p>
    </div>
  );
}

export function LandUseAtlas({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const segments = [
    {
      id: "sown",
      pct: 62.4,
      ha: en ? "1,291.34 ha" : "१,२९१.३४ हे.",
      pctText: en ? "62.4%" : "६२.४%",
      label: en ? "Net sown farmland" : "निव्वळ पेरणी क्षेत्र",
      tone: "tone-emerald",
    },
    {
      id: "forest",
      pct: 24.1,
      ha: en ? "497.94 ha" : "४९७.९४ हे.",
      pctText: en ? "24.1%" : "२४.१%",
      label: en ? "Forest (Junnar division)" : "वन क्षेत्र (जुन्नर वनविभाग)",
      tone: "tone-pine",
    },
    {
      id: "nonagri",
      pct: 13.2,
      ha: en ? "272.66 ha" : "२७२.६६ हे.",
      pctText: en ? "13.2%" : "१३.२%",
      label: en ? "Non-agricultural use" : "बिगरशेती वापर",
      tone: "tone-lake",
    },
    {
      id: "waste",
      pct: 0.3,
      ha: en ? "6.06 ha" : "६.०६ हे.",
      pctText: en ? "0.3%" : "०.३%",
      label: en ? "Culturable waste" : "लागवडीयोग्य पडीक",
      tone: "tone-amber",
    },
  ];

  return (
    <div className="atlas-box">
      <div className="atlas-header">
        <div>
          <p className="atlas-kicker">
            {en ? "Census 2011 · Land distribution" : "जनगणना २०११ · जमीन वापर विभागणी"}
          </p>
          <h3 className="atlas-title">
            {en ? "Total geographical area: 2,068 ha (20.68 km²)" : "एकूण भौगोलिक क्षेत्र: २,०६८ हेक्टर (२०.६८ चौ.कि.मी.)"}
          </h3>
        </div>
      </div>

      <div
        className="stacked-terrain-bar"
        role="img"
        aria-label={
          en
            ? "Land use out of 2,068 hectares: Net sown 62.4%, Forest 24.1%, Non-agricultural 13.2%, Culturable waste 0.3%."
            : "२,०६८ हेक्टरपैकी जमीन वापर: निव्वळ पेरणी ६२.४%, वन २४.१%, बिगरशेती १३.२%, लागवडीयोग्य पडीक ०.३%."
        }
      >
        {segments.map((seg) => (
          <span
            key={seg.id}
            className={`terrain-seg ${seg.tone}`}
            style={{ width: `${Math.max(seg.pct, 1.4)}%` }}
            title={`${seg.label}: ${seg.ha} (${seg.pctText})`}
          />
        ))}
      </div>

      <ul className="terrain-legend">
        {segments.map((seg) => (
          <li key={seg.id} className="terrain-card">
            <span className={`terrain-swatch ${seg.tone}`} aria-hidden="true" />
            <div className="terrain-card-body">
              <div className="terrain-card-nums">
                <strong>{seg.pctText}</strong>
                <span>{seg.ha}</span>
              </div>
              <p>{seg.label}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DemographicsAtlas({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const sexRatioRows = [
    {
      label: en ? "Nalavane (907 F / 848 M)" : "नळवणे (९०७ महिला / ८४८ पुरुष)",
      val: 1070,
      text: en ? "1,070" : "१,०७०",
      primary: true,
    },
    {
      label: en ? "Junnar Taluka average" : "जुन्नर तालुका सरासरी",
      val: 975,
      text: en ? "975" : "९७५",
      primary: false,
    },
    {
      label: en ? "Pune District average" : "पुणे जिल्हा सरासरी",
      val: 933,
      text: en ? "933" : "९३३",
      primary: false,
    },
  ];

  const meters = [
    {
      label: en ? "Literacy (age 7+)" : "साक्षरता (७+ वयोगट)",
      pct: 76.77,
      value: en ? "76.77%" : "७६.७७%",
      sub: en ? "Male 88.46% · Female 65.97%" : "पुरुष ८८.४६% · महिला ६५.९७%",
      tone: "tone-emerald",
    },
    {
      label: en ? "Working population" : "कार्यरत लोकसंख्या",
      pct: 56.5,
      value: en ? "56.5% (991)" : "५६.५% (९९१)",
      sub: en ? "Mainly farming & livestock" : "प्रामुख्याने शेती व पशुधन",
      tone: "tone-lake",
    },
    {
      label: en ? "Scheduled Tribe (ST)" : "अनुसूचित जमाती (ST)",
      pct: 22.85,
      value: en ? "22.85% (401)" : "२२.८५% (४०१)",
      sub: en ? "199 male · 202 female" : "पुरुष १९९ · महिला २०२",
      tone: "tone-pine",
    },
    {
      label: en ? "Scheduled Caste (SC)" : "अनुसूचित जाती (SC)",
      pct: 7.01,
      value: en ? "7.01% (123)" : "७.०१% (१२३)",
      sub: en ? "57 male · 66 female" : "पुरुष ५७ · महिला ६६",
      tone: "tone-amber",
    },
  ];

  return (
    <div className="atlas-grid-two">
      <div className="atlas-box">
        <p className="atlas-kicker">
          {en ? "Census 2011 · Gender benchmark" : "जनगणना २०११ · लिंग गुणोत्तर तुलना"}
        </p>
        <h3 className="atlas-title">
          {en ? "Women per 1,000 men" : "प्रति १,००० पुरुषांमागे महिला"}
        </h3>
        <ul className="bar-list">
          {sexRatioRows.map((row) => (
            <li key={row.label} className="bar-item">
              <div className="bar-label-row">
                <span>{row.label}</span>
                <strong>{row.text}</strong>
              </div>
              <div className="bar-track">
                <span
                  className={row.primary ? "bar-fill tone-emerald" : "bar-fill tone-muted"}
                  style={{ width: `${Math.round((row.val / 1150) * 100)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
        <p className="atlas-footnote">
          {en
            ? "1,755 residents · 426 households · 184 children (0–6 yrs)."
            : "एकूण लोकसंख्या १,७५५ · ४२६ कुटुंबे · ०–६ वयोगट १८४ बालके."}
        </p>
      </div>

      <div className="atlas-box">
        <p className="atlas-kicker">
          {en ? "Census 2011 · Literacy & social profile" : "जनगणना २०११ · साक्षरता व सामाजिक रचना"}
        </p>
        <h3 className="atlas-title">
          {en ? "Key population shares" : "लोकसंख्येतील प्रमुख प्रमाण"}
        </h3>
        <ul className="bar-list">
          {meters.map((m) => (
            <li key={m.label} className="bar-item">
              <div className="bar-label-row">
                <span>{m.label}</span>
                <strong>{m.value}</strong>
              </div>
              <div className="bar-track">
                <span
                  className={`bar-fill ${m.tone}`}
                  style={{ width: `${Math.max(m.pct, 4)}%` }}
                />
              </div>
              <small className="bar-sub">{m.sub}</small>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function HamletSettlementChart({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const clusters = [
    { name: en ? "Gaothan (Main village)" : "गावठाण", count: 183, label: en ? "183" : "१८३" },
    { name: en ? "Navlewadi (3 km)" : "नवलेवाडी (३ कि.मी.)", count: 54, label: en ? "54" : "५४" },
    { name: en ? "Surkulwadi (4 km)" : "सुरकुलवाडी (४ कि.मी.)", count: 51, label: en ? "51" : "५१" },
    { name: en ? "Moldara" : "मोलदरा", count: 37, label: en ? "37" : "३७" },
    { name: en ? "Lalwadi – Nimdara" : "लालवाडी – निमदरा", count: 31, label: en ? "31" : "३१" },
    { name: en ? "Hadki Hadwala" : "हाडकी हडवळा", count: 26, label: en ? "26" : "२६" },
    { name: en ? "Kanoba Mal" : "कान्होबा माळ", count: 11, label: en ? "11" : "११" },
    { name: en ? "Malwasti" : "माळवस्ती", count: 8, label: en ? "8" : "०८" },
    { name: en ? "Bedki vasti" : "बेडकी वस्ती", count: 7, label: en ? "7" : "०७" },
  ];

  const allHamlets = en
    ? [
        "Gaothan", "Navlewadi", "Surkulwadi", "Nimdara vasti", "Morshet vasti", "Lalwadi",
        "Paisawasti", "Painwasti", "Wadmal Wakhari vasti", "Tukaiwasti", "Deshmukh vasti",
        "Hadki Hadwala vasti", "Bedki vasti", "Malwasti", "Kanoba Mal vasti", "Moldara vasti",
        "Jamdadivasti", "Gundwasti",
      ]
    : [
        "गावठाण", "नवलेवाडी", "सुरकुलवाडी", "निमदरावस्ती", "मोरशेतवस्ती", "लालवाडी",
        "पैसावस्ती", "पाईनवस्ती", "वडमाळ वाखारीवस्ती", "तुकाईवस्ती", "देशमुखवस्ती",
        "हाडकी हाडवळावस्ती", "बेडकीवस्ती", "माळवस्ती", "कान्होबा माळवस्ती", "मोलदरावस्ती",
        "जमदडीवस्ती", "गुंडवस्ती",
      ];

  return (
    <div className="atlas-box">
      <div className="atlas-header">
        <div>
          <p className="atlas-kicker">
            {en ? "Supplied village brief · Settlement distribution" : "पुरवलेली गाव माहिती · वाडीनिहाय कुटुंब विभागणी"}
          </p>
          <h3 className="atlas-title">
            {en ? "Baseline 408 households across 9 clusters & 18 named wadis/vastis" : "पायाभूत ४०८ कुटुंबे (९ गट) आणि १८ नोंदवलेल्या वाड्या-वस्त्या"}
          </h3>
        </div>
        <span className="radar-scale-pill">
          {en ? "APL 327 · BPL 81" : "APL ३२७ · BPL ८१"}
        </span>
      </div>

      <ul className="hamlet-bars">
        {clusters.map((item) => (
          <li key={item.name} className="hamlet-bar-row">
            <span className="hamlet-bar-name">{item.name}</span>
            <div className="bar-track">
              <span
                className="bar-fill tone-emerald"
                style={{ width: `${Math.max(Math.round((item.count / 183) * 100), 5)}%` }}
              />
            </div>
            <strong className="hamlet-bar-val">{item.label}</strong>
          </li>
        ))}
      </ul>

      <div className="handpump-strip" role="group" aria-label={en ? "Handpump status in brief" : "गाव माहितीतील हातपंप स्थिती"}>
        <div className="handpump-copy">
          <strong>{en ? "Handpumps in brief: 11 total" : "नोंदीतील हातपंप: एकूण ११"}</strong>
          <span>
            {en
              ? "4 working (Gaothan, Navlewadi, Moldara, Deshmukh vasti) · 7 closed due to fallen water table"
              : "४ चालू (गावठाण, नवलेवाडी, मोलदरा, देशमुखवस्ती) · ७ पाण्याची पातळी खोल गेल्याने बंद"}
          </span>
        </div>
        <div className="handpump-dots" aria-hidden="true">
          {Array.from({ length: 11 }).map((_, idx) => (
            <span
              key={idx}
              className={idx < 4 ? "pump-dot is-on" : "pump-dot is-off"}
              title={idx < 4 ? "Working" : "Closed"}
            />
          ))}
        </div>
      </div>

      <div className="hamlet-chip-cloud">
        {allHamlets.map((name, index) => (
          <span key={name} className="hamlet-pill">
            <small>{en ? index + 1 : String(index + 1).replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)] ?? d)}</small>
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

export function LeadershipCenturyStrip({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const eras = en
    ? [
        { span: "1915–1962", label: "Shri. Ravji Damaji Shinde", pct: 49 },
        { span: "1962–1972", label: "Deshmukh · Navale", pct: 11 },
        { span: "1972–1988", label: "3 Shinde terms", pct: 17 },
        { span: "1988–2005", label: "Admin & 3 terms", pct: 18 },
        { span: "2005–2010+", label: "Navale · Raykar", pct: 12 },
      ]
    : [
        { span: "१९१५–१९६२", label: "श्री. रावजी दामाजी शिंदे", pct: 49 },
        { span: "१९६२–१९७२", label: "देशमुख · नवले", pct: 11 },
        { span: "१९७२–१९८८", label: "शिंदे (३ कार्यकाळ)", pct: 17 },
        { span: "१९८८–२००५", label: "प्रशासक व ३ कार्यकाळ", pct: 18 },
        { span: "२००५–२०१०+", label: "नवले · रायकर", pct: 12 },
      ];

  return (
    <div className="atlas-box century-box">
      <div className="atlas-header">
        <div>
          <p className="atlas-kicker">
            {en ? "Archival board span · 1915 to 2010" : "ऐतिहासिक फलक कालखंड · १९१५ ते २०१०"}
          </p>
          <h4 className="atlas-title">
            {en
              ? "12 painted Sarpanch entries (from 1915) & 19 Gram Sevak entries (1966–2004)"
              : "सरपंच फलकावरील १२ नोंदी (१९१५ पासून) आणि ग्रामसेवक फलकावरील १९ नोंदी (१९६६–२००४)"}
          </h4>
        </div>
      </div>
      <ol className="century-track">
        {eras.map((era) => (
          <li key={era.span} className="century-seg" style={{ flexGrow: era.pct }}>
            <strong>{era.span}</strong>
            <span>{era.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function SamruddhaRubricChart({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const pillars = [
    { mr: "जल समृद्ध, स्वच्छ व हरित गाव", en: "Water-rich, clean & green village", marks: 22.5, textMr: "२२.५" },
    { mr: "उपजीविका विकास व सामाजिक न्याय", en: "Livelihood & social justice", marks: 20, textMr: "२०" },
    { mr: "सुशासन (अ.क्र. १.४ वेबसाईट = १ गुण)", en: "Good governance (Item 1.4 Website = 1 mark)", marks: 15.5, textMr: "१५.५" },
    { mr: "संस्था सक्षमीकरण", en: "Institution strengthening", marks: 15, textMr: "१५" },
    { mr: "सक्षम पंचायत", en: "Capable panchayat", marks: 10.5, textMr: "१०.५" },
    { mr: "रोजगार व आजीविका", en: "Employment & livelihood", marks: 6, textMr: "६" },
    { mr: "लोकसहभाग व श्रमदान", en: "Public participation", marks: 5.5, textMr: "५.५" },
    { mr: "नाविन्यपूर्ण उपक्रम", en: "Innovative initiatives", marks: 5, textMr: "५" },
  ];

  return (
    <div className="atlas-box rubric-box">
      <div className="atlas-header">
        <div>
          <p className="atlas-kicker">
            {en ? "GR 11 Oct 2026 · Published 100-mark campaign rubric" : "शासन निर्णय ११ ऑक्टोबर २०२६ · १०० गुणांचा अधिकृत आराखडा"}
          </p>
          <h3 className="atlas-title">
            {en ? "Campaign evaluation pillars (Not a village score)" : "अभियानाचे मूल्यमापन घटक (हे गावाला मिळालेले गुण नाहीत)"}
          </h3>
        </div>
        <span className="radar-scale-pill">
          {en ? "Total: 100 marks" : "एकूण: १०० गुण"}
        </span>
      </div>
      <ul className="bar-list">
        {pillars.map((p) => (
          <li key={p.en} className="bar-item">
            <div className="bar-label-row">
              <span>{en ? p.en : p.mr}</span>
              <strong>{en ? `${p.marks}` : p.textMr}</strong>
            </div>
            <div className="bar-track">
              <span
                className="bar-fill tone-lake"
                style={{ width: `${Math.round((p.marks / 25) * 100)}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BriefWorksLedger({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const items = en
    ? [
        { val: "6", label: "MGNREGA wells completed", note: "2014–2015 (in brief)" },
        { val: "2", label: "MGNREGA wells sanctioned", note: "2015–2016 (in brief)" },
        { val: "7", label: "Earthen nala-bund deepenings", note: "Completed (in brief)" },
        { val: "13 + 1", label: "Proposed nala bunds", note: "13 earthen + 1 cement (in brief)" },
      ]
    : [
        { val: "६", label: "मग्रारोहयो विहिरी पूर्ण", note: "२०१४–२०१५ (गाव माहितीत)" },
        { val: "२", label: "मग्रारोहयो विहिरी मंजूर", note: "२०१५–२०१६ (गाव माहितीत)" },
        { val: "७", label: "मातीनाला बांध खोलीकरण पूर्ण", note: "पाणलोट नोंद (गाव माहितीत)" },
        { val: "१३ + १", label: "प्रस्तावित नाला बांध", note: "१३ माती + १ सिमेंट (गाव माहितीत)" },
      ];

  return (
    <ul className="structure-pills" aria-label={en ? "Counts named in the village brief" : "गाव माहितीतील कामांचे आकडे"}>
      {items.map((item) => (
        <li key={item.label} className="structure-pill">
          <strong>{item.val}</strong>
          <span>{item.label}</span>
          <small>{item.note}</small>
        </li>
      ))}
    </ul>
  );
}
