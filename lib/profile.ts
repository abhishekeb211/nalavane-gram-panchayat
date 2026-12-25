import type { LocalText } from "./types";

const text = (mr: string, en: string): LocalText => ({ mr, en });

export interface Fact {
  label: LocalText;
  value: LocalText;
  source: LocalText;
}

export interface ProfileBlock {
  id: string;
  href: string;
  title: LocalText;
  body: LocalText;
}

export interface PaintedTerm {
  n: number;
  name: LocalText;
  from: string | null;
  to: string | null;
  note?: LocalText;
}

export const VERIFY = text("कार्यालय पडताळणी बाकी", "Office verification pending");
export const PENDING = text("माहिती अद्ययावत करणे बाकी", "Information awaiting update");

export const OFFICE_ADDRESS = text(
  "ग्रामपंचायत कार्यालय, नळवणे, ता. जुन्नर, जि. पुणे - ४१२४१०, महाराष्ट्र",
  "Gram Panchayat office, Nalavane, Taluka Junnar, District Pune - 412410, Maharashtra",
);

export const OFFICE_EMAIL = "gpnalavane660@gmail.com";
export const OFFICE_EMAIL_NOTE = text(
  "लेटरहेडवरील नोंद, कार्यालय पुष्टी बाकी.",
  "Recorded on a letterhead. Office confirmation is still pending.",
);

export const STD_NOTE = text(
  "एसटीडी ०२० हा दूरसंचार वर्तुळाचा क्षेत्र संकेत आहे. तो कार्यालयीन दूरध्वनी क्रमांक नाही.",
  "STD 020 is the telecom-circle area code. It is not an office phone number.",
);

