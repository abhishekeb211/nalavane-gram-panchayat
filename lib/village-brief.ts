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
      "वाड्या आणि वस्त्या: गावठाण, नवलेवाडी, सुरकुलवाडी, निमदरावस्ती, मोरशेतवाडी, लालवाडी, पैसावस्ती, पाईनवस्ती, वडमाळ वाखारीवस्ती, तुकाईवस्ती, देशमुखवस्ती, हाडकी हडवळवस्ती, बेडकीवस्ती, माळवस्ती, कान्होबा माळवस्ती, मोलदरावस्ती, जमदाडीवस्ती, गुंडवस्ती. नवलेवाडी ३ कि.मी. सुरकुलवाडी ४ कि.मी.",
      "Hamlets named: Gaothan, Navlewadi, Surkulwadi, Nimdara vasti, Morshetwadi, Lalwadi, Paisawasti, Painwasti, Wadmal Wakhari vasti, Tukaiwasti, Deshmukh vasti, Hadki Hadwal vasti, Bedki vasti, Malwasti, Kanoba Mal vasti, Moldara vasti, Jamdadivasti, Gundwasti. Navlewadi 3 km. Surkulwadi 4 km.",
    ),
    text(
      "१ एप्रिल २०२५: कुटुंब संख्या ४५०. दुकाने ०३, हॉटेल ०२, सहकारी संस्था ०१, दुग्ध डेअरी ०१, पतसंस्था ००. शाळा प्राथमिक खोल्यांची संख्या ०७. उत्पन्नाचे स्रोत: घरपट्टी, पाणीपट्टी.",
      "1 April 2025: 450 households. Shops 3, hotels 2, cooperative societies 1, milk dairies 1, credit societies 0. Primary-school rooms: 7. Income sources named: house tax and water tax.",
    ),
    text(
      "लोकसंख्या सन २०११ च्या जनगणनेनुसार १७५५. त्याच नोंदीत घरगुती लोकसंख्या ४००० अशी वेगळी ओळ आहे.",
      "Population as per Census 2011: 1,755. The same brief also has a separate household-population line of 4,000.",
    ),
    text(
      "पायाभूत यादी: कुटुंबे ४०८, APL ३२७, BPL ८१. हातपंप ११, त्यापैकी ७ बंद. वाडीनिहाय कुटुंबे या ४०८ शी जुळतात: गावठाण १८३, नवलेवाडी ५४, सुरकुलवाडी ५१, मोलदरा ३७, कान्होबा माळ ११, बेडकी वस्ती ०७, माळवस्ती ०८, लालवाडी-निमदरा ३१, हाडकी हडवळा २६.",
      "Baseline list: 408 households, APL 327, BPL 81. Handpumps 11, of which 7 are closed. Hamlet household counts add to 408: Gaothan 183, Navlewadi 54, Surkulwadi 51, Moldara 37, Kanoba Mal 11, Bedki vasti 7, Malwasti 8, Lalwadi-Nimdara 31, Hadki Hadwal 26.",
    ),
  ],
  conflicts: text(
    "या नोंदीतील काही आकडे साइटवरील इतर स्रोतांशी जुळत नाहीत. कुटुंबे: यादी ४०८, १ एप्रिल २०२५ रोजी ४५०, जनगणना २०११ मध्ये ४२६. प्राथमिक शाळा: पान २ वर ०७, पान ५ च्या नमुन्यावर ०३, सुविधा यादी जनगणना निर्देशिकेची आहे. लोकसंख्या: जनगणना १७५५, घरगुती ओळ ४०००. क्षेत्र: ही नोंद १७९३.७३ हेक्टर, निर्देशिका २,०६८ हेक्टर. अंतर: ही नोंद ७२ आणि १२५ कि.मी., निर्देशिका सुमारे ६१ आणि १०५ कि.मी. पाझर तलाव: पान ३ आणि शेवटची नोंद तीन तलाव सांगते; पान ५ चा नमुना तलाव २ छापतो.",
    "Some figures in this brief do not match other sources already on the site. Households: 408 on the baseline list, 450 on 1 April 2025, and 426 in Census 2011. Primary schools: 7 on page 2, 3 on the page-5 form, and the facilities list from the census directory. Population: Census 1,755, and a household-population line of 4,000. Area: this brief prints 1,793.73 ha; the directory figure is 2,068 ha. Distances: this brief prints 72 km and 125 km; the directory figures are about 61 km and 105 km. Percolation tanks: page 3 and the closing note name three tanks; the page-5 form prints 2 tanks.",
  ),
  page5: text(
    "पान ५ हा छायाचित्रित नमुना आहे. वाचता आलेल्या नोंदी: गाव नळवणे, तालुका जुन्नर, जिल्हा पुणे, लोकसंख्या १७५५, आठवडी बाजार नाही, आठवडे बाजार शनिवार, व्यापारिक गाळे नाही, ग्रामपंचायत आहे, तलाठी नाही, आरोग्य केंद्र नाही, खाजगी दवाखाने नाही, पशुवैद्यकीय दवाखाना नाही, अंगणवाडी ०४, प्राथमिक शाळा ०३, कनिष्ठ आणि वरिष्ठ महाविद्यालय नाही, बँक नाही, सहकारी संस्था ०१, शेततळी ७१, ओढे ४, बंधारे २, तलाव २, नदी-कालवा-धरण नाही, मुख्य पिके बाजरी भुईमूग सोयाबीन, पोल्ट्री आहे, जवळचा बाजार बेल्हे १५ कि.मी. आणि २० मिनिटे, पाणीपुरवठा २ तास. पशुधन संख्या, पान ५ वरील क्षेत्र आणि अंतर, माध्यमिक शाळा, ग्रामसेवक आणि दुग्ध संस्था या नमुन्यावर स्पष्ट नव्हत्या, म्हणून त्या येथे दिल्या नाहीत.",
    "Page 5 is a photographed form. Cells that could be read: village Nalavane, taluka Junnar, district Pune, population 1,755, no weekly market, weekly market day Saturday, no commercial plots, Gram Panchayat present, no talathi, no health centre, no private clinic, no veterinary clinic, anganwadi 4, primary schools 3, no junior or senior college, no bank, cooperative society 1, farm ponds 71, streams 4, bandhare 2, tanks 2, no river, canal, or dam, main crops bajra, groundnut, and soybean, poultry present, nearest market Belhe 15 km and 20 minutes, water supply 2 hours. Livestock counts, the page-5 area and distance cells, the secondary-school cell, the gram-sevak cell, and the dairy cell were not clear, so they are not published.",
  ),
};

