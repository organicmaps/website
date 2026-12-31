---
title: "אפשר לשלב את Organic Maps באפליקציה שלי? יש ערכת פיתוח (SDK)?"
description: "איך להשתמש ב־SDK של Organic Maps באפליקציית Android, לעיין בדוגמאות קוד וללמוד על הרישוי ועל התוכניות ל־iOS."
updated: "2026-12-31"
taxonomies:
  faq: ["למפתחים"]
extra:
  order: 20
---

כן. ה־SDK ל־Android מאפשר להוסיף לאפליקציית Android תכונות של Organic Maps, ובהן הצגת מפות, חיפוש לא מקוון, הורדת מפות, סימניות וחישוב מסלולים. ב[דוגמאות שבמאגר organicmaps/sdk-android](https://github.com/organicmaps/sdk-android) אפשר לראות איך להציג מפה, להוריד מפות לשימוש לא מקוון, לחפש, לתכנן מסלול ולנווט.

הוראות ההגדרה ופרטי ה־API מופיעים ב[מדריך לשילוב ה־SDK ל־Android](https://github.com/organicmaps/organicmaps/blob/master/android/sdk/README.md). ה־SDK עדיין מתפתח ולכן כדאי לבדוק אם חל שינוי ב־API בכל עדכון. מתוכנן גם SDK ל־iOS. בינתיים, אפליקציות iOS יכולות להשתמש ב[ממשק ה־API החיצוני](@/faq/developers/external-api/index.he.md) כדי לפתוח את Organic Maps ולהחליף מידע.

## אפשר להשתמש בקוד המקור של Organic Maps בפרויקט אחר? {#license}

קוד המקור של המיזם עצמו מופץ ברישיון Apache 2.0. יש לעיין ב[רישיון](https://github.com/organicmaps/organicmaps/blob/master/LICENSE) שבמאגר ובהודעות הנוגעות לרכיבים הכלולים. רישיון קוד המקור נפרד מהרישיונות של נתוני המפה ושל משאבים אחרים.
