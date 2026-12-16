import type { LocalText, Service, ServiceCharter } from "./types";

const text = (mr: string, en: string): LocalText => ({ mr, en });

const officer = text("ग्रामपंचायत अधिकारी", "Gram Panchayat officer");
const assistantBdo = text("सहायक गट विकास अधिकारी", "Assistant Block Development Officer");
const bdo = text("गट विकास अधिकारी", "Block Development Officer");
const fee20 = text("२० रुपये", "Rs 20");
const free = text("मोफत", "Free");
const office = text("ग्रामपंचायत कार्यालय", "Gram Panchayat office");
const days = (mr: string, en: string) => text(mr, en);

function charter(
  time: LocalText,
  firstAppeal: LocalText,
  secondAppeal: LocalText,
  fee: LocalText,
  where: LocalText,
  designated: LocalText = officer,
): ServiceCharter {
  return { time, officer: designated, firstAppeal, secondAppeal, fee, where };
}

const charterNote = text(
  "राज्य सेवा सनद — नळवणेच्या स्थानिक सुधारणा कार्यालयातून तपासाव्यात. ही रक्कम आणि मुदत महाराष्ट्र सेवा हक्क अधिनियम, २०१५ च्या ग्रामपंचायत सनदेतील सामान्य नोंद आहे. नळवणेने वेगळे शुल्क अधिसूचित केले आहे, असे येथे म्हटलेले नाही.",
  "State service charter — check with the Nalavane office for any local change. The time and fee are the usual Gram Panchayat charter row under the Maharashtra Right to Public Services Act, 2015. This page does not say that Nalavane has notified a different fee.",
);

