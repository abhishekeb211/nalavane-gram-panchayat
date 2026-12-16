import type { LocalText } from "./types";

export const GALLERY_PENDING: LocalText = {
  mr: "माहिती अद्ययावत करणे बाकी",
  en: "Information awaiting update.",
};

export const GALLERY_EMPTY_SOURCE: LocalText = {
  mr: "पुनर्वापर परवाना असलेला फोटो सापडला नाही.",
  en: "No photograph with a reuse licence was found.",
};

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

export type GalleryCell = {
  id: string;
  caption: LocalText;
  photo: GalleryPhotoCredit | null;
};

const empty = (id: string, caption: LocalText): GalleryCell => ({ id, caption, photo: null });

export const GALLERY_CELLS: GalleryCell[] = [
  {
    id: "gramdaivat",
    caption: { mr: "ग्रामदैवत खंडोबा", en: "Village deity, Khandoba" },
    photo: {
      src: "/images/khandoba-nalawane.jpg",
      width: 1280,
      height: 1024,
      alt: {
        mr: "खंडोबा. छायाचित्रकाराच्या वर्णनानुसार नळवणे",
        en: "Khandoba, described by the photographer as Nalawane",
      },
      note: {
        mr: "छायाचित्रकाराने हे नळवणे (Nalawane) असे वर्णन केले आहे. हे गावाचे सर्वसाधारण छायाचित्र नाही आणि ग्रामपंचायत कार्यालयाचा फोटो नाही.",
        en: "The photographer described this as Nalawane. This is not a general photograph of the village and not a photograph of the Gram Panchayat office.",
      },
      photographer: "Dr.sachin23",
      photographerHref: "https://commons.wikimedia.org/wiki/User:Dr.sachin23",
      licence: "CC BY-SA 3.0",
      licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceLabel: { mr: "विकिमीडिया कॉमन्स", en: "Wikimedia Commons" },
      sourceHref: "https://commons.wikimedia.org/wiki/File:Khandobanalawane.jpg",
    },
  },
  empty("village", { mr: "गाव / आणे पठार", en: "Village / Aane plateau" }),
  empty("post-office", { mr: "नळवणे शाखा टपाल कार्यालय", en: "Nalavane branch post office" }),
  empty("school", { mr: "जिल्हा परिषद प्राथमिक शाळा", en: "Zilla Parishad primary school" }),
  empty("soybean", { mr: "सोयाबीन शेती", en: "Soybean farming" }),
  empty("road", { mr: "साई मंदिर ते शिंदेवस्ती रस्ता", en: "Sai temple to Shindewasti road" }),
];
