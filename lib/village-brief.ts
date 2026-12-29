import type { LocalText } from "./types";

const text = (mr: string, en: string): LocalText => ({ mr, en });

export const BRIEF_SOURCE = text(
  "गावाची संक्षिप्त माहिती – नळवणे. ही पुरवलेली गाव माहिती आहे, जनगणना २०११ नाही आणि ग्रामपंचायत ठराव नाही.",
  "Village brief गावाची संक्षिप्त माहिती – नळवणे. This is a supplied village note, not Census 2011 and not a Gram Panchayat resolution.",
);

export const VILLAGE_BRIEF = {
  href: "/village#village-brief",
  title: text("गावाची संक्षिप्त माहिती", "Village brief"),
  intro: text(
    "खालील आकडे गावाची संक्षिप्त माहिती – नळवणे या पुरवलेल्या नोंदीतील आहेत. जनगणना २०११, निर्देशिका अंतर आणि पुढारीच्या तलाव बातम्या त्यांच्या स्रोतांसह वर आणि पाणी कहाणीवर राहतात.",
    "The figures below come from the supplied brief गावाची संक्षिप्त माहिती – नळवणे. Census 2011, the directory distances, and the Pudhari tank reports stay with their own sources above and on the water-story page.",
  ),
  facts: [
    text("तालुका मुख्यालयापासून अंतर ७२ कि.मी. जिल्हा अंतर १२५ कि.मी.", "Distance from the taluka headquarters: 72 km. District distance: 125 km."),
    text(
      "एकूण क्षेत्र १७९३.७३ हेक्टर. बागायती ४५०, जिरायती ८६७.६६, वनजमीन ४५७.७४, गायरान १३.८५, गावठाण ४.४८ हेक्टर.",
      "Total area 1,793.73 ha. Bagayat 450, jirayat 867.66, forest 457.74, grazing 13.85, gaothan 4.48 ha.",
    ),
    text(
      "वाड्या आणि वस्त्या: गावठाण, नवलेवाडी, सुरकुलवाडी, निमदरावस्ती, मोरशेतवस्ती, लालवाडी, पैसावस्ती, पाईनवस्ती, वडमाळ वाखारीवस्ती, तुकाईवस्ती, देशमुखवस्ती, हाडकी हाडवळावस्ती, बेडकीवस्ती, माळवस्ती, कान्होबा माळवस्ती, मोलदरावस्ती, जमदडीवस्ती, गुंडवस्ती. नवलेवाडी ३ कि.मी. सुरकुलवाडी ४ कि.मी.",
      "Hamlets named: Gaothan, Navlewadi, Surkulwadi, Nimdara vasti, Morshet vasti, Lalwadi, Paisawasti, Painwasti, Wadmal Wakhari vasti, Tukaiwasti, Deshmukh vasti, Hadki Hadwala vasti, Bedki vasti, Malwasti, Kanoba Mal vasti, Moldara vasti, Jamdadivasti, Gundwasti. Navlewadi 3 km. Surkulwadi 4 km.",
    ),
    text(
      "१ एप्रिल २०२५: कुटुंब संख्या ४५०. दुकाने ०३, हॉटेल ०२, सहकारी संस्था ०१, दुग्ध डेअरी ०१, पतसंस्था ००. शाळा प्राथमिक खोल्यांची संख्या ०७. उत्पन्नाचे स्रोत: घरपट्टी, पाणीपट्टी.",
      "1 April 2025: 450 households. Shops 3, hotels 2, cooperative societies 1, milk dairies 1, credit societies 0. Primary-school rooms: 7. Income sources named: house tax and water tax.",
    ),
    text(
      "लोकसंख्या सन २०११ च्या जनगणनेनुसार १७५५. त्याच नोंदीत परगावी असणारी लोकसंख्या ४००० अशी वेगळी ओळ आहे.",
      "Population as per Census 2011: 1,755. The same brief has a separate line for non-resident population living outside the village (परगावी असणारी लोकसंख्या): 4,000.",
    ),
    text(
      "पायाभूत यादी: कुटुंबे ४०८, APL ३२७, BPL ८१. हातपंप ११, त्यापैकी ७ बंद. वाडीनिहाय कुटुंबे या ४०८ शी जुळतात: गावठाण १८३, नवलेवाडी ५४, सुरकुलवाडी ५१, मोलदरा ३७, कान्होबा माळ ११, बेडकी वस्ती ०७, माळवस्ती ०८, लालवाडी-निमदरा ३१, हाडकी हडवळा २६.",
      "Baseline list: 408 households, APL 327, BPL 81. Handpumps 11, of which 7 are closed. Hamlet household counts add to 408: Gaothan 183, Navlewadi 54, Surkulwadi 51, Moldara 37, Kanoba Mal 11, Bedki vasti 7, Malwasti 8, Lalwadi-Nimdara 31, Hadki Hadwal 26.",
    ),
  ],
  conflicts: text(
    "या नोंदीतील काही आकडे साइटवरील इतर स्रोतांशी जुळत नाहीत. कुटुंबे: यादी ४०८, १ एप्रिल २०२५ रोजी ४५०, जनगणना २०११ मध्ये ४२६. प्राथमिक शाळा: पान २ वर प्राथमिक शाळा खोल्या ०७, पान ५ च्या नमुन्यावर प्राथमिक शाळा ०३, सुविधा यादी जनगणना निर्देशिकेची आहे. लोकसंख्या: जनगणना निवासी १७५५, परगावी असणारी लोकसंख्या ४०००. आरोग्यकेंद्र व तलाठी: पान ५ वर आरोग्यकेंद्र आहे आणि चावडी (तलाठी) आहे; जनगणना निर्देशिका प्राथमिक आरोग्य केंद्र नाही असे सांगते. दुग्ध संस्था: पान २ वर १ एप्रिल २०२५ रोजी दुग्ध डेअरी ०१; पान ५ वर दुध संस्था नाही. क्षेत्र: ही नोंद १७९३.७३ हेक्टर, निर्देशिका २,०६८ हेक्टर. अंतर: ही नोंद ७२ आणि १२५ कि.मी., निर्देशिका सुमारे ६१ आणि १०५ कि.मी. पाझर तलाव: पान ३ आणि शेवटची नोंद तीन तलाव सांगते; पान ५ चा नमुना तलाव २ छापतो.",
    "Some figures in this brief do not match other sources already on the site. Households: 408 on the baseline list, 450 on 1 April 2025, and 426 in Census 2011. Primary schools: 7 primary-school rooms on page 2, 3 primary schools on the page-5 form, and the facilities list from the census directory. Population: Census 1,755 resident, and a separate line of 4,000 living outside the village. Health centre and talathi: the page-5 form marks आरोग्यकेंद्र present and चावडी (तलाठी) present, while the census directory lists no primary health centre in the village. Milk dairy: page 2 lists 1 milk dairy as of 1 April 2025, while the page-5 form marks दुध संस्था as no. Area: this brief prints 1,793.73 ha; the directory figure is 2,068 ha. Distances: this brief prints 72 km and 125 km; the directory figures are about 61 km and 105 km. Percolation tanks: page 3 and the closing note name three tanks; the page-5 form prints 2 tanks.",
  ),
  page5: text(
    "पान ५ हा छायाचित्रित नमुना आहे. वाचता आलेल्या नोंदी: गाव नळवणे, तालुका जुन्नर, जिल्हा पुणे, लोकसंख्या १७५५, आठवडे बाजार शनिवार, व्यावसायिक गाळे नाही, चावडी (तलाठी) आहे, आरोग्यकेंद्र आहे, खाजगी दवाखाने नाही, पशुवैद्यकीय दवाखाने नाही, अंगणवाड्या ०४, प्राथमिक शाळा ०३, माध्यमिक शाळा नाही, कनिष्ठ आणि वरिष्ठ महाविद्यालय नाही, बंदिस्त गटार, बँक नाही, विकास सोसायटी १, दुध संस्था नाही, पतसंस्था नाही, शेततळी ७१, ओढे ४, बंधारे २, तलाव २, नदी-कालवे-धरण नाही, प्रमुख पिके बाजरी भुईमूग सोयाबीन, पोल्ट्री आहे, साठवणूक शेतीमाल, मोबाईल इंटरनेट कंपन्या नाही, डांबरी रस्ते, मोठ्या बाजारपेठ बेल्हे १५ कि.मी. आणि २० मिनिटे, भारनियम तास २ तास. कृषी सेवा केंद्र शीर्षकाखाली बायोगॅस ०६ (चालु ०४, बंद ०२, एकूण ०६) छापलेले आहे. नमुन्यावरील पुरस्कार: तंटामुक्त पुरस्कार आणि पर्यावरण संतुलित समृद्ध योजना. नमुन्यावर छापलेली लोकप्रतिनिधी नावे (दिनांक नसलेला जुना नमुना, सद्य डिसेंबर २०२६ यादी नाही): जि.प. सौ. स्नेहलताई वल्लभ शेळके, पं.स. सौ. वर्षाताई पिंगट. नमुन्यातील कोरे रकाने (क्षेत्र, घरे, पाऊस-तापमान, पशुधन, विहीर-बोअरवेल, शोषखड्डे, घनकचरा, ट्रॅक्टर संस्था, शेतीसाठी स्वतंत्र फिडर) येथे दिलेले नाहीत.",
    "Page 5 is a photographed form. Cells that could be read: village Nalavane, taluka Junnar, district Pune, population 1,755, weekly market Saturday, no commercial plots, chavadi (talathi) present, health centre present, no private clinic, no veterinary clinic, anganwadi 4, primary schools 3, no secondary school, no junior or senior college, enclosed drains, no bank, vikas society 1, no milk society, no credit society, farm ponds 71, streams 4, bandhare 2, tanks 2, no river, canal, or dam, main crops bajra, groundnut, and soybean, poultry present, storage for farm produce, no mobile-internet provider companies, paved roads, nearest major market Belhe 15 km and 20 minutes, load-shedding 2 hours. Under the agri-service-centre heading it prints biogas 6 (4 working, 2 closed, total 6). Awards printed on the form: Tantamukta award and Paryavaran Santulit Samruddha Yojana. Representatives printed on this undated form (not the current December 2026 list): ZP Sau. Snehaltai Vallabh Shelke, PS Sau. Varshatai Pingat. Blank cells (area, house counts, rainfall/temperature, livestock, wells/borewells, soak pits, solid waste, tractor org, agricultural feeder status) are left unpublished.",
  ),
};

