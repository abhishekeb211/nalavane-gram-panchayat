import type { LocalText } from "./types";

export const GALLERY_PENDING: LocalText = {
  mr: "माहिती अद्ययावत करणे बाकी",
  en: "Information awaiting update.",
};

export const GALLERY_EMPTY_SOURCE: LocalText = {
  mr: "पुनर्वापर परवाना असलेला फोटो सापडला नाही.",
  en: "No photograph with a reuse licence was found.",
};

export type ExplainerId = "codes" | "post" | "service" | "farm" | "reach" | "notices";

export type GalleryPhotoCredit = {
  src: string;
  width: number;
  height: number;
  alt: LocalText;
  note: LocalText;
  photographer: string;
  photographerHref: string;
  licence: string;
  licenceHref: string;
  sourceLabel: LocalText;
  sourceHref: string;
};

export type ExplainerCredit = {
  note: LocalText;
  sourceLabel: LocalText;
  sourceHref: string;
};

export type GalleryCell = {
  id: string;
  caption: LocalText;
  photo: GalleryPhotoCredit | null;
  explainer: ExplainerId | null;
  explainerCredit: ExplainerCredit | null;
};

const graphic = (
  id: string,
  explainer: ExplainerId,
  caption: LocalText,
  credit: ExplainerCredit,
): GalleryCell => ({
  id,
  caption,
  photo: null,
  explainer,
  explainerCredit: credit,
});