export const PROFILE_BLOCKS: ProfileBlock[] = [
  {
    id: "about",
    href: "/village#about",
    title: text("गावाची माहिती", "About the village"),
    body: text(
      "नळवणे (Nalawane / Nalavane) हे एकखंडी ग्रामपंचायतीचे एकमेव महसुली गाव आहे. गाव एलजीडी / जनगणना २०११ कोड ५५५३९०. ग्रामपंचायत नाव नळवणे, एलजीडी १८५९७७ (अद्यतन २१ ऑक्टोबर २०२६ पर्यंत). तालुका / ब्लॉक जुन्नर, एलजीडी ४१८७ / ०४१८७. समर्थ पंचायत ब्लॉक कोड ४८७२. जिल्हा पुणे (५२१), राज्य महाराष्ट्र (२७). पंचायत राज: नळवणे ग्रामपंचायत, जुन्नर पंचायत समिती, पुणे जिल्हा परिषद. प्राथमिक पिन ४१२४१० (Nalavane B.O., Belhe S.O. अंतर्गत). स्रोत: इंडिया पोस्ट निर्देशिका, निवडणूक आयोगाची २०२६ मसुदा यादी, महाराष्ट्र राजपत्र. काही एलजीडी संग्रहक ४१२४०९ दाखवतात; हे संकेतस्थळ ४१२४१० वापरते. विधानसभा १९५ जुन्नर (ईसीआय मसुदा यादी २०२६). गाव पोर्टलवरील आमदार नोंद: शरददादा भीमाजी सोनवणे (अपक्ष, २०२४ पासून). कार्यालय पडताळणी बाकी. लोकसभा शिरूर. गाव-माहिती पोर्टलवरील खासदार: डॉ. अमोल रामसिंग कोळ्हे (राष्ट्रवादी काँग्रेस शरदचंद्र पवार गट, २०२४ पासून). कार्यालय पडताळणी बाकी. एसटीडी ०२० हा क्षेत्र संकेत आहे, कार्यालयीन फोन नाही.",
      "Nalavane (also spelled Nalawane) is a single-village Gram Panchayat and its only revenue village. Village LGD / Census 2011 code 555390. Gram Panchayat name Nalavane, LGD 185977 (updated through 21 October 2026). Taluka / block Junnar, LGD 4187 / 04187. Samarth Panchayat block code 4872. District Pune (521), state Maharashtra (27). Panchayat Raj: Nalavane GP, Junnar Panchayat Samiti, Pune Zilla Parishad. Primary PIN 412410 (Nalavane B.O. under Belhe S.O.). Sources: India Post directory, ECI draft roll 2026, Maharashtra gazette. Some LGD aggregators show 412409; this site uses 412410. Assembly 195 Junnar (ECI draft roll 2026). MLA noted on village portals: Sharadadada Bhimaji Sonawane (Independent, from 2024). Office verification pending. Lok Sabha: Shirur. MP on village-data portals: Dr Amol Ramsing Kolhe (NCP-SP, from 2024). Office verification pending. STD 020 is an area code, not an office phone.",
    ),
  },
  {
    id: "geography",
    href: "/village#geography",
    title: text("भूगोल", "Geography"),
    body: text(
      "ग्रामपंचायत कार्यालय, नळवणे यासाठी डेटा अहवालातील स्थान १९.१९२६ उत्तर, ७४.१९५४ पूर्व, आणे पठार, पूर्व जुन्नर. ओपनस्ट्रीटमॅपवर स्वतंत्र सर्वेक्षण केलेला कार्यालय पिन नाही, त्यामुळे हे प्रसिद्ध निर्देशांक वापरले आहेत. रस्त्याचे अंतर जुन्नरपासून सुमारे ६१ कि.मी. / सुमारे १.७ तास, पुण्यापासून सुमारे १०५ कि.मी. / सुमारे ३ तास. जवळचे रेल्वे स्थानक विळद (VL). हवाई अंतराने जवळचे विमानतळ शिर्डी, सुमारे ४५.८ कि.मी. सर्वऋतू रस्ता आहे. एक मुख्य जिल्हा रस्ता आणि एक जिल्हा रस्ता गावातून जातात. राष्ट्रीय महामार्ग ५ ते १० कि.मी.च्या आत. गावात सार्वजनिक बस आहे. खाजगी बस १० कि.मी.पलीकडे.",
      "The location used for ग्रामपंचायत कार्यालय, नळवणे is the data-report coordinate 19.1926 N, 74.1954 E, on the Ane plateau in eastern Junnar. OpenStreetMap has no separate surveyed office pin, so this published coordinate is what the site uses. Road distance is about 61 km / about 1.7 hours from Junnar and about 105 km / about 3 hours from Pune. Nearest rail: Vilad (VL). Nearest airport by air: Shirdi, about 45.8 km. The road is all-weather. A major district road and a district road pass through. A national highway is within 5–10 km. A public bus serves the village. A private bus is beyond 10 km.",
    ),
  },
  {
    id: "land",
    href: "/village#land",
    title: text("जमीन वापर, जनगणना २०११", "Land use, Census 2011"),
    body: text(
      "एकूण भौगोलिक क्षेत्र २,०६८ हेक्टर (२०.६८ चौ.कि.मी.). निव्वळ पेरणी १,२९१.३४ हेक्टर (६२.४%). एका जनगणना-निर्देशिका पोर्टलवर सिंचित १,०७८.७९ हेक्टर आणि कोरडवाहू २१२.५५ हेक्टर, विहिरी / कूपनलिका २१० हेक्टर, इतर स्रोत २.५५ हेक्टर, कालवा आणि तलाव ०. ही सिंचन फाळणी महसूल नोंदीशिवाय निश्चित केलेली नाही. वन ४९७.९४ हेक्टर (२४.१%), जुन्नर वनविभाग कार्ययोजनेत नोंद. बिगरशेती २७२.६६ हेक्टर (१३.२%). लागवडीयोग्य पडीक ६.०६ हेक्टर (०.३%). कायम चराई, पडीक आणि पडीत त्या तक्त्यात ० हेक्टर.",
      "Total geographical area 2,068 ha (20.68 km²). Net sown 1,291.34 ha (62.4%). A census-directory portal also lists irrigated 1,078.79 ha and unirrigated 212.55 ha, wells and tubewells 210 ha, other sources 2.55 ha, and canal and tank 0. That irrigation split still needs confirmation from the revenue record. Forest 497.94 ha (24.1%), listed in the Junnar forest division working plan. Non-agricultural 272.66 ha (13.2%). Culturable waste 6.06 ha (0.3%). Permanent pasture, fallow, and barren are 0 ha in that census table.",
    ),
  },
  {
    id: "people",
    href: "/village#people",
    title: text("लोकसंख्या, जनगणना २०११", "Population, Census 2011"),
    body: text(
      "अधिकृत आकडा जनगणना २०११ चा आहे. लोकसंख्या १,७५५ (पुरुष ८४८, महिला ९०७). जुन्नर तालुक्यातील १७८ वस्ती असलेल्या गावांत ६७ वा क्रमांक. लिंग गुणोत्तर १,०७० (तालुका ९७५, जिल्हा ९३३). कुटुंबे ४२६. सरासरी कुटुंब ४.१. घनता सुमारे ८५ प्रति चौ.कि.मी. तालुका / जिल्हा सरासरी कुटुंब आकार ४.७ असा उल्लेख आहे. ० ते ६ वर्षे १८४ (पुरुष ९४, महिला ९०). अनुसूचित जाती १२३ (७.०१%): पुरुष ५७, महिला ६६. अनुसूचित जमाती ४०१ (२२.८५%): पुरुष १९९, महिला २०२. साक्षरता ७+ : १,२०६ (७६.७७%). पुरुष ६६७ (८८.४६%), महिला ५३९ (६५.९७%). तफावत २२.४९ गुण. तालुका साक्षरता ८३.४%, जिल्हा ८०.९%. निरक्षर ५४९ (पुरुष १८१, महिला ३६८). कामगार ९९१ (५६.५%), प्रामुख्याने शेती आणि पशुधन. २०२६ चे आकडे जनगणना नाहीत, फक्त अंदाज: सुमारे २,०२० (अधिक १५.१%, Voice of Village, महाराष्ट्र आरजीआय) आणि सुमारे २,०१९ (अधिक १५.०%, Maps of India). कुटुंबे सुमारे ४९० ते ५२४. पुढील जनगणनेचे गाव आकडे अद्याप प्रसिद्ध नाहीत.",
      "The official figure is Census 2011. Population 1,755 (848 male, 907 female). Rank 67 of 178 inhabited villages in Junnar taluka. Sex ratio 1,070 (taluka 975, district 933). Households 426. Average household 4.1. Density about 85 per km². Taluka and district average household size is cited as 4.7. Children aged 0–6: 184 (94 male, 90 female). Scheduled Caste 123 (7.01%): 57 male, 66 female. Scheduled Tribe 401 (22.85%): 199 male, 202 female. Literacy age 7+: 1,206 (76.77%). Male 667 (88.46%), female 539 (65.97%). Gap 22.49 points. Taluka literacy 83.4%, district 80.9%. Illiterate 549 (181 male, 368 female). Workers 991 (56.5%), mainly farming and livestock. The 2026 numbers are model estimates, not a census: about 2,020 (+15.1%, Voice of Village, Maharashtra RGI) and about 2,019 (+15.0%, Maps of India). Households about 490 to 524. The next census village figures are not published yet.",
    ),
  },
  {
    id: "specialities",
    href: "/village#specialities",
    title: text("गावाची वैशिष्ट्ये", "Village character"),
    body: text(
      "आणे पठार दुष्काळी भागात गणले जाते. खरीप कोरडवाहू. मुख्य पीक सोयाबीन. दुग्ध आणि पशुधन महत्त्वाचे. नळवणे–पेमदराच्या झुडपी आणि वन भागातील करवंद स्थानिक बाजारात विकले जाते. कालवा किंवा तलाव सिंचन नाही. शेतकऱ्यांनी कुकडी प्रकल्पाचे पाणी वळवण्याची मागणी केली आहे. सप्टेंबर २०२६: सुमारे २ ते २.५ महिने पाऊस नव्हता, सोयाबीन करपले, चाराटंचाई (दैनिक प्रभात, १९ सप्टेंबर २०२६). टंचाईच्या काळात टँकरचा उल्लेख आहे. एका जमीन आदेशात “CR 16 solar agriculture Nalavane” असा प्रशासनिक उल्लेख आहे. तो पूर्ण झालेला ग्रामपंचायत प्रकल्प म्हणून दाखवलेला नाही. ग्रामदैवत श्री कुलस्वामी खंडेराय मंदिर, यात्रा चैत्र पौर्णिमेला. शिंदेवाडी परिसरात साई मंदिर. इतिहास, ट्रस्ट पदाधिकारी आणि जुनी कागदपत्रे ऑनलाइन सापडली नाहीत. देवस्थान ट्रस्टकडून प्रमाणित तपशील बाकी.",
      "The Ane plateau is described as drought-prone. Kharif is rainfed. The main crop is soybean. Dairy and livestock are important. Karvand from the Nalavane–Pemdara scrub and forest is sold in local markets. There is no canal or tank irrigation. Farmers have asked for Kukadi project water to be reallocated. September 2026: about 2 to 2.5 months without rain, soybean scorched, fodder shortage (Dainik Prabhat, 19 September 2026). Water tankers are reported in shortage periods. A land order mentions “CR 16 solar agriculture Nalavane” only as an administrative reference, not as a completed Gram Panchayat project. Village deity: Shri Kulsami Khanderay temple, yatra on Chaitra Purnima. A Sai temple is in the Shindewadi area. History, trust office-bearers, and old records were not found online. Certified detail from the temple trust is pending.",
    ),
  },
  {
    id: "water",
    href: "/village#water",
    title: text("पाणी आणि स्वच्छता", "Water and sanitation"),
    body: text(
      "जनगणना २०११ मध्ये प्रक्रिया केलेले नळाचे पाणी उपलब्ध म्हणून नोंदले आहे. जल जीवन मिशनची घरगुती नळ जोडणी टक्केवारी आणि स्वच्छ भारत शौचालयांची गाव आकडेवारी सार्वजनिक शोधात सापडली नाही. पुरवलेल्या गाव माहितीतील सद्य पाणी स्थिती खाली स्वतंत्र नोंद म्हणून आहे. दुष्काळातील टँकर ही बातमीची नोंद आहे, योजना आकडा नाही. कार्यालय पडताळणी बाकी.",
      "Census 2011 recorded treated tap water as available. The Jal Jeevan Mission household tap percentage and Swachh Bharat toilet counts for the village were not found. The current water status from the supplied village brief is in a separate note below. Tankers during drought are a news note, not a scheme statistic. Office verification is pending.",
    ),
  },
  {
    id: "directory",
    href: "/village#directory",
    title: text("जनगणना निर्देशिका आणि नकाशा नोंद", "Census directory and map record"),
    body: text(
      "या ओळी स्रोताच्या नोंदी आहेत, ग्रामपंचायतीचा ठराव नाही. जनगणना २०११, जिल्हा जनगणना हस्तपुस्तिका, पुणे, मालिका-२८, भाग XII-अ, गाव निर्देशिका, सामुदायिक विकास खंड जुन्नर (जनगणना कोड ०२३८), गाव Nalawane, एमडीडीएस कोड ५५५३९०. त्या यादीतील २००१ चा स्थान कोड २५०००१०३०२५९००. गावाबाहेरच्या सुविधेसाठी हस्तपुस्तिकेचा अंतर कोड: a म्हणजे ५ कि.मी.च्या आत, b म्हणजे ५ ते १० कि.मी., c म्हणजे १० कि.मी.पेक्षा जास्त. उच्च माध्यमिक शाळा: b. कला, विज्ञान व वाणिज्य पदवी महाविद्यालय: b. तंत्रनिकेतन: b. अभियांत्रिकी महाविद्यालय, वैद्यकीय महाविद्यालय आणि व्यवस्थापन संस्था: c. पिण्याचे पाणी होय: नळ (तो स्तंभ प्रक्रिया केलेले किंवा न केलेले दोन्ही धरतो), विहीर, हातपंप, आणि तलाव, तळे किंवा सरोवर. नाही: कूपनलिका किंवा बोअरवेल, झरा, आणि नदी किंवा कालवा. या पानावरील जमीन-वापर तक्त्यात विहिरी आणि कूपनलिका मिळून २१० हेक्टर सिंचन आधीच दिले आहे; ती फाळणी या पिण्याच्या-पाण्याच्या ओळीपेक्षा वेगळी आहे. बिगरशासकीय वैद्यकीय मोजणी: एमबीबीएस वैद्य ०, इतर पदवीचे वैद्य १, औषध दुकान ०. संपर्क: उपटपाल कार्यालय होय; टपाल कार्यालय आणि टपाल-तार कार्यालय c; पिन ४१२४१०; लँडलाइन, सार्वजनिक दूरध्वनी केंद्र आणि भ्रमणध्वनी कव्हरेज होय. स्नानासह सामुदायिक शौचालय: नाही. स्नानाशिवाय सामुदायिक शौचालय: नाही. ग्रामीण स्वच्छता साहित्य दुकान: नाही. सामुदायिक बायोगॅस किंवा कचरा पुनर्वापर: नाही. सुविधा यादीतील इंडिया पोस्ट नळवणे शाखा टपाल कार्यालय बेल्हे उपकार्यालयाखाली दाखवते. ती टपाल नावे आणि जनगणनेची नावे येथे एकत्र केलेली नाहीत. या पानावर आधी दिलेल्या सुविधा सोडून, निर्देशिकेत होय असलेल्या आणखी नोंदी: स्वयंसहायता गट, सार्वजनिक वितरण दुकान, आठवडी हाट, आशा, वर्तमानपत्र पुरवठा, विधानसभा मतदान केंद्र, जन्म व मृत्यू नोंदणी कार्यालय, आणि घरगुती, शेती, व्यापारी व सर्व वापरासाठी वीज. त्या तक्त्यांत c (१० कि.मी.पेक्षा जास्त) असलेल्या आणखी नोंदी: नियमित बाजार, कृषी पणन संस्था, सामुदायिक केंद्र, क्रीडांगण, क्रीडा मंडळ, सार्वजनिक वाचनालय, वाचन कक्ष, आणि चित्रपट किंवा व्हिडिओ हॉल. ओपनस्ट्रीटमॅप नोड ८९०९७२८४५४, आवृत्ती दिनांक २१ नोव्हेंबर २०२६, ही गाव-स्थान नोंद आहे, कार्यालय सर्वेक्षण नाही: नाव Nalawane, मराठी टॅग नाळवणे, पिन ४१२४१०, १९.१९३२८१७ उत्तर, ७४.१९५२७२२ पूर्व. नोड data.gov.in पिन निर्देशिका उद्धृत करतो. परवाना: ओपन डेटाबेस लायसन्स. हे संकेतस्थळ नळवणे / Nalavane हे स्पेलिंग ठेवते.",
      "These are the source records, not a Gram Panchayat resolution. Census of India 2011, District Census Handbook, Pune, Series-28, Part XII-A, Village Directory, C.D. block Junnar (census code 0238), village Nalawane, MDDS code 555390. The 2001 census location code in that list is 25000103025900. For a facility outside the village, the handbook distance code is: a under 5 km, b 5–10 km, and c more than 10 km. Senior secondary school: b. Degree college of arts, science and commerce: b. Polytechnic: b. Engineering college, medical college, and management institute: c. Drinking water marked Yes: tap (that column covers treated or untreated), well, hand pump, and tank, pond, or lake. Marked No: tube well or bore well, spring, and river or canal. The land-use table already on this page lists wells and tube wells together as 210 ha irrigated, which is a different split from this drinking-water row. Non-government medical counts: 0 MBBS practitioners, 1 practitioner with another degree, 0 medicine shops. Communication: sub post office Yes; post office and post-and-telegraph office c; PIN 412410; landline, public call office, and mobile coverage Yes. Community toilet with a bath: No. Community toilet without a bath: No. Rural sanitary mart: No. Community biogas or waste recycling: No. India Post, in the facilities list, names Nalavane B.O. under Belhe S.O. Those postal labels are not merged with the census labels. Further Yes marks in that directory, beyond facilities already listed on this page, include a self-help group, a public distribution shop, a weekly haat, an ASHA, newspaper supply, an assembly polling station, a birth and death registration office, and power for domestic, agricultural, commercial, and all uses. Further marks of c, more than 10 km, in those tables include a regular market, an agricultural marketing society, a community centre, a sports field, a sports club, a public library, a public reading room, and a cinema or video hall. OpenStreetMap node 8909728454, version dated 21 November 2026, is a village place point, not an office survey: name Nalawane, Marathi tag नाळवणे, postal code 412410, 19.1932817 N, 74.1952722 E. The node cites the data.gov.in PIN directory. Licence: Open Database Licence. This website keeps the spelling नळवणे / Nalavane.",
    ),
  },
  {
    id: "mgnrega",
    href: "/works#mgnrega",
    title: text("मनरेगा सार्वजनिक तक्ते", "MGNREGA public tables"),
    body: text(
      "पंचायत २०११-१२ ते २०१३-१४ च्या पंधरवडा रोजगार अहवालात दिसते. NALVANE ची २०१८-१९ ची सुरुवातीची शिल्लक -०.२४ नोंदली आहे. अकुशल मजुरी अहवाल २०२१-२२ मध्ये ०.८३ आणि ०.४८ (एकूण १.३१) दिसते. उपलब्ध तक्त्यात एकक “रुपये लाख” स्पष्ट नाही, म्हणून एकक निश्चित करणे बाकी. ग्रामीण विकास मंत्रालयाच्या vbgramgrep नोंदीत एकत्रित खर्च ०.२९ लाख आहे. शेजारी अपूर्ण ओळीत २, ३, ९३, ४६.५, ३१७, ०, ३६, ३१७ असे आकडे आहेत; स्तंभ शीर्षके अपूर्ण असल्याने ते स्वच्छ आकडेवारी म्हणून दिलेले नाहीत. कामाच्या प्रकाराच्या गोठवलेल्या तक्त्यात २१, ८, ३७, १५ (एकूण ५८, संबंधित स्तंभ २३). हे आकडे फक्त या मर्यादेसह आहेत.",
      "The panchayat appears in fortnightly employment reports from 2011–12 to 2013–14. The 2018–19 opening balance for NALVANE is recorded as -0.24. The 2021–22 unskilled wage report shows 0.83 and 0.48 (total 1.31). The unit “rupees lakh” is not clear in the available tables, so the unit must be confirmed. MoRD vbgramgrep recorded cumulative expenditure of 0.29 lakh. An adjacent partial row shows 2, 3, 93, 46.5, 317, 0, 36, 317, but the column headers were incomplete, so those values are not presented as a clean statistic. A work-category freeze table counts 21, 8, 37, 15 (total 58, related column 23). Publish these only with that unit and header caveat.",
    ),
  },
  {
    id: "gpdp",
    href: "/works#gpdp",
    title: text("आराखडा आणि वित्त आयोग", "GPDP and Finance Commission"),
    body: text(
      "आराखडा आणि १५ व्या वित्त आयोगाच्या कामांची यादी सार्वजनिक शोधात सापडली नाही. समर्थ पंचायत नळवणे (१८५९७७) पुणे DPID ४४६ आणि जुन्नर BPID ४८७२ खाली दाखवते. सार्वजनिक प्रगती तक्ता No/0 होता. आकडे ई-ग्रामस्वराजवरून येणे बाकी. रक्कम येथे दिली नाही. माहिती अद्ययावत करणे बाकी. कार्यालय पडताळणी बाकी.",
      "GPDP and 15th Finance Commission work lists were not found in public search. Samarth Panchayat lists Nalavane (185977) under Pune DPID 446 and Junnar BPID 4872. The public progress table showed No/0. Figures must come from eGramSwaraj. No amount is stated here. Information awaiting update. Office verification is pending.",
    ),
  },
];