export const BRIEF_WATER = {
  href: "/village#brief-water",
  title: text("पाणी स्थिती, गाव माहिती नोंद", "Water status, village brief"),
  body: text(
    "पिण्याच्या पाण्याचे स्रोत: सार्वजनिक विहीर, हातपंप. पाझर तलाव: मोरशेत, पळसठिका, सुरकुलवाडी. मातीबंध ३५. सिमेंट बंधारे व दगडी बंधारे १७. शेतीसाठी दरवर्षी माहे डिसेंबरपर्यंत पाणीसाठा उपलब्ध असतो, असे या नोंदीत आहे. मोरशेत पाझर तलावाचे १००% लिकेज झाले आहे; बाराही महिने पाणी असते, दरवर्षी अंदाजे ३० ते ४०% पाणीसाठा शिल्लक असतो. पळसठिका आणि सुरकुलवाडी माहे मार्च अखेरपर्यंत पाणीसाठा टिकतो. कृषी विभाग, वन विभाग अंतर्गत सन २०१८/१९ मध्ये CCT झाले आहेत, मोरशेत पाझर तलावाच्या वरील बाजूस. नळवणे येथे सध्या पाणी टंचाई जाणवत आहे आणि चाऱ्याचा प्रश्न उद्भवत आहे. पाणी नसल्यामुळे गावात चाराटंचाई जाणवू लागली आहे. ही नोंद ग्रामपंचायत ठराव नाही.",
    "Drinking-water sources named: public well and handpump. Percolation tanks: Morshet, Palasthika, and Surkulwadi. Earthen bunds 35. Cement and stone bunds 17. The brief says crop-water storage is available each year through December. Morshet percolation tank is recorded as 100% silted; water remains through the twelve months, with about 30 to 40% storage left each year. Palasthika and Surkulwadi hold water through the end of March. CCT works under the Agriculture and Forest departments in 2018/19 are noted above Morshet percolation tank. The brief says water shortage is now felt in Nalavane and a fodder problem is arising. This note is not a Gram Panchayat resolution.",
  ),
  hamlets: text(
    "वाडीनिहाय स्थिती, या नोंदीनुसार: गावठाण हातपंप चालू आणि नळ योजना चालू; देशमुखवस्ती, मोलदरा, लालवाडी, नवलेवाडी, सुरकुलवाडी येथे पाणी आहे; गुंडवस्ती, वडमाळ, उबाळेवस्ती येथे पाण्याची पातळी खोल गेली आहे आणि पाणी नाही; गुंडवस्तीसाठी टँकर प्रस्ताव तयार. त्याच नोंदीत देशमुखवस्ती, मोलदरा, नवलेवाडी आणि गावठाण येथील नळ बंद असल्याचेही लिहिले आहे, आणि गावठाण हातपंप चालू आहेत. महसूल योजना सुरू आहे; विहीर व टाकीपर्यंत पाईपलाईन झाली आहे; गावठाण गुंडवस्ती व देशमुख वस्ती येथे लाईन टाकणे बाकी आहे. नवलेवाडी, सुरकुलवाडी, मोलदरा, कान्होबा माळ आणि हाडकी हडवळा येथे पाईपलाईन झाली असली तरी अंतर्गत पाईप लाईन व नळ कनेक्शन नसल्यामुळे पाणी वापरण्यास अडचणी येत आहेत. बेडकी वस्ती आणि माळवस्ती येथे पाईप लाईन गेलेली नाही. या ओळी चालू नळ म्हणून वाचू नयेत.",
    "Hamlet status in this brief: Gaothan handpump working and tap scheme running; water present at Deshmukh vasti, Moldara, Lalwadi, Navlewadi, and Surkulwadi; water table fallen and no water at Gundwasti, Wadmal, and Ubale vasti; a tanker proposal is ready for Gundwasti. The same brief also says taps are closed at Deshmukh vasti, Moldara, Navlewadi, and Gaothan, and that Gaothan handpumps are working. A revenue water-supply scheme is underway; pipeline to the well and tank is done; the line at Gaothan Gundwasti and Deshmukh vasti is still pending. At Navlewadi, Surkulwadi, Moldara, Kanoba Mal, and Hadki Hadwal, pipeline has been laid, but internal pipeline and tap connections are missing, so use of the water is obstructed. Bedki vasti and Malwasti have no pipeline. These lines are not to be read as a working tap supply.",
  ),
};

