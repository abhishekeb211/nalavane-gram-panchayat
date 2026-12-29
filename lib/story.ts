import type { LocalText } from "./types";

const text = (mr: string, en: string): LocalText => ({ mr, en });

/** Shown on every film and newspaper card. */
export const PRESS_NOTE = text(
  "ही बातमी किंवा व्हिडिओ नोंद आहे. हा ग्रामपंचायत ठराव नाही.",
  "This is a press or video record, not a Gram Panchayat resolution.",
);

export const OUTSIDE_NOTE = text(
  "हे ठिकाण नळवणे गावात नाही आणि नळवणे ग्रामपंचायत ते चालवत नाही.",
  "This place is not in Nalavane and is not run by Nalavane Gram Panchayat.",
);

export interface StoryCard {
  id: string;
  href: string;
  title: LocalText;
  body: LocalText;
  source: LocalText;
  date: string;
  terms: string[];
  embedUrl?: string;
  watchUrl?: string;
}

export interface StoryFrame {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: LocalText;
  caption: LocalText;
}

export interface TourismEntry {
  id: string;
  href: string;
  title: LocalText;
  body: LocalText;
  source: LocalText;
  date: string;
  note: LocalText;
  terms: string[];
  group: "village" | "junnar";
}

const FILM_JALYUKTA = "https://www.youtube.com/watch?v=x8NpiIChmvg";
const FILM_LOKMAT = "https://www.youtube.com/watch?v=ihWR7TjF5JQ";