export const DATED_RECORDS: ProfileBlock[] = [
  {
    id: "record-archana",
    href: "/village#officials",
    title: text("अर्चना उबाळे — दिनांकित नोंद", "Archana Ubale — dated record"),
    body: text(
      "२०२१ मध्ये बहुमताने सरपंच म्हणून निवड. सप्टेंबर २०२३ मध्ये कार्यरत आणि १४ मे २०२५ रोजी पदावर असल्याची बातमी. डिसेंबर २०२६ ची पाच वर्षांची पदस्थिती निश्चित नाही. ही सद्य अधिकृत यादी नाही.",
      "Elected Sarpanch by majority in 2021. Reported working in September 2023 and in office as of 14 May 2025. The five-year term status for December 2026 is not confirmed. This is not the current official list.",
    ),
  },
  {
    id: "record-jayshri",
    href: "/village#officials",
    title: text("जयश्री डावखर — दिनांक अपूर्ण", "Jayshri Davkhar — date incomplete"),
    body: text(
      "शिवनेरी एक्सप्रेस: बिनविरोध उपसरपंच, गावातील पहिल्या महिला उपसरपंच म्हणून वर्णन. प्रकाशन दिनांक उपलब्ध नाही. सद्य पदसूची नाही.",
      "Shivneri Express: elected unopposed as up-sarpanch and described as the village's first woman up-sarpanch. Publication date unavailable. Not the current list.",
    ),
  },
  {
    id: "record-2023",
    href: "/village#officials",
    title: text("२० सप्टेंबर २०२३ — राजीनामा बातमी", "20 September 2023 — resignation report"),
    body: text(
      "संजोग शिंदे तेव्हा उपसरपंच. त्यांच्यासह निकिता शिंदे, शीतल शेंगाळ, कविता साबळे, सुखदेव नवले, सुरेश गगे, सुवर्णा शिंदे, पल्लवी गगे यांनी राजीनामे दिल्याची सकाळची बातमी. ग्रामसेवक गुलाब जगताप (सकाळ, २१ सप्टेंबर २०२३). पद बदलीचे आहे; सध्याचे ग्रामसेवक निश्चित नाहीत. बातमीत मनमानी कारभाराचा आरोप आणि मंडळ बरखास्त करण्याची मागणी होती. तो या संकेतस्थळाचा निष्कर्ष नाही. मे २०२५ मध्ये सरपंच पदावर असल्याची नोंद होती. सध्याचे ९ सदस्य नोंदवहीतून येणे बाकी.",
      "Sanjog Shinde was then up-sarpanch. Sakal reported that Nikita Shinde, Sheetal Shengal, Kavita Sabale, Sukhdev Navale, Suresh Gage, Suvarna Shinde, and Pallavi Gage resigned with him. Gram Sevak Gulab Jagtap (Sakal, 21 September 2023). The post is transferable; the current Gram Sevak is not confirmed. The report alleged arbitrary administration and a demand to dissolve the body. That is not a finding of this website. The Sarpanch was still reported in office in May 2025. The current 9 members must come from the register.",
    ),
  },
  {
    id: "record-tushar",
    href: "/village#officials",
    title: text("तुषार देशमुख — १९ सप्टेंबर २०२६", "Tushar Deshmukh — 19 September 2026"),
    body: text(
      "दैनिक प्रभातने माजी सरपंच म्हणून उल्लेख केला. ही प्रादेशिक नोंद आहे, सद्य पदाधिकारी यादी नाही.",
      "Dainik Prabhat names him as a former Sarpanch. This is a regional record, not the current bearer list.",
    ),
  },
];

