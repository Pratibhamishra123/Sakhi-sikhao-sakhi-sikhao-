/**
 * SAKHI SIKHO, SAKHI SIKHAO (सखी सीखो, सखी सिखाओ)
 * Bilingual Engine (Hindi & English), Multi-Role Switcher Demo,
 * Accessible FAQ Accordion & Pilot Form Handling.
 */

// ════════════════════════════════════════════════════════════════
// 1. COMPLETE BILINGUAL TRANSLATION DICTIONARY
// ════════════════════════════════════════════════════════════════
const translations = {
  hi: {
    skip_to_content: "मुख्य सामग्री पर जाएं (Skip to main content)",
    banner_badge: "अवधारणा व पायलट योजना",
    banner_women_only: "🔒 सीख, अध्यापन, बिक्री व डिलीवरी: केवल महिलाओं हेतु | ग्राहक: देश भर से कोई भी",
    banner_text: "यह झारखंड की महिलाओं के साथ मिलकर सीखने और जांचने का एक शुरुआती प्रयास है।",
    brand_title: "सखी सीखो, सखी सिखाओ",
    brand_tagline: "सीखो • सिखाओ • साथ बढ़ो",
    khortha_chip: "खोरठा — जल्द",

    my_roles_label: "मेरी भूमिकाएँ",
    role_drop_title: "एक खाता • कई भूमिकाएँ",
    role_student_opt: "विद्यार्थी (Student)",
    role_teacher_opt: "शिक्षिका (Teacher)",
    role_seller_opt: "विक्रेता (Seller)",
    role_delivery_opt: "डिलीवरी साथी (Delivery)",
    role_hub_opt: "संगी हब सदस्य (Hub)",
    role_drop_note: "✓ आप एक साथ सीख भी सकती हैं, सिखा भी सकती हैं और बेच भी सकती हैं।",

    nav_ways: "६ भूमिकाएं",
    nav_teacher: "शिक्षिका",
    nav_student: "विद्यार्थी",
    nav_hub: "संगी हब",
    nav_comp: "प्रतियोगिता",
    nav_seller: "विक्रेता",
    nav_customer: "खरीदार",
    nav_delivery: "डिलीवरी साथी",
    nav_faq: "सवाल-जवाब",

    hero_status_pill: "झारखंड की महिलाओं के लिए • प्रस्तावित पायलट योजना",
    hero_title_line1: "सीखो, सिखाओ,",
    hero_title_line2: "साथ बढ़ो",
    hero_subtitle: "घर की चारदीवारी से निकलकर अपने हुनर को पहचान दें। झारखंड की बहनों के लिए सुरक्षित, समर्पित मंच—जहां सीखना, सिखाना, बेचना और डिलीवरी सब महिलाएं ही संभालती हैं; और देश भर के कद्रदान हस्तनिर्मित उत्पाद खरीद सकते हैं।",
    hero_btn_learn: "सीखना शुरू करें",
    hero_btn_teach: "शिक्षिका बनें",
    safe_shield_title: "सुरक्षित व केवल महिलाओं के लिए सीख:",
    safe_shield_desc: "निजी फोन नंबर कभी साझा नहीं होते। सभी सवाल-जवाब केवल मंच के सुरक्षित लाइव व चैट बॉक्स में होते हैं।",
    hero_art_caption: "झारखंडी सोहराई एवं खोवर भित्ति-चित्रकला से प्रेरित मौलिक रेखांकन",

    ways_kicker: "भागीदारी के छह रास्ते",
    ways_title: "आप किस रूप में जुड़ना चाहती हैं?",
    ways_subtitle: "हर महिला की अपनी ताकत है। एक खाता होने पर भी आप एक से अधिक भूमिकाएं चुन सकती हैं। नीचे दिए किसी भी कार्ड पर क्लिक करके उसका पूरा विवरण देखें:",
    all_india_tag: "भारत भर के सभी लोगों हेतु (All Gender)",

    way_1_title: "शिक्षिका बनें (Teacher)",
    way_1_desc: "सिलाई, सोहराई, बुनाई या पाक कला की 5-चरणीय पारदर्शी जांच के बाद शिक्षिका बनें। प्रतिदिन 2 घंटे तक क्लास लें और संगी हब कार्यशाला में मार्गदर्शन दें।",
    way_1_btn: "शिक्षिका का पूरा विवरण देखें",

    way_2_title: "विद्यार्थी बनें (Student)",
    way_2_desc: "मुफ्त डेमो क्लास देखें, 8-चरणीय यात्रा से ऑनलाइन या केवल ऑफलाइन संगी हब कार्यशाला में अभ्यास करें। कम कीमत वाली लर्निंग किट व पूर्णता पत्र पाएं।",
    way_2_btn: "विद्यार्थी का पूरा विवरण देखें",

    way_3_title: "विक्रेता बनें (Seller)",
    way_3_desc: "हस्तनिर्मित सोहराई कला, आभूषण, बांस शिल्प या सिलाई के उत्पाद सूचीबद्ध करें। भुगतान केवल बिक्री के बाद: ७०% कारीगर दीदी का, ३०% साझा मंच का।",
    way_3_btn: "विक्रेता का पूरा विवरण देखें",

    way_4_title: "खरीदार बनें (Customer / Buyer)",
    way_4_desc: "पूरे भारत से कोई भी महिला या पुरुष बिना सदस्यता के सीधे प्रामाणिक झारखंडी हस्तशिल्प खरीद सकते हैं। दीदियों की सुरक्षा हेतु सीधा संपर्क बंद रहता है।",
    way_4_btn: "हाट व खरीदार विवरण देखें",

    way_5_title: "डिलीवरी साथी (Delivery Partner)",
    way_5_desc: "उन महिलाओं के लिए कमाई का स्वाभिमानी अवसर जिनके पास समय और स्वतंत्रता है। स्थानीय स्तर पर विक्रेता से हब तक सुरक्षित, दिन के समय डिलीवरी।",
    way_5_btn: "डिलीवरी साथी का विवरण देखें",

    way_6_title: "संगी हब से जुड़ें (Sangi Hub)",
    way_6_desc: "हर 15 दिन में 3–4 घंटे की प्रत्यक्ष संगी हब कार्यशाला। शिक्षिका से आमने-सामने मार्गदर्शन, किट संग्रह, सामग्री खरीद और समस्या समाधान।",
    way_6_btn: "संगी हब कार्यशाला विवरण देखें",

    sec_teacher_kicker: "भूमिका ०१ • शिक्षिका (Teacher)",
    sec_teacher_title: "शिक्षिका सत्यापन और कार्य प्रणाली",
    sec_teacher_subtitle: "झारखंड की कुशल दीदियों को सम्मानजनक शिक्षण मंच। 5-चरणीय पारदर्शी सत्यापन के बाद आप मंच शिक्षिका बनती हैं:",
    teach_step_heading: "५-चरणीय सत्यापन यात्रा (5-Step Verification)",
    tstep_1_title: "पंजीकरण (Registration)",
    tstep_1_desc: "अपना नाम, जिला और सिखाए जाने वाले हुनर का सरल विवरण भरें।",
    tstep_2_title: "पोर्टफोलियो व अनुभव (Portfolio & Experience)",
    tstep_2_desc: "काम के फोटो/वीडियो साझा करें। (विकल्प: पोर्टफोलियो न होने पर लाइव या प्रत्यक्ष डेमो द्वारा सत्यापन)।",
    tstep_3_title: "डेमो (Short Teaching Demo)",
    tstep_3_desc: "एक छोटी सी प्रक्रिया (जैसे सुई में धागा डालना या सोहराई की पहली लकीर खींचना) बोलकर समझाएं।",
    tstep_4_title: "मंच कौशल परख (Platform Skill Test)",
    tstep_4_desc: "सिखाने के धैर्य, भाषा की सरलता और मंच नियमों की बुनियादी परख।",
    tstep_5_title: "स्वीकृति (Approval as Platform Teacher)",
    tstep_5_desc: "मंच शिक्षिका के रूप में चयन। बैच शुरू करने का अधिकार।",

    tduty_1_title: "प्रतिदिन अधिकतम २ घंटे की क्लास",
    tduty_1_desc: "शिक्षिका प्रतिदिन अधिकतम 2 घंटे तक क्लास लेती हैं—या तो मंच पर लाइव क्लास, या फिर रिकॉर्डेड वीडियो पाठ अपलोड करके।",
    tduty_safe_note: "लाइव क्लास में विद्यार्थी सवाल पूछ सकती हैं; साथ ही मंच का सुरक्षित चैट/डाउट बॉक्स उपलब्ध रहता है। फोन नंबर कभी साझा नहीं किए जाते।",
    tduty_2_title: "संगी हब शिक्षिका (वैकल्पिक / Optional)",
    tduty_2_desc: "जो शिक्षिकाएं यात्रा कर सकती हैं, वे अपने स्थानीय क्षेत्र या जहां सबसे अधिक विद्यार्थी हों, वहां जाकर हर 15 दिन में एक बार 3–4 घंटे की इन-पर्सन संगी हब कार्यशाला आयोजित करती हैं और ऑफलाइन मार्गदर्शन देती हैं।",
    tduty_3_title: "जागरूकता व संपर्क (Outreach)",
    tduty_3_desc: "शिक्षिकाएं आसपास के गांवों/टोलों में जाकर बेटियों और परिवारों से बात करती हैं और उन्हें जुड़ने के लिए प्रेरित करती हैं। वे वेबसाइट पर रिपोर्ट दर्ज करती हैं।",
    tduty_outreach_rule: "फर्जी रिपोर्ट रोकने के लिए प्रोत्साहन राशि केवल सत्यापित भुगतान वाले दाखिलों (Verified Paid Enrolments) पर ही देय होगी।",
    tduty_4_title: "समान व निष्पक्ष मानदेय सिद्धांत (Fair Pay Principle)",
    tduty_4_desc: "मानदेय आपके अनुभव, सिखाए गए घंटों, कोर्स पूरा करने वाले विद्यार्थियों और उनकी प्रतिक्रिया (फीडबैक) पर आधारित होगा—इस बात पर नहीं कि आप कौन सा शिल्प सिखाती हैं। सोहराई, पेंटिंग, सिलाई, बांस शिल्प और आभूषण सभी समान रूप से आदरणीय हैं।",
    fair_pay_pending: "राशि: पायलट परीक्षण के दौरान तय की जाएगी (To be decided in pilot)",

    sec_student_kicker: "भूमिका ०२ • विद्यार्थी (Student) — केवल बेटियां/महिलाएं",
    sec_student_title: "विद्यार्थी सीखने की ८-चरणीय यात्रा",
    sec_student_subtitle: "सीखने से लेकर प्रमाण पत्र पाने तक का स्पष्ट, सुरक्षित और सहयोगपूर्ण सफर:",
    s_step_1_title: "रुचि चुनें",
    s_step_1_desc: "वेबसाइट खोलें और अपनी पसंद का हुनर चुनें (उदा. पेंटिंग → सोहराई खंड)।",
    s_step_2_title: "मुफ्त डेमो देखें",
    s_step_2_desc: "शुल्क देने से पहले संतुष्टि के लिए एक मुफ्त डेमो क्लास देखकर समझें।",
    s_step_3_title: "पंजीकरण व शुल्क",
    s_step_3_desc: "पंजीकरण करें और प्रस्तावित नाममात्र कोर्स शुल्क का भुगतान करें।",
    s_step_4_title: "मूल्य सूची (Price List)",
    s_step_4_desc: "देखें कि क्या-क्या शामिल है: क्लास, वीडियो, किट खर्च और कोर्स की समय-सीमा (उदा. 3 माह सोहराई)। किट बाजार से सस्ती, वैकल्पिक परंतु सशुल्क है।",
    s_step_5_title: "दैनिक सीख व उपस्थिति",
    s_step_5_desc: "रोजाना लाइव क्लास या रिकॉर्डेड वीडियो से सीखें। ऑनलाइन क्लास में उपस्थिति (Attendance) दर्ज होगी।",
    s_step_6_title: "संगी हब से किट संग्रह",
    s_step_6_desc: "पंजीकरण के समय बुक की गई किट नजदीकी संगी हब कार्यशाला में स्वयं लें (घर डिलीवरी नहीं)। पहला हफ्ता किट बिना भी शुरू हो जाता है।",
    s_step_7_title: "कोर्स पूर्णता प्रमाण पत्र",
    s_step_7_desc: "उपस्थिति + अभ्यास कार्य + मूल्यांकन पूरा करने पर कोर्स-पूर्णता प्रमाण पत्र (यह सरकारी डिग्री नहीं है)।",
    s_step_8_title: "अगले कोर्स में प्रवेश",
    s_step_8_desc: "अगला नया हुनर सीखने के लिए वही सरल प्रक्रिया, नया कोर्स शुल्क लागू होगा।",

    sample_course_badge: "नमूना कोर्स • पायलट तैयारी",
    sample_course_title: "सोहराई भित्ति-चित्रकला (Sohrai Painting)",
    sample_course_duration: "अवधि: ३ माह (3 Months)",
    sample_course_desc: "पारंपरिक मिट्टी-दीवार अंकन, प्राकृतिक रंगों का निर्माण, ब्रश व कंघी का उपयोग, पशु-पक्षी व वृक्ष आकृतियों का अभ्यास।",
    btn_watch_demo: "मुफ्त डेमो देखें (Free Demo)",

    offline_pill: "केवल ऑफलाइन विद्यार्थी मार्ग (Offline-Only Path)",
    offline_title: "जो बेटियां ऑनलाइन क्लास नहीं कर सकतीं, उनके लिए:",
    off_p1_head: "कार्यशाला हेतु एक बार पंजीकरण:",
    off_p1_body: "ऑनलाइन या सीधे संगी हब कार्यशाला के दिन वहां उपस्थित होकर पंजीकरण करें।",
    off_p2_head: "कम प्रस्तावित शुल्क:",
    off_p2_body: "ये केवल ऑफलाइन सीखती हैं, इसलिए इनका शुल्क ऑनलाइन विद्यार्थियों से कम प्रस्तावित है।",
    off_p3_head: "मार्गदर्शन व समस्या समाधान (शुरु से पूरी सीख नहीं):",
    off_p3_body: "महत्वपूर्ण: कार्यशाला में आपको मार्गदर्शन और शंका समाधान मिलता है, शून्य से पूरी सिलाई/पेंटिंग नहीं सिखाई जाती।",
    off_p4_head: "सामग्री व किट खरीद की सुविधा:",
    off_p4_body: "कार्यशाला में आकर कोई भी बहन सामग्री खरीद सकती है और किट ले सकती है। किट की घर डिलीवरी नहीं होती।",

    cal_title: "शिल्प-वार कार्यशाला चक्र (Sample Workshop Calendar):",
    cal_sample_tag: "नमूना / प्रस्तावित शेड्यूल",

    hub_kicker: "ऑनलाइन और ज़मीन का अटूट जोड़",
    hub_title: "संगी हब (Sangi Hub): गांव-टोले की अपनी चौपाल",
    hub_subtitle: "हर 15 दिन में 3–4 घंटे की प्रत्यक्ष ‘संगी हब कार्यशाला’। आमने-सामने अभ्यास, मार्गदर्शन और सहयोग।",
    hub_flow_1: "सीखें (LEARN)",
    hub_flow_2: "अभ्यास करें (PRACTISE)",
    hub_flow_3: "जुड़ें (CONNECT)",
    hub_features_title: "संगी हब कार्यशाला में क्या होगा?",
    hub_f1_head: "हर १५ दिन में ३–४ घंटे की कार्यशाला:",
    hub_f1_body: "नियमित अंतराल पर अभ्यास सत्र जहां दीदियां मिलकर नया हुनर आजमाएंगी और समस्याएं सुलझाएंगी।",
    hub_f2_head: "संगी हब शिक्षिका द्वारा संचालन:",
    hub_f2_body: "सत्यापित स्थानीय महिला प्रशिक्षिका व्यक्तिगत मार्गदर्शन और तकनीक सुधार में मदद करेंगी।",
    hub_f3_new_head: "किट वितरण, सामग्री खरीद व ऑफलाइन पंजीयन:",
    hub_f3_new_body: "विद्यार्थी अपनी बुक की गई किट लेंगी, नई सामग्री खरीद सकेंगी और नई बहनें ऑफलाइन फॉर्म भर सकेंगी।",
    hub_f4_head: "मांग व सुरक्षा के अनुसार स्थान:",
    hub_f4_body: "पंचायत भवन, आंगनबाड़ी या सुरक्षित सामुदायिक जगह, जहां पहुंचना हर बहन के लिए आसान हो।",
    hub_dual_role_text: "संगी हब की महिला सदस्य चाहें तो मंच पर विक्रेता (Seller) या डिलीवरी साथी (Delivery Partner) के रूप में भी कार्य कर सकती हैं।",
    hub_caption: "गाँव की चौपाल या सामुदायिक भवन में आमने-सामने सीखने का सौहार्दपूर्ण वातावरण",

    comp_kicker: "हुनर की पहचान व पुरस्कार",
    comp_title: "समय-समय पर प्रतियोगिताएं (Competitions)",
    comp_subtitle: "सीखने के बाद अपने उत्कृष्ट काम को प्रदर्शित करें। सबसे बेहतरीन कौशल और फिनिशिंग को मिलता है सम्मान:",
    comp_rule_title: "सत्यापित शिक्षिकाओं द्वारा निष्पक्ष मूल्यांकन",
    comp_rule_desc: "विद्यार्थी अपने बनाए उत्पादों के साथ प्रतियोगिता में भाग लेती हैं। मूल्यांकन वरिष्ठ शिक्षिकाओं के पैनल द्वारा इन 4 मानदंडों पर होता है:",
    r_badge_prize: "बॉक्स १ • नकद पुरस्कार (Prize)",
    r_prize_title: "विजेता को नकद पुरस्कार",
    r_prize_desc: "प्रतियोगिता जीतने वाली दीदी को नकद सम्मान राशि दी जाती है।",
    r_prize_status: "पुरस्कार राशि: पायलट में घोषित होगी (To be announced)",
    r_badge_purchase: "बॉक्स २ • उत्पाद खरीद राशि (Separate Payout)",
    r_purchase_title: "विजेता उत्पाद की मंच द्वारा खरीद",
    r_purchase_desc: "पुरस्कार से बिल्कुल अलग, मंच विजेता के उत्पाद को बिक्री हेतु उसकी लिखित सहमति और स्वामित्व स्पष्टता के साथ खरीद सकता है। इसका अलग से मूल्य चुकाया जाता है।",
    r_purchase_status: "विजेता दीदी की पूरी सहमति पर निर्भर",

    sec_seller_kicker: "भूमिका ०३ • विक्रेता (Seller) — केवल महिलाएं",
    sec_seller_title: "विक्रेता यात्रा व पारदर्शी आय ढांचा",
    sec_seller_subtitle: "कोई भी पंजीकृत महिला सदस्य विक्रेता बन सकती है। जब तक सामान बिकता नहीं, कोई शुल्क नहीं:",
    seller_flow_heading: "७-चरणीय विक्रेता प्रक्रिया (Seller Flow)",
    sf_1_head: "सदस्य पंजीकरण:",
    sf_1_body: "विद्यार्थी, शिक्षिका, संगी हब सदस्य या स्वतंत्र कारीगर के रूप में मंच सदस्य बनें।",
    sf_2_head: "महिला सत्यापन:",
    sf_2_body: "सरल पहचान जांच जिससे पुष्टि हो कि विक्रेता एक महिला सदस्य है (कोई संवेदनशील डेटा नहीं)।",
    sf_3_head: "उत्पाद फोटो अपलोड:",
    sf_3_body: "अपने हाथ से बने उत्पाद की 2–3 स्पष्ट तस्वीरें और विवरण अपलोड करें।",
    sf_4_head: "गुणवत्ता जांच व मूल्य निर्धारण:",
    sf_4_body: "मंच गुणवत्ता जांचकर अंतिम बिक्री मूल्य तय करता है जिसे विक्रेता देखकर स्वीकार करती है।",
    sf_5_head: "डिजिटल हाट में प्रदर्शन:",
    sf_5_body: "अनुमोदित उत्पाद देश भर के ग्राहकों को ऑनलाइन हाट में दिखने लगता है।",
    sf_6_head: "भुगतान केवल ग्राहक की खरीद के बाद:",
    sf_6_body: "जब तक ग्राहक ऑर्डर नहीं करता, कोई भुगतान या लेनदेन नहीं होता।",
    sf_7_head: "बिक्री उपरांत आय विभाजन:",
    sf_7_body: "मंच का हिस्सा ३०% (प्रस्तावित) और बाकी ७०% राशि सीधे विक्रेता दीदी की कमाई।",
    mflow_title: "पारदर्शी राशि प्रवाह (Money-Flow Diagram)",
    mflow_c: "ग्राहक भुगतान करता है (100%)",
    mflow_p: "मंच सेवा व संचालन (30%)",
    mflow_tag: "प्रस्तावित — परीक्षण के अधीन",
    mflow_s: "विक्रेता दीदी की कमाई (70%)",
    mflow_stag: "सीधा बैंक खाते में",
    income_disclaimer: "⚖️ स्पष्ट नोट: आमदनी की कोई गारंटी नहीं दी जा सकती। सफलता उत्पाद की गुणवत्ता, बाजार मांग, सही मूल्य और ग्राहक के भरोसे पर निर्भर करती है।",

    sec_customer_kicker: "भूमिका ०४ • खरीदार (Customer / Buyer)",
    sec_customer_title: "डिजिटल हाट: प्रामाणिक झारखंडी हस्तशिल्प",
    sec_customer_subtitle: "पूरे भारत से कोई भी व्यक्ति (महिला या पुरुष) बिना सदस्यता के खरीदारी कर सकता है। बिचौलियों के बिना सीधे महिला कारीगरों का समर्थन करें:",
    c_rule_all: "पूरे भारत से कोई भी खरीद सकता है",
    c_rule_privacy: "दीदियों की सुरक्षा: विक्रेता से सीधा संपर्क बंद",
    c_rule_pan: "पूरे भारत में डिलीवरी की योजना जारी है",
    sample_badge: "नमूना / जल्द आ रहा है",

    sec_delivery_kicker: "भूमिका ०५ • डिलीवरी साथी (Delivery Partner) — केवल महिलाएं",
    sec_delivery_title: "स्थानीय डिलीवरी साथी के रूप में स्वावलंबन",
    sec_delivery_subtitle: "उन महिलाओं के लिए कमाई का स्वाभिमानी अवसर जिनके पास समय और स्वतंत्रता है।",
    del_flow_title: "सत्यापन व भूमिका",
    del_flow_desc: "पंजीकरण करें → मंच केवल महिला होने का सरल सत्यापन करता है → डिलीवरी साथी के रूप में स्वीकृति मिलती है। कोई भी छात्रा, शिक्षिका या विक्रेता बहन भी इस भूमिका को साथ में ले सकती है।",
    del_safety_note: "सुरक्षा प्रथम: केवल दिन के समय, नजदीकी परिचित क्षेत्र में ही डिलीवरी।",
    del_work_title: "डिलीवरी साथी का काम",
    del_fee_pending: "प्रति-पार्सल कमाई: पायलट परीक्षण में तय की जाएगी",

    price_kicker: "पारदर्शी सोच",
    price_title: "प्रस्तावित शुल्क ढांचा — परीक्षण के अधीन",
    price_subtitle: "मंच को स्वावलंबी बनाए रखने हेतु केवल बुनियादी खर्चों की योजना है। कोई छिपा शुल्क नहीं:",
    fee_1_badge: "नाममात्र पंजीकरण",
    fee_1_title: "शिक्षिका / विद्यार्थी पंजीयन",
    fee_1_desc: "गंभीर सहभागिता और बुनियादी प्रोफाइल सत्यापन खर्च।",
    fee_2_badge: "प्रोत्साहन प्रमाण पत्र",
    fee_2_title: "कोर्स पूर्णता प्रमाण पत्र",
    fee_2_desc: "संगी हब से प्रिंटेड प्रमाण पत्र प्राप्त करने का न्यूनतम खर्च।",
    fee_3_badge: "हाट व्यवस्था व सेवा",
    fee_3_title: "मंच साझा शुल्क (बिक्री पर)",
    fee_3_desc: "केवल सफल बिक्री पर। बाकी ७०% विक्रेता दीदी का।",
    fee_4_badge: "केवल ऑफलाइन विद्यार्थी",
    fee_4_title: "संगी हब कार्यशाला शुल्क",
    fee_4_desc: "ऑनलाइन विद्यार्थियों की तुलना में कम बुनियादी शुल्क प्रस्तावित।",
    od_title: "पायलट में दीदियों के साथ तय किए जा रहे बिंदु (Open Decisions):",

    tr_top_btn: "शिक्षिका बनें – Register Now",
    tr_bottom_heading: "क्या आप भी शिक्षिका बनना चाहती हैं?",
    tr_bottom_desc: "अपना हुनर साझा करें और झारखंड की दूसरी महिलाओं को सिखाने के लिए हमारे मंच से जुड़ें।",
    tr_bottom_btn: "शिक्षिका बनें – Register Now",
    tr_already_started: "Already started? Log in to continue",
    tr_back_to_info: "Back to Teacher Information (वापस जाएं)",
    tr_logout: "लॉगआउट (Log Out)",
    tr_login_heading: "अपना आवेदन जारी रखें (Log in to Continue)",
    tr_login_sub: "अपनी ईमेल और पासवर्ड से लॉगिन करके रुका हुआ चरण या आवेदन स्थिति देखें।",
    tr_lbl_email: "ईमेल (Email)",
    tr_lbl_password: "पासवर्ड (Password)",
    tr_new_reg_link: "नया पंजीकरण करें (New Registration)",
    tr_login_btn: "लॉगिन करें (Log In)",
    tr_prog_1: "पंजीकरण (Register)",
    tr_prog_2: "पोर्टफोलियो (Portfolio)",
    tr_prog_3: "वीडियो (Demo Video)",
    tr_prog_4: "परीक्षा (Skill Test)",
    tr_prog_5: "परिणाम (Result)",
    tr_s1_heading: "चरण 1: व्यक्तिगत पंजीकरण एवं पात्रता (Step 1 of 5)",
    tr_s1_sub: "यह अवसर केवल झारखंड की लड़कियों और महिलाओं के लिए है (कोई आयु सीमा नहीं)।",
    tr_s2_heading: "अपना हुनर और अनुभव दिखाएं (Portfolio & Experience)",
    tr_s2_sub: "पोर्टफोलियो फोटो और पुराना शिक्षण अनुभव अनिवार्य नहीं है। आपके पास जो जानकारी हो वह साझा करें।",
    tr_s3_heading: "अपना हुनर वीडियो के माध्यम से दिखाएं (Teaching Demo Video)",
    tr_s3_sub: "अपने हुनर या किसी नई छात्रा को सिखाने का एक छोटा पहले से रिकॉर्ड किया वीडियो अपलोड करें (MP4, MOV या WebM, अधिकतम 200 MB)। कोई लाइव कॉल या ऑफलाइन टेस्ट जरूरी नहीं है।",
    tr_s4_heading: "मंच कौशल परीक्षा (Platform Skill Test)",
    tr_s5_heading: "चरण 5: कौशल परीक्षा परिणाम व आवेदन स्थिति (Step 5 of 5)",
    tr_back_teacher_btn: "← Back to Teacher Page (शिक्षिका पेज पर वापस जाएं)",

    faq_kicker: "स्पष्टता और भरोसा",
    faq_title: "अक्सर पूछे जाने वाले सवाल (FAQ)",
    faq_subtitle: "आपके मन में उठने वाले स्वाभाविक प्रश्नों के स्पष्ट और ईमानदार उत्तर:",
    faq_q1: "क्या पुरुष भी इस मंच से जुड़ सकते हैं?",
    faq_a1: "सीखना, सिखाना, बेचना और डिलीवरी केवल महिलाओं और बेटियों के लिए सुरक्षित और आरक्षित है। परंतु, खरीदार (ग्राहक) के रूप में भारत भर से कोई भी पुरुष या महिला हस्तनिर्मित उत्पाद खरीद सकते हैं।",
    faq_q2: "क्या उत्पाद बिकने के बाद ही भुगतान होता है?",
    faq_a2: "हाँ, बिल्कुल! जब तक कोई ग्राहक आपका सामान नहीं खरीदता, तब तक कोई लेनदेन या अग्रिम भुगतान नहीं होता। बिक्री होने के बाद ३०% मंच का प्रस्तावित शुल्क कटकर शेष ७०% सीधे विक्रेता दीदी को मिलता है।",
    faq_q3: "मैं ऑनलाइन क्लास नहीं कर सकती। मैं क्या करूँ?",
    faq_a3: "आप कम प्रस्तावित शुल्क पर नजदीकी ‘संगी हब कार्यशाला’ में ऑफलाइन भाग ले सकती हैं। याद रखें, कार्यशाला में अभ्यास, शंका समाधान और मार्गदर्शन मिलता है; शून्य से पूरी क्लास नहीं होती।",
    faq_q4: "क्या मेरी लर्निंग किट घर पर डिलीवर होगी?",
    faq_a4: "नहीं, लर्निंग किट की घर पर डिलीवरी नहीं होती। आप पंजीकरण के समय चुने गए नजदीकी संगी हब कार्यशाला में आकर स्वयं अपनी किट प्राप्त करती हैं। पहला हफ्ता किट बिना भी शुरू हो जाता है।",
    faq_q5: "क्या मैं एक से अधिक भूमिकाएं (Multiple Roles) ले सकती हूँ?",
    faq_a5: "हाँ! एक ही खाते से आप विद्यार्थी भी बन सकती हैं, शिक्षिका भी, अपना सामान भी बेच सकती हैं और डिलीवरी साथी या संगी हब सदस्य भी बन सकती हैं।",
    faq_q6: "क्या मिलने वाला प्रमाण पत्र सरकारी मान्यता प्राप्त है?",
    faq_a6: "नहीं। यह केवल 'कोर्स पूर्णता प्रमाण पत्र' (Course Completion Certificate) है जो यह दर्शाता है कि आपने सभी कार्य और अभ्यास पूरे किए हैं। यह कोई सरकारी डिग्री या डिप्लोमा नहीं है।",

    footer_mission: "झारखंड की ग्रामीण व कस्बाई महिलाओं के हुनर को सहेजने, सिखाने और स्वावलंबन से जोड़ने का एक निष्कपट सामुदायिक प्रयास।",
    footer_quick_links: "त्वरित संपर्क व लिंक",
    footer_contact_title: "संपर्क व संवाद",
    footer_contact_coming: "सीधा संपर्क: पायलट लॉन्च के समय जारी किया जाएगा (Coming soon)",
    footer_disclaimer: "⚠️ अवधारणा प्रस्ताव: यह वेबसाइट एक प्रस्तावित अवधारणा एवं पायलट अध्ययन हेतु तैयार की गई है। यह कोई सरकार द्वारा संचालित योजना या व्यावसायिक संस्था नहीं है।",
    footer_copy: "सभी अधिकार सामुदायिक हित में सुरक्षित।"
  },

  en: {
    skip_to_content: "Skip to main content",
    banner_badge: "Concept & Pilot Stage",
    banner_women_only: "🔒 Learn, Teach, Sell & Delivery: Women Only | Customers: Anyone across India",
    banner_text: "An early initiative to co-create with women of Jharkhand.",
    brand_title: "Sakhi Sikho, Sakhi Sikhao",
    brand_tagline: "Learn • Teach • Grow Together",
    khortha_chip: "Khortha — Soon",

    my_roles_label: "My Roles",
    role_drop_title: "One Account • Multiple Roles",
    role_student_opt: "Student (विद्यार्थी)",
    role_teacher_opt: "Teacher (शिक्षिका)",
    role_seller_opt: "Seller (विक्रेता)",
    role_delivery_opt: "Delivery Partner (डिलीवरी)",
    role_hub_opt: "Sangi Hub Member (हब)",
    role_drop_note: "✓ You can learn, teach, sell, and deliver all under one single profile.",

    nav_ways: "6 Ways to Join",
    nav_teacher: "Teacher",
    nav_student: "Student",
    nav_hub: "Sangi Hub",
    nav_comp: "Competitions",
    nav_seller: "Seller",
    nav_customer: "Shop / Buyer",
    nav_delivery: "Delivery Partner",
    nav_faq: "FAQ",

    hero_status_pill: "For the Women of Jharkhand • Proposed Pilot Initiative",
    hero_title_line1: "Learn, Teach,",
    hero_title_line2: "Grow Together",
    hero_subtitle: "Step forward from the courtyard and bring your skills into the light. A safe ecosystem for the women of Jharkhand—where learning, teaching, selling, and delivery are run by women, and conscious buyers across India can shop handmade crafts.",
    hero_btn_learn: "Start Learning",
    hero_btn_teach: "Teach with Us",
    safe_shield_title: "Safe & Women-Only Learning:",
    safe_shield_desc: "Personal phone numbers are never shared. Interaction takes place strictly via in-platform live Q&A and doubt boxes.",
    hero_art_caption: "Original line art inspired by traditional Sohrai & Khovar murals of Jharkhand",

    ways_kicker: "Six Ways to Participate",
    ways_title: "How Would You Like to Join?",
    ways_subtitle: "Every woman carries a unique strength. One account can hold multiple roles. Click any card below to view its complete detailed section:",
    all_india_tag: "For Everyone Across India (All Genders)",

    way_1_title: "Become a Teacher (शिक्षिका)",
    way_1_desc: "Join after a transparent 5-step verification. Teach up to 2 hours daily through live or recorded classes and guide local Sangi Hub Workshops.",
    way_1_btn: "View Teacher Details",

    way_2_title: "Become a Student (विद्यार्थी)",
    way_2_desc: "Watch a free demo class, follow our 8-step journey online or attend offline Sangi Hub Workshops. Affordable learning kits and completion certificate.",
    way_2_btn: "View Student Details",

    way_3_title: "Become a Seller (विक्रेता)",
    way_3_desc: "List your handmade Sohrai art, jewelry, bamboo craft, or embroidery. Payment only after a customer buys: 70% to artisan sister, 30% platform share.",
    way_3_btn: "View Seller Details",

    way_4_title: "Become a Buyer (खरीदार)",
    way_4_desc: "Anyone across India (women or men) can purchase authentic Jharkhand folk crafts without membership. Direct contact with sellers is restricted for privacy.",
    way_4_btn: "View Shop & Buyer Details",

    way_5_title: "Delivery Partner (डिलीवरी साथी)",
    way_5_desc: "An earning opportunity for women who have time and independence. Safe, daytime neighborhood first-mile and last-mile order handoffs.",
    way_5_btn: "View Delivery Details",

    way_6_title: "Join a Sangi Hub (संगी हब)",
    way_6_desc: "In-person 3–4 hour Sangi Hub Workshops every 15 days. Face-to-face teacher guidance, kit pickup, material purchases, and problem solving.",
    way_6_btn: "View Workshop Details",

    sec_teacher_kicker: "Role 01 • Teacher (शिक्षिका)",
    sec_teacher_title: "Teacher Verification & Platform Duties",
    sec_teacher_subtitle: "A dignified teaching space for skilled women. Become a platform teacher after our gentle 5-step verification:",
    teach_step_heading: "5-Step Verification Journey (५-चरणीय सत्यापन)",
    tstep_1_title: "1. Registration",
    tstep_1_desc: "Submit your name, district, and the craft you wish to teach.",
    tstep_2_title: "2. Portfolio & Experience",
    tstep_2_desc: "Share photos/videos of past work. (Alternative: in-person or live demo if you don't have photos).",
    tstep_3_title: "3. Short Demo",
    tstep_3_desc: "Explain a simple process (like threading a needle or drawing an initial Sohrai stroke).",
    tstep_4_title: "4. Platform Skill Test",
    tstep_4_desc: "A brief check of teaching patience, simple communication, and basic platform guidelines.",
    tstep_5_title: "5. Approval as Platform Teacher",
    tstep_5_desc: "Welcome as an approved trainer to launch batches and lead workshops.",

    tduty_1_title: "Up to 2 Hours of Class Daily",
    tduty_1_desc: "Teachers conduct up to 2 hours of class per day—either LIVE or by uploading RECORDED video lessons.",
    tduty_safe_note: "Students ask doubts in live sessions and through the in-platform chat box. Personal numbers are never shared.",
    tduty_2_title: "Sangi Hub Workshop Teacher (Optional)",
    tduty_2_desc: "Teachers who can travel conduct one in-person 3–4 hour Sangi Hub Workshop every 15 days in their area or where student density is highest.",
    tduty_3_title: "Awareness & Community Outreach",
    tduty_3_desc: "Teachers speak with local families and young women in nearby villages. They log reports through the website.",
    tduty_outreach_rule: "To prevent artificial reports, outreach incentives are granted only on verified paid student enrolments.",
    tduty_4_title: "Fair Pay Principle (निष्पक्ष मानदेय)",
    tduty_4_desc: "Payment is based on experience, teaching hours, course completers, and student feedback—never on which craft you teach. Sohrai, painting, stitching, bamboo, and jewellery are all equally valued.",
    fair_pay_pending: "Payment rates: To be decided during pilot testing",

    sec_student_kicker: "Role 02 • Student (विद्यार्थी) — Girls/Women Only",
    sec_student_title: "Student 8-Step Learning Journey",
    sec_student_subtitle: "A clear, supportive, and safe learning path from curiosity to completion:",
    s_step_1_title: "Choose Craft",
    s_step_1_desc: "Browse the platform and choose your craft (e.g. Painting → Sohrai).",
    s_step_2_title: "Watch Free Demo",
    s_step_2_desc: "Watch a complimentary sample lesson before paying any course fee.",
    s_step_3_title: "Register & Fee",
    s_step_3_desc: "Sign up and pay the nominal proposed course fee.",
    s_step_4_title: "Price List & Schedule",
    s_step_4_desc: "Transparent breakdown of classes, videos, schedule, and practice kit. Kits are below market rate, optional but paid.",
    s_step_5_title: "Daily Practice & Attendance",
    s_step_5_desc: "Learn daily via live classes or videos; online attendance is tracked.",
    s_step_6_title: "Kit Pickup at Sangi Hub",
    s_step_6_desc: "Collect your kit in person at the local Sangi Hub Workshop (no home delivery). The first week works even before your kit arrives.",
    s_step_7_title: "Completion Certificate",
    s_step_7_desc: "Complete attendance, tasks, and assessment to earn a Course Completion Certificate (not a government degree).",
    s_step_8_title: "Join Next Level",
    s_step_8_desc: "Continue learning new craft skills through the same simple process.",

    sample_course_badge: "Sample Course • Pilot Prep",
    sample_course_title: "Sohrai Traditional Painting",
    sample_course_duration: "Duration: 3 Months",
    sample_course_desc: "Traditional mud-wall composition, natural pigment preparation, comb & brush techniques, indigenous fauna motifs.",
    btn_watch_demo: "Watch Free Demo",

    offline_pill: "Offline-Only Student Path",
    offline_title: "For Young Women Who Cannot Attend Online:",
    off_p1_head: "One-Time Workshop Registration:",
    off_p1_body: "Register online or directly in person on the Sangi Hub Workshop day.",
    off_p2_head: "Lower Proposed Fee:",
    off_p2_body: "Since they learn solely offline, they pay a lower proposed fee than online students.",
    off_p3_head: "Guidance & Problem-Solving Session:",
    off_p3_body: "Important: The workshop provides targeted guidance and problem-solving; it is not a zero-to-advanced beginner class.",
    off_p4_head: "Material & Kit Access:",
    off_p4_body: "Collect practice kits and purchase materials directly at the hub. No home deliveries.",

    cal_title: "Sample Craft-Themed Workshop Cycles:",
    cal_sample_tag: "Sample / To be scheduled",

    hub_kicker: "Connecting Ground & Digital",
    hub_title: "Sangi Hub: The Village Courtyard for Learning",
    hub_subtitle: "Fortnightly 3–4 hour in-person Sangi Hub Workshops for direct hands-on practice and guidance.",
    hub_flow_1: "LEARN",
    hub_flow_2: "PRACTISE",
    hub_flow_3: "CONNECT",
    hub_features_title: "What Happens at a Sangi Hub Workshop?",
    hub_f1_head: "Every 15 Days for 3–4 Hours:",
    hub_f1_body: "Structured hands-on workshop to practice new craft techniques and resolve questions.",
    hub_f2_head: "Led by a Sangi Hub Teacher:",
    hub_f2_body: "Local verified woman trainer provides step-by-step guidance and encouragement.",
    hub_f3_new_head: "Kit Pickup, Material Sales & Offline Signup:",
    hub_f3_new_body: "Collect ordered kits, purchase raw materials, and register offline students.",
    hub_f4_head: "Safe & Convenient Locations:",
    hub_f4_body: "Organized in accessible local spots like panchayat buildings or community centers.",
    hub_dual_role_text: "Sangi Hub women members may also work as platform Sellers or Delivery Partners.",
    hub_caption: "Warm, respectful in-person learning in a village courtyard or community hall",

    comp_kicker: "Recognition & Awards",
    comp_title: "Periodic Craft Competitions (प्रतियोगिता)",
    comp_subtitle: "Showcase finished handmade pieces after your course. Best skills win honors:",
    comp_rule_title: "Fair Judging by Verified Teachers",
    comp_rule_desc: "Students participate with their handmade items, evaluated on 4 objective criteria:",
    r_badge_prize: "Box 1 • Cash Prize",
    r_prize_title: "Winner Cash Prize",
    r_prize_desc: "A cash prize awarded to the competition winner.",
    r_prize_status: "Prize amount: To be announced in pilot",
    r_badge_purchase: "Box 2 • Separate Product Purchase Payout",
    r_purchase_title: "Platform Purchase of Winning Product",
    r_purchase_desc: "Completely separate from the prize, the platform may purchase the winner's piece for showcase sale, subject to her written consent and clear ownership.",
    r_purchase_status: "Requires artisan's full consent",

    sec_seller_kicker: "Role 03 • Seller (विक्रेता) — Women Only",
    sec_seller_title: "Seller Journey & Transparent Income Flow",
    sec_seller_subtitle: "Any registered woman member can become a seller. No fees until an order is placed:",
    seller_flow_heading: "7-Step Seller Process",
    sf_1_head: "Member Registration:",
    sf_1_body: "Join as a student, teacher, Sangi Hub member, or independent woman artisan.",
    sf_2_head: "Identity Check:",
    sf_2_body: "Simple confirmation that the seller is a registered woman member (no sensitive data).",
    sf_3_head: "Upload Product Photos:",
    sf_3_body: "Share 2–3 clear pictures and description of your handmade item.",
    sf_4_head: "Quality Check & Price Setting:",
    sf_4_body: "Platform reviews quality and sets the fair selling price, accepted by the seller.",
    sf_5_head: "Showcase Listing:",
    sf_5_body: "The verified item goes live on the digital marketplace for buyers across India.",
    sf_6_head: "Payment ONLY After Sale:",
    sf_6_body: "No advance payment or transaction until a customer places and pays for an order.",
    sf_7_head: "Post-Sale Revenue Split:",
    sf_7_body: "30% platform share (proposed), 70% direct earnings to the artisan sister.",
    mflow_title: "Transparent Money-Flow Diagram",
    mflow_c: "Customer Pays (100%)",
    mflow_p: "Platform Services (30%)",
    mflow_tag: "Proposed — being tested",
    mflow_s: "Seller Sister Earnings (70%)",
    mflow_stag: "Direct to bank account",
    income_disclaimer: "⚖️ Honest Note: Income is not guaranteed. Success depends on product quality, demand, pricing, and customer trust.",

    sec_customer_kicker: "Role 04 • Customer / Buyer (खरीदार)",
    sec_customer_title: "Digital Haat: Authentic Jharkhand Crafts",
    sec_customer_subtitle: "Open to everyone across India (women or men) without membership. Support women artisans directly:",
    c_rule_all: "Open to anyone across India",
    c_rule_privacy: "Safety: Direct contact with sellers restricted",
    c_rule_pan: "Pan-India delivery network being planned",
    sample_badge: "Sample / Coming Soon",

    sec_delivery_kicker: "Role 05 • Delivery Partner (डिलीवरी साथी) — Women Only",
    sec_delivery_title: "Local Delivery Partner Opportunity",
    sec_delivery_subtitle: "An earning opportunity for women who have time and independence.",
    del_flow_title: "Verification & Role Approval",
    del_flow_desc: "Register → simple woman identity check → approved as DELIVERY PARTNER (not seller). Students, teachers, and sellers can also take this role.",
    del_safety_note: "Safety First: Daytime, nearby local area deliveries only.",
    del_work_title: "Scope of Work",
    del_fee_pending: "Per-order delivery fee: To be decided in pilot",

    price_kicker: "Transparent Philosophy",
    price_title: "Proposed Fee Structure — Under Testing",
    price_subtitle: "Planned solely to keep the community initiative self-sustaining. No hidden charges:",
    fee_1_badge: "Nominal Registration",
    fee_1_title: "Teacher / Student Registration",
    fee_1_desc: "Covers basic profile verification and ensures genuine participation.",
    fee_2_badge: "Completion Certificate",
    fee_2_title: "Course Completion Certificate",
    fee_2_desc: "Nominal printing and processing fee for Sangi Hub certificates.",
    fee_3_badge: "Showcase & Fulfillment",
    fee_3_title: "Platform Share on Sales",
    fee_3_desc: "30% only on successful customer orders. 70% goes to seller.",
    fee_4_badge: "Offline Students",
    fee_4_title: "Sangi Hub Workshop Fee",
    fee_4_desc: "Lower proposed fee for students attending only offline workshops.",
    od_title: "Open Decisions Being Validated in the Pilot:",

    tr_top_btn: "Become a Teacher – Register Now",
    tr_bottom_heading: "Want to become a Teacher too?",
    tr_bottom_desc: "Share your craft and join our platform to teach other women across Jharkhand.",
    tr_bottom_btn: "Become a Teacher – Register Now",
    tr_already_started: "Already started? Log in to continue",
    tr_back_to_info: "Back to Teacher Information",
    tr_logout: "Log Out",
    tr_login_heading: "Resume Your Application (Log in to Continue)",
    tr_login_sub: "Log in with your email and password to resume your saved step or view your status.",
    tr_lbl_email: "Email",
    tr_lbl_password: "Password",
    tr_new_reg_link: "Start New Registration",
    tr_login_btn: "Log In",
    tr_prog_1: "1. Registration",
    tr_prog_2: "2. Portfolio",
    tr_prog_3: "3. Demo Video",
    tr_prog_4: "4. Skill Test",
    tr_prog_5: "5. Result",
    tr_s1_heading: "Step 1: Personal Registration & Eligibility (Step 1 of 5)",
    tr_s1_sub: "This opportunity is exclusively for girls and women residing in Jharkhand (no age limit).",
    tr_s2_heading: "Show Your Skill & Experience (Portfolio & Experience)",
    tr_s2_sub: "Portfolio photos and previous teaching experience are optional. Share whatever you have.",
    tr_s3_heading: "Show Your Skill via Video (Teaching Demo Video)",
    tr_s3_sub: "Upload one pre-recorded video demonstrating your craft or teaching a beginner (MP4, MOV, or WebM, max 200 MB). No live call or offline demo required.",
    tr_s4_heading: "Platform Skill Test (मंच कौशल परीक्षा)",
    tr_s5_heading: "Step 5: Skill Test Result & Application Status",
    tr_back_teacher_btn: "← Back to Teacher Page",

    faq_kicker: "Clarity & Trust",
    faq_title: "Frequently Asked Questions (FAQ)",
    faq_subtitle: "Honest, direct answers to common questions about the initiative:",
    faq_q1: "Can men join this platform?",
    faq_a1: "Learning, teaching, selling, and delivery are reserved strictly for women. However, anyone across India of any gender can purchase handmade crafts as a customer.",
    faq_q2: "Do sellers get paid only after a product sells?",
    faq_a2: "Yes, exactly! No advance payments or fees are collected. Once a customer buys, 30% goes to the platform (proposed) and 70% goes directly to the seller sister.",
    faq_q3: "I cannot attend online. What can I do?",
    faq_a3: "You can join your nearest Sangi Hub Workshop offline at a lower proposed fee. Remember, the workshop provides practice and problem-solving, not a full beginner course from zero.",
    faq_q4: "Will my learning kit be delivered to my home?",
    faq_a4: "No, there is no home delivery for kits. You collect your practice kit in person at your chosen Sangi Hub Workshop. The first week begins even before your kit arrives.",
    faq_q5: "Can one woman hold multiple roles?",
    faq_a5: "Yes! With one account, you can be a student, teach a course, sell handmade crafts, and work as a delivery partner or Sangi Hub member.",
    faq_q6: "Is the certificate government-recognized?",
    faq_a6: "No. It is a Course Completion Certificate indicating that you finished course tasks. It is not an official government degree or diploma.",

    footer_mission: "A grassroots community initiative to nurture, teach, and celebrate the skills of women across Jharkhand.",
    footer_quick_links: "Quick Links",
    footer_contact_title: "Contact & Community",
    footer_contact_coming: "Direct contact channels will be published with the pilot launch (Coming soon)",
    footer_disclaimer: "⚠️ Concept Proposal: This platform represents an early concept and pilot proposal. It is not a government portal or commercial enterprise.",
    footer_copy: "All rights reserved in the community interest."
  }
};