export const SERVICE_CATALOG: Service[] = [
  {
    id: "birth-certificate",
    placeholder: false,
    showPortal: true,
    title: text("जन्म दाखला", "Birth certificate"),
    summary: text(
      "जन्म नोंदणी दाखल्यासाठी राज्य सेवा सनदेतील मुदत, शुल्क आणि अपील. अर्ज अधिकृत पोर्टलवरही करता येतो.",
      "Time, fee, and appeal for a birth registration certificate from the state service charter. You can also apply on the official portal.",
    ),
    eligibility: text(
      "पालक किंवा कायदेशीर पालक या गावाच्या क्षेत्रातील जन्माच्या नोंदीसाठी अर्ज करू शकतात. नेमकी पात्रता पोर्टलवरील अटींप्रमाणे आहे.",
      "A parent or legal guardian may apply to register a birth in this village area. Exact eligibility is the condition on the portal.",
    ),
    documents: [
      text("जन्माचा प्राथमिक पुरावा", "Primary proof of the birth"),
      text("अर्जदाराची ओळख", "Identity proof of the applicant"),
      text("पत्त्याचा पुरावा", "Address proof"),
    ],
    otherItems: [],
    keywords: ["जन्म दाखला", "birth certificate", "birth", "जन्म", "CRS"],
    updatedAt: "2026-12-16",
    charter: charter(days("७ दिवस", "7 days"), assistantBdo, bdo, fee20, office),
    notes: [
      charterNote,
      text(
        "जन्म आणि मृत्यू नोंद: आरबीडी दुरुस्ती २०२३ नुसार राष्ट्रीय वैधता, पासपोर्ट आणि आधारसाठी सिव्हिल रजिस्ट्रेशन सिस्टमवर नोंदणी लागते.",
        "Birth and death registration: under the RBD Amendment 2023, national validity, a passport, and Aadhaar need registration on the Civil Registration System.",
      ),
    ],
  },
  {
    id: "death-certificate",
    placeholder: false,
    showPortal: true,
    title: text("मृत्यू दाखला", "Death certificate"),
    summary: text(
      "मृत्यू नोंदणी दाखल्यासाठी राज्य सेवा सनदेतील मुदत, शुल्क आणि अपील.",
      "Time, fee, and appeal for a death registration certificate from the state service charter.",
    ),
    eligibility: text(
      "नातेवाईक किंवा घटना नोंदवणारी व्यक्ती अर्ज करू शकते. नेमकी पात्रता पोर्टलवरील अटींप्रमाणे आहे.",
      "A relative or the person reporting the event may apply. Exact eligibility follows the portal.",
    ),
    documents: [
      text("मृत्यूचा प्राथमिक पुरावा", "Primary proof of death"),
      text("अर्जदाराची ओळख", "Identity proof of the applicant"),
      text("पत्त्याचा पुरावा", "Address proof"),
    ],
    otherItems: [],
    keywords: ["मृत्यू दाखला", "death certificate", "death", "मृत्यू"],
    updatedAt: "2026-12-16",
    charter: charter(days("७ दिवस", "7 days"), assistantBdo, bdo, fee20, office),
    notes: [
      charterNote,
      text(
        "राष्ट्रीय वैधता, पासपोर्ट आणि आधारसाठी सिव्हिल रजिस्ट्रेशन सिस्टमवर नोंदणी लागते. वारस हक्कासाठी महसूल संहितेची वेगळी प्रक्रिया आहे; ती तहसीलदाराकडे आहे, ग्रामपंचायतीच्या या सनदेत नाही.",
        "National validity, a passport, and Aadhaar need Civil Registration System registration. Succession is a separate revenue process with the Talathi, not this Gram Panchayat charter row.",
      ),
    ],
  },
  {
    id: "marriage-registration",
    placeholder: false,
    showPortal: true,
    title: text("विवाह नोंदणी", "Marriage registration"),
    summary: text(
      "विवाह नोंदणी दाखल्यासाठी राज्य सेवा सनदेतील मुदत आणि शुल्क. वयाची स्वतंत्र स्थानिक अट येथे घातलेली नाही.",
      "Time and fee for a marriage registration certificate from the state service charter. No extra local age rule is added here.",
    ),
    eligibility: text(
      "विवाह नोंदवू इच्छिणारे पक्ष पोर्टलवरील अटींनुसार अर्ज करतात.",
      "The parties who want the marriage registered apply under the portal conditions.",
    ),
    documents: [
      text("दोन्ही जोडीदारांचे आधार आणि वयाचा पुरावा", "Aadhaar and age proof of both spouses"),
      text("लग्नपत्रिका आणि फोटो", "Wedding card and photograph"),
      text("३ साक्षीदारांची ओळख", "Identity proof of 3 witnesses"),
    ],
    otherItems: [],
    keywords: ["विवाह नोंदणी", "marriage certificate", "marriage registration", "marriage", "विवाह"],
    updatedAt: "2026-12-16",
    charter: charter(days("७ दिवस", "7 days"), assistantBdo, bdo, fee20, office),
    notes: [
      charterNote,
      text(
        "रहिवासी आणि तत्सम स्थानिक दाखल्यांसाठी साधारणतः आधार, जन्म दाखला किंवा पॅन, आणि नमुना ८ लागतो. नमुना ८ आणि महसूल नमुना ८-अ एकच नोंद नाही.",
        "Residence and similar local certificates commonly need Aadhaar, a birth certificate or PAN, and Namuna 8. Namuna 8 and revenue Namuna 8-A are not the same record.",
      ),
    ],
  },
  {
    id: "no-dues",
    placeholder: false,
    showPortal: false,
    title: text("थकबाकी नाही दाखला", "No-dues certificate"),
    summary: text(
      "राज्य सेवा सनदेतील थकबाकी नाही दाखला. स्थानिक नाव किंवा शुल्कात फरक असल्यास कार्यालय तपासा.",
      "The no-dues certificate in the state service charter. Check with the office if the local name or fee differs.",
    ),
    eligibility: text(
      "ग्रामपंचायतीकडे थकबाकी नसलेला धारक अर्ज करू शकतो. नेमकी पात्रता कार्यालयीन नोंदीप्रमाणे.",
      "A holder with no dues at the Gram Panchayat may apply. Exact eligibility follows the office record.",
    ),
    documents: [text("ओळख आणि मालमत्ता किंवा कर नोंद", "Identity and the property or tax record")],
    otherItems: [],
    keywords: ["थकबाकी", "no dues", "no-dues"],
    updatedAt: "2026-12-16",
    charter: charter(days("५ दिवस", "5 days"), assistantBdo, bdo, fee20, office),
    notes: [charterNote],
  },
  {
    id: "namuna-8",
    placeholder: false,
    showPortal: true,
    title: text("नमुना ८ उतारा", "Namuna 8 extract"),
    summary: text(
      "नमुना ८ हा गावठाणातील मालमत्ता कराचा ग्रामपंचायत उतारा आहे. महसूल नमुना ८-अ ही वेगळी नोंद आहे.",
      "Namuna 8 is the Gram Panchayat property-tax extract inside the village site. Revenue Namuna 8-A is a different record.",
    ),
    eligibility: text(
      "संबंधित मालमत्ता धारक किंवा त्याचा अधिकृत अर्जदार. नेमकी पात्रता पोर्टल किंवा कार्यालयावर.",
      "The property holder or an authorised applicant. Exact eligibility is on the portal or at the office.",
    ),
    documents: [
      text("ओळख", "Identity proof"),
      text("मालमत्ता ओळखण्यास पुरेशी माहिती", "Enough detail to identify the property"),
    ],
    otherItems: [],
    keywords: ["नमुना 8", "नमुना ८", "namuna 8", "namuna8", "property tax"],
    updatedAt: "2026-12-16",
    charter: charter(days("५ दिवस", "5 days"), assistantBdo, bdo, fee20, text("ग्रामपंचायत कार्यालय / आपले सरकार", "Gram Panchayat office / Aaple Sarkar")),
    notes: [
      charterNote,
      text(
        "नमुना ८ ही गावठाण मालमत्ता कराची ग्रामपंचायत नोंद आहे. स्वामित्व योजनेखाली ती जीआयएसशी जोडली जात आहे. गाव नमुना ८-अ ही महसूल जमीनधारणेची नोंद आहे. या दोन्ही नोंदी एकत्र करू नका.",
        "Namuna 8 is the Gram Panchayat property-tax record for the village site. Under Svamitva it is being linked to GIS. Village Namuna 8-A is the revenue landholding record. Do not treat them as the same document.",
      ),
    ],
  },
  {
    id: "niradhar",
    placeholder: false,
    showPortal: false,
    title: text("निराधार दाखला", "Niradhar certificate"),
    summary: text("निराधार दाखल्यासाठी राज्य सेवा सनदेतील मुदत. शुल्क सनदेत मोफत आहे.", "Time for a Niradhar certificate in the state charter. The charter fee is free."),
    eligibility: text(
      "सनदेतील निराधार व्यक्ती. स्थानिक पडताळणी कार्यालयात होते.",
      "A person who meets the charter definition. Local verification is at the office.",
    ),
    documents: [text("ओळख आणि रहिवासाचा आधार", "Identity and a basis for residence")],
    otherItems: [],
    keywords: ["निराधार", "niradhar"],
    updatedAt: "2026-12-16",
    charter: charter(days("२० दिवस", "20 days"), assistantBdo, bdo, free, office),
    notes: [charterNote],
  },
  {
    id: "bpl",
    placeholder: false,
    showPortal: false,
    title: text("दारिद्र्यरेषेखालील दाखला", "BPL certificate"),
    summary: text(
      "दारिद्र्यरेषेखालील दाखल्यासाठी राज्य सेवा सनद. पहिले अपील गट विकास अधिकारी आणि दुसरे उप मुख्य कार्यकारी अधिकारी (पंचायत).",
      "The below-poverty-line certificate in the state charter. First appeal is the Block Development Officer and second appeal is the Deputy Chief Executive Officer (Panchayat).",
    ),
    eligibility: text("सनदेतील पात्र कुटुंब. स्थानिक यादी कार्यालयातून तपासा.", "A household that meets the charter. Check the local list at the office."),
    documents: [text("ओळख आणि कुटुंब नोंद", "Identity and the household record")],
    otherItems: [],
    keywords: ["दारिद्र्य", "BPL", "bpl"],
    updatedAt: "2026-12-16",
    charter: charter(
      days("७ दिवस", "7 days"),
      bdo,
      text("उप मुख्य कार्यकारी अधिकारी (पंचायत)", "Deputy Chief Executive Officer (Panchayat)"),
      free,
      text("पंचायत समिती", "Panchayat Samiti"),
    ),
    notes: [charterNote],
  },
  {
    id: "local-certificates",
    placeholder: false,
    showPortal: false,
    title: text("स्थानिक दाखले", "Local certificates"),
    summary: text(
      "ग्रामपंचायतीकडून साधारणतः दिले जाणारे दाखले. शुल्क येथे दिलेले नाही.",
      "Certificates a Gram Panchayat commonly issues. No fee is stated here.",
    ),
    eligibility: text(
      "स्थानिक प्रथा आणि कागदपत्रे कार्यालयात तपासा. शुल्काची रक्कम जाणूनबुजून दिलेली नाही.",
      "Check local practice and papers at the office. A fee amount is deliberately not stated.",
    ),
    documents: [
      text("रहिवासी दाखल्यासाठी साधारणतः आधार, जन्म दाखला किंवा पॅन, आणि नमुना ८", "A residence certificate commonly needs Aadhaar, a birth certificate or PAN, and Namuna 8"),
    ],
    otherItems: [
      text("रहिवासी दाखला", "Residence certificate"),
      text("शौचालय दाखला", "Toilet certificate"),
      text("बेरोजगार दाखला", "Unemployment certificate"),
    ],
    keywords: ["रहिवासी", "शौचालय दाखला", "बेरोजगार", "residence certificate"],
    updatedAt: "2026-12-16",
    notes: [
      text(
        "या तीन दाखल्यांचे शुल्क या पानावर दिलेले नाही. रक्कम कार्यालयातून तपासा. ही राज्य सनदेतील जन्म, मृत्यू किंवा विवाह यादी नाही.",
        "Fees for these three certificates are not stated on this page. Ask the office. They are not the state-charter rows for birth, death, or marriage.",
      ),
    ],
  },
  {
    id: "schemes",
    placeholder: false,
    showPortal: false,
    title: text("शासकीय योजना", "Government schemes"),
    summary: text(
      "गाव प्रोफाइलशी संबंधित योजनांचे दुवे. लाभार्थी संख्या दिलेली नाही. अटी विभागीय पोर्टलवर पुन्हा तपासा.",
      "Links for schemes relevant to the village profile. No beneficiary counts. Recheck eligibility on the department portal.",
    ),
    otherItems: [],
    documents: [],
    eligibility: text(
      "पात्रता आणि रक्कम विभागीय पोर्टलवर पुन्हा तपासाव्यात. येथील रक्कम ग्रामपंचायतीच्या वितरणाचे आकडे नाहीत.",
      "Recheck eligibility and amounts on the department portal. Amounts here are not Gram Panchayat disbursement figures.",
    ),
    keywords: ["योजना", "PMAY", "लाडकी बहीण", "ladki bahin", "PM-KISAN", "नमो शेतकरी", "शबरी", "रमाई"],
    updatedAt: "2026-12-16",
    notes: [],
  },
  {
    id: "other",
    placeholder: true,
    showPortal: false,
    title: text("इतर सेवा", "Other services"),
    summary: text(
      "काही शासकीय सेवा तहसील किंवा इतर कार्यालयाकडे आहेत. ग्रामपंचायतीची स्थानिक यादी अद्याप पूर्ण नाही.",
      "Some state services sit with the Tahsil or another office. The Gram Panchayat's local list is not complete yet.",
    ),
    eligibility: text("", ""),
    documents: [],
    otherItems: [],
    keywords: ["इतर सेवा", "other services"],
    updatedAt: "2026-12-16",
  },
];

