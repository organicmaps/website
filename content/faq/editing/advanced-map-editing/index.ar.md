---
title: "كيف أضيف طرقًا أو مباني أو ممرات؟ هل يمكنني نقل مكان؟"
description: "عدّل الطرق والممرات والمباني في OpenStreetMap. تعرّف على كيفية مراجعة المساهمين الآخرين للتعديلات وما يمكنك فعله إذا تعارضت التغييرات."
updated: "2026-12-31"
slug: "كيف-يمكنني-القيام-بتحرير-خرائط-أكثر-تقدما"
aliases:
  - "/ar/faq/editing/advanced-map-editing/"
taxonomies:
  faq: ["map-editing"]
extra:
  order: 30
---

<span id="openstreetmap-editors"></span><span id="mhrry-openstreetmap"></span><span id="id-editor"></span>استخدم محرر OpenStreetMap لنقل مكان موجود أو لإضافة الطرق والممرات وحدود المباني أو تعديلها. لا يدعم Organic Maps هذه التعديلات. على الكمبيوتر، افتح [iD Editor](https://www.openstreetmap.org/edit) في المتصفح.

1. أنشئ حسابًا أو سجّل الدخول على [OpenStreetMap.org](https://www.openstreetmap.org/).
2. انتقل إلى الموقع الذي تريد تغييره وانقر على **تعديل**.
3. إذا كانت هذه تجربتك الأولى في التحرير، فاتبع الدليل التفاعلي في iD Editor.
4. أجرِ التعديلات واحفظها مع وصف واضح لها.

على الهاتف، يمكنك استخدام [Go Map!!](https://apps.apple.com/us/app/go-map/id592990211) على iOS أو [Vespucci](https://play.google.com/store/apps/details?id=de.blau.android) على Android. يقدم LearnOSM دروسًا عن [Go Map!!](https://learnosm.org/en/mobile-mapping/gomap/) و[Vespucci](https://learnosm.org/en/mobile-mapping/vespucci/). للتعديلات الأبسط، جرّب [Every Door](https://every-door.app/) أو [StreetComplete](https://streetcomplete.app/).

## كيف تعمل وسوم OpenStreetMap؟ {#tags-how-the-osm-data-model-works}

<span id="l-lmt-kyf-y-ml-nmwdhj-bynt-osm"></span>يستخدم OpenStreetMap الوسوم لوصف نوع المعلم وقواعد الوصول إليه ونوع السطح وساعات العمل وغيرها من التفاصيل. يتكون كل وسم من مفتاح وقيمة. مثلًا، يمكن أن يحمل المطعم الوسم `amenity=restaurant`، مع تفاصيل إضافية في `cuisine=*` و`opening_hours=*`. يقدم المحرر نماذج للوسوم الشائعة. في iD Editor، وسّع قسم **الوسوم** في الشريط الجانبي للمعلم لمعاينتها.

<span id="community-and-wiki"></span><span id="lmjtm-wwyky"></span>إذا لم تكن متأكدًا من كيفية رسم شيء ما على الخريطة، فراجع [ويكي OpenStreetMap](https://wiki.openstreetmap.org/) أو اطرح سؤالك في [منتدى مجتمع OpenStreetMap](https://community.openstreetmap.org/c/help-and-support).

## من يراجع تعديلاتي؟ ماذا لو غيّر شخص آخر المكان نفسه؟ {#osm-review}

<span id="what-happens-with-my-edits"></span><span id="mdh-yhdth-lt-dylty"></span>المساهمات في OpenStreetMap علنية. يمكن لمساهمين آخرين مراجعتها وتصحيحها، لكن التعديلات لا تخضع دائمًا للمراجعة قبل النشر. عند رفع تغييراتك، يحاول Organic Maps دمج التعديلات المدعومة مع النسخة الحالية للعنصر في OpenStreetMap. إذا غيّر شخص آخر العنصر أو حذفه، فقد يفشل الرفع. تحقق من حالة تعديلك إذا لم يظهر.

تفقّد رسائلك في OpenStreetMap بحثًا عن أسئلة من مساهمين آخرين. اسم المستخدم ومساهماتك علنية. بعد نجاح الرفع، سيرى الآخرون تغييراتك في Organic Maps عندما ينزّلون تحديثًا للخريطة يتضمنها. تعرّف على [كيفية عمل تحديثات الخرائط وأين تجد تاريخ بيانات الخريطة](@/faq/map/update-offline-maps/index.ar.md#map-data-date).

## كيف أضيف ملاحظة إلى OpenStreetMap؟ {#osm-note}

إذا لم تستطع تعديل الخريطة بنفسك، فيمكنك ترك ملاحظة ليتحقق مساهم آخر من المشكلة.

1. افتح [OpenStreetMap.org](https://www.openstreetmap.org/) وكبّر الخريطة عند الموقع الدقيق. سجّل الدخول إذا أردت متابعة الردود.
2. اختر **إضافة ملاحظة إلى الخريطة** وضع العلامة في مكانها بدقة.
3. صِف الخطأ وما ينبغي أن يظهر هناك وكيف عرفت ذلك. إذا كان المكان نشاطًا تجاريًا، فأدرج اسمه والخدمات التي يقدمها. اختر **إضافة ملاحظة**.

الملاحظات علنية، فلا تذكر فيها بيانات اتصال خاصة. قد يحتاج المتطوع إلى بعض الوقت للتحقق من المشكلة. إضافة ملاحظة لا تغيّر الخريطة فورًا ولا تحفظ إشارة مرجعية خاصة. يمكنك أيضًا [الإبلاغ عن خطأ في الخريطة من داخل Organic Maps](@/faq/editing/map-errors/index.ar.md).