export const STORY_CARDS: StoryCard[] = [
  {
    id: "film-jalyukta",
    href: "/village/story#film-jalyukta",
    title: text(
      "दुष्काळग्रस्त नळवणे ते जलयुक्त नळवणे",
      "Dushkalgrasta Nalawane te Jalyukta Nalawane",
    ),
    body: text(
      "अपलोड करणारे तुषार देशमुख. युट्यूबवर १२ ऑक्टोबर २०१७ रोजी टाकलेला चित्रपट. कालावधी १९:५७. शीर्षक दुष्काळग्रस्त गावापासून जलयुक्त गावापर्यंतची कहाणी सांगते. हा व्हिडिओ या संकेतस्थळावर ठेवलेला नाही. प्लेअर युट्यूबवरून उघडतो.",
      "Uploader: Tushar Deshmukh. The film was posted on YouTube on 12 October 2017. Length 19:57. The title tells a story from a drought-hit village to a jalyukta (water-sufficient) village. This site does not host the video file. The player loads from YouTube.",
    ),
    source: text("युट्यूब, तुषार देशमुख", "YouTube, Tushar Deshmukh"),
    date: "2017-10-12",
    terms: ["जलयुक्त", "jalyukta", "दुष्काळ", "drought", "नळवणे", "nalavane", "nalawane"],
    embedUrl: "https://www.youtube-nocookie.com/embed/x8NpiIChmvg",
    watchUrl: FILM_JALYUKTA,
  },
  {
    id: "film-lokmat",
    href: "/village/story#film-lokmat",
    title: text("लोकमत सरपंच ऑफ द इयर", "Lokmat Sarpanch of the Year"),
    body: text(
      "अपलोड करणारे तुषार देशमुख. युट्यूबवर १७ जानेवारी २०१८ रोजी टाकलेला चित्रपट. कालावधी १:०५. पहिला फ्रेम सभागृहाचा आहे, शीर्षक कार्ड नाही. दैनिक प्रभात, १९ सप्टेंबर २०२६, तुषार देशमुख यांना माजी सरपंच म्हणते. ती प्रादेशिक नोंद आहे आणि सद्य पदाधिकारी यादी नाही. हा चित्रपटही ती यादी नाही.",
      "Uploader: Tushar Deshmukh. The film was posted on YouTube on 17 January 2018. Length 1:05. The first frame is an auditorium, not a title card. Dainik Prabhat, 19 September 2026, names Tushar Deshmukh as a former Sarpanch. That is a regional record, not the current office-bearer list. This film is not that list either.",
    ),
    source: text("युट्यूब, तुषार देशमुख", "YouTube, Tushar Deshmukh"),
    date: "2018-01-17",
    terms: ["सरपंच", "sarpanch", "लोकमत", "lokmat", "तुषार", "tushar"],
    embedUrl: "https://www.youtube-nocookie.com/embed/ihWR7TjF5JQ",
    watchUrl: FILM_LOKMAT,
  },
  {
    id: "press-morshet",
    href: "/village/story#press-morshet",
    title: text("मोरशेत पाझर तलावाचे खोलीकरण", "Deepening of the Morshet percolation tank"),
    body: text(
      "पुढारीच्या पुणे ग्रामीण आवृत्तीत, २८ जून २०२६, पान ३, मथळा मोरशेत पाझर तलावाचे खोलीकरण. बातमी जुन्नर तालुक्यातील नळवणे येथील मोरशेत पाझर तलावाबद्दल आहे. बातमीच्या सुरुवातीला आणि चौकटीत खोलीकरण व सांडव्याची उंची वाढविल्याने सुमारे ९९ कोटी लिटर अतिरिक्त जलसाठा होणार असल्याचे म्हटले आहे. तलाव सुमारे साडेआठ एकर आहे, सरासरी सुमारे आठ फूट खोलीकरण करण्यात आले, आणि गळती असलेल्या सांडव्याची दुरुस्ती करून उंची दोन फूट वाढविण्यात आली. पुढच्या वाक्यात कामामुळे सुमारे सात कोटी लिटर, आणि सांडव्याची उंची वाढविल्याने आणखी सुमारे चार कोटी लिटर, असेही म्हटले आहे. या कामादरम्यान सुमारे ३,९०० हून अधिक माती व गाळ बाहेर काढण्यात आले.",
      "Pudhari, Pune Gramin edition, 28 June 2026, page 3, headline मोरशेत पाझर तलावाचे खोलीकरण. The report is about the Morshet percolation tank at Nalavane in Junnar taluka. The lead and the boxed line say deepening and raising the waste weir add about 99 crore litres. The tank is about 8.5 acres and was deepened by an average of about 8 feet. The leaking waste weir was repaired and raised by 2 feet. A later sentence says the work adds about 7 crore litres, and raising the waste weir adds about 4 crore litres more. It says more than about 3,900 of soil and silt was removed.",
    ),
    source: text("पुढारी, पुणे ग्रामीण, पान ३", "Pudhari, Pune Gramin, page 3"),
    date: "2026-06-28",
    terms: ["मोरशेत", "morshet", "पाझर", "जलयुक्त", "jalyukta", "९९", "99"],
  },
  {
    id: "press-palasthika",
    href: "/village/story#press-palasthika",
    title: text("पळसठिका तलावाची क्षमता वाढणार", "More capacity at the Palasthika tank"),
    body: text(
      "पुढारीच्या पुणे ग्रामीण आवृत्तीत, २८ जून २०२६, पान ३, मथळा पळसठिका तलावाची क्षमता वाढणार. बातमी जुन्नर तालुक्यातील नळवणे येथील पळसठिका पाझर तलावाबद्दल आहे. लोकसहभागातून सुमारे पाच फूट खोलीकरण, सुमारे २.२५ कोटी लिटर अतिरिक्त साठा, आणि सुमारे १,९०० ट्रक गाळ व माती, असे बातमीत म्हटले आहे. लुपिन फाउंडेशनच्या सीएसआर निधीचा उल्लेख आहे.",
      "Pudhari, Pune Gramin edition, 28 June 2026, page 3, headline पळसठिका तलावाची क्षमता वाढणार. The report is about the Palasthika percolation tank at Nalavane in Junnar taluka. It says about five feet of deepening through public participation, about 2.25 crore litres of additional storage, and about 1,900 trucks of silt and soil. It mentions Lupin Foundation CSR funds.",
    ),
    source: text("पुढारी, पुणे ग्रामीण, पान ३", "Pudhari, Pune Gramin, page 3"),
    date: "2026-06-28",
    terms: ["पळसठिका", "palasthika", "पाझर", "लुपिन", "lupin"],
  },
  {
    id: "press-drip",
    href: "/village/story#press-drip",
    title: text(
      "नळवणेतील शेतकऱ्यांना ठिबक सिंचन संचांचे वाटप",
      "Drip irrigation sets for farmers in Nalavane",
    ),
    body: text(
      "पुण्यनगरी, २१ नोव्हेंबर २०२६, पान २, पिंपरी चिंचवड आवृत्ती. मथळा नळवणेतील शेतकऱ्यांना ठिबक सिंचन संचांचे वाटप. बातमीनुसार लुपिन फाउंडेशनच्या माध्यमातून नळवणे (ता. जुन्नर) येथील ३३ शेतकऱ्यांना ठिबक व तुषार सिंचन संच वाटण्यात आले. त्याच बातमीत मोरशेत व पळसठिका पाझर तलावांमधून जलसाठा वाढवण्याची कामे म्हटली आहेत. ३३ हा त्या वर्तमानपत्राचा आकडा आहे, ग्रामपंचायतीची लाभार्थी यादी नाही. जाहिराती येथे दिल्या नाहीत. ठिबक सिंचन, शेततळे आणि जलसंधारण विभागीय पोर्टलवर शोधा.",
      "Punya Nagari, 21 November 2026, page 2, Pimpri Chinchwad edition. Headline: नळवणेतील शेतकऱ्यांना ठिबक सिंचन संचांचे वाटप. The paper says the Lupin Foundation distributed drip and sprinkler sets to 33 farmers in Nalavane (taluka Junnar). The same report mentions water-storage works through the Morshet and Palasthika percolation tanks. The figure 33 is that newspaper's count, not a Gram Panchayat beneficiary list. Advertisements on the clipping are not repeated here. Look up drip irrigation, farm ponds, and watershed works on the department portal.",
    ),
    source: text("पुण्यनगरी, पिंपरी चिंचवड, पान २", "Punya Nagari, Pimpri Chinchwad, page 2"),
    date: "2026-11-21",
    terms: ["ठिबक", "drip", "तुषार", "sprinkler", "मोरशेत", "morshet", "पळसठिका", "palasthika", "लुपिन", "lupin"],
  },
];

