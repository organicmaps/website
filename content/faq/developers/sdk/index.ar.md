---
title: "هل يمكنني تضمين Organic Maps في تطبيقي؟ هل تتوفر حزمة SDK؟"
description: "استخدم حزمة تطوير البرمجيات (SDK) الخاصة بتطبيق Organic Maps في تطبيق Android، واطّلع على أمثلة للشفرة ومعلومات الترخيص والخطط الخاصة بنظام iOS."
updated: "2026-12-31"
taxonomies:
  faq: ["للمطورين"]
extra:
  order: 20
---

نعم. تتيح لك حزمة SDK لنظام Android إضافة ميزات Organic Maps إلى تطبيقك على Android، ومنها عرض الخرائط والبحث دون اتصال بالإنترنت وتنزيل الخرائط والإشارات المرجعية وحساب المسارات. توضّح [أمثلة organicmaps/sdk-android](https://github.com/organicmaps/sdk-android) كيفية عرض خريطة وتنزيل الخرائط للاستخدام دون اتصال والبحث وتخطيط مسار والملاحة.

اتبع [دليل دمج حزمة SDK لنظام Android](https://github.com/organicmaps/organicmaps/blob/master/android/sdk/README.md) للاطلاع على خطوات الإعداد وتفاصيل واجهة البرمجة (API). لا تزال الحزمة قيد التطوير، لذا تحقق من تغييرات واجهة البرمجة عند تحديثها. نخطط لتوفير حزمة SDK لنظام iOS. وفي الوقت الحالي، يمكن لتطبيقات iOS استخدام [واجهة البرمجة الخارجية (API)](@/faq/developers/external-api/index.ar.md) لفتح Organic Maps وتبادل المعلومات.

## هل يمكنني إعادة استخدام الشفرة المصدرية لتطبيق Organic Maps؟ {#license}

توزّع الشفرة المصدرية الخاصة بالمشروع بموجب ترخيص Apache License 2.0. راجع [الترخيص](https://github.com/organicmaps/organicmaps/blob/master/LICENSE) في مستودع المشروع والإشعارات الخاصة بالمكونات المضمّنة. ترخيص الشفرة المصدرية منفصل عن تراخيص بيانات الخرائط والموارد الأخرى.