export const CHECKLIST: LocalText[] = [
  text("डिसेंबर २०२६ चे सद्य पदाधिकारी आणि ९ प्रभाग सदस्यांची नावे, फोटो आणि दूरध्वनी.", "December 2026 office-bearers and the 9 ward members, with photographs and phones."),
  text("कार्यालय वेळ आणि gpnalavane660@gmail.com हा पत्ता अद्याप वापरात आहे का.", "Office hours, and whether gpnalavane660@gmail.com is still active."),
  text("आराखडा, १५ वा वित्त आयोग, पूर्ण मनरेगा तक्ता आणि वार्षिक हिशोब.", "GPDP, 15th Finance Commission, the full MGNREGA table, and annual accounts."),
  text("जल जीवन टक्केवारी, पाण्याचे स्रोत, स्वच्छ भारत शौचालये आणि कचरा.", "Jal Jeevan percentage, water sources, Swachh Bharat toilets, and waste."),
  text("संस्था, दुग्धालय, शाळांची अचूक नावे, उपकेंद्र आणि पुढील ग्रामसभा.", "Societies, the dairy, exact school names, sub-centre status, and the next Gram Sabha."),
  text("देवस्थान ट्रस्टची नोंद, सिंचन फाळणीची महसूल पुष्टी आणि मंजूर छायाचित्रे.", "Temple-trust note, revenue confirmation of the irrigation split, and approved photographs."),
];