// ════════════════════════════════════════════════════════════════
// 2. STATE & LANGUAGE SWITCHER
// ════════════════════════════════════════════════════════════════
let currentLang = 'hi';

function getSavedLanguage() {
  try {
    const saved = localStorage.getItem('sakhi_lang');
    if (saved === 'hi' || saved === 'en') {
      return saved;
    }
  } catch (e) {
    console.warn('LocalStorage access restricted:', e);
  }
  return 'hi';
}

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;

  try {
    localStorage.setItem('sakhi_lang', lang);
  } catch (e) {
    console.warn('LocalStorage save restricted:', e);
  }

  // Update Language Buttons
  const btnHi = document.getElementById('btn-lang-hi');
  const btnEn = document.getElementById('btn-lang-en');
  if (btnHi && btnEn) {
    if (lang === 'hi') {
      btnHi.classList.add('active');
      btnHi.setAttribute('aria-pressed', 'true');
      btnEn.classList.remove('active');
      btnEn.setAttribute('aria-pressed', 'false');
    } else {
      btnEn.classList.add('active');
      btnEn.setAttribute('aria-pressed', 'true');
      btnHi.classList.remove('active');
      btnHi.setAttribute('aria-pressed', 'false');
    }
  }

  // Translate all DOM elements with data-i18n
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = translations[lang][key];
      } else {
        el.textContent = translations[lang][key];
      }
    }
  });

  // Dynamic Document Title
  if (lang === 'hi') {
    document.title = "सखी सीखो, सखी सिखाओ | सीखो • सिखाओ • साथ बढ़ो (झारखंड पायलट)";
  } else {
    document.title = "Sakhi Sikho, Sakhi Sikhao | Learn • Teach • Grow Together (Jharkhand Pilot)";
  }
}

