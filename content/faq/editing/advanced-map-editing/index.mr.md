---
title: "रस्ते, इमारती किंवा पायवाटा कशा जोडाव्यात? नकाशावरील ठिकाण हलवता येते का?"
description: "OpenStreetMap मध्ये रस्ते, पायवाटा आणि इमारती संपादित करा. इतर योगदानकर्ते बदल कसे तपासतात आणि दोन व्यक्तींनी केलेले बदल जुळत नसल्यास काय करावे ते जाणून घ्या."
updated: "2026-12-31"
slug: "म-अधक-परगत-नकश-सपदन-कस-कर-शकत"
aliases:
  - "/mr/faq/editing/advanced-map-editing/"
taxonomies:
  faq: ["map-editing"]
extra:
  order: 30
---

<span id="openstreetmap-editors"></span><span id="openstreetmap-snpaadk"></span><span id="id-editor"></span>आधीपासून असलेले ठिकाण हलवण्यासाठी किंवा रस्ते, पायवाटा व इमारतींच्या बाह्यरेषा जोडण्यासाठी किंवा बदलण्यासाठी OpenStreetMap चा संपादक वापरा. Organic Maps मध्ये हे बदल करता येत नाहीत. संगणकावर ब्राउझरमध्ये [iD Editor](https://www.openstreetmap.org/edit) उघडा.

1. [OpenStreetMap.org](https://www.openstreetmap.org/) वर खाते तयार करा किंवा साइन इन करा.
2. तुम्हाला ज्या ठिकाणी बदल करायचा आहे तिथे जा आणि **संपादित करा** वर क्लिक करा.
3. तुम्ही पहिल्यांदाच नकाशा संपादित करत असल्यास iD Editor मधील मार्गदर्शक सूचना पाळा.
4. आवश्यक बदल करा आणि त्यांचे स्पष्ट वर्णन लिहून ते सेव्ह करा.

फोनवर iOS साठी [Go Map!!](https://apps.apple.com/us/app/go-map/id592990211) किंवा Android साठी [Vespucci](https://play.google.com/store/apps/details?id=de.blau.android) वापरता येते. LearnOSM वर [Go Map!!](https://learnosm.org/en/mobile-mapping/gomap/) आणि [Vespucci](https://learnosm.org/en/mobile-mapping/vespucci/) वापरण्याचे मार्गदर्शक आहेत. सोपे बदल करण्यासाठी [Every Door](https://every-door.app/) किंवा [StreetComplete](https://streetcomplete.app/) वापरून पाहा.

## OpenStreetMap मधील टॅग कसे काम करतात? {#tags-how-the-osm-data-model-works}

<span id="ttengj-osm-ddettaa-monddel-kse-kaary-krte"></span>नकाशावरील घटकाचा प्रकार, प्रवेशाचे नियम, रस्त्याचा पृष्ठभाग, कामकाजाच्या वेळा आणि इतर तपशील नोंदवण्यासाठी OpenStreetMap मध्ये टॅग वापरले जातात. प्रत्येक टॅगमध्ये एक कळ आणि तिचे मूल्य असते. उदाहरणार्थ, उपाहारगृहासाठी `amenity=restaurant` हा टॅग असू शकतो. `cuisine=*` आणि `opening_hours=*` या टॅगमधून अधिक माहिती मिळते. नेहमीच्या टॅगसाठी संपादकामध्ये फॉर्म उपलब्ध असतात. टॅग पाहण्यासाठी iD Editor मध्ये त्या घटकाच्या बाजूच्या पट्टीतील **टॅग** विभाग उघडा.

<span id="community-and-wiki"></span><span id="smudaay-aanni-vikii"></span>एखादी गोष्ट नकाशावर कशी दाखवावी याबद्दल शंका असल्यास [OpenStreetMap Wiki](https://wiki.openstreetmap.org/) पाहा किंवा [OpenStreetMap समुदायाच्या मंचावर](https://community.openstreetmap.org/c/help-and-support) विचारा.

## माझे बदल कोण तपासते? त्याच ठिकाणी दुसऱ्या कोणीतरी बदल केल्यास काय होते? {#osm-review}

<span id="what-happens-with-my-edits"></span><span id="maajhyaa-snpaadnaance-kaay-hote"></span>OpenStreetMap मधील योगदान सार्वजनिक असते. इतर योगदानकर्ते ते तपासू शकतात आणि त्यात दुरुस्त्या करू शकतात. मात्र प्रत्येक बदल प्रसिद्ध होण्याआधी तपासला जातोच असे नाही. तुम्ही बदल अपलोड करता तेव्हा Organic Maps ते शक्य असल्यास OpenStreetMap मधील त्या घटकाच्या सध्याच्या आवृत्तीत एकत्र करण्याचा प्रयत्न करते. इतर कोणीतरी तो घटक बदलला किंवा हटवला असेल तर अपलोड अयशस्वी होऊ शकते. तुमचा बदल दिसत नसल्यास त्याची स्थिती तपासा.

इतर योगदानकर्त्यांनी प्रश्न विचारले आहेत का ते पाहण्यासाठी OpenStreetMap मधील संदेश तपासा. तुमचे वापरकर्तानाव आणि योगदान सार्वजनिक असते. बदल यशस्वीरीत्या अपलोड झाल्यानंतर, इतर वापरकर्त्यांनी ते बदल असलेले नकाशाचे अपडेट डाउनलोड केले की त्यांना ते Organic Maps मध्ये दिसतील. [नकाशे कसे अपडेट होतात आणि नकाशातील माहितीची तारीख कुठे पाहायची](@/faq/map/update-offline-maps/index.mr.md#map-data-date) ते जाणून घ्या.

## OpenStreetMap मध्ये टीप कशी जोडावी? {#osm-note}

तुम्हाला स्वतः नकाशा संपादित करता येत नसेल तर दुसऱ्या योगदानकर्त्याला तपासता यावे म्हणून टीप लिहू शकता.

1. [OpenStreetMap.org](https://www.openstreetmap.org/) उघडा आणि नेमक्या ठिकाणी झूम करा. उत्तरांचा मागोवा घ्यायचा असल्यास साइन इन करा.
2. **नकाशावर टीप जोडा** निवडा आणि खूण अचूक ठिकाणी ठेवा.
3. काय चुकले आहे, तिथे काय असायला हवे आणि हे तुम्हाला कसे माहीत आहे ते लिहा. व्यवसाय असल्यास त्याचे नाव आणि कोणत्या सेवा मिळतात ते नमूद करा. **टीप जोडा** निवडा.

टिपा सार्वजनिक असतात. त्यात वैयक्तिक संपर्काची माहिती लिहू नका. स्वयंसेवकाला तपासणीसाठी वेळ लागू शकतो. टीप जोडल्याने नकाशा लगेच बदलत नाही किंवा खाजगी बुकमार्क सेव्ह होत नाही. तुम्ही [Organic Maps मधूनही नकाशातील चूक कळवू शकता](@/faq/editing/map-errors/index.mr.md).