export const GALLERY_CELLS: GalleryCell[] = [
  {
    id: "gramdaivat",
    caption: { mr: "खंडोबाची मूर्ती", en: "Idol of Khandoba" },
    photo: {
      src: "/images/khandoba-nalawane.jpg",
      width: 1280,
      height: 1024,
      alt: {
        mr: "खंडोबाची मूर्ती. छायाचित्रकाराने हे नळवणे असे वर्णन केले आहे. हे मंदिराच्या इमारतीचे छायाचित्र नाही.",
        en: "Idol of Khandoba. The photographer described this as Nalawane. This is not a photograph of the temple building.",
      },
      note: {
        mr: "खंडोबाची मूर्ती. छायाचित्रकाराने हे नळवणे (Nalawane) असे वर्णन केले आहे. गाव पान देवतेचे नाव श्री कुलस्वामी खंडेराय नोंदवते. हे मंदिराच्या इमारतीचे छायाचित्र नाही आणि डिसेंबर २०२६ च्या कार्यक्रमाचे छायाचित्र नाही.",
        en: "Idol of Khandoba, which the photographer called Nalawane. The village page names the deity Shri Kulsami Khanderay. This is not a photograph of the temple building or of the December 2026 programme.",
      },
      photographer: "Dr.sachin23",
      photographerHref: "https://commons.wikimedia.org/wiki/User:Dr.sachin23",
      licence: "CC BY-SA 3.0",
      licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceLabel: { mr: "विकिमीडिया कॉमन्स", en: "Wikimedia Commons" },
      sourceHref: "https://commons.wikimedia.org/wiki/File:Khandobanalawane.jpg",
    },
    explainer: null,
    explainerCredit: null,
  },
  {
    id: "junnar-town",
    caption: { mr: "तालुका शहर जुन्नर", en: "Taluka town, Junnar" },
    photo: {
      src: "/images/junnar-city.jpg",
      width: 1144,
      height: 856,
      alt: {
        mr: "जुन्नर शहराचे हवाई छायाचित्र. हे नळवणे गाव नाही.",
        en: "Aerial photograph of Junnar town. This is not the village of Nalavane.",
      },
      note: {
        mr: "जुन्नर शहराचे हवाई दृश्य. जनगणना २०११ नुसार जवळचे शहर जुन्नर आहे, १० कि.मी.पेक्षा दूर. गाव पानावर रस्त्याचे अंतर सुमारे ६१ कि.मी. आधीच दिले आहे. हे नळवणे किंवा आणे पठाराचे छायाचित्र नाही.",
        en: "Aerial view of Junnar town. Census 2011 names Junnar as the nearest town, more than 10 km away. The village page already states a road distance of about 61 km. This is not a photograph of Nalavane or the Ane plateau.",
      },
      photographer: "Elroy Serrao",
      photographerHref: "https://www.flickr.com/people/enygmatic/",
      licence: "CC BY-SA 2.0",
      licenceHref: "https://creativecommons.org/licenses/by-sa/2.0/",
      sourceLabel: { mr: "विकिमीडिया कॉमन्स", en: "Wikimedia Commons" },
      sourceHref: "https://commons.wikimedia.org/wiki/File:Junnar_city.jpg",
    },
    explainer: null,
    explainerCredit: null,
  },
  {
    id: "junnar-taluka",
    caption: { mr: "जुन्नर तालुका, पुणे जिल्हा", en: "Junnar taluka, Pune district" },
    photo: {
      src: "/images/junnar-tehsil.png",
      width: 1003,
      height: 1001,
      alt: {
        mr: "पुणे जिल्ह्याचा नकाशा. जुन्नर तालुका पिवळ्या रंगात. नळवणे या नकाशावर चिन्हांकित नाही.",
        en: "Map of Pune district with Junnar taluka in yellow. Nalavane is not marked.",
      },
      note: {
        mr: "२०१० चा नकाशा. जुन्नर तालुका पिवळा. लाल ठिपका नळवणे नाही. नळवणे चिन्हांकित नाही. ही आजची सर्वेक्षण केलेली हद्द नाही.",
        en: "A 2010 map. Junnar taluka is yellow. The red dot is not Nalavane. Nalavane is not marked. This is not a current surveyed boundary.",
      },
      photographer: "Suresh Andhale",
      photographerHref: "https://commons.wikimedia.org/wiki/User:Suresh.andhale",
      licence: "Public domain (PD-self)",
      licenceHref: "https://commons.wikimedia.org/wiki/Template:PD-self",
      sourceLabel: { mr: "विकिमीडिया कॉमन्स", en: "Wikimedia Commons" },
      sourceHref: "https://commons.wikimedia.org/wiki/File:Junnar_tehsil_in_Pune_district.png",
    },
    explainer: null,
    explainerCredit: null,
  },
  graphic("codes", "codes", { mr: "गाव कोड", en: "Village codes" }, {
    note: {
      mr: "मूळ आकृती, छायाचित्र नाही. ग्रामपंचायत एलजीडी १८५९७७, जनगणना गाव ५५५३९०, पिन ४१२४१०. हे आकडे गाव पानावर आधीच आहेत.",
      en: "Original graphic, not a photograph. Gram Panchayat LGD 185977, Census village 555390, PIN 412410. These figures are already on the village page.",
    },
    sourceLabel: { mr: "गाव पान", en: "Village page" },
    sourceHref: "/village#about",
  }),
  graphic("post-office", "post", { mr: "नळवणे शाखा टपाल", en: "Nalavane branch post office" }, {
    note: {
      mr: "मूळ आकृती, टपाल कार्यालयाचे छायाचित्र नाही. इंडिया पोस्ट नोंद: Nalavane B.O., पिन ४१२४१०, Belhe S.O. अंतर्गत.",
      en: "Original graphic, not a photograph of the post office. India Post record: Nalavane B.O., PIN 412410, under Belhe S.O.",
    },
    sourceLabel: { mr: "सुविधा यादी", en: "Facilities list" },
    sourceHref: "/village#facilities",
  }),
  graphic("service", "service", { mr: "जन्म दाखला कसा मिळवायचा", en: "How a birth certificate is requested" }, {
    note: {
      mr: "मूळ आकृती. राज्य सेवा सनदेतील सामान्य नोंद: ग्रामपंचायत कार्यालय, ७ दिवस, २० रुपये. नळवणेने वेगळे शुल्क अधिसूचित केले आहे, असे येथे म्हटलेले नाही.",
      en: "Original graphic. Usual state service-charter row: Gram Panchayat office, 7 days, Rs 20. This does not say that Nalavane has notified a different fee.",
    },
    sourceLabel: { mr: "जन्म दाखला सेवा", en: "Birth certificate service" },
    sourceHref: "/services/birth-certificate",
  }),
  graphic("soybean", "farm", { mr: "खरीप शेती", en: "Kharif farming" }, {
    note: {
      mr: "मूळ आकृती, शेताचे छायाचित्र नाही. गाव वर्णनातील नोंद: खरीप कोरडवाहू, मुख्य पीक सोयाबीन, कालवा सिंचन नाही.",
      en: "Original graphic, not a photograph of a field. Village character already on this site: rainfed kharif, main crop soybean, no canal irrigation.",
    },
    sourceLabel: { mr: "गावाची वैशिष्ट्ये", en: "Village character" },
    sourceHref: "/village#specialities",
  }),
  graphic("road", "reach", { mr: "कार्यालयापर्यंत पोच", en: "Reaching the office" }, {
    note: {
      mr: "मूळ आकृती, रस्त्याचे छायाचित्र नाही. भूगोल विभागातील नोंद: जुन्नर सुमारे ६१ कि.मी., पुणे सुमारे १०५ कि.मी., गावात सार्वजनिक बस.",
      en: "Original graphic, not a photograph of the road. Geography already on this site: about 61 km from Junnar, about 105 km from Pune, and a public bus in the village.",
    },
    sourceLabel: { mr: "भूगोल", en: "Geography" },
    sourceHref: "/village#geography",
  }),
  graphic("notices", "notices", { mr: "सूचना यादी म्हणजे काय", en: "What the notice list is" }, {
    note: {
      mr: "मूळ आकृती. सूचना म्हणजे कार्यालयाची दिनांकित नोंद. कार्यालय प्रसिद्ध करेपर्यंत यादी रिकामी राहते. हा ग्रामपंचायतीचा ठराव नाही.",
      en: "Original graphic. A notice is a dated note from the office. The list stays empty until the office publishes one. This is not a Gram Panchayat resolution.",
    },
    sourceLabel: { mr: "सूचना पान", en: "Notices page" },
    sourceHref: "/notices",
  }),
];