// ════════════════════════════════════════════════════════════════
// 3. MULTI-ROLE SWITCHER DEMO (Header Feature)
// ════════════════════════════════════════════════════════════════
function initRoleSwitcher() {
  const btn = document.getElementById('roleSwitcherBtn');
  const menu = document.getElementById('roleDropdownMenu');
  const label = document.getElementById('currentRoleLabel');
  if (!btn || !menu) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isShown = menu.classList.contains('show');
    if (isShown) {
      menu.classList.remove('show');
      btn.setAttribute('aria-expanded', 'false');
    } else {
      menu.classList.add('show');
      btn.setAttribute('aria-expanded', 'true');
    }
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !btn.contains(e.target)) {
      menu.classList.remove('show');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  // Update label based on checked roles
  const checkboxes = menu.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach((cb) => {
    cb.addEventListener('change', () => {
      let activeCount = 0;
      checkboxes.forEach(c => { if (c.checked) activeCount++; });
      if (label) {
        if (currentLang === 'hi') {
          label.textContent = activeCount > 1 ? `मेरी ${activeCount} भूमिकाएँ` : "मेरी भूमिकाएँ";
        } else {
          label.textContent = activeCount > 1 ? `My ${activeCount} Roles` : "My Roles";
        }
      }
    });
  });
}

// ════════════════════════════════════════════════════════════════
// 4. MOBILE NAVIGATION DRAWER
// ════════════════════════════════════════════════════════════════
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('main-nav');
  if (!menuBtn || !nav) return;

  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.contains('open');
    if (isOpen) {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    } else {
      nav.classList.add('open');
      menuBtn.setAttribute('aria-expanded', 'true');
    }
  });

  const navLinks = nav.querySelectorAll('.nav-link');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// ════════════════════════════════════════════════════════════════
// 5. ACCESSIBLE FAQ ACCORDION
// ════════════════════════════════════════════════════════════════
function initFaqAccordion() {
  const accordionButtons = document.querySelectorAll('.accordion-header');

  accordionButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const targetId = btn.getAttribute('aria-controls');
      const targetPanel = document.getElementById(targetId);

      // Close other panels
      accordionButtons.forEach((otherBtn) => {
        if (otherBtn !== btn) {
          otherBtn.setAttribute('aria-expanded', 'false');
          const otherPanelId = otherBtn.getAttribute('aria-controls');
          const otherPanel = document.getElementById(otherPanelId);
          if (otherPanel) otherPanel.hidden = true;
        }
      });

      // Toggle clicked panel
      if (isExpanded) {
        btn.setAttribute('aria-expanded', 'false');
        if (targetPanel) targetPanel.hidden = true;
      } else {
        btn.setAttribute('aria-expanded', 'true');
        if (targetPanel) targetPanel.hidden = false;
      }
    });
  });
}

// ════════════════════════════════════════════════════════════════
// 6. IN-PAGE TEACHER REGISTRATION WIZARD (Task 3)
// ════════════════════════════════════════════════════════════════
let demoBackendUnavailable =
  typeof window !== 'undefined' &&
  (window.location.protocol === 'file:' || window.location.hostname.endsWith('github.io'));

// Demo flow activation via ?demo=1 URL param (stored only in sessionStorage; old 5-tap removed)
(function initDemoQueryParam() {
  if (typeof window === 'undefined') return;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('demo') === '1') {
      sessionStorage.setItem('sakhi_demo', '1');
    }
  } catch (e) {}
})();

function isHiddenDemoFlagOn() {
  try {
    return typeof sessionStorage !== 'undefined' && sessionStorage.getItem('sakhi_demo') === '1';
  } catch (e) {
    return false;
  }
}

function isHiddenDemoActive() {
  return demoBackendUnavailable && isHiddenDemoFlagOn();
}

const demoMemory = {
  roleCounts: { student: 0, sangi_hub: 0, delivery: 0, seller: 0 },
  registrations: [],
  sellers: [],
  currentSeller: null,
  products: [],
  nextProductId: 1,
  teacherApplicant: null,
  teachers: [],
  teacherPortfolioImages: [],
  nextImgId: 1,
  teacherVideoUrl: '',
  testAttempt: null,
  nextAttemptId: 1
};

const DEMO_MSG_PASS_HI =
  'बधाई! आपने शिक्षिका कौशल परीक्षा सफलतापूर्वक पास कर ली है। आप Sakhi Sikho, Sakhi Sikhao मंच से शिक्षिका के रूप में जुड़ने के अगले चरण के लिए योग्य हैं।';
const DEMO_MSG_FAIL_HI =
  'आप इस बार परीक्षा में उत्तीर्ण नहीं हो सकीं। कृपया उपलब्ध होने पर दोबारा प्रयास करें।';

const DEMO_GENERAL_QUESTIONS = [
  {
    id: 9001,
    question_hi: 'यदि कक्षा में कोई नई छात्रा पहली बार सीखने में झिझक महसूस करे, तो शिक्षिका को क्या करना चाहिए?',
    question_en: 'If a new student feels hesitant while learning for the first time, what should the teacher do?',
    option_a_hi: 'उसे डांटकर शांत बैठ जाने को कहना', option_a_en: 'Scold her and ask her to sit quietly',
    option_b_hi: 'धैर्यपूर्वक उसका स्वागत करना और सरल उदाहरण से उसका आत्मविश्वास बढ़ाना', option_b_en: 'Warmly welcome her with patience and boost her confidence with simple examples',
    option_c_hi: 'कक्षा के बाकी छात्रों को उसका मज़ाक उड़ाने देना', option_c_en: 'Let other students tease her',
    option_d_hi: 'उसे सीधे सबसे कठिन कार्य करने को सौंपना', option_d_en: 'Immediately assign her the most difficult task',
    correct: 'B'
  },
  {
    id: 9002,
    question_hi: 'संगी हब कार्यशाला में समय प्रबंधन का सबसे अच्छा तरीका क्या है?',
    question_en: 'What is the best way to manage time during a Sangi Hub workshop?',
    option_a_hi: 'पूरा समय केवल व्याख्यान देना और अभ्यास न कराना', option_a_en: 'Lecture the entire time without hands-on practice',
    option_b_hi: 'समय को मार्गदर्शन, प्रत्यक्ष अभ्यास और शंका समाधान में संतुलित रूप से बांटना', option_b_en: 'Distribute time evenly between guidance, hands-on practice, and doubt solving',
    option_c_hi: 'कार्यशाला को 1 घंटे पहले ही समाप्त कर देना', option_c_en: 'End the workshop an hour early',
    option_d_hi: 'छात्रों को बिना किसी देखरेख के छोड़ देना', option_d_en: 'Leave students unsupervised',
    correct: 'B'
  },
  {
    id: 9003,
    question_hi: 'ऑनलाइन क्लास के दौरान किसी छात्रा के सवाल का जवाब देने का सही मंच नियम क्या है?',
    question_en: 'What is the proper platform rule for answering student queries during online classes?',
    option_a_hi: 'मंच के लाइव चैट/डाउट बॉक्स में सुरक्षित जवाब देना और निजी फोन नंबर न मांगना', option_a_en: 'Answer safely in platform live chat/doubt box and never share private phone numbers',
    option_b_hi: 'छात्रा को अपने निजी व्हाट्सएप पर मैसेज करने को कहना', option_b_en: 'Ask the student to message on personal WhatsApp',
    option_c_hi: 'सवाल को अनदेखा कर देना', option_c_en: 'Ignore the query',
    option_d_hi: 'छात्रा के घर जाकर जवाब देना', option_d_en: 'Visit the student at home',
    correct: 'A'
  },
  {
    id: 9004,
    question_hi: 'एक अच्छी शिक्षिका सीखने की गति के अंतर को कैसे संभालती है?',
    question_en: 'How does a good teacher handle differences in learning pace among students?',
    option_a_hi: 'केवल सबसे तेज़ छात्रा पर ध्यान देना', option_a_en: 'Focus only on the fastest student',
    option_b_hi: 'धीमी गति वाली छात्राओं को अतिरिक्त मार्गदर्शन और प्रोत्साहन देना', option_b_en: 'Provide extra patient guidance and encouragement to slower learners',
    option_c_hi: 'कक्षा की गति बहुत तेज़ कर देना', option_c_en: 'Speed up the class excessively',
    option_d_hi: 'कमज़ोर छात्राओं को क्लास से बाहर कर देना', option_d_en: 'Dismiss weaker students',
    correct: 'B'
  },
  {
    id: 9005,
    question_hi: 'छात्राओं के अभ्यास कार्य पर प्रतिक्रिया (Feedback) देने का सबसे अच्छा तरीका क्या है?',
    question_en: 'What is the best way to give feedback on students’ practice work?',
    option_a_hi: 'पहले उनकी मेहनत की सराहना करना, फिर स्पष्ट रूप से सुधार के बिंदु बताना', option_a_en: 'Appreciate their effort first, then gently explain specific improvements',
    option_b_hi: 'केवल गलतियाँ गिनवाना', option_b_en: 'Only point out mistakes harshly',
    option_c_hi: 'बिना देखे सही बता देना', option_c_en: 'Say everything is fine without checking',
    option_d_hi: 'दूसरों के सामने तुलना करना', option_d_en: 'Compare negatively with others',
    correct: 'A'
  }
];

function buildDemoSubjectQuestions(subject) {
  const s = subject || 'Craft';
  return [
    {
      id: 9101,
      question_hi: `${s} सिखाने की शुरुआत में छात्राओं को सबसे पहले क्या समझाना आवश्यक है?`,
      question_en: `What is essential to explain first when starting to teach ${s}?`,
      option_a_hi: 'सामग्री की सही पहचान, तैयारी और सुरक्षित उपयोग', option_a_en: 'Proper material identification, preparation, and safe handling',
      option_b_hi: 'सीधे बिक्री मूल्य तय करना', option_b_en: 'Directly setting selling prices',
      option_c_hi: 'बिना अभ्यास कठिन डिज़ाइन बनाना', option_c_en: 'Making complex designs without practice',
      option_d_hi: 'उपकरणों को बिना साफ किए रखना', option_d_en: 'Leaving tools uncleaned',
      correct: 'A'
    },
    {
      id: 9102,
      question_hi: `${s} उत्पाद की गुणवत्ता और फिनिशिंग बेहतर रखने के लिए क्या ज़रूरी है?`,
      question_en: `What is important for maintaining quality and finishing in ${s} products?`,
      option_a_hi: 'जल्दबाज़ी में काम पूरा करना', option_a_en: 'Rushing to finish work',
      option_b_hi: 'साफ़-सफाई, सही माप और अंतिम जांच करना', option_b_en: 'Neatness, accurate measurements, and final inspection',
      option_c_hi: 'कमज़ोर कच्ची सामग्री चुनना', option_c_en: 'Choosing weak raw materials',
      option_d_hi: 'बचे हुए रंग/धागे ऐसे ही छोड़ देना', option_d_en: 'Leaving loose threads or smudges',
      correct: 'B'
    },
    {
      id: 9103,
      question_hi: `यदि किसी छात्रा से ${s} के अभ्यास में गलती हो जाए, तो क्या सिखाना चाहिए?`,
      question_en: `If a student makes a mistake while practicing ${s}, what should be taught?`,
      option_a_hi: 'गलती को सुधारने का तरीका दिखाना और दोबारा अभ्यास कराना', option_a_en: 'Demonstrate how to correct the mistake and practice again',
      option_b_hi: 'पूरा काम फेंक देने को कहना', option_b_en: 'Tell her to throw away the whole piece',
      option_c_hi: 'गलती को छुपा देना', option_c_en: 'Hide the mistake',
      option_d_hi: 'कक्षा बंद कर देना', option_d_en: 'Stop the class',
      correct: 'A'
    },
    {
      id: 9104,
      question_hi: `${s} के रिकॉर्ड किए गए पाठ बनाते समय वीडियो कैसा होना चाहिए?`,
      question_en: `How should a recorded lesson video for ${s} be prepared?`,
      option_a_hi: 'अच्छी रोशनी, स्पष्ट आवाज़ और हाथों के काम का साफ़ दृश्य', option_a_en: 'Good lighting, clear audio, and a clear close-up of handwork',
      option_b_hi: 'अंधेरे कमरे में तेज़ संगीत के साथ', option_b_en: 'Dark room with loud music',
      option_c_hi: 'बिना किसी उदाहरण के केवल बोलना', option_c_en: 'Speaking without showing any demonstration',
      option_d_hi: 'बहुत तेज़ गति से बिना रुके दिखाना', option_d_en: 'Showing too fast without pauses',
      correct: 'A'
    },
    {
      id: 9105,
      question_hi: `${s} उत्पाद को हाट (Marketplace) में रखने से पहले किस बात पर ध्यान देना चाहिए?`,
      question_en: `What should be checked before listing a ${s} product on the marketplace?`,
      option_a_hi: 'टिकाऊपन, सही पैकेजिंग और स्पष्ट तस्वीर', option_a_en: 'Durability, proper packaging, and clear photos',
      option_b_hi: 'बिना विवरण लिखे सूचीबद्ध करना', option_b_en: 'Listing without any description',
      option_c_hi: 'धुंधली तस्वीर अपलोड करना', option_c_en: 'Uploading blurry photos',
      option_d_hi: 'दोषपूर्ण उत्पाद भेजना', option_d_en: 'Sending damaged items',
      correct: 'A'
    }
  ];
}

function shuffleDemoQuestionOptions(q) {
  const entries = [
    { key: 'A', hi: q.option_a_hi, en: q.option_a_en, isCorrect: q.correct === 'A' },
    { key: 'B', hi: q.option_b_hi, en: q.option_b_en, isCorrect: q.correct === 'B' },
    { key: 'C', hi: q.option_c_hi, en: q.option_c_en, isCorrect: q.correct === 'C' },
    { key: 'D', hi: q.option_d_hi, en: q.option_d_en, isCorrect: q.correct === 'D' }
  ];
  for (let i = entries.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [entries[i], entries[j]] = [entries[j], entries[i]];
  }
  const keys = ['A', 'B', 'C', 'D'];
  let newCorrect = 'A';
  const out = { id: q.id, question_hi: q.question_hi, question_en: q.question_en };
  entries.forEach((item, idx) => {
    const k = keys[idx].toLowerCase();
    out[`option_${k}_hi`] = item.hi;
    out[`option_${k}_en`] = item.en;
    if (item.isCorrect) newCorrect = keys[idx];
  });
  out.correct = newCorrect;
  return out;
}

function makeDemoError(status, message, code) {
  const err = new Error(message);
  err.status = status;
  if (code) err.code = code;
  return err;
}

function demoFormatApplicant() {
  const a = demoMemory.teacherApplicant;
  if (!a) return null;
  return {
    ...a,
    portfolioImages: demoMemory.teacherPortfolioImages.map((img) => ({
      id: img.id,
      original_name: img.original_name,
      url: img.url
    })),
    latestAttempt: demoMemory.testAttempt
      ? {
          id: demoMemory.testAttempt.id,
          attemptId: demoMemory.testAttempt.id,
          subject: demoMemory.testAttempt.subject,
          status: demoMemory.testAttempt.status,
          score: demoMemory.testAttempt.score,
          total: demoMemory.testAttempt.total,
          passed: demoMemory.testAttempt.passed,
          resultMessageHi: demoMemory.testAttempt.resultMessageHi,
          applicationStatus: a.status
        }
      : null
  };
}

