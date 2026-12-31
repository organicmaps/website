---
title: "هل يستطيع تطبيق آخر فتح Organic Maps لعرض أماكن أو تخطيط مسار؟"
description: "استخدم الروابط العميقة وواجهة البرمجة الخارجية (API) لعرض أماكن أو البحث أو تخطيط مسار في Organic Maps من تطبيق آخر على Android أو iOS."
updated: "2026-12-31"
taxonomies:
  faq: ["للمطورين"]
extra:
  order: 10
---

نعم. يمكن لتطبيق آخر استخدام واجهة البرمجة الخارجية (API) لفتح Organic Maps وعرض مكان واحد أو أكثر أو إجراء بحث أو تخطيط مسار. مثلًا، يمكن لتطبيق سفر إظهار محطات مقترحة على الخريطة. على Android، يمكن للتطبيق أن يطلب منك تحديد نقطة على الخريطة ثم يتلقى إحداثياتها.

جرّب [الأمثلة التفاعلية لواجهة البرمجة (API) والروابط العميقة على omaps.app/api](https://omaps.app/api). ستجد شفرة التكامل وتطبيقات نموذجية في [organicmaps/api-ios](https://github.com/organicmaps/api-ios) للغتي Swift وObjective-C، وفي [organicmaps/api-android](https://github.com/organicmaps/api-android) للغتي Java وKotlin. تفتح واجهات البرمجة هذه تطبيق Organic Maps المثبّت. لتضمين الخرائط في تطبيق Android، استخدم [حزمة تطوير البرمجيات (SDK)](@/faq/developers/sdk/index.ar.md).