export const SCHEME_GROUPS: { title: LocalText; items: LocalText[] }[] = [
  {
    title: text("घरकुल", "Housing"),
    items: [
      text("प्रधानमंत्री आवास योजना (PMAY).", "Pradhan Mantri Awas Yojana (PMAY)."),
      text("रमाई आवास (अनुसूचित जाती).", "Ramai Awas (Scheduled Caste)."),
      text("शबरी आवास (अनुसूचित जमाती).", "Shabari Awas (Scheduled Tribe)."),
    ],
  },
  {
    title: text("शेती", "Agriculture"),
    items: [
      text("नमो शेतकरी महासान्मान निधी. सार्वजनिक माहिती पोर्टलवरील नियमात वर्षाला ६,००० रुपये. हे ग्रामपंचायतीच्या वितरणाचे आकडे नाहीत.", "Namo Shetkari Mahasanman Nidhi. Public information portals state Rs 6,000 a year. These are not Gram Panchayat disbursement figures."),
      text("पीएम-किसान. सार्वजनिक नियमात वर्षाला ६,००० रुपये. नमो शेतकरी आणि पीएम-किसान मिळून वर्षाला १२,००० रुपये अशी सार्वजनिक माहिती आहे. ई-केवायसी, जमीन सिडिंग, ॲग्रीस्टॅक शेतकरी ओळख आणि एनपीसीआय बँक जोडणी लागते.", "PM-KISAN. Public rules state Rs 6,000 a year. Together with Namo Shetkari, public information says Rs 12,000 a year. e-KYC, land seeding, an AgriStack farmer ID, and NPCI bank mapping are required."),
      text("पीक विमा, मागेल त्याला शेततळे, ठिबक सिंचन.", "Crop insurance, Magel Tyala Shettale, and drip irrigation."),
      text(
        "ठिबक सिंचन. अर्ज आणि पात्रता विभागीय पोर्टलवर पाहा. पुण्यनगरी, २१ नोव्हेंबर २०२६, या बातमीत ठिबक संचांचा उल्लेख आहे. ती बातमी ग्रामपंचायतीची लाभार्थी यादी नाही.",
        "Drip irrigation. Check the application and eligibility on the department portal. Punya Nagari, 21 November 2026, mentions drip sets. That report is not a Gram Panchayat beneficiary list.",
      ),
      text(
        "शेततळे (मागेल त्याला शेततळे). अर्ज विभागीय पोर्टलवर पाहा. स्थानिक लाभार्थी संख्या दिलेली नाही.",
        "Farm ponds (Magel Tyala Shettale). Apply on the department portal. No local beneficiary count is stated.",
      ),
      text(
        "जलसंधारण. सद्य कामे विभागीय पोर्टलवर किंवा ई-ग्रामस्वराजवर तपासा. पुढारी, २८ जून २०२६, मधील तलाव बातम्या ग्रामपंचायत ठराव नाहीत.",
        "Watershed works. Check the current status on the department portal or on eGramSwaraj. The Pudhari tank reports of 28 June 2026 are not Gram Panchayat resolutions.",
      ),
    ],
  },
  {
    title: text("महिला आणि शिक्षण", "Women and education"),
    items: [
      text("लाडकी बहीण. स्थानिक देय रक्कम दिलेली नाही.", "Ladki Bahin. No local payment figure is stated."),
      text("महाराष्ट्र शिष्यवृत्ती योजना. स्थानिक देय रक्कम दिलेली नाही.", "Maharashtra scholarship schemes. No local payment figure is stated."),
    ],
  },
  {
    title: text("गाव माहितीतील योजनांची नावे", "Scheme names in the village brief"),
    items: [
      text("सलग समतल चर करणे. नाव गाव माहिती नोंदीतील आहे. लाभार्थी संख्या दिलेली नाही.", "Continuous contour trenches. The name is from the village brief. No beneficiary count is stated."),
      text("नवीन सिमेंट काँक्रीट रस्ते. नाव गाव माहिती नोंदीतील आहे. रक्कम दिलेली नाही.", "New cement-concrete roads. The name is from the village brief. No amount is stated."),
      text("जुने मातीनाल्यांचे दुरुस्ती करणे व खोलीकरण करणे.", "Repair and deepening of old earthen nalas."),
      text("सामूहिक शेततळे खोदणे.", "Digging community farm ponds."),
      text("शेतीसाठी ठिबक सिंचन योजना आणि तुषार सिंचन योजना. स्थानिक लाभार्थी संख्या या नोंदीत नाही.", "Drip and sprinkler irrigation schemes. This brief does not give a local beneficiary count."),
      text("पशुपालन योजना आणि कुक्कुट पालन योजना.", "Animal-husbandry and poultry schemes."),
      text("पाणी अडवा पाणी जिरवा योजना.", "Pani Adva Pani Jirva scheme."),
      text("वाड्या वस्त्यांना पिण्याच्या पाण्याची पाईप लाईन योजना. काही वाड्यांवर लाईन असली तरी कनेक्शन नसल्याची नोंद आहे.", "A drinking-water pipeline scheme for hamlets. The brief also records missing connections on some hamlet lines."),
    ],
  },
];