async function handleDemoApi(url, options = {}) {
  const method = String(options.method || 'GET').toUpperCase();
  const parsed = new URL(url, 'http://demo.local');
  const path = parsed.pathname;
  let jsonBody = {};
  if (options.body && typeof options.body === 'string') {
    try { jsonBody = JSON.parse(options.body); } catch (e) {}
  }

  // 1) Role Registrations (Student, Sangi Hub, Delivery, Seller)
  if (path === '/api/roles/register' && method === 'POST') {
    const role = String(jsonBody.role || '').trim();
    const gender = String(jsonBody.gender || '').trim();
    const state = String(jsonBody.state || 'Jharkhand').trim();
    const full_name = String(jsonBody.full_name || '').trim();
    const email = String(jsonBody.email || '').trim().toLowerCase();
    const mobile = String(jsonBody.mobile || '').trim();

    if (gender === 'Male') {
      throw makeDemoError(403, 'Male applicants are not eligible. This opportunity is currently designed exclusively for girls and women.');
    }
    if (gender === 'Other') {
      throw makeDemoError(403, 'Only girls and women are eligible to register for this role.');
    }
    if (state !== 'Jharkhand') {
      throw makeDemoError(403, 'Currently open only to residents of Jharkhand.');
    }

    demoMemory.roleCounts[role] = (demoMemory.roleCounts[role] || 0) + 1;
    const seq = demoMemory.roleCounts[role];
    let regCode = '';
    let status = '';
    if (role === 'student') {
      regCode = `STDT-${String(seq).padStart(4, '0')}`;
      status = 'Registered – Awaiting Course Launch';
    } else if (role === 'sangi_hub') {
      regCode = `SHUB-${String(seq).padStart(4, '0')}`;
      status = 'Registered – Awaiting Meeting Information';
    } else if (role === 'delivery') {
      regCode = `DLVR-${String(seq).padStart(4, '0')}`;
      status = 'Registered – Awaiting First Delivery Order';
    } else if (role === 'seller') {
      regCode = seq % 2 === 1 ? 'SSSS1' : 'SSSS2';
      status = 'Registered – Seller ID Assigned';
    }

    const row = {
      id: demoMemory.registrations.length + 1,
      role,
      regCode,
      full_name,
      email,
      mobile,
      district: jsonBody.district || '',
      block: jsonBody.block || '',
      area_locality: jsonBody.area_locality || '',
      course: jsonBody.course || '',
      language: jsonBody.language || '',
      delivery_type: jsonBody.delivery_type || '',
      availability: jsonBody.availability || '',
      categories: Array.isArray(jsonBody.categories) ? jsonBody.categories : [],
      status,
      created_at: new Date().toISOString()
    };
    demoMemory.registrations.push(row);
    if (role === 'seller') demoMemory.sellers.push(row);
    return { ok: true, ...row };
  }

  // 2) Seller Verification & Product Upload + Public Marketplace
  if (path === '/api/seller/me' && method === 'GET') {
    if (!demoMemory.currentSeller) throw makeDemoError(401, 'Not verified');
    return { ok: true, sellerCode: demoMemory.currentSeller.regCode, csrfToken: 'demo-csrf' };
  }

  if (path === '/api/seller/logout' && method === 'POST') {
    demoMemory.currentSeller = null;
    return { ok: true };
  }

  if (path === '/api/seller/verify' && method === 'POST') {
    const code = String(jsonBody.sellerCode || '').trim().toUpperCase() || 'SSSS1';
    const mobile = String(jsonBody.mobile || '').trim() || '0000000000';
    let match = demoMemory.sellers.find((s) => s.regCode === code && s.mobile === mobile);
    if (!match) {
      match = {
        id: demoMemory.registrations.length + 1,
        role: 'seller',
        regCode: code === 'SSSS2' ? 'SSSS2' : 'SSSS1',
        full_name: 'Demo Seller',
        email: 'demo@example.com',
        mobile,
        district: 'Ranchi',
        status: 'Registered – Seller ID Assigned',
        created_at: new Date().toISOString()
      };
      demoMemory.sellers.push(match);
    }
    demoMemory.currentSeller = match;
    return { ok: true, sellerCode: match.regCode, csrfToken: 'demo-csrf' };
  }

  if (path === '/api/seller/products' && method === 'GET') {
    if (!demoMemory.currentSeller) throw makeDemoError(401, 'Not verified');
    const own = demoMemory.products.filter((p) => p.seller_reg_id === demoMemory.currentSeller.id);
    return { ok: true, products: own };
  }

  if (path === '/api/seller/products' && method === 'POST') {
    if (!demoMemory.currentSeller) throw makeDemoError(401, 'Please verify as a seller first.');
    const fd = options.body instanceof FormData ? options.body : null;
    const title = String(fd?.get('title') || '').trim();
    const category = String(fd?.get('category') || '').trim();
    const material = String(fd?.get('material') || '').trim();
    const description = String(fd?.get('description') || '').trim();
    const price = Number(fd?.get('price'));
    const quantity = Number(fd?.get('quantity'));
    const photos = fd ? fd.getAll('photos') : [];
    if (isHiddenDemoActive()) {
      const images = [];
      for (const f of photos) {
        if (f && f.name) images.push({ id: URL.createObjectURL(f), original_name: f.name });
      }
      const productId = demoMemory.nextProductId++;
      const prod = {
        id: productId,
        seller_reg_id: demoMemory.currentSeller.id,
        seller_code: demoMemory.currentSeller.regCode,
        title: title || 'Demo Craft Item',
        category: category || 'Painting',
        material: material || 'Natural Clay',
        description: description || 'Handmade Jharkhand craft.',
        price: Number.isFinite(price) && price > 0 ? price : 250,
        quantity: Number.isInteger(quantity) && quantity >= 1 ? quantity : 1,
        available: 1,
        status: 'Approved',
        images,
        imageIds: images.map((i) => i.id),
        created_at: new Date().toISOString()
      };
      demoMemory.products.unshift(prod);
      return { ok: true, productId, message: 'आपका उत्पाद समीक्षा के लिए भेज दिया गया है।' };
    }
    if (!title || !category || !material || !description || !Number.isFinite(price) || price <= 0 || !Number.isInteger(quantity) || quantity < 1) {
      throw makeDemoError(400, 'Please fill in all product fields with a positive price and whole quantity ≥ 1.');
    }
    if (!photos.length || photos.length > 4) {
      throw makeDemoError(400, 'Please select between 1 and 4 photos (JPG, PNG, or WebP).');
    }
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    const images = [];
    for (const f of photos) {
      if (!allowed.includes(f.type)) throw makeDemoError(400, 'Only JPG, PNG, and WebP images are allowed.');
      if (f.size > 5 * 1024 * 1024) throw makeDemoError(400, 'Each photo must be 5 MB or less.');
      images.push({ id: URL.createObjectURL(f), original_name: f.name });
    }
    const productId = demoMemory.nextProductId++;
    const prod = {
      id: productId,
      seller_reg_id: demoMemory.currentSeller.id,
      seller_code: demoMemory.currentSeller.regCode,
      title,
      category,
      material,
      description,
      price,
      quantity,
      available: 1,
      status: 'Approved',
      images,
      imageIds: images.map((i) => i.id),
      created_at: new Date().toISOString()
    };
    demoMemory.products.unshift(prod);
    return { ok: true, productId, message: 'आपका उत्पाद समीक्षा के लिए भेज दिया गया है।' };
  }

  if (path.startsWith('/api/seller/products/') && path.endsWith('/resubmit') && method === 'PUT') {
    if (!demoMemory.currentSeller) throw makeDemoError(401, 'Please verify as a seller first.');
    const parts = path.split('/');
    const id = Number(parts[4]);
    const prod = demoMemory.products.find((p) => p.id === id && p.seller_reg_id === demoMemory.currentSeller.id);
    if (!prod) throw makeDemoError(404, 'Product not found.');
    const fd = options.body instanceof FormData ? options.body : null;
    if (fd) {
      const title = String(fd.get('title') || '').trim();
      const category = String(fd.get('category') || '').trim();
      const material = String(fd.get('material') || '').trim();
      const description = String(fd.get('description') || '').trim();
      const price = Number(fd.get('price'));
      const quantity = Number(fd.get('quantity'));
        if (!isHiddenDemoActive() && (!title || !category || !material || !description || !Number.isFinite(price) || price <= 0 || !Number.isInteger(quantity) || quantity < 1)) {
        throw makeDemoError(400, 'Please fill in all product fields with a positive price and whole quantity ≥ 1.');
      }
      prod.title = title || prod.title;
      prod.category = category || prod.category;
      prod.material = material || prod.material;
      prod.description = description || prod.description;
      prod.price = Number.isFinite(price) && price > 0 ? price : prod.price;
      prod.quantity = Number.isInteger(quantity) && quantity >= 1 ? quantity : prod.quantity;
      const photos = fd.getAll('photos').filter((f) => f && f.name);
      if (photos.length) {
        const allowed = ['image/jpeg', 'image/png', 'image/webp'];
        const images = [];
        for (const f of photos) {
          if (!allowed.includes(f.type)) throw makeDemoError(400, 'Only JPG, PNG, and WebP images are allowed.');
          if (f.size > 5 * 1024 * 1024) throw makeDemoError(400, 'Each photo must be 5 MB or less.');
          images.push({ id: URL.createObjectURL(f), original_name: f.name });
        }
        prod.images = images;
        prod.imageIds = images.map((i) => i.id);
      }
    }
    prod.status = 'Approved';
    return { ok: true, message: 'आपका उत्पाद पुनः समीक्षा के लिए भेज दिया गया है।' };
  }

  if (path === '/api/products' && method === 'GET') {
    const cat = parsed.searchParams.get('category') || 'all';
    const search = (parsed.searchParams.get('search') || '').trim().toLowerCase();
    const list = demoMemory.products.filter((p) => {
      if (p.status !== 'Approved' || !p.available) return false;
      if (cat !== 'all' && p.category !== cat) return false;
      if (search && !(`${p.title} ${p.material} ${p.description}`.toLowerCase().includes(search))) return false;
      return true;
    });
    return { ok: true, products: list };
  }

  // 3) Teacher Registration (All 5 Steps)
  if (path === '/api/teacher/me' && method === 'GET') {
    return { ok: true, applicant: demoFormatApplicant(), csrfToken: 'demo-csrf' };
  }

  if (path === '/api/teacher/logout' && method === 'POST') {
    demoMemory.teacherApplicant = null;
    demoMemory.teacherPortfolioImages = [];
    demoMemory.teacherVideoUrl = '';
    demoMemory.testAttempt = null;
    return { ok: true };
  }

  if (path === '/api/teacher/login' && method === 'POST') {
    const email = String(jsonBody.email || '').trim().toLowerCase() || 'demo.teacher@local';
    const password = String(jsonBody.password || '');
    let match = demoMemory.teachers.find((t) => t.email.toLowerCase() === email);
    if (!match) {
      match = {
        id: demoMemory.teachers.length + 1,
        full_name: email.split('@')[0] || 'Demo Teacher',
        email,
        mobile: '',
        password,
        gender: 'Female',
        state: 'Jharkhand',
        district: 'Ranchi',
        current_step: 2,
        status: 'In Progress',
        skill_craft: '',
        years_practicing: '',
        taught_before: false,
        experience_desc: '',
        has_video: false,
        demo_video_name: '',
        subject: '',
        subject_other: '',
        _portfolioImages: [],
        _videoUrl: '',
        _testAttempt: null
      };
      demoMemory.teachers.push(match);
    }
    demoMemory.teacherApplicant = match;
    demoMemory.teacherPortfolioImages = match._portfolioImages || [];
    demoMemory.teacherVideoUrl = match._videoUrl || '';
    demoMemory.testAttempt = match._testAttempt || null;
    return { ok: true, applicant: demoFormatApplicant() };
  }

  if (path === '/api/teacher/step1' && method === 'PATCH') {
    if (!demoMemory.teacherApplicant) throw makeDemoError(401, 'Please register first.');
    const gender = String(jsonBody.gender || '').trim();
    const state = String(jsonBody.state || '').trim();
    const full_name = String(jsonBody.full_name || '').trim();
    const district = String(jsonBody.district || '').trim();
    if (gender === 'Male') {
      throw makeDemoError(403, 'Male applicants are not eligible. Only girls and women can register as teachers.', 'GENDER_MALE');
    }
    if (gender === 'Other') {
      throw makeDemoError(403, 'Only girls and women are eligible to register as teachers.', 'GENDER_OTHER');
    }
    if (state !== 'Jharkhand') {
      throw makeDemoError(403, 'Only residents of Jharkhand are eligible at this stage.', 'STATE_NOT_JHARKHAND');
    }
    if (full_name.length < 2 || !district) {
      throw makeDemoError(400, 'Please fill in all required fields.');
    }
    demoMemory.teacherApplicant.full_name = full_name;
    demoMemory.teacherApplicant.district = district;
    demoMemory.teacherApplicant.gender = gender;
    demoMemory.teacherApplicant.state = state;
    return { ok: true, applicant: demoFormatApplicant() };
  }

  if (path === '/api/teacher/register' && method === 'POST') {
    const gender = String(jsonBody.gender || '').trim();
    const state = String(jsonBody.state || '').trim();
    if (gender === 'Male') {
      throw makeDemoError(403, 'Male applicants are not eligible. Only girls and women can register as teachers.', 'GENDER_MALE');
    }
    if (gender === 'Other') {
      throw makeDemoError(403, 'Only girls and women are eligible to register as teachers.', 'GENDER_OTHER');
    }
    if (state && state !== 'Jharkhand') {
      throw makeDemoError(403, 'Only residents of Jharkhand are eligible at this stage.', 'STATE_NOT_JHARKHAND');
    }
    const emailClean = String(jsonBody.email || '').trim() || `demo.${Date.now()}@local`;
    const newApplicant = {
      id: demoMemory.teachers.length + 1,
      full_name: String(jsonBody.full_name || '').trim() || 'Demo Teacher',
      email: emailClean,
      mobile: String(jsonBody.mobile || '').trim(),
      password: String(jsonBody.password || ''),
      gender: gender || 'Female',
      state: state || 'Jharkhand',
      district: String(jsonBody.district || '').trim() || 'Ranchi',
      current_step: 2,
      status: 'In Progress',
      skill_craft: '',
      years_practicing: '',
      taught_before: false,
      experience_desc: '',
      has_video: false,
      demo_video_name: '',
      subject: '',
      subject_other: '',
      _portfolioImages: [],
      _videoUrl: '',
      _testAttempt: null
    };
    demoMemory.teachers.push(newApplicant);
    demoMemory.teacherApplicant = newApplicant;
    demoMemory.teacherPortfolioImages = newApplicant._portfolioImages;
    demoMemory.teacherVideoUrl = '';
    demoMemory.testAttempt = null;
    return { ok: true, applicant: demoFormatApplicant() };
  }

  if (path === '/api/teacher/step2' && method === 'POST') {
    if (!demoMemory.teacherApplicant) throw makeDemoError(401, 'Please register first.');
    const fd = options.body instanceof FormData ? options.body : null;
    const files = fd ? fd.getAll('images') : [];
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    for (const f of files) {
      if (!f || !f.name) continue;
      if (!allowed.includes(f.type)) throw makeDemoError(400, 'Only JPG, PNG, and WebP images are allowed.');
      if (f.size > 5 * 1024 * 1024) throw makeDemoError(400, `"${f.name}" exceeds 5 MB limit.`);
      demoMemory.teacherPortfolioImages.push({
        id: demoMemory.nextImgId++,
        original_name: f.name,
        url: URL.createObjectURL(f)
      });
    }
    if (fd) {
      demoMemory.teacherApplicant.skill_craft = String(fd.get('skill_craft') || '').trim();
      demoMemory.teacherApplicant.years_practicing = String(fd.get('years_practicing') || '').trim();
      demoMemory.teacherApplicant.taught_before = fd.get('taught_before') === 'true';
      demoMemory.teacherApplicant.experience_desc = String(fd.get('experience_desc') || '').trim();
    }
    if (fd?.get('saveOnly') !== 'true') {
      demoMemory.teacherApplicant.current_step = Math.max(demoMemory.teacherApplicant.current_step, 3);
    }
    return { ok: true, applicant: demoFormatApplicant() };
  }

  if (path.startsWith('/api/teacher/portfolio-image/') && method === 'DELETE') {
    const id = Number(path.split('/').pop());
    demoMemory.teacherPortfolioImages = demoMemory.teacherPortfolioImages.filter((i) => i.id !== id);
    if (demoMemory.teacherApplicant) {
      demoMemory.teacherApplicant._portfolioImages = demoMemory.teacherPortfolioImages;
    }
    return { ok: true, applicant: demoFormatApplicant() };
  }

  if (path === '/api/teacher/step3/continue' && method === 'POST') {
    if (!demoMemory.teacherApplicant) throw makeDemoError(401, 'Please register first.');
    demoMemory.teacherApplicant.current_step = Math.max(demoMemory.teacherApplicant.current_step, 4);
    return { ok: true, applicant: demoFormatApplicant() };
  }

  if (path === '/api/teacher/test/start' && method === 'POST') {
    if (!demoMemory.teacherApplicant) throw makeDemoError(401, 'Please register first.');
    const subject = String(jsonBody.subject || '').trim();
    const subject_other = String(jsonBody.subject_other || '').trim();
    if (!subject) throw makeDemoError(400, 'Please select a subject.');
    demoMemory.teacherApplicant.subject = subject;
    demoMemory.teacherApplicant.subject_other = subject_other;
    const effSubj = subject === 'Other' && subject_other ? subject_other : subject;

    if (!demoMemory.testAttempt || demoMemory.testAttempt.status !== 'in_progress') {
      const fullBank = [...buildDemoSubjectQuestions(effSubj), ...DEMO_GENERAL_QUESTIONS].map(shuffleDemoQuestionOptions);
      demoMemory.testAttempt = {
        id: demoMemory.nextAttemptId++,
        subject: effSubj,
        status: 'in_progress',
        deadline: Date.now() + 20 * 60 * 1000,
        fullBank,
        answers: {},
        score: null,
        total: 10,
        passed: false,
        resultMessageHi: ''
      };
      if (demoMemory.teacherApplicant) {
        demoMemory.teacherApplicant._testAttempt = demoMemory.testAttempt;
      }
    }

    const sanitizedQuestions = demoMemory.testAttempt.fullBank.map(({ correct, ...rest }) => rest);
    return {
      ok: true,
      status: 'in_progress',
      attemptId: demoMemory.testAttempt.id,
      subject: demoMemory.testAttempt.subject,
      deadline: demoMemory.testAttempt.deadline,
      serverNow: Date.now(),
      questions: sanitizedQuestions,
      savedAnswers: demoMemory.testAttempt.answers
    };
  }

  if (path === '/api/teacher/test/attempt' && method === 'GET') {
    if (!demoMemory.testAttempt) throw makeDemoError(404, 'No attempt');
    if (demoMemory.testAttempt.status === 'submitted') {
      return {
        ok: true,
        status: 'submitted',
        result: {
          ...demoMemory.testAttempt,
          applicantName: demoMemory.teacherApplicant?.full_name || '',
          applicationStatus: demoMemory.teacherApplicant?.status || ''
        }
      };
    }
    const sanitizedQuestions = demoMemory.testAttempt.fullBank.map(({ correct, ...rest }) => rest);
    return {
      ok: true,
      status: 'in_progress',
      attemptId: demoMemory.testAttempt.id,
      subject: demoMemory.testAttempt.subject,
      deadline: demoMemory.testAttempt.deadline,
      serverNow: Date.now(),
      questions: sanitizedQuestions,
      savedAnswers: demoMemory.testAttempt.answers
    };
  }

  if (path === '/api/teacher/test/answer' && method === 'POST') {
    if (!demoMemory.testAttempt || demoMemory.testAttempt.status !== 'in_progress') {
      throw makeDemoError(400, 'Test already submitted or inactive.');
    }
    const qId = String(jsonBody.questionId || '');
    const opt = String(jsonBody.selectedOption || '').toUpperCase();
    if (qId && ['A', 'B', 'C', 'D'].includes(opt)) {
      demoMemory.testAttempt.answers[qId] = opt;
    }
    return { ok: true };
  }

  if (path === '/api/teacher/test/submit' && method === 'POST') {
    if (!demoMemory.testAttempt) throw makeDemoError(404, 'No active attempt');
    const att = demoMemory.testAttempt;
    if (att.status !== 'submitted') {
      let score = 0;
      for (const q of att.fullBank) {
        if ((att.answers[String(q.id)] || '').toUpperCase() === q.correct) {
          score += 1;
        }
      }
      att.score = score;
      att.total = att.fullBank.length;
      att.passed = score >= 5;
      att.status = 'submitted';
      att.resultMessageHi = att.passed ? DEMO_MSG_PASS_HI : DEMO_MSG_FAIL_HI;
      if (demoMemory.teacherApplicant) {
        demoMemory.teacherApplicant.current_step = 5;
        demoMemory.teacherApplicant.status = att.passed ? 'Passed – Awaiting Admin Approval' : 'Not Passed';
      }
    }
    return {
      ok: true,
      result: {
        attemptId: att.id,
        status: 'submitted',
        applicantName: demoMemory.teacherApplicant?.full_name || '',
        subject: att.subject,
        score: att.score,
        total: att.total,
        passed: att.passed,
        applicationStatus: demoMemory.teacherApplicant?.status || '',
        resultMessageHi: att.resultMessageHi
      },
      applicant: demoFormatApplicant()
    };
  }

  throw makeDemoError(404, getServerOfflineMessage('default'));
}

function getServerOfflineMessage(context = 'default') {
  if (context === 'registration') {
    return 'पंजीकरण जल्द शुरू होंगे (Registrations opening soon)';
  }
  return 'यह सुविधा जल्द आ रही है (Coming soon)';
}