export const STORY_FRAMES: StoryFrame[] = [
  {
    id: "glimpse-tank",
    src: "/story/video-1/glimpse_02_149s.jpg",
    width: 1920,
    height: 1080,
    alt: text(
      "पावसाळी धुक्यात दगडी कडेचा तलाव, मध्ये झाडांचे छोटे बेट आणि मागे हिरव्या टेकड्या. पडद्यावर मजकूर: ग्रामपंचायत नळवणे SB Production Pvt. Ltd.",
      "A misty monsoon tank with a stone edge, a small island of trees, and green hills behind. On-screen text: ग्रामपंचायत नळवणे SB Production Pvt. Ltd.",
    ),
    caption: text(
      "चित्रपट दुष्काळग्रस्त नळवणे ते जलयुक्त नळवणे (तुषार देशमुख, १२ ऑक्टोबर २०१७) मधील फ्रेम. पडद्यावरील मजकूर ग्रामपंचायत नळवणे SB Production Pvt. Ltd. हे ग्रामपंचायतीचे अधिकृत छायाचित्र नाही.",
      "A frame from the film Dushkalgrasta Nalawane te Jalyukta Nalawane (Tushar Deshmukh, 12 October 2017). On-screen text reads ग्रामपंचायत नळवणे SB Production Pvt. Ltd. This is not an official Gram Panchayat photograph.",
    ),
  },
  {
    id: "glimpse-planting",
    src: "/story/video-1/planting.webp",
    width: 1280,
    height: 720,
    alt: text(
      "निळ्या चोकडी गणवेशातील पाच विद्यार्थीनी मातीत एक रोप लावत आहेत. पडद्यावर मजकूर: ग्रामपंचायत नळवणे SB Production Pvt. Ltd.",
      "Five students in blue check uniforms planting a sapling in the soil. On-screen text: ग्रामपंचायत नळवणे SB Production Pvt. Ltd.",
    ),
    caption: text(
      "निळ्या चोकडी गणवेशातील पाच विद्यार्थीनी मातीत एक रोप लावत आहेत. चित्रपट दुष्काळग्रस्त नळवणे ते जलयुक्त नळवणे (तुषार देशमुख, १२ ऑक्टोबर २०१७). पडद्यावर मजकूर: ग्रामपंचायत नळवणे SB Production Pvt. Ltd. हे ग्रामपंचायतीचे अधिकृत छायाचित्र नाही.",
      "Five students in blue check uniforms planting a sapling. A frame from the film Dushkalgrasta Nalawane te Jalyukta Nalawane (Tushar Deshmukh, 12 October 2017). On-screen text: ग्रामपंचायत नळवणे SB Production Pvt. Ltd. This is not an official Gram Panchayat photograph.",
    ),
  },
  {
    id: "glimpse-stage",
    src: "/story/video-2/glimpse_02_8s.jpg",
    width: 1280,
    height: 720,
    alt: text(
      "प्रेक्षागृहातून दिसणारा मंच. पाठीमागे लोकमत सरपंच असे फलक आणि मंचावर उभी असलेली माणसे.",
      "A stage seen from the seats, with a backdrop reading लोकमत सरपंच and a line of people on stage.",
    ),
    caption: text(
      "चित्रपट लोकमत सरपंच ऑफ द इयर (तुषार देशमुख, १७ जानेवारी २०१८) मधील फ्रेम. हे ग्रामपंचायतीचे अधिकृत छायाचित्र नाही.",
      "A frame from the film Lokmat Sarpanch of the Year (Tushar Deshmukh, 17 January 2018). This is not an official Gram Panchayat photograph.",
    ),
  },
  {
    id: "glimpse-certificate",
    src: "/story/video-2/glimpse_03_16s.jpg",
    width: 1280,
    height: 720,
    alt: text(
      "लोकमत सरपंच फलकासमोर मंचावर उभी माणसे. दोन जण प्रमाणपत्र देत-घेत आहेत.",
      "People on a stage in front of a लोकमत सरपंच backdrop. Two of them are exchanging a certificate.",
    ),
    caption: text(
      "चित्रपट लोकमत सरपंच ऑफ द इयर (तुषार देशमुख, १७ जानेवारी २०१८) मधील फ्रेम. हे ग्रामपंचायतीचे अधिकृत छायाचित्र नाही.",
      "A frame from the film Lokmat Sarpanch of the Year (Tushar Deshmukh, 17 January 2018). This is not an official Gram Panchayat photograph.",
    ),
  },
  {
    id: "glimpse-shawl",
    src: "/story/video-2/glimpse_06_40s.jpg",
    width: 1280,
    height: 720,
    alt: text(
      "त्याच मंचाचे जवळचे दृश्य. एक माणूस दुसऱ्याकडे केशरी वस्त्र धरतो. प्रमाणपत्र दिसते. फलक लोकमत सरपंच आहे.",
      "A closer view of the same stage. One person holds an orange cloth toward another, and a certificate is visible. The backdrop reads लोकमत सरपंच.",
    ),
    caption: text(
      "चित्रपट लोकमत सरपंच ऑफ द इयर (तुषार देशमुख, १७ जानेवारी २०१८) मधील फ्रेम. हे ग्रामपंचायतीचे अधिकृत छायाचित्र नाही.",
      "A frame from the film Lokmat Sarpanch of the Year (Tushar Deshmukh, 17 January 2018). This is not an official Gram Panchayat photograph.",
    ),
  },
];