export const SCHEME_INTRO = text(
  "पात्रता आणि दुवे विभागीय पोर्टलवर पुन्हा तपासा. गावात अनुसूचित जमाती २२.८५% आणि अनुसूचित जाती ७.०१% (जनगणना २०११) आणि खरीप कोरडवाहू शेती आहे, म्हणून या योजना संबंधित आहेत. स्थानिक लाभार्थी संख्या दिलेली नाही. ठिबक सिंचन, शेततळे आणि जलसंधारण विभागीय पोर्टलवर शोधा. वर्तमानपत्रातील ठिबक किंवा तलाव उल्लेख ही बातमी आहे, ग्रामपंचायत ठराव नाही.",
  "Recheck eligibility and links on the department portal before relying on them. The village profile has 22.85% Scheduled Tribe and 7.01% Scheduled Caste (Census 2011) and rainfed farming, so these schemes are relevant. No local beneficiary counts are stated. Look up drip irrigation, farm ponds, and watershed works on the department portal. A newspaper mention of drip sets or tanks is a press report, not a Gram Panchayat resolution.",
);

export const OFFICE_BOARD_PHOTO = {
  src: "/village/office-boards.jpg",
  width: 774,
  height: 1032,
  alt: text(
    "नळवणे ग्रामपंचायत कार्यालयातील दोन रंगवलेले फलक: सरपंच कालवधी आणि ग्रामसेवक कालावधी. ही प्रमाणित सद्य यादी नाही.",
    "Two painted boards at the Nalavane Gram Panchayat office, titled sarpanch terms and gram sevak terms. Not a certified current list.",
  ),
};