function showDemoRegistrationComplete({ name, regId }) {
  const existing = document.getElementById('demoRegCompleteScreen');
  if (existing) existing.remove();
  const overlay = document.createElement('div');
  overlay.id = 'demoRegCompleteScreen';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.style.cssText =
    'position:fixed;inset:0;z-index:9999;background:var(--c-bg);color:var(--c-text);font-family:var(--font-body);display:flex;align-items:center;justify-content:center;padding:1.5rem;';
  overlay.innerHTML = `
    <div class="tr-card" style="max-width:520px;width:100%;text-align:center;padding:2.25rem 1.75rem;border:2px solid var(--c-sal);background:var(--c-card);">
      <div style="font-size:2.5rem;margin-bottom:0.75rem;">✓</div>
      <h2 style="font-family:var(--font-display);color:var(--c-sal-dark);font-size:1.75rem;margin:0 0 0.75rem;">Registration Complete</h2>
      <div class="tr-detail-grid" style="margin:1.25rem 0;text-align:left;">
        <div class="tr-detail-item"><label>Name</label><strong>${escapeHTML(name || '')}</strong></div>
        <div class="tr-detail-item"><label>Registration ID</label><strong>${escapeHTML(regId || '')}</strong></div>
      </div>
      <button type="button" id="demoRegBackHomeBtn" class="btn btn-secondary btn-large" style="margin-top:0.5rem;">Back to Home</button>
    </div>
  `;
  document.body.appendChild(overlay);
  document.getElementById('demoRegBackHomeBtn').addEventListener('click', () => {
    overlay.remove();
    const hero = document.getElementById('hero');
    if (hero) hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

async function apiFetch(url, options = {}, context = 'default') {
  if (isHiddenDemoActive()) {
    return handleDemoApi(url, options);
  }
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;
  const headers = { ...(options.headers || {}) };
  if (!isFormData && options.body !== undefined && !headers['Content-Type'] && !headers['content-type']) {
    headers['Content-Type'] = 'application/json';
  }
  let res;
  try {
    res = await fetch(url, {
      credentials: 'same-origin',
      ...options,
      headers
    });
  } catch (netErr) {
    demoBackendUnavailable = true;
    if (isHiddenDemoFlagOn()) {
      return handleDemoApi(url, options);
    }
    const err = new Error(getServerOfflineMessage(context));
    err.isOffline = true;
    throw err;
  }

  const rawText = await res.text();
  let data = null;
  let isJson = false;
  if (rawText) {
    try {
      data = JSON.parse(rawText);
      isJson = data !== null && typeof data === 'object';
    } catch (e) {
      isJson = false;
    }
  }

  const isStaticOrServerDown =
    res.status === 405 || res.status === 501 || res.status >= 500 ||
    (res.status === 404 && !isJson) ||
    !isJson;

  if (!res.ok) {
    if (isStaticOrServerDown) {
      demoBackendUnavailable = true;
      if (isHiddenDemoFlagOn()) {
        return handleDemoApi(url, options);
      }
      const err = new Error((isJson && data?.error) || getServerOfflineMessage(context));
      err.isOffline = true;
      err.status = res.status;
      throw err;
    }
    const err = new Error(data.error || data.message || 'Request failed.');
    err.status = res.status;
    err.code = data.code;
    throw err;
  }

  if (!isJson) {
    demoBackendUnavailable = true;
    if (isHiddenDemoFlagOn()) {
      return handleDemoApi(url, options);
    }
    const err = new Error(getServerOfflineMessage(context));
    err.isOffline = true;
    err.status = res.status;
    throw err;
  }
  return data;
}

function escapeHTML(str) {
  return String(str ?? '').replace(/[&<>'"]/g,
    (tag) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

function initTeacherRegistration() {
  const teacherSection = document.getElementById('section-teacher');
  const infoView = document.getElementById('teacherInfoView');
  const regView = document.getElementById('teacherRegView');
  if (!teacherSection || !infoView || !regView) return;

  const btnTop = document.getElementById('btnOpenTeacherRegTop');
  const btnBottom = document.getElementById('btnOpenTeacherRegBottom');
  const btnLoginTop = document.getElementById('btnOpenTeacherLoginTop');
  const btnLoginBottom = document.getElementById('btnOpenTeacherLoginBottom');
  const btnBack = document.getElementById('btnBackToTeacherInfo');
  const btnDoneBack = document.getElementById('trDoneBackBtn');
  const btnToggleLogin = document.getElementById('btnToggleLoginView');
  const btnCancelLogin = document.getElementById('btnCancelLogin');
  const btnLogout = document.getElementById('btnTeacherLogout');
  const loginPanel = document.getElementById('teacherLoginPanel');
  const offlineBanner = document.getElementById('teacherServerOffline');
  const statusBanner = document.getElementById('teacherStatusBanner');
  const progressBar = document.getElementById('teacherProgressSteps');
  const stepGlobalMsg = document.getElementById('trStepGlobalMsg');

  let currentApplicant = null;
  let currentStepNum = 1;
  let activeTest = null; // { attemptId, subject, deadline, questions, savedAnswers }
  let currentQIdx = 0;
  let serverTimeOffset = 0;
  let timerInterval = null;
  let submittingTest = false;
  let serverConfig = { requireDemoVideo: true, maxImageMb: 5, maxVideoMb: 200 };

  function showStepMessage(msg, type = 'info') {
    if (!msg) {
      stepGlobalMsg.classList.add('hidden');
      stepGlobalMsg.textContent = '';
      return;
    }
    stepGlobalMsg.className = `tr-alert tr-alert-${type}`;
    stepGlobalMsg.textContent = msg;
    stepGlobalMsg.classList.remove('hidden');
  }

  function openRegPanel({ showLogin = false } = {}) {
    infoView.classList.add('hidden');
    regView.hidden = false;
    regView.classList.remove('hidden');

    if (showLogin && !currentApplicant) {
      showLoginForm(true);
    } else {
      showLoginForm(false);
    }
    teacherSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function closeRegPanel() {
    regView.classList.add('hidden');
    regView.hidden = true;
    infoView.classList.remove('hidden');
    teacherSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function showLoginForm(show) {
    if (show) {
      loginPanel.classList.remove('hidden');
      progressBar.classList.add('hidden');
      for (let i = 1; i <= 5; i++) document.getElementById(`tStep${i}`)?.classList.add('hidden');
      document.getElementById('trLoginError').classList.add('hidden');
    } else {
      loginPanel.classList.add('hidden');
      progressBar.classList.remove('hidden');
      goToStep(currentStepNum);
    }
  }

  function goToStep(stepNum) {
    currentStepNum = Math.max(1, Math.min(5, stepNum));
    for (let i = 1; i <= 5; i++) {
      const el = document.getElementById(`tStep${i}`);
      if (el) el.classList.toggle('hidden', i !== currentStepNum);
    }
    progressBar.querySelectorAll('.tr-prog-step').forEach((li) => {
      const s = Number(li.getAttribute('data-step'));
      li.classList.toggle('active', s === currentStepNum);
      li.classList.toggle('done', s < currentStepNum);
    });
    showStepMessage('');
    if (!regView.classList.contains('hidden') && loginPanel.classList.contains('hidden')) {
      const targetHash = `#/teacher/register/${currentStepNum}`;
      if (window.location.hash.startsWith('#/teacher/') && window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
    }
  }

  async function apiJson(url, options = {}) {
    const ctx = url.includes('/test/') ? 'test' : 'registration';
    return apiFetch(url, options, ctx);
  }

  function syncApplicantToUI(app) {
    currentApplicant = app;
    if (!app) {
      statusBanner.classList.add('hidden');
      btnLogout.classList.add('hidden');
      btnToggleLogin.classList.remove('hidden');
      // Unlock Step 1 fields
      ['trEmail', 'trMobile', 'trGender', 'trState', 'trPassword'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.disabled = false;
      });
      document.getElementById('trPasswordGroup')?.classList.remove('hidden');
      document.getElementById('trConsentLabel')?.classList.remove('hidden');
      return;
    }

    statusBanner.classList.remove('hidden');
    btnLogout.classList.remove('hidden');
    btnToggleLogin.classList.add('hidden');
    document.getElementById('trBannerName').textContent = app.full_name;
    document.getElementById('trBannerDistrict').textContent = `${app.district}, ${app.state}`;
    document.getElementById('trBannerStatus').textContent = app.status;

    // Populate Step 1 (keep identity fields locked once registered)
    document.getElementById('trFullName').value = app.full_name || '';
    document.getElementById('trEmail').value = app.email || '';
    document.getElementById('trMobile').value = app.mobile || '';
    document.getElementById('trGender').value = app.gender || 'Female';
    document.getElementById('trState').value = app.state || 'Jharkhand';
    document.getElementById('trDistrictGroup').classList.remove('hidden');
    document.getElementById('trDistrict').value = app.district || '';
    document.getElementById('trEmail').disabled = true;
    document.getElementById('trMobile').disabled = true;
    document.getElementById('trGender').disabled = true;
    document.getElementById('trState').disabled = true;
    document.getElementById('trPasswordGroup')?.classList.add('hidden');
    document.getElementById('trConsentLabel')?.classList.add('hidden');

    // Populate Step 2
    document.getElementById('trSkillCraft').value = app.skill_craft || '';
    document.getElementById('trYearsPracticing').value = app.years_practicing || '';
    document.getElementById('trTaughtBefore').value = app.taught_before ? 'true' : 'false';
    document.getElementById('trExperienceDesc').value = app.experience_desc || '';
    renderPortfolioThumbnails(app.images || []);

    // Populate Step 3
    if (app.has_video) {
      showUploadedVideoPreview(app.id, app.demo_video_name || 'Demo Video');
    } else {
      document.getElementById('trVideoPreviewBox').classList.add('hidden');
    }

    // Populate Step 4 / 5
    if (app.subject) {
      document.getElementById('trSubjectSelect').value = app.subject;
      if (app.subject === 'Other') {
        document.getElementById('trSubjectOtherWrap').classList.remove('hidden');
        document.getElementById('trSubjectOther').value = app.subject_other || '';
      }
    }

    if (app.status === 'Awaiting question bank') {
      const noBank = document.getElementById('trNoBankNotice');
      noBank.textContent = 'यह परीक्षा अभी उपलब्ध नहीं है, हम जल्द आपसे संपर्क करेंगे (Status: Awaiting question bank)';
      noBank.classList.remove('hidden');
      goToStep(4);
      return;
    }

    if (app.latestAttempt && app.latestAttempt.status === 'in_progress') {
      goToStep(4);
      resumeRunningTest();
      return;
    }

    if (app.latestAttempt && app.latestAttempt.status === 'submitted') {
      renderResultStep(app.latestAttempt, app.status);
      goToStep(5);
      return;
    }

    goToStep(app.current_step || 2);
  }

  function renderPortfolioThumbnails(images) {
    const grid = document.getElementById('trPortfolioPreview');
    if (!grid) return;
    if (!images.length) {
      grid.innerHTML = '';
      return;
    }
    grid.innerHTML = images.map((img) => `
      <div class="tr-thumb-card">
        <img src="${img.url ? escapeHTML(img.url) : `/api/files/image/${img.id}`}" alt="${escapeHTML(img.original_name)}">
        <div style="font-size:0.78rem;margin-bottom:5px;word-break:break-all;">${escapeHTML(img.original_name)}</div>
        <button type="button" class="tr-thumb-remove" data-img-id="${img.id}">हटाएं (Remove)</button>
      </div>
    `).join('');

    grid.querySelectorAll('.tr-thumb-remove').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const imgId = btn.getAttribute('data-img-id');
        try {
          const res = await apiJson(`/api/teacher/portfolio-image/${imgId}`, { method: 'DELETE' });
          syncApplicantToUI(res.applicant);
        } catch (err) {
          showStepMessage(err.message, 'error');
        }
      });
    });
  }

  function showUploadedVideoPreview(applicantId, fileName) {
    const box = document.getElementById('trVideoPreviewBox');
    const nameEl = document.getElementById('trVideoFileName');
    const player = document.getElementById('trVideoPlayer');
    const fallback = document.getElementById('trVideoMovFallback');
    nameEl.textContent = fileName;
    fallback.classList.add('hidden');
    player.classList.remove('hidden');
    player.src = demoMemory.teacherVideoUrl || `/api/files/video/${applicantId}?t=${Date.now()}`;
    player.onerror = () => {
      player.classList.add('hidden');
      fallback.classList.remove('hidden');
    };
    box.classList.remove('hidden');
  }

  // ── Check backend & session on load ──
  (async function initCheck() {
    try {
      const healthRes = await fetch('/api/health', { credentials: 'same-origin' });
      if (!healthRes.ok) throw new Error('offline');
      const health = await healthRes.json();
      serverConfig = {
        requireDemoVideo: health.requireDemoVideo !== false,
        maxImageMb: health.maxImageMb || 5,
        maxVideoMb: health.maxVideoMb || 200
      };
      offlineBanner.classList.add('hidden');

      const meRes = await fetch('/api/teacher/me', { credentials: 'same-origin' });
      if (meRes.ok) {
        const me = await meRes.json();
        if (me.applicant) {
          syncApplicantToUI(me.applicant);
        }
      }
    } catch (e) {
      demoBackendUnavailable = true;
      offlineBanner.classList.add('hidden');
    }
  })();

  window.addEventListener('sakhi-demo-activated', () => {
    if (isHiddenDemoActive()) {
      offlineBanner.classList.add('hidden');
    }
  });

  // ── Entry / Navigation Listeners ──
  btnTop?.addEventListener('click', () => openRegPanel({ showLogin: false }));
  btnBottom?.addEventListener('click', () => openRegPanel({ showLogin: false }));
  btnLoginTop?.addEventListener('click', () => openRegPanel({ showLogin: true }));
  btnLoginBottom?.addEventListener('click', () => openRegPanel({ showLogin: true }));
  btnBack?.addEventListener('click', closeRegPanel);
  btnDoneBack?.addEventListener('click', closeRegPanel);

  btnToggleLogin?.addEventListener('click', () => showLoginForm(loginPanel.classList.contains('hidden')));
  btnCancelLogin?.addEventListener('click', () => showLoginForm(false));

  btnLogout?.addEventListener('click', async () => {
    try { await apiJson('/api/teacher/logout', { method: 'POST' }); } catch (e) {}
    if (timerInterval) clearInterval(timerInterval);
    activeTest = null;
    document.getElementById('trStep1Form').reset();
    document.getElementById('trStep2Form').reset();
    document.getElementById('trDistrictGroup').classList.add('hidden');
    document.getElementById('trEligibilityAlert').classList.add('hidden');
    syncApplicantToUI(null);
    goToStep(1);
    showStepMessage('Logged out cleanly.', 'info');
  });

  // ── Login to Continue ──
  document.getElementById('teacherLoginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('trLoginError');
    errEl.classList.add('hidden');
    const email = document.getElementById('trLoginEmail').value.trim();
    const password = document.getElementById('trLoginPassword').value;
    try {
      const data = await apiJson('/api/teacher/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      showLoginForm(false);
      syncApplicantToUI(data.applicant);
    } catch (err) {
      errEl.textContent = err.message;
      errEl.classList.remove('hidden');
    }
  });

  // ── Step 1: State/Gender immediate feedback + Submit ──
  const trGender = document.getElementById('trGender');
  const trState = document.getElementById('trState');
  const trDistrictGroup = document.getElementById('trDistrictGroup');
  const trEligibilityAlert = document.getElementById('trEligibilityAlert');

  function checkEligibilityLive() {
    const g = trGender.value;
    const s = trState.value;
    trDistrictGroup.classList.toggle('hidden', s !== 'Jharkhand');

    if (g === 'Male') {
      trEligibilityAlert.textContent = 'Male applicants are not eligible for Teacher registration. This opportunity is currently designed exclusively for girls and women.';
      trEligibilityAlert.classList.remove('hidden');
      return false;
    }
    if (g === 'Other') {
      trEligibilityAlert.textContent = 'Teacher registration is currently available only for girls and women. Thank you for your interest.';
      trEligibilityAlert.classList.remove('hidden');
      return false;
    }
    if (s && s !== 'Jharkhand') {
      trEligibilityAlert.textContent = 'Registration is currently open only for residents of Jharkhand. Thank you for your interest.';
      trEligibilityAlert.classList.remove('hidden');
      return false;
    }
    trEligibilityAlert.classList.add('hidden');
    trEligibilityAlert.textContent = '';
    return true;
  }

  trGender?.addEventListener('change', checkEligibilityLive);
  trState?.addEventListener('change', checkEligibilityLive);

  document.getElementById('trStep1Form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    showStepMessage('');
    if (!checkEligibilityLive()) return;

    const full_name = document.getElementById('trFullName').value.trim();
    const district = document.getElementById('trDistrict').value;

    if (currentApplicant) {
      // Update allowed fields when navigating back from Step 2
      try {
        const res = await apiJson('/api/teacher/step1', {
          method: 'PATCH',
          body: JSON.stringify({ full_name, district, gender: trGender.value, state: trState.value })
        });
        syncApplicantToUI(res.applicant);
        goToStep(2);
      } catch (err) {
        showStepMessage(err.message, 'error');
      }
      return;
    }

    const email = document.getElementById('trEmail').value.trim();
    const mobile = document.getElementById('trMobile').value.trim();
    const gender = trGender.value;
    const state = trState.value;
    const password = document.getElementById('trPassword').value;
    const consent = document.getElementById('trConsent').checked;

    if (!isHiddenDemoActive()) {
      if (!full_name || !email || !mobile || !gender || !state || !district || !password) {
        return showStepMessage('Please fill in all required fields.', 'error');
      }
      if (!/^[6-9]\d{9}$/.test(mobile)) {
        return showStepMessage('Enter a valid 10-digit Indian mobile number starting with 6–9.', 'error');
      }
      if (password.length < 8) {
        return showStepMessage('Password must be at least 8 characters.', 'error');
      }
      if (!consent) {
        return showStepMessage('Please tick the consent checkbox to continue.', 'error');
      }
    }

    const btn = document.getElementById('trStep1NextBtn');
    btn.disabled = true;
    try {
      const data = await apiJson('/api/teacher/register', {
        method: 'POST',
        body: JSON.stringify({ full_name, email, mobile, gender, state, district, password, consent })
      });
      syncApplicantToUI(data.applicant);
      goToStep(2);
    } catch (err) {
      if (err.code && err.code.startsWith('GENDER_') || err.code === 'STATE_NOT_JHARKHAND') {
        trEligibilityAlert.textContent = err.message;
        trEligibilityAlert.classList.remove('hidden');
      } else {
        showStepMessage(err.message, 'error');
      }
    } finally {
      btn.disabled = false;
    }
  });

  // ── Step 2: Portfolio & Experience ──
  const imagesInput = document.getElementById('trImagesInput');
  imagesInput?.addEventListener('change', async () => {
    if (!imagesInput.files?.length) return;
    showStepMessage('');
    const formData = new FormData();
    formData.append('skill_craft', document.getElementById('trSkillCraft').value.trim());
    formData.append('years_practicing', document.getElementById('trYearsPracticing').value.trim());
    formData.append('taught_before', document.getElementById('trTaughtBefore').value);
    formData.append('experience_desc', document.getElementById('trExperienceDesc').value.trim());
    formData.append('saveOnly', 'true');
    for (const file of imagesInput.files) {
      if (file.size > serverConfig.maxImageMb * 1024 * 1024) {
        imagesInput.value = '';
        return showStepMessage(`"${file.name}" exceeds ${serverConfig.maxImageMb} MB limit.`, 'error');
      }
      formData.append('images', file);
    }

    try {
      const data = await apiFetch('/api/teacher/step2', {
        method: 'POST',
        body: formData
      }, 'upload');
      imagesInput.value = '';
      syncApplicantToUI(data.applicant);
      showStepMessage('Portfolio image(s) uploaded and verified.', 'info');
    } catch (err) {
      imagesInput.value = '';
      showStepMessage(err.message, 'error');
    }
  });

  document.getElementById('trStep2PrevBtn')?.addEventListener('click', () => goToStep(1));

  document.getElementById('trStep2Form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('skill_craft', document.getElementById('trSkillCraft').value.trim());
    formData.append('years_practicing', document.getElementById('trYearsPracticing').value.trim());
    formData.append('taught_before', document.getElementById('trTaughtBefore').value);
    formData.append('experience_desc', document.getElementById('trExperienceDesc').value.trim());
    try {
      const data = await apiFetch('/api/teacher/step2', {
        method: 'POST',
        body: formData
      }, 'registration');
      syncApplicantToUI(data.applicant);
      goToStep(3);
    } catch (err) {
      showStepMessage(err.message, 'error');
    }
  });

  // ── Step 3: Teaching Demo Video (Real XHR progress) ──
  const videoInput = document.getElementById('trVideoInput');
  videoInput?.addEventListener('change', () => {
    const file = videoInput.files?.[0];
    if (!file) return;
    showStepMessage('');

    if (file.size > serverConfig.maxVideoMb * 1024 * 1024) {
      videoInput.value = '';
      return showStepMessage(`Video exceeds ${serverConfig.maxVideoMb} MB limit.`, 'error');
    }

    const wrap = document.getElementById('trVideoProgressWrap');
    const bar = document.getElementById('trVideoProgressBar');
    const txt = document.getElementById('trVideoProgressText');
    wrap.classList.remove('hidden');
    bar.style.width = '0%';
    txt.textContent = '0%';

    const formData = new FormData();
    formData.append('video', file);

    if (isHiddenDemoActive()) {
      const extOk = /\.(mp4|mov|webm)$/i.test(file.name);
      if (!extOk) {
        videoInput.value = '';
        wrap.classList.add('hidden');
        return showStepMessage('Only MP4, MOV, and WebM video files are allowed.', 'error');
      }
      let pct = 0;
      const tick = setInterval(() => {
        pct = Math.min(100, pct + 35);
        bar.style.width = pct + '%';
        txt.textContent = pct < 100 ? `${pct}%` : '100% — Uploaded!';
        if (pct >= 100) {
          clearInterval(tick);
          videoInput.value = '';
          demoMemory.teacherVideoUrl = URL.createObjectURL(file);
          if (demoMemory.teacherApplicant) {
            demoMemory.teacherApplicant.has_video = true;
            demoMemory.teacherApplicant.demo_video_name = file.name;
            demoMemory.teacherApplicant._videoUrl = demoMemory.teacherVideoUrl;
          }
          syncApplicantToUI(demoFormatApplicant());
          showStepMessage('Demo video uploaded successfully.', 'info');
        }
      }, 60);
      return;
    }

    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/teacher/step3/video', true);
    xhr.withCredentials = true;

    xhr.upload.onprogress = (ev) => {
      if (ev.lengthComputable) {
        const pct = Math.round((ev.loaded / ev.total) * 100);
        bar.style.width = pct + '%';
        txt.textContent = `${pct}% (${(ev.loaded / (1024 * 1024)).toFixed(1)} MB)`;
      }
    };

    xhr.onload = () => {
      videoInput.value = '';
      let data = {};
      try { data = JSON.parse(xhr.responseText); } catch (e) {}
      if (xhr.status >= 200 && xhr.status < 300 && data.applicant) {
        bar.style.width = '100%';
        txt.textContent = '100% — Uploaded!';
        syncApplicantToUI(data.applicant);
        showStepMessage('Demo video uploaded successfully.', 'info');
      } else {
        wrap.classList.add('hidden');
        showStepMessage(data.error || 'Video upload failed.', 'error');
      }
    };

    xhr.onerror = () => {
      videoInput.value = '';
      wrap.classList.add('hidden');
      showStepMessage('Network error during video upload.', 'error');
    };

    xhr.send(formData);
  });

  document.getElementById('trStep3PrevBtn')?.addEventListener('click', () => goToStep(2));

  document.getElementById('trStep3NextBtn')?.addEventListener('click', async () => {
    try {
      const data = await apiJson('/api/teacher/step3/continue', { method: 'POST', body: '{}' });
      syncApplicantToUI(data.applicant);
      goToStep(4);
    } catch (err) {
      showStepMessage(err.message, 'error');
    }
  });

  // ── Step 4: Platform Skill Test ──
  const subjectSelect = document.getElementById('trSubjectSelect');
  subjectSelect?.addEventListener('change', () => {
    document.getElementById('trSubjectOtherWrap').classList.toggle('hidden', subjectSelect.value !== 'Other');
    document.getElementById('trNoBankNotice').classList.add('hidden');
  });

  document.getElementById('trStep4PrevBtn')?.addEventListener('click', () => goToStep(3));

  async function resumeRunningTest() {
    try {
      const data = await apiJson('/api/teacher/test/attempt');
      if (data.status === 'submitted' && data.result) {
        renderResultStep(data.result, data.result.applicationStatus);
        goToStep(5);
        return;
      }
      if (data.status === 'in_progress') {
        startTestRunnerUI(data);
      }
    } catch (e) {}
  }

  document.getElementById('trStartTestBtn')?.addEventListener('click', async () => {
    showStepMessage('');
    const noBank = document.getElementById('trNoBankNotice');
    noBank.classList.add('hidden');

    const subject = subjectSelect.value;
    const subject_other = document.getElementById('trSubjectOther').value.trim();
    if (!subject) {
      return showStepMessage('कृपया अपना विषय चुनें (Please select your subject).', 'error');
    }
    if (subject === 'Other' && subject_other.length < 2) {
      return showStepMessage('कृपया अपने विषय का नाम लिखें (Please specify your subject).', 'error');
    }

    try {
      const data = await apiJson('/api/teacher/test/start', {
        method: 'POST',
        body: JSON.stringify({ subject, subject_other })
      });

      if (data.status === 'awaiting_question_bank') {
        noBank.textContent = data.message || 'यह परीक्षा अभी उपलब्ध नहीं है, हम जल्द आपसे संपर्क करेंगे';
        noBank.classList.remove('hidden');
        if (data.applicant) syncApplicantToUI(data.applicant);
        return;
      }

      if ((data.status === 'already_passed' || data.status === 'auto_submitted') && data.result) {
        renderResultStep(data.result, data.result.applicationStatus);
        goToStep(5);
        return;
      }

      if (data.status === 'in_progress') {
        startTestRunnerUI(data);
      }
    } catch (err) {
      showStepMessage(err.message, 'error');
    }
  });

  function startTestRunnerUI(payload) {
    activeTest = {
      attemptId: payload.attemptId,
      subject: payload.subject,
      deadline: payload.deadline,
      questions: payload.questions || [],
      savedAnswers: payload.savedAnswers || {}
    };
    serverTimeOffset = (payload.serverNow || Date.now()) - Date.now();
    currentQIdx = 0;

    document.getElementById('trTestSetup').classList.add('hidden');
    document.getElementById('trTestRunner').classList.remove('hidden');
    document.getElementById('trTestSubjectTitle').textContent = activeTest.subject;

    if (timerInterval) clearInterval(timerInterval);
    updateTimerTick();
    timerInterval = setInterval(updateTimerTick, 1000);
    renderCurrentQuestion();
  }

  function updateTimerTick() {
    if (!activeTest) return;
    const nowServer = Date.now() + serverTimeOffset;
    const remainingMs = Math.max(0, activeTest.deadline - nowServer);
    const totalSec = Math.floor(remainingMs / 1000);
    const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
    const secs = String(totalSec % 60).padStart(2, '0');
    const timerEl = document.getElementById('trTestTimer');
    if (timerEl) timerEl.textContent = `⏱️ ${mins}:${secs}`;

    if (remainingMs <= 0 && !submittingTest) {
      clearInterval(timerInterval);
      submitActiveTest(true);
    }
  }

  function renderCurrentQuestion() {
    if (!activeTest || !activeTest.questions.length) return;
    const total = activeTest.questions.length;
    const q = activeTest.questions[currentQIdx];
    const selected = activeTest.savedAnswers[String(q.id)] || '';

    document.getElementById('trQuestionCounter').textContent = `Question ${currentQIdx + 1} of ${total}`;

    // Palette
    const palEl = document.getElementById('trTestPalette');
    palEl.innerHTML = activeTest.questions.map((item, idx) => {
      const isAnswered = Boolean(activeTest.savedAnswers[String(item.id)]);
      return `<button type="button" class="tr-pal-btn ${isAnswered ? 'answered' : ''} ${idx === currentQIdx ? 'current' : ''}" data-qidx="${idx}">${idx + 1}</button>`;
    }).join('');
    palEl.querySelectorAll('.tr-pal-btn').forEach((b) => {
      b.addEventListener('click', () => {
        currentQIdx = Number(b.getAttribute('data-qidx'));
        renderCurrentQuestion();
      });
    });

    // Question + 4 options
    const opts = [
      { key: 'A', hi: q.option_a_hi, en: q.option_a_en },
      { key: 'B', hi: q.option_b_hi, en: q.option_b_en },
      { key: 'C', hi: q.option_c_hi, en: q.option_c_en },
      { key: 'D', hi: q.option_d_hi, en: q.option_d_en }
    ];

    const box = document.getElementById('trQuestionBox');
    box.innerHTML = `
      <div class="tr-q-title-hi">${currentQIdx + 1}. ${escapeHTML(q.question_hi)}</div>
      <div class="tr-q-title-en">${escapeHTML(q.question_en)}</div>
      <div class="tr-options-list">
        ${opts.map((o) => `
          <label class="tr-option-label ${selected === o.key ? 'selected' : ''}">
            <input type="radio" name="trQOpt" value="${o.key}" ${selected === o.key ? 'checked' : ''}>
            <span><strong>(${o.key})</strong> ${escapeHTML(o.hi)}<br><small style="color:var(--c-text-muted);">${escapeHTML(o.en)}</small></span>
          </label>
        `).join('')}
      </div>
    `;

    box.querySelectorAll('input[name="trQOpt"]').forEach((radio) => {
      radio.addEventListener('change', async () => {
        const chosen = radio.value;
        activeTest.savedAnswers[String(q.id)] = chosen;
        renderCurrentQuestion();
        try {
          const resp = await apiJson('/api/teacher/test/answer', {
            method: 'POST',
            body: JSON.stringify({
              attemptId: activeTest.attemptId,
              questionId: q.id,
              answer: chosen
            })
          });
          if (resp.autoSubmitted && resp.result) {
            clearInterval(timerInterval);
            renderResultStep(resp.result, resp.result.applicationStatus);
            goToStep(5);
          }
        } catch (err) {
          showStepMessage(err.message, 'error');
        }
      });
    });

    document.getElementById('trQPrevBtn').disabled = currentQIdx === 0;
    document.getElementById('trQNextBtn').disabled = currentQIdx === total - 1;
  }

  document.getElementById('trQPrevBtn')?.addEventListener('click', () => {
    if (currentQIdx > 0) { currentQIdx--; renderCurrentQuestion(); }
  });
  document.getElementById('trQNextBtn')?.addEventListener('click', () => {
    if (activeTest && currentQIdx < activeTest.questions.length - 1) { currentQIdx++; renderCurrentQuestion(); }
  });
  document.getElementById('trSubmitTestBtn')?.addEventListener('click', () => submitActiveTest(false));

  async function submitActiveTest(isAuto) {
    if (!activeTest || submittingTest) return;
    submittingTest = true;
    if (timerInterval) clearInterval(timerInterval);
    try {
      const data = await apiJson('/api/teacher/test/submit', {
        method: 'POST',
        body: JSON.stringify({ attemptId: activeTest.attemptId })
      });
      activeTest = null;
      document.getElementById('trTestRunner').classList.add('hidden');
      document.getElementById('trTestSetup').classList.remove('hidden');
      if (data.applicant) syncApplicantToUI(data.applicant);
      if (data.result) renderResultStep(data.result, data.applicant?.status || data.result.applicationStatus);
      goToStep(5);
      if (isAuto) showStepMessage('Time expired — your saved answers were automatically submitted.', 'info');
    } catch (err) {
      showStepMessage(err.message, 'error');
    } finally {
      submittingTest = false;
    }
  }

  function renderResultStep(result, appStatus) {
    document.getElementById('resName').textContent = result.applicantName || currentApplicant?.full_name || '—';
    document.getElementById('resSubject').textContent = result.subject || currentApplicant?.subject || '—';
    document.getElementById('resScore').textContent = `${result.score} / ${result.total || 10}`;
    document.getElementById('resPassFail').textContent = result.passed ? 'PASS (उत्तीर्ण)' : 'NOT PASSED (अनुत्तीर्ण)';
    document.getElementById('resAppStatus').textContent = appStatus || result.applicationStatus || '—';

    const msgBox = document.getElementById('resMessageBanner');
    msgBox.className = `tr-alert ${result.passed ? 'tr-alert-info' : 'tr-alert-warn'}`;
    msgBox.textContent = result.resultMessageHi || (result.passed
      ? 'बधाई! आपने शिक्षिका कौशल परीक्षा सफलतापूर्वक पास कर ली है। आप Sakhi Sikho, Sakhi Sikhao मंच से शिक्षिका के रूप में जुड़ने के अगले चरण के लिए योग्य हैं।'
      : 'आप इस बार परीक्षा में उत्तीर्ण नहीं हो सकीं। कृपया उपलब्ध होने पर दोबारा प्रयास करें।');

    document.getElementById('trRetestBtn')?.classList.toggle('hidden', result.passed);
  }

  document.getElementById('trRetestBtn')?.addEventListener('click', () => {
    document.getElementById('trTestRunner').classList.add('hidden');
    document.getElementById('trTestSetup').classList.remove('hidden');
    goToStep(4);
  });
}

// ════════════════════════════════════════════════════════════════
// 6B. OTHER ROLE IN-PAGE REGISTRATIONS (Student, Sangi Hub, Seller, Delivery)
// ════════════════════════════════════════════════════════════════
function initRoleRegistrations() {
  const JHARKHAND_DISTRICTS = [
    'Bokaro', 'Chatra', 'Deoghar', 'Dhanbad', 'Dumka', 'East Singhbhum',
    'Garhwa', 'Giridih', 'Godda', 'Gumla', 'Hazaribagh', 'Jamtara',
    'Khunti', 'Koderma', 'Latehar', 'Lohardaga', 'Pakur', 'Palamu',
    'Ramgarh', 'Ranchi', 'Sahibganj', 'Seraikela-Kharsawan', 'Simdega', 'West Singhbhum'
  ];

  const ROLE_CONFIG = {
    student: {
      ctaTitle: 'क्या आप विद्यार्थी के रूप में जुड़ना चाहती हैं?',
      ctaDesc: 'अपना हुनर सीखने के लिए पंजीकरण करें (केवल झारखंड की बेटियों/महिलाओं हेतु)।',
      btnText: 'दाखिले की रुचि बताएं →',
      btnClass: 'btn-primary',
      backText: 'Back to Student Page',
      steps: ['1. विद्यार्थी पंजीकरण', '2. आप क्या सीखना चाहती हैं?']
    },
    sangi_hub: {
      ctaTitle: 'संगी हब कार्यशाला से जुड़ें (Sangi Hub)',
      ctaDesc: 'हर 15 दिन में 3–4 घंटे की प्रत्यक्ष कार्यशाला एवं मार्गदर्शन के लिए जुड़ें।',
      btnText: 'संगी हब से जुड़ें – Register Now',
      btnClass: 'btn-secondary',
      backText: 'Back to Sangi Hub',
      steps: ['1. Personal Information', '2. Location Information']
    },
    delivery: {
      ctaTitle: 'स्थानीय डिलीवरी साथी बनें (Delivery Partner)',
      ctaDesc: 'दिन के समय नजदीकी क्षेत्र में सुरक्षित डिलीवरी कार्य से जुड़ें (केवल महिलाएं)।',
      btnText: 'डिलीवरी साथी बनें – Register Now',
      btnClass: 'btn-secondary',
      backText: 'Back to Delivery Partner Page',
      steps: ['1. Personal Information', '2. Location', '3. Delivery Information']
    },
    seller: {
      ctaTitle: 'अपने हस्तनिर्मित उत्पाद बेचें (Seller)',
      ctaDesc: 'केवल महिलाओं हेतु — बिक्री के बाद 70% कमाई सीधे आपकी (कोई अग्रिम शुल्क नहीं)।',
      btnText: 'विक्रेता बनें – Register Now',
      btnClass: 'btn-secondary',
      backText: 'Back to Seller Page',
      steps: ['1. विक्रेता पंजीकरण', '2. आप क्या बेचना चाहती हैं?']
    }
  };

  function districtOptionsHtml() {
    return JHARKHAND_DISTRICTS.map((d) => `<option value="${d}">${d}</option>`).join('');
  }

  function renderStepProgress(steps, activeIdx) {
    return `<ol class="tr-progress-bar" style="grid-template-columns:repeat(${steps.length}, 1fr);margin-bottom:1.25rem;">
      ${steps.map((label, i) => `
        <li class="tr-prog-step ${i === activeIdx ? 'active' : (i < activeIdx ? 'done' : '')}">
          <span class="tr-prog-num">${i + 1}</span>
          <span class="tr-prog-label">${escapeHTML(label)}</span>
        </li>
      `).join('')}
    </ol>`;
  }

  document.querySelectorAll('.role-reg-mount[data-role-reg]').forEach((mount) => {
    const role = mount.getAttribute('data-role-reg');
    const cfg = ROLE_CONFIG[role];
    if (!cfg) return;

    mount.innerHTML = `
      <div class="teacher-cta-card role-cta-box">
        <h3 class="teacher-cta-heading">${escapeHTML(cfg.ctaTitle)}</h3>
        <p class="teacher-cta-desc">${escapeHTML(cfg.ctaDesc)}</p>
        <div class="teacher-cta-actions">
          <button type="button" class="btn ${cfg.btnClass || 'btn-secondary'} btn-large role-open-btn">${escapeHTML(cfg.btnText)}</button>
        </div>
      </div>

      <div class="tr-card role-form-box hidden" style="margin-top:1.5rem;">
        <div class="tr-topbar">
          <button type="button" class="btn btn-outline tr-back-btn role-back-btn">← ${escapeHTML(cfg.backText)}</button>
        </div>

        <div class="role-progress-wrap"></div>
        <div class="tr-alert tr-alert-error hidden role-err-box" role="alert"></div>
        <div class="role-body-wrap"></div>
        <div class="role-success-wrap hidden"></div>
      </div>
    `;

    const ctaBox = mount.querySelector('.role-cta-box');
    const formBox = mount.querySelector('.role-form-box');
    const openBtn = mount.querySelector('.role-open-btn');
    const backBtn = mount.querySelector('.role-back-btn');
    const progressWrap = mount.querySelector('.role-progress-wrap');
    const errBox = mount.querySelector('.role-err-box');
    const bodyWrap = mount.querySelector('.role-body-wrap');
    const successWrap = mount.querySelector('.role-success-wrap');

    let stepIdx = 0;
    let isSubmitting = false;
    const state = {
      full_name: '', email: '', mobile: '', gender: '',
      state: 'Jharkhand', district: '', city_village: '', block: '', area_locality: '',
      dob: '', course: '', language: '',
      delivery_type: '', availability: '',
      categories: [], all_categories: false, consent: false
    };

    function showErr(msg) {
      if (!msg) {
        errBox.classList.add('hidden');
        errBox.textContent = '';
      } else {
        errBox.textContent = msg;
        errBox.classList.remove('hidden');
      }
    }

    function checkGenderMsg(g) {
      if (g === 'Male') {
        showErr('Male applicants are not eligible. This opportunity is currently designed exclusively for girls and women.');
        return false;
      }
      if (g === 'Other') {
        showErr('Registration is currently available only for girls and women. Thank you for your interest.');
        return false;
      }
      return true;
    }

    function validatePersonalFields(needDistrict) {
      if (isHiddenDemoActive()) {
        if (state.gender && !checkGenderMsg(state.gender)) return false;
        return true;
      }
      if (state.full_name.trim().length < 2) {
        showErr('Please enter your full name (minimum 2 characters).');
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
        showErr('Please enter a valid email address.');
        return false;
      }
      if (!/^[6-9]\d{9}$/.test(state.mobile.trim())) {
        showErr('Please enter a valid 10-digit Indian mobile number starting with 6–9.');
        return false;
      }
      if (!state.gender) {
        showErr('Please select your gender.');
        return false;
      }
      if (!checkGenderMsg(state.gender)) return false;
      if (needDistrict && !state.district) {
        showErr('Please select your district of Jharkhand.');
        return false;
      }
      return true;
    }

    function captureCurrentInputs() {
      const getVal = (sel) => bodyWrap.querySelector(sel)?.value ?? undefined;
      if (getVal('[name="full_name"]') !== undefined) state.full_name = getVal('[name="full_name"]').trim();
      if (getVal('[name="email"]') !== undefined) state.email = getVal('[name="email"]').trim();
      if (getVal('[name="mobile"]') !== undefined) state.mobile = getVal('[name="mobile"]').trim();
      if (getVal('[name="gender"]') !== undefined) state.gender = getVal('[name="gender"]');
      if (getVal('[name="district"]') !== undefined) state.district = getVal('[name="district"]');
      if (getVal('[name="city_village"]') !== undefined) state.city_village = getVal('[name="city_village"]').trim();
      if (getVal('[name="block"]') !== undefined) state.block = getVal('[name="block"]').trim();
      if (getVal('[name="area_locality"]') !== undefined) state.area_locality = getVal('[name="area_locality"]').trim();
      if (getVal('[name="dob"]') !== undefined) state.dob = getVal('[name="dob"]');
      if (getVal('[name="language"]') !== undefined) state.language = getVal('[name="language"]');
      if (getVal('[name="availability"]') !== undefined) state.availability = getVal('[name="availability"]');
      const checkedCourse = bodyWrap.querySelector('input[name="course"]:checked');
      if (checkedCourse) state.course = checkedCourse.value;
      const checkedDel = bodyWrap.querySelector('input[name="delivery_type"]:checked');
      if (checkedDel) state.delivery_type = checkedDel.value;
      const consentCb = bodyWrap.querySelector('input[name="consent"]');
      if (consentCb) state.consent = consentCb.checked;
      const catBoxes = bodyWrap.querySelectorAll('input[name="categories"]');
      if (catBoxes.length) {
        state.categories = Array.from(catBoxes).filter((c) => c.checked).map((c) => c.value);
      }
    }

    function render() {
      showErr('');
      progressWrap.innerHTML = renderStepProgress(cfg.steps, stepIdx);
      successWrap.classList.add('hidden');
      bodyWrap.classList.remove('hidden');

      if (role === 'student') {
        if (stepIdx === 0) {
          bodyWrap.innerHTML = `
            <h3 class="tr-step-heading">विद्यार्थी पंजीकरण (Student Registration)</h3>
            <div class="tr-grid-2">
              <div class="form-group">
                <label class="form-label">पूरा नाम (Full Name) *</label>
                <input type="text" name="full_name" class="form-input" value="${escapeHTML(state.full_name)}" placeholder="उदा. अनीता कुमारी">
              </div>
              <div class="form-group">
                <label class="form-label">ईमेल (Email) *</label>
                <input type="email" name="email" class="form-input" value="${escapeHTML(state.email)}" placeholder="name@example.com">
              </div>
              <div class="form-group">
                <label class="form-label">मोबाइल नंबर (10 अंक, 6–9 से शुरू) *</label>
                <input type="tel" name="mobile" class="form-input" maxlength="10" value="${escapeHTML(state.mobile)}" placeholder="9876543210">
              </div>
              <div class="form-group">
                <label class="form-label">शहर / गाँव (City / Village) *</label>
                <input type="text" name="city_village" class="form-input" value="${escapeHTML(state.city_village)}" placeholder="अपने गाँव या शहर का नाम">
              </div>
              <div class="form-group">
                <label class="form-label">राज्य (State)</label>
                <input type="text" class="form-input" value="Jharkhand (झारखंड)" readonly>
              </div>
              <div class="form-group">
                <label class="form-label">झारखंड का ज़िला (Search & Select District) *</label>
                <input type="text" class="form-input role-dist-search" placeholder="ज़िला खोजें (Type to search)..." style="margin-bottom:6px;">
                <select name="district" class="form-select role-dist-sel">
                  <option value="">-- ज़िला चुनें --</option>
                  ${districtOptionsHtml()}
                </select>
              </div>
              <div class="form-group role-block-wrap ${state.district ? '' : 'hidden'}">
                <label class="form-label">प्रखंड (Block) *</label>
                <input type="text" name="block" class="form-input" value="${escapeHTML(state.block)}" placeholder="अपने प्रखंड का नाम लिखें">
              </div>
              <div class="form-group">
                <label class="form-label">जन्म तिथि (Date of Birth) *</label>
                <input type="date" name="dob" class="form-input" value="${escapeHTML(state.dob)}">
              </div>
              <div class="form-group">
                <label class="form-label">लिंग (Gender) *</label>
                <select name="gender" class="form-select role-gender-sel">
                  <option value="">-- चुनें --</option>
                  <option value="Female" ${state.gender === 'Female' ? 'selected' : ''}>महिला / बालिका (Female)</option>
                  <option value="Male" ${state.gender === 'Male' ? 'selected' : ''}>पुरुष (Male)</option>
                  <option value="Other" ${state.gender === 'Other' ? 'selected' : ''}>अन्य (Other)</option>
                </select>
              </div>
            </div>
            <div class="tr-btn-row tr-btn-end">
              <button type="button" class="btn btn-secondary btn-large role-next-btn">Next →</button>
            </div>
          `;
          const distSel = bodyWrap.querySelector('.role-dist-sel');
          if (state.district) distSel.value = state.district;
          const searchInp = bodyWrap.querySelector('.role-dist-search');
          searchInp.addEventListener('input', () => {
            const q = searchInp.value.trim().toLowerCase();
            Array.from(distSel.options).forEach((opt) => {
              if (!opt.value) return;
              opt.hidden = q && !opt.value.toLowerCase().includes(q);
            });
          });
          distSel.addEventListener('change', () => {
            bodyWrap.querySelector('.role-block-wrap').classList.toggle('hidden', !distSel.value);
          });
          bodyWrap.querySelector('.role-gender-sel').addEventListener('change', (e) => {
            showErr('');
            checkGenderMsg(e.target.value);
          });
          bodyWrap.querySelector('.role-next-btn').addEventListener('click', () => {
            captureCurrentInputs();
            if (!validatePersonalFields(true)) return;
            if (!isHiddenDemoActive()) {
              if (!state.city_village) return showErr('Please enter your City / Village.');
              if (!state.block) return showErr('Please enter your Block.');
              if (!state.dob) return showErr('Please select your Date of Birth.');
            }
            stepIdx = 1;
            render();
          });
        } else {
          const courses = [
            { val: 'Painting', title: 'Painting (चित्रकला)', desc: 'पारंपरिक सोहराई व लोक चित्रकला' },
            { val: 'Stitching', title: 'Stitching (सिलाई)', desc: 'कपड़ों की सिलाई व कटिंग' },
            { val: 'Traditional Handicrafts', title: 'Traditional Handicrafts (पारंपरिक हस्तशिल्प)', desc: 'Tikki craft, bamboo basket making, clay pottery, clay statue making' },
            { val: 'Food Processing', title: 'Food Processing (खाद्य निर्माण)', desc: 'अचार (Pickle), पापड़ (Papad), बड़ी (Badi)' },
            { val: 'Regional Languages', title: 'Regional Languages (क्षेत्रीय भाषाएं)', desc: 'नागपुरी, खोरठा, संथाली, मुंडारी, हो, कुरुख' }
          ];
          bodyWrap.innerHTML = `
            <h3 class="tr-step-heading">आप क्या सीखना चाहती हैं?</h3>
            <div class="tr-options-list" style="margin-bottom:1rem;">
              ${courses.map((c) => `
                <label class="tr-option-label ${state.course === c.val ? 'selected' : ''}">
                  <input type="radio" name="course" value="${c.val}" ${state.course === c.val ? 'checked' : ''}>
                  <span><strong>${c.title}</strong><br><small style="color:var(--c-text-muted);">${c.desc}</small></span>
                </label>
              `).join('')}
            </div>
            <div class="form-group role-lang-wrap ${state.course === 'Regional Languages' ? '' : 'hidden'}">
              <label class="form-label">क्षेत्रीय भाषा चुनें (Select Regional Language) *</label>
              <select name="language" class="form-select">
                <option value="">-- भाषा चुनें --</option>
                ${['Nagpuri', 'Khortha', 'Santhali', 'Mundari', 'Ho', 'Kurukh'].map((l) => `<option value="${l}" ${state.language === l ? 'selected' : ''}>${l}</option>`).join('')}
              </select>
            </div>
            <label class="check-label" style="margin:0.75rem 0 1.25rem;">
              <input type="checkbox" name="consent" ${state.consent ? 'checked' : ''}>
              <span class="check-text">मैं सहमत हूं कि मेरे विवरण का उपयोग केवल विद्यार्थी पंजीकरण के लिए किया जाएगा।</span>
            </label>
            <div class="tr-btn-row">
              <button type="button" class="btn btn-outline role-prev-btn">← Previous</button>
              <button type="button" class="btn btn-secondary btn-large role-submit-btn">Submit Registration</button>
            </div>
          `;
          bodyWrap.querySelectorAll('input[name="course"]').forEach((r) => {
            r.addEventListener('change', () => {
              state.course = r.value;
              bodyWrap.querySelectorAll('.tr-option-label').forEach((lbl) => lbl.classList.remove('selected'));
              r.closest('.tr-option-label').classList.add('selected');
              bodyWrap.querySelector('.role-lang-wrap').classList.toggle('hidden', r.value !== 'Regional Languages');
            });
          });
          bodyWrap.querySelector('.role-prev-btn').addEventListener('click', () => {
            captureCurrentInputs();
            stepIdx = 0;
            render();
          });
          bodyWrap.querySelector('.role-submit-btn').addEventListener('click', () => {
            captureCurrentInputs();
            if (!isHiddenDemoActive()) {
              if (!state.course) return showErr('Please select one course.');
              if (state.course === 'Regional Languages' && !state.language) {
                return showErr('Please select a regional language.');
              }
              if (!state.consent) return showErr('Please tick the consent checkbox.');
            }
            submitRegistration();
          });
        }
      } else if (role === 'sangi_hub') {
        if (stepIdx === 0) {
          bodyWrap.innerHTML = `
            <h3 class="tr-step-heading">Personal Information</h3>
            <div class="tr-grid-2">
              <div class="form-group"><label class="form-label">पूरा नाम (Full Name) *</label><input type="text" name="full_name" class="form-input" value="${escapeHTML(state.full_name)}" placeholder="उदा. मीरा देवी"></div>
              <div class="form-group"><label class="form-label">ईमेल (Email) *</label><input type="email" name="email" class="form-input" value="${escapeHTML(state.email)}" placeholder="name@example.com"></div>
              <div class="form-group"><label class="form-label">मोबाइल नंबर (10 अंक, 6–9 से शुरू) *</label><input type="tel" name="mobile" class="form-input" maxlength="10" value="${escapeHTML(state.mobile)}" placeholder="9876543210"></div>
              <div class="form-group"><label class="form-label">लिंग (Gender) *</label>
                <select name="gender" class="form-select role-gender-sel">
                  <option value="">-- चुनें --</option>
                  <option value="Female" ${state.gender === 'Female' ? 'selected' : ''}>महिला / बालिका (Female)</option>
                  <option value="Male" ${state.gender === 'Male' ? 'selected' : ''}>पुरुष (Male)</option>
                  <option value="Other" ${state.gender === 'Other' ? 'selected' : ''}>अन्य (Other)</option>
                </select>
              </div>
            </div>
            <div class="tr-btn-row tr-btn-end"><button type="button" class="btn btn-secondary btn-large role-next-btn">Next →</button></div>
          `;
          bodyWrap.querySelector('.role-gender-sel').addEventListener('change', (e) => { showErr(''); checkGenderMsg(e.target.value); });
          bodyWrap.querySelector('.role-next-btn').addEventListener('click', () => {
            captureCurrentInputs();
            if (!validatePersonalFields(false)) return;
            stepIdx = 1;
            render();
          });
        } else {
          bodyWrap.innerHTML = `
            <h3 class="tr-step-heading">Location Information</h3>
            <div class="tr-grid-2">
              <div class="form-group"><label class="form-label">राज्य (State)</label><input type="text" class="form-input" value="Jharkhand (झारखंड)" readonly></div>
              <div class="form-group"><label class="form-label">झारखंड का ज़िला (District) *</label><select name="district" class="form-select role-dist-sel"><option value="">-- ज़िला चुनें --</option>${districtOptionsHtml()}</select></div>
              <div class="form-group"><label class="form-label">प्रखंड (Block) *</label><input type="text" name="block" class="form-input" value="${escapeHTML(state.block)}" placeholder="प्रखंड का नाम"></div>
              <div class="form-group"><label class="form-label">क्षेत्र / गाँव / मोहल्ला (Area / Village / Locality) *</label><input type="text" name="area_locality" class="form-input" value="${escapeHTML(state.area_locality)}" placeholder="अपने गाँव, टोले या मोहल्ले का नाम लिखें"><small style="color:var(--c-text-muted);">अपने गाँव, टोले या मोहल्ले का नाम लिखें ताकि नजदीकी संगी हब से जोड़ा जा सके।</small></div>
            </div>
            <label class="check-label" style="margin:0.75rem 0 1.25rem;"><input type="checkbox" name="consent" ${state.consent ? 'checked' : ''}><span class="check-text">मैं सहमत हूं कि मेरे विवरण का उपयोग संगी हब कार्यशाला समन्वय हेतु किया जाएगा।</span></label>
            <div class="tr-btn-row"><button type="button" class="btn btn-outline role-prev-btn">← Previous</button><button type="button" class="btn btn-secondary btn-large role-submit-btn">Submit Registration</button></div>
          `;
          if (state.district) bodyWrap.querySelector('.role-dist-sel').value = state.district;
          bodyWrap.querySelector('.role-prev-btn').addEventListener('click', () => { captureCurrentInputs(); stepIdx = 0; render(); });
          bodyWrap.querySelector('.role-submit-btn').addEventListener('click', () => {
            captureCurrentInputs();
            if (!isHiddenDemoActive()) {
              if (!state.district) return showErr('Please select your district of Jharkhand.');
              if (!state.block) return showErr('Please enter your Block.');
              if (!state.area_locality) return showErr('Please enter your Area / Village / Locality.');
              if (!state.consent) return showErr('Please tick the consent checkbox.');
            }
            submitRegistration();
          });
        }
      } else if (role === 'delivery') {
        if (stepIdx === 0) {
          bodyWrap.innerHTML = `
            <h3 class="tr-step-heading">Personal Information</h3>
            <div class="tr-grid-2">
              <div class="form-group"><label class="form-label">पूरा नाम (Full Name) *</label><input type="text" name="full_name" class="form-input" value="${escapeHTML(state.full_name)}" placeholder="उदा. रीता देवी"></div>
              <div class="form-group"><label class="form-label">ईमेल (Email) *</label><input type="email" name="email" class="form-input" value="${escapeHTML(state.email)}" placeholder="name@example.com"></div>
              <div class="form-group"><label class="form-label">मोबाइल नंबर (10 अंक, 6–9 से शुरू) *</label><input type="tel" name="mobile" class="form-input" maxlength="10" value="${escapeHTML(state.mobile)}" placeholder="9876543210"></div>
              <div class="form-group"><label class="form-label">लिंग (Gender) *</label>
                <select name="gender" class="form-select role-gender-sel">
                  <option value="">-- चुनें --</option>
                  <option value="Female" ${state.gender === 'Female' ? 'selected' : ''}>महिला / बालिका (Female)</option>
                  <option value="Male" ${state.gender === 'Male' ? 'selected' : ''}>पुरुष (Male)</option>
                  <option value="Other" ${state.gender === 'Other' ? 'selected' : ''}>अन्य (Other)</option>
                </select>
              </div>
            </div>
            <div class="tr-btn-row tr-btn-end"><button type="button" class="btn btn-secondary btn-large role-next-btn">Next →</button></div>
          `;
          bodyWrap.querySelector('.role-gender-sel').addEventListener('change', (e) => { showErr(''); checkGenderMsg(e.target.value); });
          bodyWrap.querySelector('.role-next-btn').addEventListener('click', () => {
            captureCurrentInputs();
            if (!validatePersonalFields(false)) return;
            stepIdx = 1;
            render();
          });
        } else if (stepIdx === 1) {
          bodyWrap.innerHTML = `
            <h3 class="tr-step-heading">Location Information</h3>
            <div class="tr-grid-2">
              <div class="form-group"><label class="form-label">राज्य (State)</label><input type="text" class="form-input" value="Jharkhand (झारखंड)" readonly></div>
              <div class="form-group"><label class="form-label">झारखंड का ज़िला (District) *</label><select name="district" class="form-select role-dist-sel"><option value="">-- ज़िला चुनें --</option>${districtOptionsHtml()}</select></div>
              <div class="form-group"><label class="form-label">प्रखंड (Block) *</label><input type="text" name="block" class="form-input" value="${escapeHTML(state.block)}" placeholder="प्रखंड का नाम"></div>
              <div class="form-group"><label class="form-label">गाँव / क्षेत्र / मोहल्ला (Village / Area / Locality) *</label><input type="text" name="area_locality" class="form-input" value="${escapeHTML(state.area_locality)}" placeholder="अपने गाँव या क्षेत्र का नाम लिखें"><small style="color:var(--c-text-muted);">अपने गाँव या नजदीकी क्षेत्र का नाम लिखें जहाँ आप दिन में डिलीवरी कर सकती हैं।</small></div>
            </div>
            <div class="tr-btn-row"><button type="button" class="btn btn-outline role-prev-btn">← Previous</button><button type="button" class="btn btn-secondary btn-large role-next-btn">Next →</button></div>
          `;
          if (state.district) bodyWrap.querySelector('.role-dist-sel').value = state.district;
          bodyWrap.querySelector('.role-prev-btn').addEventListener('click', () => { captureCurrentInputs(); stepIdx = 0; render(); });
          bodyWrap.querySelector('.role-next-btn').addEventListener('click', () => {
            captureCurrentInputs();
            if (!isHiddenDemoActive()) {
              if (!state.district) return showErr('Please select your district of Jharkhand.');
              if (!state.block) return showErr('Please enter your Block.');
              if (!state.area_locality) return showErr('Please enter your Village / Area / Locality.');
            }
            stepIdx = 2;
            render();
          });
        } else {
          const dTypes = [
            { val: 'First-mile', title: 'First-mile (फ़र्स्ट-माईल)', desc: 'विक्रेता दीदी के घर से सामान लेकर स्थानीय संगी हब या पिकअप पॉइंट तक पहुंचाना।' },
            { val: 'Local Last-mile', title: 'Local Last-mile (लोकल लास्ट-माईल)', desc: 'नजदीकी कस्बे/पंचायत के स्थानीय ग्राहकों तक सीधे पार्सल पहुंचाना।' },
            { val: 'Both', title: 'Both (दोनों)', desc: 'फ़र्स्ट-माईल और लोकल लास्ट-माईल दोनों डिलीवरी कार्य।' }
          ];
          bodyWrap.innerHTML = `
            <h3 class="tr-step-heading">Delivery Information</h3>
            <div class="form-group">
              <label class="form-label">पसंदीदा डिलीवरी प्रकार (Preferred Delivery Type) *</label>
              <div class="tr-options-list">
                ${dTypes.map((d) => `
                  <label class="tr-option-label ${state.delivery_type === d.val ? 'selected' : ''}">
                    <input type="radio" name="delivery_type" value="${d.val}" ${state.delivery_type === d.val ? 'checked' : ''}>
                    <span><strong>${d.title}</strong><br><small style="color:var(--c-text-muted);">${d.desc}</small></span>
                  </label>
                `).join('')}
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">उपलब्धता (Availability) *</label>
              <select name="availability" class="form-select">
                <option value="">-- उपलब्धता चुनें --</option>
                <option value="Daily" ${state.availability === 'Daily' ? 'selected' : ''}>Daily (प्रतिदिन)</option>
                <option value="Selected days" ${state.availability === 'Selected days' ? 'selected' : ''}>Selected days (चुने हुए दिन)</option>
                <option value="Flexible" ${state.availability === 'Flexible' ? 'selected' : ''}>Flexible (सुविधाजनक समय)</option>
              </select>
            </div>
            <label class="check-label" style="margin:0.75rem 0 1.25rem;"><input type="checkbox" name="consent" ${state.consent ? 'checked' : ''}><span class="check-text">मैं सहमत हूं कि दिन के समय नजदीकी सुरक्षित क्षेत्र में डिलीवरी कार्य हेतु संपर्क किया जाए।</span></label>
            <div class="tr-btn-row"><button type="button" class="btn btn-outline role-prev-btn">← Previous</button><button type="button" class="btn btn-secondary btn-large role-submit-btn">Submit Registration</button></div>
          `;
          bodyWrap.querySelectorAll('input[name="delivery_type"]').forEach((r) => {
            r.addEventListener('change', () => {
              state.delivery_type = r.value;
              bodyWrap.querySelectorAll('.tr-option-label').forEach((lbl) => lbl.classList.remove('selected'));
              r.closest('.tr-option-label').classList.add('selected');
            });
          });
          bodyWrap.querySelector('.role-prev-btn').addEventListener('click', () => { captureCurrentInputs(); stepIdx = 1; render(); });
          bodyWrap.querySelector('.role-submit-btn').addEventListener('click', () => {
            captureCurrentInputs();
            if (!isHiddenDemoActive()) {
              if (!state.delivery_type) return showErr('Please select your Preferred Delivery Type.');
              if (!state.availability) return showErr('Please select your Availability.');
              if (!state.consent) return showErr('Please tick the consent checkbox.');
            }
            submitRegistration();
          });
        }
      } else if (role === 'seller') {
        if (stepIdx === 0) {
          bodyWrap.innerHTML = `
            <h3 class="tr-step-heading">विक्रेता पंजीकरण – Personal Details</h3>
            <div class="tr-grid-2">
              <div class="form-group"><label class="form-label">पूरा नाम (Full Name) *</label><input type="text" name="full_name" class="form-input" value="${escapeHTML(state.full_name)}" placeholder="उदा. गीता देवी"></div>
              <div class="form-group"><label class="form-label">ईमेल (Email) *</label><input type="email" name="email" class="form-input" value="${escapeHTML(state.email)}" placeholder="name@example.com"></div>
              <div class="form-group"><label class="form-label">मोबाइल नंबर (10 अंक, 6–9 से शुरू) *</label><input type="tel" name="mobile" class="form-input" maxlength="10" value="${escapeHTML(state.mobile)}" placeholder="9876543210"></div>
              <div class="form-group"><label class="form-label">राज्य (State)</label><input type="text" class="form-input" value="Jharkhand (झारखंड)" readonly></div>
              <div class="form-group"><label class="form-label">झारखंड का ज़िला (District) *</label><select name="district" class="form-select role-dist-sel"><option value="">-- ज़िला चुनें --</option>${districtOptionsHtml()}</select></div>
              <div class="form-group"><label class="form-label">लिंग (Gender) *</label>
                <select name="gender" class="form-select role-gender-sel">
                  <option value="">-- चुनें --</option>
                  <option value="Female" ${state.gender === 'Female' ? 'selected' : ''}>महिला / बालिका (Female)</option>
                  <option value="Male" ${state.gender === 'Male' ? 'selected' : ''}>पुरुष (Male)</option>
                  <option value="Other" ${state.gender === 'Other' ? 'selected' : ''}>अन्य (Other)</option>
                </select>
              </div>
            </div>
            <div class="tr-btn-row tr-btn-end"><button type="button" class="btn btn-secondary btn-large role-next-btn">Next →</button></div>
          `;
          if (state.district) bodyWrap.querySelector('.role-dist-sel').value = state.district;
          bodyWrap.querySelector('.role-gender-sel').addEventListener('change', (e) => { showErr(''); checkGenderMsg(e.target.value); });
          bodyWrap.querySelector('.role-next-btn').addEventListener('click', () => {
            captureCurrentInputs();
            if (!validatePersonalFields(true)) return;
            stepIdx = 1;
            render();
          });
        } else {
          const cats = [
            { val: 'Painting', label: 'Painting (चित्रकला)' },
            { val: 'Stitching', label: 'Stitching (सिलाई)' },
            { val: 'Traditional Handicrafts', label: 'Traditional Handicrafts — Tikki Craft, Bamboo Basket Making, Clay Pottery, Clay Statue Making' },
            { val: 'Food Products', label: 'Food Products — Pickle, Papad, Badi' },
            { val: 'Books', label: 'Books (Jharkhand history and culture, any language)' }
          ];
          bodyWrap.innerHTML = `
            <h3 class="tr-step-heading">आप क्या बेचना चाहती हैं?</h3>
            <p class="tr-step-sub">आप मंच पर कौन-कौन से उत्पाद बेचना चाहती हैं? (कम से कम एक श्रेणी चुनें)</p>
            <label class="check-label check-special" style="margin-bottom:10px;">
              <input type="checkbox" class="role-all-cats-cb" ${state.all_categories ? 'checked' : ''}>
              <span class="check-text">All Categories (मैं ये सभी उत्पाद बेच सकती हूँ)</span>
            </label>
            <div class="checkbox-grid" style="margin-bottom:1rem;">
              ${cats.map((c) => `
                <label class="check-label">
                  <input type="checkbox" name="categories" value="${c.val}" ${state.categories.includes(c.val) ? 'checked' : ''}>
                  <span class="check-text">${escapeHTML(c.label)}</span>
                </label>
              `).join('')}
            </div>
            <label class="check-label" style="margin:0.75rem 0 1.25rem;"><input type="checkbox" name="consent" ${state.consent ? 'checked' : ''}><span class="check-text">मैं सहमत हूं कि मेरे विवरण का उपयोग विक्रेता पंजीकरण हेतु किया जाएगा।</span></label>
            <div class="tr-btn-row"><button type="button" class="btn btn-outline role-prev-btn">← Previous</button><button type="button" class="btn btn-secondary btn-large role-submit-btn">Submit Registration</button></div>
          `;
          const allCb = bodyWrap.querySelector('.role-all-cats-cb');
          const catCbs = bodyWrap.querySelectorAll('input[name="categories"]');
          allCb.addEventListener('change', () => {
            state.all_categories = allCb.checked;
            catCbs.forEach((cb) => { cb.checked = allCb.checked; });
          });
          catCbs.forEach((cb) => {
            cb.addEventListener('change', () => {
              if (!cb.checked) {
                allCb.checked = false;
                state.all_categories = false;
              } else if (Array.from(catCbs).every((x) => x.checked)) {
                allCb.checked = true;
                state.all_categories = true;
              }
            });
          });
          bodyWrap.querySelector('.role-prev-btn').addEventListener('click', () => { captureCurrentInputs(); stepIdx = 0; render(); });
          bodyWrap.querySelector('.role-submit-btn').addEventListener('click', () => {
            captureCurrentInputs();
            if (!isHiddenDemoActive()) {
              if (!state.categories.length) return showErr('Please select at least one category.');
              if (!state.consent) return showErr('Please tick the consent checkbox.');
            }
            submitRegistration();
          });
        }
      }
    }

    async function submitRegistration() {
      if (isSubmitting) return;
      if (!isHiddenDemoActive() && (window.location.protocol === 'file:' || window.location.hostname.endsWith('github.io'))) {
        return showErr(getServerOfflineMessage('registration'));
      }

      isSubmitting = true;
      const submitBtn = bodyWrap.querySelector('.role-submit-btn');
      if (submitBtn) submitBtn.disabled = true;
      showErr('');

      try {
        const data = await apiFetch('/api/roles/register', {
          method: 'POST',
          body: JSON.stringify({ role, ...state })
        }, 'registration');

        bodyWrap.classList.add('hidden');
        progressWrap.innerHTML = '';
        const dateStr = new Date(data.created_at || Date.now()).toLocaleString();
        let summaryHtml = '';
        if (role === 'student') {
          summaryHtml = `
            <div class="tr-alert tr-alert-info">✓ <strong>Registration Successful!</strong></div>
            <div class="tr-detail-grid">
              <div class="tr-detail-item"><label>Name</label><strong>${escapeHTML(data.full_name)}</strong></div>
              <div class="tr-detail-item"><label>Registration ID</label><strong>${escapeHTML(data.regCode)}</strong></div>
              <div class="tr-detail-item"><label>Course</label><strong>${escapeHTML(data.course)}</strong></div>
              ${data.language ? `<div class="tr-detail-item"><label>Language</label><strong>${escapeHTML(data.language)}</strong></div>` : ''}
              <div class="tr-detail-item"><label>Date</label><strong>${escapeHTML(dateStr)}</strong></div>
              <div class="tr-detail-item"><label>Status</label><strong>${escapeHTML(data.status)}</strong></div>
            </div>`;
        } else if (role === 'sangi_hub') {
          summaryHtml = `
            <div class="tr-alert tr-alert-info">✓ <strong>संगी हब पंजीकरण सफल! (Registration Successful!)</strong></div>
            <div class="tr-detail-grid">
              <div class="tr-detail-item"><label>Member Name</label><strong>${escapeHTML(data.full_name)}</strong></div>
              <div class="tr-detail-item"><label>Registration ID</label><strong>${escapeHTML(data.regCode)}</strong></div>
              <div class="tr-detail-item"><label>District</label><strong>${escapeHTML(data.district)}</strong></div>
              <div class="tr-detail-item"><label>Block</label><strong>${escapeHTML(data.block)}</strong></div>
              <div class="tr-detail-item"><label>Area / Village</label><strong>${escapeHTML(data.area_locality)}</strong></div>
              <div class="tr-detail-item"><label>Date</label><strong>${escapeHTML(dateStr)}</strong></div>
              <div class="tr-detail-item"><label>Status</label><strong>${escapeHTML(data.status)}</strong></div>
            </div>`;
        } else if (role === 'delivery') {
          const phone = data.adminContactPhone;
          const contactHtml = phone
            ? `<a href="tel:${escapeHTML(phone)}" style="font-weight:800;color:var(--c-sal-dark);">${escapeHTML(phone)}</a>`
            : `<span>[Owner contact number to be added]</span>`;
          summaryHtml = `
            <div class="tr-alert tr-alert-info">✓ <strong>डिलीवरी साथी पंजीकरण सफल! (Registration Successful!)</strong></div>
            <div class="tr-detail-grid">
              <div class="tr-detail-item"><label>Name</label><strong>${escapeHTML(data.full_name)}</strong></div>
              <div class="tr-detail-item"><label>Registration ID</label><strong>${escapeHTML(data.regCode)}</strong></div>
              <div class="tr-detail-item"><label>Delivery Type</label><strong>${escapeHTML(data.delivery_type)}</strong></div>
              <div class="tr-detail-item"><label>Availability</label><strong>${escapeHTML(data.availability)}</strong></div>
              <div class="tr-detail-item"><label>Date</label><strong>${escapeHTML(dateStr)}</strong></div>
              <div class="tr-detail-item"><label>Status</label><strong>${escapeHTML(data.status)}</strong></div>
            </div>
            <div class="tr-alert tr-alert-warn" style="margin-top:0.75rem;">
              अन्य जानकारी के लिए संपर्क करें: ${contactHtml}
            </div>`;
        } else if (role === 'seller') {
          summaryHtml = `
            <div class="tr-alert tr-alert-info">✓ <strong>विक्रेता पंजीकरण सफल! आपका विक्रेता आईडी (Seller ID): ${escapeHTML(data.regCode)}</strong></div>
            <div class="tr-detail-grid">
              <div class="tr-detail-item"><label>Name</label><strong>${escapeHTML(data.full_name)}</strong></div>
              <div class="tr-detail-item"><label>Seller ID (Demo)</label><strong>${escapeHTML(data.regCode)}</strong></div>
              <div class="tr-detail-item"><label>Categories</label><strong>${escapeHTML((data.categories || []).join(', '))}</strong></div>
              <div class="tr-detail-item"><label>Date</label><strong>${escapeHTML(dateStr)}</strong></div>
              <div class="tr-detail-item"><label>Status</label><strong>${escapeHTML(data.status)}</strong></div>
            </div>`;
        }

        successWrap.innerHTML = `${summaryHtml}
          <div class="tr-btn-row tr-btn-end" style="margin-top:1rem;">
            <button type="button" class="btn btn-secondary role-done-back-btn">← ${escapeHTML(cfg.backText)}</button>
          </div>`;
        successWrap.classList.remove('hidden');
        successWrap.querySelector('.role-done-back-btn').addEventListener('click', () => {
          formBox.classList.add('hidden');
          ctaBox.classList.remove('hidden');
        });
        if (isHiddenDemoActive()) {
          formBox.classList.add('hidden');
          ctaBox.classList.remove('hidden');
          showDemoRegistrationComplete({ name: data.full_name, regId: data.regCode });
        }
      } catch (err) {
        showErr(err.message || getServerOfflineMessage('registration'));
      } finally {
        isSubmitting = false;
        if (submitBtn) submitBtn.disabled = false;
      }
    }

    openBtn.addEventListener('click', () => {
      stepIdx = 0;
      ctaBox.classList.add('hidden');
      formBox.classList.remove('hidden');
      render();
      formBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    backBtn.addEventListener('click', () => {
      formBox.classList.add('hidden');
      ctaBox.classList.remove('hidden');
    });
  });
}

// ════════════════════════════════════════════════════════════════
// 7. BACK TO TOP BUTTON
// ════════════════════════════════════════════════════════════════
function initBackToTop() {
  const btn = document.getElementById('backToTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ════════════════════════════════════════════════════════════════
// 8. INITIALIZATION ON DOM READY
// ════════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const initialLang = getSavedLanguage();
  setLanguage(initialLang);

  const btnHi = document.getElementById('btn-lang-hi');
  const btnEn = document.getElementById('btn-lang-en');
  if (btnHi) btnHi.addEventListener('click', () => setLanguage('hi'));
  if (btnEn) btnEn.addEventListener('click', () => setLanguage('en'));

  initRoleSwitcher();
  initMobileMenu();
  initFaqAccordion();
  initTeacherRegistration();
  initRoleRegistrations();
  initMarketplaceAndProductUpload();
  initBackToTop();
});

// ════════════════════════════════════════════════════════════════
// 6C. PUBLIC MARKETPLACE & SELLER PRODUCT UPLOAD / RESUBMISSION
// ════════════════════════════════════════════════════════════════
function initMarketplaceAndProductUpload() {
  const btnOpen = document.getElementById('btnOpenProductUpload');
  const btnBack = document.getElementById('btnBackToMarketplace');
  const btnLogout = document.getElementById('btnSellerLogout');
  const toolbar = document.getElementById('marketplaceToolbar');
  const liveView = document.getElementById('marketplaceLiveView');
  const uploadPanel = document.getElementById('productUploadPanel');
  const liveGrid = document.getElementById('marketplaceLiveGrid');
  const emptyFilter = document.getElementById('marketplaceEmptyFilter');
  const sampleFallback = document.getElementById('marketplaceSampleFallback');
  const offlineBanner = document.getElementById('marketplaceOfflineBanner');
  const catFilter = document.getElementById('marketplaceCategoryFilter');
  const searchInput = document.getElementById('marketplaceSearchInput');

  if (!btnOpen || !uploadPanel) return;

  let sellerCsrf = '';
  let allPublicProducts = [];
  let myProductsCache = [];
  let isUploadingProduct = false;
  let isResubmitting = false;

  const isStaticOffline = () =>
    !isHiddenDemoActive() &&
    (window.location.protocol === 'file:' || window.location.hostname.endsWith('github.io'));

  async function loadPublicMarketplace() {
    if (isStaticOffline()) {
      offlineBanner.classList.add('hidden');
      return;
    }
    try {
      const cat = catFilter?.value || 'all';
      const search = searchInput?.value.trim() || '';
      const qs = new URLSearchParams({ category: cat, search });
      let data;
      if (isHiddenDemoActive()) {
        data = await handleDemoApi(`/api/products?${qs.toString()}`, { method: 'GET' });
      } else {
        const res = await fetch(`/api/products?${qs.toString()}`);
        if (!res.ok) throw new Error('offline');
        data = await res.json();
      }
      offlineBanner.classList.add('hidden');
      const products = data.products || [];

      if (cat === 'all' && !search) {
        allPublicProducts = products;
      }

      if (products.length > 0) {
        sampleFallback.classList.add('hidden');
        emptyFilter.classList.add('hidden');
        liveGrid.classList.remove('hidden');
        liveGrid.innerHTML = products.map((p) => {
          const firstImg = p.imageIds && p.imageIds.length ? p.imageIds[0] : '';
          const imgUrl = firstImg ? (String(firstImg).startsWith('blob:') ? firstImg : `/api/products/image/${firstImg}`) : '';
          return `
            <article class="sample-card">
              <div class="sample-art-box" style="padding:0;overflow:hidden;min-height:170px;">
                ${imgUrl ? `<img src="${imgUrl}" alt="${escapeHTML(p.title)}" style="width:100%;height:170px;object-fit:cover;display:block;">` : ''}
                <span class="sample-tag">Seller ${escapeHTML(p.seller_code || 'SSSS1')}</span>
              </div>
              <div class="sample-info">
                <span class="sample-cat">${escapeHTML(p.category)}</span>
                <h4 class="sample-name">${escapeHTML(p.title)}</h4>
                <p class="sample-desc">${escapeHTML(p.description)}</p>
                <div style="font-size:0.9rem;color:var(--c-text-muted);margin-bottom:8px;">
                  <strong>₹${escapeHTML(p.price)}</strong> • Material: ${escapeHTML(p.material)}
                </div>
                <button type="button" class="btn btn-outline btn-full" disabled style="opacity:0.85;cursor:not-allowed;">
                  ऑर्डर सुविधा जल्द आ रही है – Ordering opens soon
                </button>
              </div>
            </article>
          `;
        }).join('');
      } else if (allPublicProducts.length > 0) {
        liveGrid.classList.add('hidden');
        sampleFallback.classList.add('hidden');
        emptyFilter.classList.remove('hidden');
      } else {
        liveGrid.classList.add('hidden');
        emptyFilter.classList.add('hidden');
        sampleFallback.classList.remove('hidden');
      }
    } catch (err) {
      demoBackendUnavailable = true;
      offlineBanner.classList.add('hidden');
      if (isHiddenDemoActive()) {
        return loadPublicMarketplace();
      }
      liveGrid.classList.add('hidden');
      sampleFallback.classList.remove('hidden');
    }
  }

  catFilter?.addEventListener('change', loadPublicMarketplace);
  searchInput?.addEventListener('input', loadPublicMarketplace);
  loadPublicMarketplace();

  function setSellerVerifiedUI(sellerCode) {
    const verifyBox = document.getElementById('sellerVerifyBox');
    const wsBox = document.getElementById('sellerWorkspaceBox');
    if (sellerCode) {
      verifyBox.classList.add('hidden');
      wsBox.classList.remove('hidden');
      btnLogout.classList.remove('hidden');
      document.getElementById('sellerVerifiedBadge').textContent = sellerCode;
      document.getElementById('prodSellerIdLabel').value = sellerCode;
      loadMyProducts();
    } else {
      verifyBox.classList.remove('hidden');
      wsBox.classList.add('hidden');
      btnLogout.classList.add('hidden');
    }
  }

  async function checkSellerSession() {
    if (isStaticOffline()) {
      document.getElementById('sellerUploadOffline').classList.add('hidden');
      return;
    }
    if (isHiddenDemoActive()) {
      document.getElementById('sellerUploadOffline').classList.add('hidden');
      try {
        const data = await handleDemoApi('/api/seller/me', { method: 'GET' });
        sellerCsrf = data.csrfToken || '';
        setSellerVerifiedUI(data.sellerCode);
      } catch (e) {
        setSellerVerifiedUI(null);
      }
      return;
    }
    try {
      const res = await fetch('/api/seller/me', { credentials: 'same-origin' });
      document.getElementById('sellerUploadOffline').classList.add('hidden');
      if (res.ok) {
        const data = await res.json();
        sellerCsrf = data.csrfToken || '';
        setSellerVerifiedUI(data.sellerCode);
      } else {
        setSellerVerifiedUI(null);
      }
    } catch (e) {
      document.getElementById('sellerUploadOffline').classList.add('hidden');
    }
  }

  window.addEventListener('sakhi-marketplace-shown', () => {
    loadPublicMarketplace();
  });

  window.addEventListener('sakhi-demo-activated', () => {
    if (isHiddenDemoActive()) {
      offlineBanner.classList.add('hidden');
      document.getElementById('sellerUploadOffline')?.classList.add('hidden');
      loadPublicMarketplace();
      checkSellerSession();
    }
  });

  btnOpen.addEventListener('click', () => {
    liveView.classList.add('hidden');
    toolbar.classList.add('hidden');
    uploadPanel.classList.remove('hidden');
    checkSellerSession();
    uploadPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  btnBack.addEventListener('click', () => {
    uploadPanel.classList.add('hidden');
    toolbar.classList.remove('hidden');
    liveView.classList.remove('hidden');
    loadPublicMarketplace();
  });

  btnLogout.addEventListener('click', async () => {
    if (isHiddenDemoActive()) {
      try { await handleDemoApi('/api/seller/logout', { method: 'POST' }); } catch (e) {}
    } else {
      try { await fetch('/api/seller/logout', { method: 'POST', credentials: 'same-origin' }); } catch (e) {}
    }
    sellerCsrf = '';
    setSellerVerifiedUI(null);
  });

  document.getElementById('sellerVerifyForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('sellerVerifyErr');
    errEl.classList.add('hidden');
    if (isStaticOffline()) {
      errEl.textContent = getServerOfflineMessage('verification');
      errEl.classList.remove('hidden');
      return;
    }
    const sellerCode = document.getElementById('sellerVerifyCode').value.trim();
    const mobile = document.getElementById('sellerVerifyMobile').value.trim();
    try {
      const data = await apiFetch('/api/seller/verify', {
        method: 'POST',
        body: JSON.stringify({ sellerCode, mobile })
      }, 'verification');
      sellerCsrf = data.csrfToken;
      setSellerVerifiedUI(data.sellerCode);
    } catch (err) {
      errEl.textContent = err.message;
      errEl.classList.remove('hidden');
    }
  });

  function showProdMsg(msg, isError) {
    const errEl = document.getElementById('prodGlobalErr');
    const okEl = document.getElementById('prodGlobalOk');
    errEl.classList.add('hidden');
    okEl.classList.add('hidden');
    if (!msg) return;
    const target = isError ? errEl : okEl;
    target.textContent = msg;
    target.classList.remove('hidden');
  }

  document.getElementById('productUploadForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isUploadingProduct) return;
    showProdMsg('');

    const title = document.getElementById('prodTitle').value.trim();
    const category = document.getElementById('prodCategory').value;
    const material = document.getElementById('prodMaterial').value.trim();
    const price = Number(document.getElementById('prodPrice').value);
    const quantity = Number(document.getElementById('prodQty').value);
    const description = document.getElementById('prodDescription').value.trim();
    const files = document.getElementById('prodPhotosInput').files;

    if (!isHiddenDemoActive()) {
      if (!title || !category || !material || !description || !Number.isFinite(price) || price <= 0 || !Number.isInteger(quantity) || quantity < 1) {
        return showProdMsg('Please fill in all product fields with a positive price and whole quantity ≥ 1.', true);
      }
      if (!files || files.length < 1 || files.length > 4) {
        return showProdMsg('Please select between 1 and 4 photos (JPG, PNG, or WebP).', true);
      }
    }

    const fd = new FormData();
    fd.append('title', title);
    fd.append('category', category);
    fd.append('material', material);
    fd.append('price', String(price));
    fd.append('quantity', String(quantity));
    fd.append('description', description);
    for (const f of files) fd.append('photos', f);

    isUploadingProduct = true;
    const btn = document.getElementById('prodSubmitBtn');
    btn.disabled = true;
    try {
      const data = await apiFetch('/api/seller/products', {
        method: 'POST',
        headers: { 'X-CSRF-Token': sellerCsrf },
        body: fd
      }, 'upload');
      document.getElementById('productUploadForm').reset();
      document.getElementById('prodSellerIdLabel').value = document.getElementById('sellerVerifiedBadge').textContent;
      showProdMsg(data.message || 'आपका उत्पाद समीक्षा के लिए भेज दिया गया है।', false);
      loadMyProducts();
    } catch (err) {
      showProdMsg(err.message, true);
    } finally {
      isUploadingProduct = false;
      btn.disabled = false;
    }
  });

  async function loadMyProducts() {
    const listEl = document.getElementById('myProductsList');
    try {
      const data = await apiFetch('/api/seller/products', {}, 'upload');
      myProductsCache = data.products || [];
      if (!myProductsCache.length) {
        listEl.innerHTML = '<div class="tr-alert tr-alert-info" style="grid-column:1/-1;">अभी आपने कोई उत्पाद अपलोड नहीं किया है।</div>';
        return;
      }
      listEl.innerHTML = myProductsCache.map((p) => {
        const firstImgId = p.images && p.images.length ? p.images[0].id : '';
        const imgUrl = firstImgId ? (String(firstImgId).startsWith('blob:') ? firstImgId : `/api/products/image/${firstImgId}`) : '';
        const isRej = p.status === 'Rejected';
        return `
          <article class="sample-card">
            <div class="sample-art-box" style="padding:0;overflow:hidden;min-height:150px;">
              ${imgUrl ? `<img src="${imgUrl}" alt="${escapeHTML(p.title)}" style="width:100%;height:150px;object-fit:cover;display:block;">` : ''}
              <span class="sample-tag">${escapeHTML(p.status)}</span>
            </div>
            <div class="sample-info">
              <span class="sample-cat">${escapeHTML(p.category)}</span>
              <h4 class="sample-name">${escapeHTML(p.title)}</h4>
              <p class="sample-desc">₹${escapeHTML(p.price)} • Qty: ${escapeHTML(p.quantity)} • ${escapeHTML(p.material)}</p>
              ${isRej && p.rejection_reason ? `<div class="tr-alert tr-alert-error" style="font-size:0.85rem;padding:8px;margin-bottom:8px;">Reason: ${escapeHTML(p.rejection_reason)}</div>` : ''}
              ${isRej ? `<button type="button" class="btn btn-secondary btn-full btn-resubmit-open" data-prod-id="${p.id}">Edit &amp; Resubmit</button>` : ''}
            </div>
          </article>
        `;
      }).join('');

      listEl.querySelectorAll('.btn-resubmit-open').forEach((b) => {
        b.addEventListener('click', () => {
          const p = myProductsCache.find((x) => x.id === Number(b.getAttribute('data-prod-id')));
          if (!p) return;
          document.getElementById('resubId').value = p.id;
          document.getElementById('resubTitle').value = p.title;
          document.getElementById('resubCategory').value = p.category;
          document.getElementById('resubPrice').value = p.price;
          document.getElementById('resubQty').value = p.quantity;
          document.getElementById('resubMaterial').value = p.material;
          document.getElementById('resubDesc').value = p.description;
          document.getElementById('resubmitProductBox').classList.remove('hidden');
          document.getElementById('resubmitProductBox').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });
    } catch (e) {}
  }

  document.getElementById('btnCancelResubmit')?.addEventListener('click', () => {
    document.getElementById('resubmitProductBox').classList.add('hidden');
  });

  document.getElementById('resubmitProductForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isResubmitting) return;
    const id = document.getElementById('resubId').value;
    const fd = new FormData();
    fd.append('title', document.getElementById('resubTitle').value.trim());
    fd.append('category', document.getElementById('resubCategory').value);
    fd.append('price', document.getElementById('resubPrice').value);
    fd.append('quantity', document.getElementById('resubQty').value);
    fd.append('material', document.getElementById('resubMaterial').value.trim());
    fd.append('description', document.getElementById('resubDesc').value.trim());
    const files = document.getElementById('resubPhotos').files;
    for (const f of files) fd.append('photos', f);

    isResubmitting = true;
    const btn = document.getElementById('resubSubmitBtn');
    btn.disabled = true;
    try {
      const data = await apiFetch(`/api/seller/products/${id}/resubmit`, {
        method: 'PUT',
        headers: { 'X-CSRF-Token': sellerCsrf },
        body: fd
      }, 'upload');
      document.getElementById('resubmitProductBox').classList.add('hidden');
      showProdMsg(data.message || 'आपका उत्पाद पुनः समीक्षा के लिए भेज दिया गया है।', false);
      loadMyProducts();
    } catch (err) {
      showProdMsg(err.message, true);
    } finally {
      isResubmitting = false;
      btn.disabled = false;
    }
  });
}

// ════════════════════════════════════════════════════════════════
// 8. HASH-BASED PAGE-WISE NAVIGATION (GitHub Pages compatible)
// ════════════════════════════════════════════════════════════════
(function initPageRouter() {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const ANCHOR_TO_ROUTE = {
    '#hero': '#/',
    '#ways-to-join': '#/',
    '#section-teacher': '#/teacher',
    '#section-student': '#/student',
    '#section-sangi-hub': '#/sangi-hub',
    '#section-competitions': '#/competitions',
    '#section-seller': '#/seller',
    '#section-customer': '#/marketplace',
    '#section-delivery': '#/delivery',
    '#pricing': '#/pricing',
    '#faq': '#/faq'
  };

  const ROUTE_SECTIONS = {
    '/': ['hero', 'ways-to-join'],
    '/teacher': ['section-teacher'],
    '/student': ['section-student'],
    '/sangi-hub': ['section-sangi-hub'],
    '/competitions': ['section-competitions'],
    '/seller': ['section-seller'],
    '/marketplace': ['section-customer'],
    '/delivery': ['section-delivery'],
    '/pricing': ['pricing'],
    '/faq': ['faq']
  };

  const ROLE_SLUG = {
    student: 'student',
    sangi_hub: 'sangi-hub',
    delivery: 'delivery',
    seller: 'seller'
  };

  function normalizeHash(rawHash) {
    const h = (rawHash || '').trim();
    if (!h || h === '#' || h === '#/' || h === '#hero' || h === '#ways-to-join') return '/';
    if (ANCHOR_TO_ROUTE[h]) return ANCHOR_TO_ROUTE[h].slice(1);
    if (h.startsWith('#/')) return h.slice(1).replace(/\/+$/, '') || '/';
    return '/';
  }

  function navigate(routePath) {
    const target = routePath.startsWith('#') ? routePath : `#${routePath.startsWith('/') ? '' : '/'}${routePath}`;
    if (window.location.hash !== target) {
      window.location.hash = target;
    } else {
      applyRoute();
    }
  }

  function getBaseRoute(routePath) {
    const parts = routePath.split('/').filter(Boolean);
    if (!parts.length) return '/';
    return '/' + parts[0];
  }

  let navBarEl = null;
  let allSections = [];
  let allStrips = [];

  function ensureNavBar() {
    if (navBarEl) return navBarEl;
    const main = document.querySelector('main') || document.body;
    navBarEl = document.createElement('div');
    navBarEl.id = 'pageNavBar';
    navBarEl.className = 'page-nav-bar hidden';
    navBarEl.innerHTML = `
      <div class="container page-nav-inner">
        <button type="button" id="pageNavBackBtn" class="btn btn-outline">← Back</button>
        <button type="button" id="pageNavHomeBtn" class="btn btn-outline">Home</button>
      </div>
    `;
    main.insertBefore(navBarEl, main.firstChild);
    navBarEl.querySelector('#pageNavBackBtn').addEventListener('click', () => {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        navigate('/');
      }
    });
    navBarEl.querySelector('#pageNavHomeBtn').addEventListener('click', () => {
      navigate('/');
    });
    return navBarEl;
  }

  function showOnlySections(visibleIds, isHome) {
    document.body.classList.add('page-router-active');
    const visSet = new Set(visibleIds);
    allSections.forEach((sec) => {
      const show = visSet.has(sec.id);
      sec.setAttribute('data-page-hidden', show ? 'false' : 'true');
    });
    allStrips.forEach((strip) => {
      strip.setAttribute('data-page-hidden', isHome ? 'false' : 'true');
    });
    const bar = ensureNavBar();
    bar.classList.toggle('hidden', isHome);
    // Highlight matching nav link
    document.querySelectorAll('.nav-link').forEach((link) => {
      const href = link.getAttribute('href') || '';
      const mapped = ANCHOR_TO_ROUTE[href] || '';
      link.classList.toggle('active', mapped === `#${visibleIds[0] ? (Object.keys(ROUTE_SECTIONS).find((k) => ROUTE_SECTIONS[k][0] === visibleIds[0]) || '/') : '/'}`);
    });
  }

  function applyRoleSubRoute(roleKey, subParts) {
    const mount = document.querySelector(`[data-role-reg="${roleKey}"]`);
    if (!mount) return;
    const ctaBox = mount.querySelector('.role-cta-box');
    const formBox = mount.querySelector('.role-form-box');
    const openBtn = mount.querySelector('.role-open-btn');
    if (!ctaBox || !formBox) return;

    if (!subParts.length) {
      formBox.classList.add('hidden');
      ctaBox.classList.remove('hidden');
      return;
    }
    if (subParts[0] === 'register') {
      if (formBox.classList.contains('hidden') && openBtn) {
        openBtn.click();
      }
      const targetStep = Number(subParts[1] || 1);
      // Sync step visually using Prev/Next buttons if needed
      let guard = 0;
      while (guard++ < 4) {
        const curStepEl = mount.querySelector('.tr-prog-step.active');
        const curStep = curStepEl ? Number(curStepEl.getAttribute('data-step') || 1) : 1;
        if (curStep === targetStep) break;
        if (curStep < targetStep) {
          const nb = mount.querySelector('.role-next-btn');
          if (!nb) break;
          nb.click();
        } else {
          const pb = mount.querySelector('.role-prev-btn');
          if (!pb) break;
          pb.click();
        }
      }
    }
  }

  function applyTeacherSubRoute(subParts) {
    const infoView = document.getElementById('teacherInfoView');
    const regView = document.getElementById('teacherRegView');
    const loginPanel = document.getElementById('teacherLoginPanel');
    const progressBar = document.getElementById('teacherProgressSteps');
    if (!infoView || !regView) return;

    if (!subParts.length) {
      regView.classList.add('hidden');
      regView.hidden = true;
      infoView.classList.remove('hidden');
      return;
    }

    infoView.classList.add('hidden');
    regView.hidden = false;
    regView.classList.remove('hidden');

    if (subParts[0] === 'login') {
      loginPanel?.classList.remove('hidden');
      progressBar?.classList.add('hidden');
      for (let i = 1; i <= 5; i++) document.getElementById(`tStep${i}`)?.classList.add('hidden');
      return;
    }

    if (subParts[0] === 'register') {
      const stepNum = Math.max(1, Math.min(5, Number(subParts[1] || 1)));
      loginPanel?.classList.add('hidden');
      progressBar?.classList.remove('hidden');
      for (let i = 1; i <= 5; i++) {
        document.getElementById(`tStep${i}`)?.classList.toggle('hidden', i !== stepNum);
      }
      progressBar?.querySelectorAll('.tr-prog-step').forEach((li) => {
        const s = Number(li.getAttribute('data-step'));
        li.classList.toggle('active', s === stepNum);
        li.classList.toggle('done', s < stepNum);
      });
    }
  }

  function applyMarketplaceSubRoute(subParts) {
    const liveView = document.getElementById('marketplaceLiveView');
    const toolbar = document.getElementById('marketplaceToolbar');
    const uploadPanel = document.getElementById('productUploadPanel');
    if (!liveView || !toolbar || !uploadPanel) return;

    if (subParts[0] === 'upload') {
      liveView.classList.add('hidden');
      toolbar.classList.add('hidden');
      uploadPanel.classList.remove('hidden');
    } else {
      uploadPanel.classList.add('hidden');
      toolbar.classList.remove('hidden');
      liveView.classList.remove('hidden');
      window.dispatchEvent(new Event('sakhi-marketplace-shown'));
    }
  }

  function applyRoute() {
    const routePath = normalizeHash(window.location.hash);
    const parts = routePath.split('/').filter(Boolean);
    const base = getBaseRoute(routePath);
    const visibleIds = ROUTE_SECTIONS[base] || ROUTE_SECTIONS['/'];
    const isHome = base === '/';

    showOnlySections(visibleIds, isHome);

    if (base === '/teacher') applyTeacherSubRoute(parts.slice(1));
    if (base === '/student') applyRoleSubRoute('student', parts.slice(1));
    if (base === '/sangi-hub') applyRoleSubRoute('sangi_hub', parts.slice(1));
    if (base === '/delivery') applyRoleSubRoute('delivery', parts.slice(1));
    if (base === '/seller') applyRoleSubRoute('seller', parts.slice(1));
    if (base === '/marketplace') applyMarketplaceSubRoute(parts.slice(1));

    // Close mobile nav drawer if open
    const navMenu = document.getElementById('main-nav');
    if (navMenu) navMenu.classList.remove('open');

    // Every new page starts at the top
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function wirePageNavHooks() {
    // Intercept all internal anchor links to use hash routing
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (href === '#main-content') return;
      if (ANCHOR_TO_ROUTE[href]) {
        e.preventDefault();
        navigate(ANCHOR_TO_ROUTE[href]);
      }
    });

    // Teacher entry/back buttons update hash routes
    document.getElementById('btnOpenTeacherRegTop')?.addEventListener('click', () => navigate('/teacher/register/1'));
    document.getElementById('btnOpenTeacherRegBottom')?.addEventListener('click', () => navigate('/teacher/register/1'));
    document.getElementById('btnOpenTeacherLoginTop')?.addEventListener('click', () => navigate('/teacher/login'));
    document.getElementById('btnOpenTeacherLoginBottom')?.addEventListener('click', () => navigate('/teacher/login'));
    document.getElementById('btnBackToTeacherInfo')?.addEventListener('click', () => navigate('/teacher'));
    document.getElementById('btnOpenProductUpload')?.addEventListener('click', () => navigate('/marketplace/upload'));
    document.getElementById('btnBackToMarketplace')?.addEventListener('click', () => navigate('/marketplace'));

    // Role registration open/back buttons update hash routes
    Object.entries(ROLE_SLUG).forEach(([roleKey, slug]) => {
      const mount = document.querySelector(`[data-role-reg="${roleKey}"]`);
      if (!mount) return;
      mount.querySelector('.role-open-btn')?.addEventListener('click', () => {
        if (!window.location.hash.startsWith(`#/${slug}/register`)) {
          navigate(`/${slug}/register/1`);
        }
      });
      mount.querySelector('.role-back-btn')?.addEventListener('click', () => {
        navigate(`/${slug}`);
      });
    });

    // Sync Teacher step changes with hash URL
    document.getElementById('trStep2PrevBtn')?.addEventListener('click', () => navigate('/teacher/register/1'));
    document.getElementById('trStep3PrevBtn')?.addEventListener('click', () => navigate('/teacher/register/2'));
    document.getElementById('trStep4PrevBtn')?.addEventListener('click', () => navigate('/teacher/register/3'));
  }

  document.addEventListener('DOMContentLoaded', () => {
    allSections = Array.from(document.querySelectorAll('main > section'));
    allStrips = Array.from(document.querySelectorAll('main > .sohrai-border-strip'));
    ensureNavBar();
    wirePageNavHooks();
    window.addEventListener('hashchange', applyRoute);
    applyRoute();
  });

  window.__sakhiRouter = {
    navigate,
    applyRoute,
    getRoute: () => normalizeHash(window.location.hash)
  };
})();