export const BRIEF_WATER = {
  href: "/village#brief-water",
  title: text("पाणी स्थिती, गाव माहिती नोंद", "Water status, village brief"),
  body: text(
    "पिण्याच्या पाण्याचे स्रोत: सार्वजनिक विहीर, हातपंप. पाझर तलाव: मोरशेत, पळसठिका, सुरकुलवाडी. मातीबंधारे ३५. सिमेंट बंधारे व दगडी बंधारे १७. शेतीसाठी दरवर्षी माहे डिसेंबरपर्यंत पाणीसाठा उपलब्ध असतो, असे या नोंदीत आहे. मोरशेत पाझर तलावाचे १००% लिकेज काढले आहे, त्यामुळे बाराही महिने पाणी असते आणि दरवर्षी अंदाजे ३० ते ४०% पाणीसाठा शिल्लक असतो. पळसठिका आणि सुरकुलवाडी माहे मार्च अखेरपर्यंत पाणीसाठा टिकतो. कृषी विभाग, वन विभाग अंतर्गत सन २०१८/१९ मध्ये CCT झाले आहेत, मोरशेत पाझर तलावाच्या वरील बाजूस. नळवणे येथे सध्या पाणी टंचाई जाणवत आहे आणि चाऱ्याचा प्रश्न उद्भवत आहे. पाणी नसल्यामुळे गावात चाराटंचाई जाणवू लागली आहे. ही नोंद ग्रामपंचायत ठराव नाही.",
    "Drinking-water sources named: public well and handpump. Percolation tanks: Morshet, Palasthika, and Surkulwadi. Earthen bunds 35. Cement and stone bunds 17. The brief says crop-water storage is available each year through December. Morshet percolation tank is recorded as having 100% of its leakage sealed/repaired, so water remains through all twelve months with about 30 to 40% storage left each year. Palasthika and Surkulwadi hold water through the end of March. CCT works under the Agriculture and Forest departments in 2018/19 are noted above Morshet percolation tank. The brief says water shortage is now felt in Nalavane and a fodder problem is arising. This note is not a Gram Panchayat resolution.",
  ),
  hamlets: text(
    "वाडीनिहाय स्थिती, या नोंदीनुसार: गावठाण हातपंप पाणी आहे आणि नळ योजना चालू; देशमुखवस्ती, मोलदरा, लालवाडी, नवलेवाडी (सरकारी विहीर), सुरकुलवाडी येथे पाणी आहे; गुंडवस्ती, वडमाळ, उबाळेवस्ती येथे पाण्याची पातळी खोल गेली आहे आणि पाणी नाही; गुंडवस्तीसाठी टँकर प्रस्ताव तयार. हातपंप ११ पैकी ७ पाण्याची पातळी खोल गेल्याने बंद आहेत; देशमुखवस्ती, मोलदरा, नवलेवाडी व गावठाण येथील हातपंप चालू आहेत. महाजल योजनेअंतर्गत पाणीपुरवठा सुरू आहे; विहीर व टाकीपर्यंत पाईपलाईन झाली आहे आणि तिसऱ्या हप्त्याची मागणी केली आहे; गावठाण, गुंडवस्ती व देशमुखवस्ती येथे लाईन टाकणे बाकी आहे. नवलेवाडी येथे फेब्रुवारीपासून आणि सुरकुलवाडी येथे मार्चपासून पाणी टंचाई, सरकारी नळपाणी विहिरीला जिवंत स्रोत नाही आणि जुनी पाईपलाईन विस्कळीत असल्याची नोंद आहे. नवलेवाडी, सुरकुलवाडी, मोलदरा, कान्होबा माळ आणि हाडकी हडवळा येथे नवीन HDP पाईपलाईन झाली असली तरी अंतर्गत पाईपलाईन व नळ कनेक्शन नसल्यामुळे पाणी वापरण्यास अडचणी येत आहेत. बेडकी वस्ती आणि माळवस्ती येथे पाईपलाईन गेलेली नाही. या ओळी चालू नळ म्हणून वाचू नयेत.",
    "Hamlet status in this brief: Gaothan handpump has water and tap scheme is running; water present at Deshmukh vasti, Moldara, Lalwadi, Navlewadi (government well), and Surkulwadi; water table fallen and no water at Gundwasti, Wadmal, and Ubale vasti; a tanker proposal is ready for Gundwasti. Of 11 handpumps, 7 are closed because the water table fell; handpumps at Deshmukh vasti, Moldara, Navlewadi, and Gaothan are working. Under the Mahajal water-supply scheme, pipeline to the well and tank is done and the third instalment has been requested; laying lines at Gaothan, Gundwasti, and Deshmukh vasti is pending. Navlewadi faces shortage from February and Surkulwadi from March, with no live source in their government drinking-water wells and disrupted old pipelines. At Navlewadi, Surkulwadi, Moldara, Kanoba Mal, and Hadki Hadwala, new HDPE pipeline has been laid, but missing internal pipeline and tap connections obstruct use. Bedki vasti and Malwasti have no pipeline. These lines are not to be read as a working tap supply.",
  ),
};

