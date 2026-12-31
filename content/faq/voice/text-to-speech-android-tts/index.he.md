---
title: "איך מגדירים ב־Android המרת טקסט לדיבור בלי אינטרנט?"
description: "בחירת מנוע להמרת טקסט לדיבור ב־Android, הורדת קול ובדיקתו ללא חיבור לאינטרנט ב־Organic Maps."
updated: "2026-12-31"
slug: "text-to-speech-tts-and-voice-directions-on-android"
taxonomies:
  faq: ["קול"]
extra:
  order: 20
---

<span id="summary"></span><span id="sykvm"></span><span id="instructions"></span><span id="hvr-vt"></span>יש לפתוח את הגדרות Android ולחפש **המרת טקסט לדיבור**. לאחר בחירת מנוע דיבור מותקן, יש להוריד קול בשפה שלך ולהשמיע דוגמה. ב־Organic Maps יש לבחור באותה שפה להנחיות הקוליות ולבדוק את הקול. אם הקול החדש לא עובד אחרי החלפת מנוע המערכת, יש להפעיל את Organic Maps מחדש.

<details id="screenshots">
<summary><span id="tsylvmy-msk"></span>דוגמאות למסכי הגדרות ב־Android</summary>

צילומי המסך מציגים את **נגישות ← פלט המרת טקסט לדיבור** במכשיר Android מסוים. שמות התפריטים ומיקומם משתנים לפי גרסת Android ויצרן המכשיר. בדרך כלל הכי קל למצוא את ההגדרה בחיפוש **המרת טקסט לדיבור**.

| הגדרות Android | הגדרות נגישות |
| --- | --- |
| ![הגדרות Android עם הדגשה של אפשרות הנגישות](tts_config_1.png) | ![הגדרות נגישות עם הדגשה של פלט המרת טקסט לדיבור](tts_config_2.png) |

</details>

## אילו מנועי דיבור תומכים בשפה שלי? {#engines}

מנועי הדיבור וחבילות השפה הלא מקוונות הזמינים משתנים ממכשיר למכשיר. אפשר לנסות את Google Speech Services, את המנוע של יצרן המכשיר או מנוע בקוד פתוח כמו [RHVoice](https://rhvoice.org/). אפשר להשיג את RHVoice ב־[Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) וב־[F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). לפני בחירתו כמנוע המערכת, יש [לפתוח את RHVoice ולהוריד קול](https://rhvoice.org/installation/).

בטבלה שבהמשך אפשר למצוא מנועים לשפה שלך. לפני ההתקנה חשוב לבדוק את הרשימה העדכנית של הקולות ואם הם פועלים ללא חיבור לאינטרנט. התמיכה משתנה לפי המכשיר והגרסה. חלק מהפריטים מתארים תכונות שמתוכננות לגרסה עתידית.

<details>
<summary>השוואת מנועי דיבור לפי שפה</summary>

{{ <tts_table lang /> }}

</details>

## איך בודקים את הקול בלי אינטרנט? {#testing}

<span id="bdyqh"></span>לפני הנסיעה יש להתנתק מהאינטרנט. ב־Organic Maps יש לפתוח את **הגדרות ← הנחיות קוליות** ולהפעיל את ההנחיות הקוליות. יש לבחור שפה שהורדת, לבדוק את מחוון עוצמת הקול ולהקיש על **בדיקת הנחיות קוליות (TTS, טקסט לדיבור)**. אם אפשרות הבדיקה חסרה או שאין קול, כדאי לנסות להשמיע דוגמה בהגדרות Android. יש לבדוק את הקול שהורדת, את עוצמת הקול של המדיה ואת חיבור ה־Bluetooth. אם עדיין לא שומעים הנחיות או שהן נפסקות כשהמסך כבוי, כדאי לעיין ב[מדריך לפתרון בעיות בהנחיות הקוליות](@/faq/voice/cant-hear-instructions/index.he.md).

<details>
<summary>דוגמה למסך בדיקת קול ב־Organic Maps</summary>

בצילום המסך מופיע הכפתור לבדיקת הנחיות קוליות. ייתכן שהוא נראה אחרת בגרסת האפליקציה שלך.

![הגדרות Organic Maps עם הדגשה של האפשרות לבדיקת הנחיות קוליות](tts_test.png)

</details>

## מה עושים אם אפליקציית ההגדרות קורסת בפתיחת המרת טקסט לדיבור ב־LineageOS? {#workarounds}

<span id="ptrvnvt-vqpym"></span>משתמש ב־LineageOS 18.1 שהתקין רק מנוע אחד להמרת טקסט לדיבור [דיווח שאפליקציית ההגדרות קרסה בפתיחת פלט המרת טקסט לדיבור](https://gitlab.com/LineageOS/issues/android/-/issues/3678). אם זה קורה עם RHVoice, אפשר לנסות את הצעדים הבאים.

1. לצד RHVoice יש להתקין מנוע נוסף, למשל [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/).
2. יש לפתוח שוב את **פלט המרת טקסט לדיבור**, לבחור ב־eSpeak כמנוע המועדף ולהשמיע דוגמה.
3. יש לפתוח את RHVoice, להוריד ולבדוק קול בשפה שלך ואז לבחור ב־RHVoice כמנוע המועדף של המערכת.
4. יש לבדוק שוב את הדיבור בהגדרות Android וב־Organic Maps.

הפתרון הזה עזר לחלק מהמשתמשים, אבל אינו פותר כל בעיה בהמרת טקסט לדיבור. אם אפליקציית ההגדרות ממשיכה לקרוס, יש לכלול את דגם המכשיר וגרסת המערכת בדיווח על הבעיה ל־LineageOS. אם הדוגמה נשמעת בהגדרות Android אבל Organic Maps עדיין שקטה, כדאי [לבדוק את הגדרות ההנחיות הקוליות](@/faq/voice/cant-hear-instructions/index.he.md).
