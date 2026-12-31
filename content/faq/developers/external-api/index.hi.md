---
title: "क्या कोई दूसरा ऐप जगहें दिखाने या रास्ते की योजना बनाने के लिए Organic Maps खोल सकता है?"
description: "किसी दूसरे Android या iOS ऐप से Organic Maps में जगहें दिखाने, खोजने या रास्ते की योजना बनाने के लिए डीप लिंक और बाहरी API इस्तेमाल करें।"
updated: "2026-12-31"
taxonomies:
  faq: ["डेवलपर-के-लिए"]
extra:
  order: 10
---

हाँ। कोई दूसरा ऐप बाहरी API से Organic Maps खोलकर एक या कई जगहें दिखा सकता है, खोज कर सकता है या रास्ते की योजना बना सकता है। उदाहरण के लिए, यात्रा से जुड़ा ऐप नक्शे पर सुझाए गए पड़ाव दिखा सकता है। Android पर ऐप आपसे नक्शे पर कोई बिंदु चुनने को कह सकता है। इसके बाद ऐप को उस बिंदु के निर्देशांक मिलते हैं।

[omaps.app/api पर API और डीप लिंक के इंटरैक्टिव उदाहरण](https://omaps.app/api) आज़माएँ। ऐप को जोड़ने के लिए कोड और नमूना ऐप Swift और Objective-C के लिए [organicmaps/api-ios](https://github.com/organicmaps/api-ios) में और Java और Kotlin के लिए [organicmaps/api-android](https://github.com/organicmaps/api-android) में मिलेंगे। इन API से डिवाइस पर इंस्टॉल किया हुआ Organic Maps ऐप खुलता है। किसी Android ऐप के अंदर नक्शे दिखाने के लिए [SDK](@/faq/developers/sdk/index.hi.md) इस्तेमाल करें।