export const BRIEF_WORKS = {
  href: "/works#brief-works",
  title: text("गाव माहितीतील कामे", "Works named in the village brief"),
  body: text(
    "ही यादी गावाची संक्षिप्त माहिती – नळवणे मधील आहे. ती मंजूर विकास कामांची यादी नाही. महाराष्ट्र ग्रामीण रोजगार हमी योजनेअंतर्गत मौजे नळवणे येथे ६ विहिरींचे काम २०१४/२०१५ मध्ये पूर्ण झाले आहे. २०१५/२०१६ मध्ये म.ग्रा.रो.हमी योजनेअंतर्गत दोन विहिरींची कामे मंजूर आहेत. पाणलोट, कोरडवाहू व जलयुक्त शिवार: मातीनाला बांध खोलीकरण ०७ पूर्ण; प्रस्तावित १३ मातीनाला बांध आणि सिमेंट नाला बांध १ (मूळ नोंदीत छपाई क्रमांक २४). योजनेत नावे: सलग समतल चर, नवीन सिमेंट केटीवेअर, जुने मातीनालाबांध दुरुस्ती व खोलीकरण, सामूहिक शेततळे, ठिबक सिंचन, तुषार सिंचन, पशुपालन, कुक्कुट पालन, पाणी अडवा पाणी जिरवा, वाड्या वस्त्यांना पिण्याच्या पाण्याची पाईप लाईन. साई मंदिर ते शिंदेवस्ती रस्त्याची मसुदा नोंद या यादीत नाही आणि सार्वजनिक यादीत प्रसिद्ध नाही.",
    "This list comes from the village brief गावाची संक्षिप्त माहिती – नळवणे. It is not the approved development-works list. Under the Maharashtra rural employment guarantee scheme, 6 well works at Mauje Nalavane were completed in 2014/2015. Two well works were sanctioned in 2015/2016. Watershed, dryland, and Jalyukt Shivar: 7 earthen nala-bund deepening works completed; 13 earthen nala bunds and 1 cement nala bund proposed (printed serial typo 24 in the scan). Scheme names: continuous contour trenches, new cement KT weirs, repair and deepening of old earthen nala bunds, community farm ponds, drip irrigation, sprinkler irrigation, animal husbandry, poultry, Pani Adva Pani Jirva, and a drinking-water pipeline for hamlets. The draft Sai-temple to Shindevasti road is not in this list and is not published on the public works list.",
  ),
};

