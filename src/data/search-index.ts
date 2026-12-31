import type { LocalizedText } from "@/i18n/config";
import {
  getFacilities,
  getNotices,
  getServices,
  getTourism,
  getWaterStory,
  getWorks,
} from "./loaders";

export interface CommandItem {
  id: string;
  href: string;
  group: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  keywords: string;
}

export function buildCommandIndex(): CommandItem[] {
  const items: CommandItem[] = [
    { id: "hub-seva", href: "/seva", group: { mr: "विभाग", en: "Hub" }, title: { mr: "नागरिक सेवा, सनद व योजना", en: "Citizen Services, Charter & Schemes" }, subtitle: { mr: "सर्व दाखले, शुल्क व शासकीय योजना", en: "Certificates, fees & schemes" }, keywords: "seva services charter sanad yojana schemes" },
    { id: "hub-karbhar", href: "/karbhar", group: { mr: "विभाग", en: "Hub" }, title: { mr: "कारभार व GR १.४ पारदर्शकता", en: "Governance & GR 1.4 Transparency" }, subtitle: { mr: "९ प्रकटीकरणे, १९५६ फलक, जमा-खर्च व RTI", en: "9 disclosures, 1956 boards, finance & RTI" }, keywords: "karbhar governance transparency gr 1.4 sarpanch gramsevak panchayat rti finance tax" },
    { id: "hub-jalyukta", href: "/jalyukta", group: { mr: "विभाग", en: "Hub" }, title: { mr: "पाण्याची कहाणी — जलयुक्त नळवणे", en: "Water Story — Jalyukta Nalavane" }, subtitle: { mr: "मोरशेत, पळसठिका, सुरकुलवाडी व वाडीनिहाय स्थिती", en: "Morshet, Palasthika, Surkulwadi & hamlet status" }, keywords: "pani water jalyukta morshet palasthika surkulwadi talav tank mahajal handpump" },
    { id: "hub-gaav", href: "/gaav", group: { mr: "विभाग", en: "Hub" }, title: { mr: "आमचे गाव, सुविधा व वारसा", en: "Our Village, Facilities & Heritage" }, subtitle: { mr: "जनगणना २०११, १८ वाड्या, खंडेराय मंदिर व गॅलरी", en: "Census 2011, 18 hamlets, temple & gallery" }, keywords: "gaav village census khandoba khanderaya shivneri tourism gallery photos" },
    { id: "hub-sampark", href: "/sampark", group: { mr: "विभाग", en: "Hub" }, title: { mr: "संपर्क व तक्रार निवारण", en: "Contact & Grievance" }, subtitle: { mr: "पत्ता, नकाशा, ११२/१०८/१९६२ हेल्पलाईन", en: "Address, map, 112/108/1962 helplines" }, keywords: "sampark contact takrar grievance phone address email map" },
    { id: "sec-boards", href: "/karbhar#panchayat", group: { mr: "इतिहास", en: "History" }, title: { mr: "सरपंच व ग्रामसेवक फलक (१९५६)", en: "Sarpanch & Gram Sevak Boards (1956)" }, subtitle: { mr: "ऐतिहासिक कार्यालयीन फलक", en: "Corrected historical office boards" }, keywords: "sarpanch gramsevak history board 1956 2010 2005" },
    { id: "sec-finance", href: "/karbhar#finance", group: { mr: "कारभार", en: "Governance" }, title: { mr: "जमा-खर्च, अनुदान व कर", en: "Receipts, Grants & Tax" }, subtitle: { mr: "घरपट्टी, पाणीपट्टी व GR १.१२ तरतूद", en: "House tax, water tax & GR 1.12 allocations" }, keywords: "tax gharpattti panipatti jama kharch budget anudan grant" },
    { id: "sec-notices", href: "/karbhar#notices", group: { mr: "सूचना", en: "Notices" }, title: { mr: "ग्रामसभा व सूचना", en: "Gram Sabha & Notices" }, subtitle: { mr: "अधिकृत सूचना व प्रादेशिक बातम्या", en: "Official notices & regional press" }, keywords: "gramsabha gram sabha suchna notice meeting" },
    { id: "sec-rti", href: "/karbhar#rti", group: { mr: "कारभार", en: "Governance" }, title: { mr: "माहिती अधिकार (RTI २००५)", en: "Right to Information (RTI 2005)" }, subtitle: { mr: "कलम ४(१)(ब) व PIO तपशील", en: "Sec 4(1)(b) & PIO details" }, keywords: "rti mahiti adhikar pio appeal" },
  ];

  for (const s of getServices().items) {
    items.push({
      id: `svc-${s.id}`,
      href: s.id === "schemes" ? "/seva?tab=schemes" : `/seva/${s.id}`,
      group: { mr: "नागरिक सेवा", en: "Service" },
      title: s.title,
      subtitle: s.summary,
      keywords: `${s.keywords.join(" ")} janm mrutyu vivah namuna namuna8 dakhla certificate bpl niradhar`,
    });
  }

  for (const w of getWorks().items) {
    items.push({
      id: `work-${w.id}`,
      href: `/karbhar/works/${w.id}`,
      group: { mr: "विकास काम", en: "Work" },
      title: w.title,
      subtitle: w.summary,
      keywords: "work kam road rasta tender nivida sai mandir shindevasti",
    });
  }

  for (const n of getNotices().regionalPress) {
    items.push({
      id: `press-${n.id}`,
      href: `/karbhar/notices/${n.id}`,
      group: { mr: "बातमी", en: "Press" },
      title: n.title,
      subtitle: n.summary,
      keywords: "news batmi drought dushkal felicitation satkar",
    });
  }

  for (const f of getFacilities().items) {
    items.push({
      id: `fac-${f.id}`,
      href: "/gaav#facilities",
      group: { mr: "सुविधा", en: "Facility" },
      title: f.name,
      subtitle: f.detail,
      keywords: `${f.category.mr} ${f.category.en ?? ""} school shala bank post office handpump`,
    });
  }

  for (const t of getTourism().inNalavane) {
    items.push({
      id: `tour-${t.id}`,
      href: `/gaav#heritage`,
      group: { mr: "वारसा", en: "Heritage" },
      title: t.title,
      subtitle: t.body,
      keywords: "khandoba khanderaya mandir temple champashashthi heritage paryatan",
    });
  }

  for (const tank of getWaterStory().tanks) {
    items.push({
      id: `tank-${tank.id}`,
      href: `/jalyukta#hydrograph`,
      group: { mr: "पाझर तलाव", en: "Tank" },
      title: tank.name,
      subtitle: tank.badge,
      keywords: `morshet palasthika surkulwadi pani water talav tank`,
    });
  }

  return items;
}