export interface PressPhoto {
  id: string;
  cardId: string;
  src: string;
  width: number;
  height: number;
  alt: LocalText;
  caption: LocalText;
}

/** Photographs cropped from the newspaper page, without the advertisement columns. */
export const PRESS_PHOTOS: PressPhoto[] = [
  {
    id: "press-photo-morshet",
    cardId: "press-morshet",
    src: "/story/press/morshet.jpg",
    width: 938,
    height: 488,
    alt: text(
      "खोदलेला कोरडा तलाव. समोर दगडांचे ढीग, मातीचे रस्ते आणि दुरून एक पिवळे यंत्र. भोवती टेकड्या.",
      "An excavated dry tank bed, with piles of stone in front, dirt tracks, and a yellow machine in the distance. Hills surround the bed.",
    ),
    caption: text(
      "पुढारी, पुणे ग्रामीण, २८ जून २०२६, पान ३. छायाचित्राखालील ओळ: आणे पठारावरील मोरशेत पाझर तलावाचे खोलीकरणाचे सुरू असलेले काम. हे वर्तमानपत्राचे छायाचित्र आहे, ग्रामपंचायतीचे अधिकृत छायाचित्र नाही.",
      "Pudhari, Pune Gramin, 28 June 2026, page 3. The line under the photograph says the deepening of the Morshet percolation tank on the Ane plateau was under way. This is a newspaper photograph, not an official Gram Panchayat photograph.",
    ),
  },
  {
    id: "press-photo-palasthika",
    cardId: "press-palasthika",
    src: "/story/press/palasthika.jpg",
    width: 1267,
    height: 680,
    alt: text(
      "पिवळी जेसीबी यंत्र आणि अनेक ट्रक खोदलेल्या खड्ड्याजवळ. मागे कोरड्या टेकड्या.",
      "A yellow JCB machine and several trucks beside a dug pit, with dry hills behind.",
    ),
    caption: text(
      "पुढारी, पुणे ग्रामीण, २८ जून २०२६, पान ३. छायाचित्राखालील ओळ: पळसठिका पाझर तलावातील गाळ जेसीबी मशीनच्या साहाय्याने काढण्यात आला. छायाचित्र: सुरेश वाणी. हे वर्तमानपत्राचे छायाचित्र आहे, ग्रामपंचायतीचे अधिकृत छायाचित्र नाही.",
      "Pudhari, Pune Gramin, 28 June 2026, page 3. The line under the photograph says silt at the Palasthika percolation tank was removed with a JCB machine. Photograph credit on the clipping: सुरेश वाणी. This is a newspaper photograph, not an official Gram Panchayat photograph.",
    ),
  },
  {
    id: "press-photo-drip",
    cardId: "press-drip",
    src: "/story/press/drip.jpg",
    width: 730,
    height: 268,
    alt: text(
      "शेतात रांगेने ठेवलेले राखाडी नळ आणि त्यामागे उभी असलेली माणसे. मध्ये पांढरा फलक आहे. हिरव्या अक्षरात नळवणे ग्रामपंचायत आणि ठिबक सिंचन संच वाटप वाचता येते.",
      "Grey pipes laid in rows in a field, with people standing behind them. A white board in green lettering reads नळवणे ग्रामपंचायत and ठिबक सिंचन संच वाटप.",
    ),
    caption: text(
      "पुण्यनगरी, २१ नोव्हेंबर २०२६, पान २, या बातमीसोबतचे छायाचित्र. फलकावर नळवणे ग्रामपंचायत आणि ठिबक सिंचन संच वाटप वाचता येते. हे ग्रामपंचायतीचे अधिकृत छायाचित्र नाही आणि लाभार्थी यादी नाही. तपशील गाव पाणी कहाणीवरील ठिबक कार्डावर आहे.",
      "Photograph printed with the Punya Nagari report of 21 November 2026, page 2. The board reads नळवणे ग्रामपंचायत and ठिबक सिंचन संच वाटप. This is not an official Gram Panchayat photograph and not a beneficiary list. The report is on the drip card of the village water story.",
    ),
  },
];