export const OFFICE_BOARD = {
  href: "/village#officials",
  title: text(
    "सरपंच कालवधी — रंगवलेला कार्यालय फलक",
    "Sarpanch terms — painted office board",
  ),
  body: text(
    "हे रंगवलेल्या कार्यालय फलकाचे छायाचित्र आहे. ही प्रमाणित सद्य यादी नाही. ही नावे सद्य सरपंच किंवा सद्य ग्रामसेवक नाहीत. सरपंच फलक २०१० ला थांबतो. ग्रामसेवक फलक ३० डिसेंबर २००४ ला थांबतो. ऐतिहासिक फलक आडनावे: शिंदे, रायकर, आहिर.",
    "This is a photograph of the painted office board. It is not a certified current list. These names are not the current Sarpanch or Gram Sevak. The sarpanch board stops at 2010. The gram sevak board stops at 30 December 2004. Historical board surnames include Shinde, Raykar, and Ahir.",
  ),
};

export const SARPANCH_BOARD: PaintedTerm[] = [
  { n: 1, name: text("श्री. रावजी दामाजी शिंदे", "Shri. Ravji Damaji Shinde"), from: "1915", to: "1962" },
  { n: 2, name: text("गोपीनाथ रं. देशमुख", "Gopinath Ran. Deshmukh"), from: "1962", to: "1966" },
  { n: 3, name: text("दशरथ ग. नवले", "Dashrath G. Navale"), from: "1967", to: "1972" },
  { n: 4, name: text("महादू वि. शिंदे", "Mahadu V. Shinde"), from: "1972", to: "1978" },
  { n: 5, name: text("शंकर ना. शिंदे", "Shankar Na. Shinde"), from: "1978", to: "1983" },
  { n: 6, name: text("बळवंत शंकर शिंदे", "Balvant Shankar Shinde"), from: "1983", to: "1988" },
  {
    n: 7,
    name: text("", ""),
    from: "1988",
    to: "1989",
    note: text(
      "फलकावर नावाखाली प्रशासक असे लिहिले आहे.",
      "The board has प्रशासक written under this name.",
    ),
  },
  { n: 8, name: text("", ""), from: "1989", to: "1995" },
  { n: 9, name: text("जयराम वि. शिंदे", "Jayram V. Shinde"), from: "1995", to: "2000" },
  { n: 10, name: text("", ""), from: "2000", to: "2005" },
  { n: 11, name: text("राजु महादू नवले", "Raju Mahadu Navale"), from: "2005", to: "2010" },
  { n: 12, name: text("सौ. कमल बाबाजी रायकर", "Sau. Kamal Babaji Raykar"), from: "2010", to: "" },
];