export const PORTAL_NOTES: LocalText[] = [
  text(
    "आपले सरकार हेल्पलाइन १८०० १२० ८०४० (२४ तास). हा ग्रामपंचायतीचा दूरध्वनी नाही. अर्जावर १८ अंकी बारकोड तपासणी असते.",
    "Aaple Sarkar helpline 1800 120 8040 (24x7). This is not the Gram Panchayat phone. Applications carry an 18-digit barcode check.",
  ),
  text(
    "उदाहरणे, ग्रामपंचायत सनद नाही: वय / राष्ट्रीयत्व / रहिवासी (तहसीलदार, १५ दिवस), जात प्रमाणपत्र (उपविभागीय अधिकारी, ४५ दिवस), शेतकरी / अल्पभूधारक / भूमिहीन (१५ दिवस), उत्पन्नाचा दाखला, राजपत्रातील नाव बदल (सुमारे १५ दिवस; शुल्क ५५९ रुपये, राखीव प्रवर्ग ३०९ रुपये).",
    "Examples, not the Gram Panchayat charter: age, nationality, or domicile (Tahsildar, 15 days), caste certificate (Sub-Divisional Officer, 45 days), farmer, small-holder, or landless (15 days), income certificate, gazette name change (about 15 days; fee Rs 559, reserved category Rs 309).",
  ),
  text(
    "महाभूलेख: ७/१२ आणि ८-अ मोफत पाहता येतात. डिजिटल स्वाक्षरीची प्रत १५ रुपये. महाराष्ट्र जमीन महसूल संहिता १९६६ कलम १४९: मृत्यूनंतर ३ महिन्यांत तलाठ्याला कळवा. आपले सरकारवर तहसीलदाराचा वारस दाखला अधिसूचित सेवा म्हणून नाही.",
    "Mahabhulekh: 7/12 and 8-A are free to view. A digitally signed copy is Rs 15. Maharashtra Land Revenue Code, 1966, section 149: inform the Talathi within 3 months of a death. Aaple Sarkar does not offer a Tahsildar legal-heir certificate as a notified service.",
  ),
];