export const BRIEF_SCHEME_ITEMS: LocalText[] = [
  text("सलग समतल चर करणे. नाव गाव माहिती नोंदीतील आहे. लाभार्थी संख्या दिलेली नाही.", "Continuous contour trenches. The name is from the village brief. No beneficiary count is stated."),
  text("नवीन सिमेंट केटीवेअर करणे. नाव गाव माहिती नोंदीतील आहे. रक्कम दिलेली नाही.", "New cement KT weirs. The name is from the village brief. No amount is stated."),
  text("जुने मातीनालाबांध दुरुस्ती करणे व खोलीकरण करणे.", "Repair and deepening of old earthen nala bunds."),
  text("सामूहिक शेततळे खोदणे.", "Digging community farm ponds."),
  text("शेतीसाठी ठिबक सिंचन योजना आणि तुषार सिंचन योजना. स्थानिक लाभार्थी संख्या या नोंदीत नाही.", "Drip and sprinkler irrigation schemes. This brief does not give a local beneficiary count."),
  text("पशुपालन योजना आणि कुक्कुट पालन योजना.", "Animal-husbandry and poultry schemes."),
  text("पाणी अडवा पाणी जिरवा योजना.", "Pani Adva Pani Jirva scheme."),
  text("वाड्या वस्त्यांना पिण्याच्या पाण्याची पाईप लाईन योजना. काही वाड्यांवर लाईन असली तरी कनेक्शन नसल्याची नोंद आहे.", "A drinking-water pipeline scheme for hamlets. The brief also records missing connections on some hamlet lines."),
];