/** Champashashthi clipping. Not part of PRESS_PHOTOS, so it stays off the works list and the Khandoba card. */
export const CHAMPASHASHTHI_PHOTO: PressPhoto = {
  id: "press-photo-champashashthi",
  cardId: "temple-event",
  src: "/story/press/champashashthi.jpg",
  width: 474,
  height: 468,
  alt: text(
    "पुण्यनगरीच्या कात्रणाचा मथळा नळवणेत चंपाषष्ठीच्या मुहूर्तावर धार्मिक कार्यक्रम. छायाचित्रात श्रीकांत महाराज दुरफे आळंदी देवाच्या वेशात. हे गावातील मूर्तीचे किंवा मंदिराच्या इमारतीचे छायाचित्र नाही.",
    "Punya Nagari clipping with the headline नळवणेत चंपाषष्ठीच्या मुहूर्तावर धार्मिक कार्यक्रम. The photograph shows Shrikant Maharaj Durfe dressed as the Alandi deity. This is not the village idol or the temple building.",
  ),
  caption: text(
    "हे चित्र कीर्तनासाठी असलेले श्रीकांत महाराज दुरफे यांचे आहे. पुण्यनगरी, १२ डिसेंबर २०२६, पान ३. हे वर्तमानपत्राचे छायाचित्र आहे. गावातील मूर्तीचे नाही आणि मंदिराच्या इमारतीचे नाही.",
    "The picture is Shrikant Maharaj Durfe for the kirtan, from Punya Nagari, 12 December 2026, page 3. It is a press photograph, not the village idol and not the temple building.",
  ),
};