export const BRIEF_WORKS = {
  href: "/works#brief-works",
  title: text("गाव माहितीतील कामे", "Works named in the village brief"),
  body: text(
    "ही यादी गावाची संक्षिप्त माहिती – नळवणे मधील आहे. ती मंजूर विकास कामांची यादी नाही. महाराष्ट्र ग्रामीण रोजगार हमी योजनेअंतर्गत मौजे नळवणे येथे ६ विहिरींचे काम २०१४/२०१५ मध्ये पूर्ण झाले आहे. २०१५/२०१६ मध्ये म.ग्रा.रो.हमी योजनेअंतर्गत दोन विहिरींची कामे मंजूर आहेत. पाणलोट: मातीनाला बांध खोलीकरण ०७ पूर्ण; प्रस्तावित १३ मातीनाला बांध आणि सिमेंट नाला बांध १. योजनेत नावे: सलग समतल चर, नवीन सिमेंट काँक्रीट रस्ते, जुने मातीनाले दुरुस्ती व खोलीकरण, सामूहिक शेततळे, ठिबक सिंचन, तुषार सिंचन, पशुपालन, कुक्कुट पालन, पाणी अडवा पाणी जिरवा, वाड्या वस्त्यांना पिण्याच्या पाण्याची पाईप लाईन. साई मंदिर ते शिंदेवस्ती रस्त्याची मसुदा नोंद या यादीत नाही आणि सार्वजनिक यादीत प्रसिद्ध नाही.",
    "This list comes from the village brief गावाची संक्षिप्त माहिती – नळवणे. It is not the approved development-works list. Under the Maharashtra rural employment guarantee scheme, 6 well works at Mauje Nalavane were completed in 2014/2015. Two well works were sanctioned in 2015/2016. Watershed: 7 earthen nala-bund deepening works completed; 13 earthen nala bunds and 1 cement nala bund proposed. Scheme names: continuous contour trenches, new cement-concrete roads, repair and deepening of old earthen nalas, community farm ponds, drip irrigation, sprinkler irrigation, animal husbandry, poultry, Pani Adva Pani Jirva, and a drinking-water pipeline for hamlets. The draft Sai-temple to Shindevasti road is not in this list and is not published on the public works list.",
  ),
};

export const BRIEF_SCHEME_ITEMS: LocalText[] = [
  text("सलग समतल चर करणे. नाव गाव माहिती नोंदीतील आहे. लाभार्थी संख्या दिलेली नाही.", "Continuous contour trenches. The name is from the village brief. No beneficiary count is stated."),
  text("नवीन सिमेंट काँक्रीट रस्ते. नाव गाव माहिती नोंदीतील आहे. रक्कम दिलेली नाही.", "New cement-concrete roads. The name is from the village brief. No amount is stated."),
  text("जुने मातीनाल्यांचे दुरुस्ती करणे व खोलीकरण करणे.", "Repair and deepening of old earthen nalas."),
  text("सामूहिक शेततळे खोदणे.", "Digging community farm ponds."),
  text("शेतीसाठी ठिबक सिंचन योजना आणि तुषार सिंचन योजना. स्थानिक लाभार्थी संख्या या नोंदीत नाही.", "Drip and sprinkler irrigation schemes. This brief does not give a local beneficiary count."),
  text("पशुपालन योजना आणि कुक्कुट पालन योजना.", "Animal-husbandry and poultry schemes."),
  text("पाणी अडवा पाणी जिरवा योजना.", "Pani Adva Pani Jirva scheme."),
  text("वाड्या वस्त्यांना पिण्याच्या पाण्याची पाईप लाईन योजना. काही वाड्यांवर लाईन असली तरी कनेक्शन नसल्याची नोंद आहे.", "A drinking-water pipeline scheme for hamlets. The brief also records missing connections on some hamlet lines."),
];