export const GRAM_SEVAK_BOARD: PaintedTerm[] = [
  { n: 1, name: text("श्री. एस.जी. जोशी", "Shri. S.G. Joshi"), from: "23-3-1966", to: null },
  { n: 2, name: text("जे.एन. आतकरी", "J.N. Atkari"), from: null, to: null },
  { n: 3, name: text("डि.के. वाणी", "Di.K. Vani"), from: null, to: null },
  { n: 4, name: text("एस.आर. ठाकूर", "S.R. Thakur"), from: null, to: null },
  { n: 5, name: text("एस.जी. जोशी", "S.G. Joshi"), from: null, to: null },
  { n: 6, name: text("के.आर. मंडनकर", "K.R. Mandankar"), from: null, to: null },
  { n: 7, name: text("एस.बी. इंदलकर", "S.B. Indalkar"), from: null, to: null },
  { n: 8, name: text("एस.एस. हांडे", "S.S. Hande"), from: null, to: null },
  { n: 9, name: text("डी.डी. तैली", "D.D. Taili"), from: null, to: null },
  {
    n: 10,
    name: text("आसवार", "Aswar"),
    from: null,
    to: null,
    note: text("पहिले नाव स्पष्ट नाही.", "The given name is not clear."),
  },
  { n: 11, name: text("बी.टी. गाडेकर", "B.T. Gadekar"), from: null, to: null },
  { n: 12, name: text("", ""), from: null, to: null },
  { n: 13, name: text("बी.जी. महिरे", "B.G. Mahire"), from: null, to: null },
  { n: 14, name: text("एस.डी. गिरमकर", "S.D. Giramkar"), from: null, to: null },
  { n: 15, name: text("एस.आर. गाढवे", "S.R. Gadhave"), from: null, to: null },
  { n: 16, name: text("के.एच. तितर", "K.H. Titar"), from: null, to: null },
  { n: 17, name: text("एस.एस. जंजाळ", "S.S. Janjal"), from: null, to: null },
  { n: 18, name: text("एस.जी. आहिरे", "S.G. Ahire"), from: null, to: null },
  { n: 19, name: text("आर.ए. आहिर", "R.A. Ahir"), from: "30-12-2004", to: "" },
];

export const SAMRUDDHA_SCHEME = {
  href: "/services/schemes",
  link: "https://www.maharashtra.gov.in/",
  title: text(
    "मुख्यमंत्री समृद्ध पंचायत राज अभियान",
    "Mukhyamantri Samruddha Panchayat Raj Abhiyan",
  ),
  resolution: text(
    "ठराव मुसपंअ-2026/प्र.क्र.399, E-1881681/यो-11, ग्रामीण विकास विभाग, ११ ऑक्टोबर २०२६.",
    "Resolution मुसपंअ-2026/प्र.क्र.399, E-1881681/यो-11, Rural Development Department, 11 October 2026.",
  ),
  until: text("अभियान ३१ मार्च २०२७ पर्यंत.", "The campaign runs through 31 March 2027."),
  bands: text(
    "ठरावात लोकसंख्येचे तीन पट्टे आहेत. त्यापैकी एक पट्टा ०–२,००० आहे. जनगणना २०११ नुसार नळवणेची लोकसंख्या १,७५५ आहे; तो आकडा गाव पानावर आधीच आहे. विभागाने या ग्रामपंचायतीला ०–२,००० पट्ट्यात ठेवले आहे, असे येथे म्हटलेले नाही.",
    "The resolution sets three population bands. One of those bands is 0–2,000. Census 2011 records Nalavane’s population as 1,755, and that figure is already on the village page. This page does not say the department has placed this Gram Panchayat in the 0–2,000 band.",
  ),
  item: text(
    "२०२६-२७ च्या प्रश्नपत्रिकेत अ.क्र. १.४ ग्रामपंचायत वेबसाईट आहे. ग्रामपंचायतीने वेबसाईट ठेवावी, सर्वसाधारण माहिती, सेवा-सुविधा, जमा-खर्च, अनुदान, कामे, योजना, लाभार्थी, माहिती अधिकाराने प्रसिद्ध करावयाची माहिती आणि नागरिकांची सनद प्रसिद्ध करावी, आणि ती दरमहा अद्ययावत करावी. या ओळीचे गुण १ आहेत. जुनी छायाचित्र नोंद अ.क्र. ९.४ होती. दोन्ही ओळी या गावाने मिळवलेले गुण नाहीत.",
    "In the 2026–27 questionnaire, item 1.4 is the Gram Panchayat website. The Gram Panchayat is to keep a website and publish general information, services, receipts and expenditure, grants, works, schemes, beneficiaries, RTI disclosures, and the citizen charter, and to update that information every month. The marks printed for this row are 1. The older photograph used item 9.4. Neither row is a score this village has earned.",
  ),
  marks: text(
    "अभियानाचे एकूण गुण १०० आहेत: सुशासन १५.५, सक्षम पंचायत १०.५, जल समृद्ध स्वच्छ हरितगाव २२.५, रोजगार आजीविका ६, संस्था सक्षमीकरण १५, उपजीविका व सामाजिक न्याय २०, लोकसहभाग ५.५, नाविन्यपूर्ण उपक्रम ५. परिशिष्ट ब मधील बक्षीस रक्कम ठरावातील तक्ता आहे. नळवणेला ती रक्कम मिळाली आहे, असे येथे म्हटलेले नाही.",
    "The campaign total is 100 marks: good governance 15.5, capable panchayat 10.5, water-rich clean green village 22.5, employment and livelihood 6, institution strengthening 15, livelihood and social justice 20, public participation 5.5, and innovative work 5. The prize amounts in Annexure B are the resolution’s prize table. This page does not say Nalavane has received those amounts.",
  ),
  score: text(
    "या अभियानाखाली या नमुना संकेतस्थळाला गुण दिलेले नाहीत.",
    "This prototype has not been scored under that campaign.",
  ),
};