export const TOURISM_ENTRIES: TourismEntry[] = [
  {
    id: "tourism-intro",
    href: "/tourism",
    group: "village",
    title: text("नळवणे येथील पर्यटन", "Tourism in Nalavane"),
    body: text(
      "पाहुण्याला गावात श्री कुलस्वामी खंडेराय मंदिर आणि पाणी कहाणी दिसते. जुन्नरमधील किल्ले, घाट आणि अष्टविनायक मंदिरे नळवणे गावात नाहीत.",
      "In the village a visitor can see the Shri Kulsami Khanderay temple and the water story. Forts, ghats, and Ashtavinayak temples in Junnar are not in Nalavane.",
    ),
    source: text("गाव पान आणि खालील नोंदी", "Village page and the records below"),
    date: "",
    note: text(
      "ही पाहुण्यांसाठीची माहिती आहे. ग्रामपंचायतीचा ठराव नाही.",
      "This is visitor information, not a Gram Panchayat resolution.",
    ),
    terms: ["पर्यटन", "tourism", "नळवणे", "nalavane", "जुन्नर", "junnar", "खंडेराय", "khanderay"],
  },
  {
    id: "khanderay",
    href: "/tourism#khanderay",
    group: "village",
    title: text("श्री कुलस्वामी खंडेराय मंदिर", "Shri Kulsami Khanderay temple"),
    body: text(
      "सोबतचे छायाचित्र खंडोबाची मूर्ती आहे. छायाचित्रकाराने ते नळवणे असे वर्णन केले आहे. गाव पान देवतेचे नाव श्री कुलस्वामी खंडेराय नोंदवते. हे मंदिराच्या इमारतीचे छायाचित्र नाही आणि डिसेंबर २०२६ च्या कार्यक्रमाचे छायाचित्र नाही. यात्रा चैत्र पौर्णिमेला असल्याची नोंद गाव पानावर आहे. इतिहास, ट्रस्ट पदाधिकारी आणि जुनी कागदपत्रे येथे प्रमाणित केलेली नाहीत. देवस्थान ट्रस्टकडून तपशील बाकी आहे. शिंदेवाडी परिसरातील साई मंदिर शेजारी गावाच्या नोंदीत आहे. ते येथे पर्यटन स्थळ म्हणून दिलेले नाही.",
      "The photograph beside this card is the idol of Khandoba, which the photographer called Nalawane. The village page names the deity Shri Kulsami Khanderay. It is not a photograph of the temple building or of the December 2026 programme. The village page records the yatra on Chaitra Purnima. History, trust office-bearers, and old records are not certified here. Detail from the temple trust is still pending. A Sai temple in the Shindewadi area is a neighbouring-village note. It is not listed here as a tourist site.",
    ),
    source: text("गाव पान, गावाची वैशिष्ट्ये", "Village page, village character"),
    date: "",
    note: text(
      "ही गाव पानावर आधीच असलेली नोंद आहे. ग्रामपंचायतीचा नवा ठराव नाही.",
      "This repeats a record already on the village page. It is not a new Gram Panchayat resolution.",
    ),
    terms: ["खंडेराय", "khanderay", "कुलस्वामी", "मंदिर", "temple", "यात्रा", "चैत्र"],
  },
  {
    id: "water-story",
    href: "/village/story",
    group: "village",
    title: text("पाणी कहाणी", "Water story"),
    body: text(
      "दोन चित्रपट जलयुक्त नळवणे आणि लोकमत सरपंच ऑफ द इयर सांगतात. पुढारी, २८ जून २०२६, मोरशेत आणि पळसठिका पाझर तलाव नोंदवते. पुण्यनगरी, २१ नोव्हेंबर २०२६, ठिबक संच नोंदवते. या नोंदी गाव कहाणी पानावर आहेत. पाहुण्यांसाठी नकाशा, वेळ किंवा शुल्क प्रसिद्ध केलेले नाही.",
      "Two films tell the jalyukta Nalavane story and the Lokmat Sarpanch of the Year event. Pudhari, 28 June 2026, reports the Morshet and Palasthika percolation tanks. Punya Nagari, 21 November 2026, reports drip sets. Those records are on the village story page. No visitor map, hours, or fee is published.",
    ),
    source: text("चित्रपट आणि वर्तमानपत्र नोंदी, गाव कहाणी पान", "Film and newspaper records, village story page"),
    date: "2026-06-28",
    note: PRESS_NOTE,
    terms: ["जलयुक्त", "jalyukta", "मोरशेत", "morshet", "पळसठिका", "palasthika", "ठिबक", "drip", "पर्यटन", "tourism"],
  },
  {
    id: "temple-event",
    href: "/tourism#temple-event",
    group: "village",
    title: text(
      "चंपाषष्ठीच्या मुहूर्तावर धार्मिक कार्यक्रम",
      "Religious programme at the Champashashthi muhurta",
    ),
    body: text(
      "पुण्यनगरी, १२ डिसेंबर २०२६, पान ३, मथळा नळवणेत चंपाषष्ठीच्या मुहूर्तावर धार्मिक कार्यक्रम. बातमी श्री कुलस्वामी खंडेराय मंदिर, नळवणे (ता. जुन्नर) येथील २० व्या वर्धापनदिनाबद्दल आहे. दिनांक मंगळवार, १५ डिसेंबर २०२६, चंपाषष्ठीचा मुहूर्त. बातमीत कीर्तन आणि इतर धार्मिक कार्यक्रम म्हटले आहेत. आमंत्रण किसन शिंदे यांच्या नावे आहे, जे बातमीत श्री कुलस्वामी खंडेराय देवस्थान ट्रस्टचे अध्यक्ष म्हणून छापले आहेत. ही सद्य पदाधिकारी यादी नाही. जाहिराती येथे दिल्या नाहीत.",
      "Punya Nagari, 12 December 2026, page 3, headline नळवणेत चंपाषष्ठीच्या मुहूर्तावर धार्मिक कार्यक्रम. The report is about the 20th anniversary at the Shri Kulsami Khanderay temple, Nalavane (taluka Junnar). It gives Tuesday, 15 December 2026, and the Champashashthi muhurta. It mentions a kirtan and other religious programmes. The invitation is attributed to Kisan Shinde, printed as chairman of the Shri Kulsami Khanderay Devasthan Trust. This is not the current office-bearer list. Advertisements on the clipping are not repeated here.",
    ),
    source: text("पुण्यनगरी, पिंपरी चिंचवड, पान ३", "Punya Nagari, Pimpri Chinchwad, page 3"),
    date: "2026-12-12",
    note: PRESS_NOTE,
    terms: ["खंडेराय", "khanderay", "चंपाषष्ठी", "मंदिर", "temple", "किसन", "देवस्थान"],
  },
  {
    id: "shivneri",
    href: "/tourism#shivneri",
    group: "junnar",
    title: text("शिवनेरी किल्ला", "Shivneri Fort"),
    body: text(
      "जुन्नर येथील शिवनेरी किल्ला छत्रपती शिवाजी महाराजांच्या जन्मस्थळासाठी ओळखला जातो. तिकीट, वेळ आणि रस्ता येथे दिलेला नाही. जुन्नर तालुक्यात हडसर आणि जिवधनसारखे आणखी किल्ले आहेत. तेही नळवणेत नाहीत.",
      "Shivneri Fort at Junnar is known as the birthplace of Chhatrapati Shivaji Maharaj. Tickets, hours, and the road are not stated here. Junnar taluka has other forts, including Hadsar and Jivdhan. Those are not in Nalavane either.",
    ),
    source: text("जुन्नर तालुक्यातील प्रसिद्ध किल्ला. ग्रामपंचायत नोंद नाही.", "A well-known fort in Junnar taluka. Not a Gram Panchayat record."),
    date: "",
    note: OUTSIDE_NOTE,
    terms: ["शिवनेरी", "shivneri", "किल्ला", "fort", "जुन्नर", "junnar", "हडसर", "जिवधन"],
  },
  {
    id: "naneghat",
    href: "/tourism#naneghat",
    group: "junnar",
    title: text("नाणेघाट", "Naneghat"),
    body: text(
      "नाणेघाट जुन्नरच्या डोंगरातील जुना घाटमाथा आहे. तिकीट, वेळ आणि रस्ता येथे दिलेला नाही.",
      "Naneghat is an old mountain pass in the Junnar hills. Tickets, hours, and the road are not stated here.",
    ),
    source: text("जुन्नर परिसरातील प्रसिद्ध घाट. ग्रामपंचायत नोंद नाही.", "A well-known pass in the Junnar area. Not a Gram Panchayat record."),
    date: "",
    note: OUTSIDE_NOTE,
    terms: ["नाणेघाट", "naneghat", "घाट", "ghat", "जुन्नर", "junnar"],
  },
  {
    id: "ane-ghat",
    href: "/tourism#ane-ghat",
    group: "junnar",
    title: text("आणे घाट", "Ane Ghat"),
    body: text(
      "गाव पान नळवणे आणे पठारावर असल्याचे सांगते. आणे घाट त्या पठाराच्या रस्त्यावरील घाट आहे. अंतर, वेळ आणि शुल्क येथे दिलेले नाही.",
      "The village page places Nalavane on the Ane plateau. Ane Ghat is the ghat on the road across that plateau. Distance, hours, and fees are not stated here.",
    ),
    source: text("गाव पानावरील आणे पठार, आणि जुन्नर परिसरातील घाट.", "The Ane plateau on the village page, and a ghat in the Junnar area."),
    date: "",
    note: OUTSIDE_NOTE,
    terms: ["आणे", "ane", "घाट", "ghat", "पठार", "plateau"],
  },
  {
    id: "lenyadri",
    href: "/tourism#lenyadri",
    group: "junnar",
    title: text("लेण्याद्री, श्री गिरिजत्मज", "Lenyadri, Shri Girijatmaj"),
    body: text(
      "लेण्याद्रीचे श्री गिरिजत्मज हे अष्टविनायकांपैकी एक मंदिर जुन्नर तालुक्यात आहे. तिकीट, वेळ आणि रस्ता येथे दिलेला नाही.",
      "Shri Girijatmaj at Lenyadri is one of the Ashtavinayak temples, in Junnar taluka. Tickets, hours, and the road are not stated here.",
    ),
    source: text("जुन्नर तालुक्यातील अष्टविनायक मंदिर. ग्रामपंचायत नोंद नाही.", "An Ashtavinayak temple in Junnar taluka. Not a Gram Panchayat record."),
    date: "",
    note: OUTSIDE_NOTE,
    terms: ["लेण्याद्री", "lenyadri", "अष्टविनायक", "ashtavinayak", "गिरिजत्मज", "girijatmaj", "गणपती"],
  },
  {
    id: "ozar",
    href: "/tourism#ozar",
    group: "junnar",
    title: text("ओझर, श्री विघ्नहर", "Ozar, Shri Vighnahar"),
    body: text(
      "ओझरचे श्री विघ्नहर हे अष्टविनायकांपैकी एक मंदिर जुन्नर तालुक्यात आहे. तिकीट, वेळ आणि रस्ता येथे दिलेला नाही.",
      "Shri Vighnahar at Ozar is one of the Ashtavinayak temples, in Junnar taluka. Tickets, hours, and the road are not stated here.",
    ),
    source: text("जुन्नर तालुक्यातील अष्टविनायक मंदिर. ग्रामपंचायत नोंद नाही.", "An Ashtavinayak temple in Junnar taluka. Not a Gram Panchayat record."),
    date: "",
    note: OUTSIDE_NOTE,
    terms: ["ओझर", "ozar", "अष्टविनायक", "ashtavinayak", "विघ्नहर", "vighnahar", "गणपती"],
  },
];
